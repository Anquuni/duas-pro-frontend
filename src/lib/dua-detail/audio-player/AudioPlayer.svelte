<script lang="ts">
  import { Button } from "$lib/components/ui/button";
  import { Slider } from "$lib/components/ui/slider/index.js";
  import { duaStore } from "$lib/dua-detail/dua.store";
  import { liveReadingStore } from "$lib/live-reading/live-reading.store";
  import { showNoHostToast } from "$lib/live-reading/live-reading.utils";
  import { supabase } from "$lib/supabase.config";
  import {
    ChevronDown,
    ChevronUp,
    Clock,
    CircleDot,
    Ellipsis,
    Loader2Icon,
    Pause,
    Play,
    SkipBack,
    SkipForward,
  } from "@lucide/svelte";
  import { toast } from "svelte-sonner";
  import { t } from "$lib/translations/i18n";
  import { settingsStore } from "$lib/settings/settings.store";
  import type { DuaRecitation, DuaRecitationDetail } from "$lib/types/dua.model";
  import AudioSettingsPopover from "./AudioSettingsPopover.svelte";
  import { onMount, untrack } from "svelte";
  import { requestWakeLock, releaseWakeLock } from "../wakeLock";

  // Input from parent component
  // `authClient` is the authenticated Supabase client (for the sync RPC);
  // the module-level `supabase` above stays anonymous and is used for reads.
  let { dua, authClient = undefined, canEditSync = false } = $props();

  // Props & Data
  let audio: HTMLAudioElement | null = null;
  let audioData = $state<DuaRecitationDetail | undefined>(undefined);
  let currentTime = $state(0);
  let duration = $state(0);
  let playbackRate = $state(1.0);
  let currentReciter: string | null = $state(null);

  // lokale UI-Flags
  let isPlaying = $state(false);
  let isSettingsOpen = $state(false);
  let justClosedSettings = $state(false);
  let isHidden = $state(false);
  let isLoading = $state(false);
  let isProgressUpdate = false;

  // Sync-Modus (Start-Zeiten bearbeiten) – nur für Voll-Editoren
  let syncMode = $state(false);
  let syncSaving = $state(false);
  let currentVerse = $derived($duaStore.currentVerse);

  const totalVerses = $derived(dua.lines.length - 1);
  const hasNoRecitations = $derived(dua.recitations.length === 0);
  const speeds = [0.25, 0.5, 0.75, 1.0, 1.25, 1.5, 1.75, 2.0];

  const reciters = $derived(dua.recitations.map((rec: DuaRecitation) => rec.reciters));
  // DuaDetailPage remounts this component per dua ({#key}), so the initial value is enough.
  currentReciter = untrack(() => reciters[0]?.full_name_tl ?? null);

  onMount(() => {
    const unsubscribe = duaStore.subscribe((duaSettings) => {
      if (!isProgressUpdate) {
        seekToVerse(duaSettings.currentVerse);
      }
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      // Nur wenn keine Eingabe aktiv ist
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      const isTyping = tag === "input" || tag === "textarea" || (e.target as HTMLElement)?.isContentEditable;
      // Leave shortcuts (Cmd+F, Ctrl+R …) to the browser
      if (isTyping || e.metaKey || e.ctrlKey || e.altKey) return;
      // Space activates a focused button or link; do not also toggle playback
      if (e.code === "Space" && (e.target as HTMLElement)?.closest?.("button, a, [role='button']")) return;

      switch (e.code) {
        case "Space":
          e.preventDefault(); // no page scroll
          togglePlay();
          break;
        case "ArrowLeft":
          e.preventDefault();
          previousVerse();
          break;
        case "ArrowRight":
          e.preventDefault();
          nextVerse();
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      unsubscribe();
      window.removeEventListener("keydown", handleKeyDown);
    };
  });

  function formatTime(timeInSeconds: number): string {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  }

  function setPlaybackRate(rate: number) {
    playbackRate = rate;
    if (audio) {
      audio.playbackRate = rate;
    }
    isSettingsOpen = false;
  }

  function resetAudio() {
    if (!audio) return;

    // 1. Event Listener entfernen
    audio.removeEventListener("timeupdate", handleTimeUpdate);
    audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
    audio.removeEventListener("play", onPlay);
    audio.removeEventListener("pause", onPause);
    audio.removeEventListener("ended", handleEnded);

    // 2. Audio stoppen & leeren
    audio.pause();
    audio.src = "";
    audio.removeAttribute("src");
    audio.load(); // stoppt das Laden

    // 3. Referenz aufheben
    audio = null;
  }

  function handleTimeUpdate() {
    currentTime = audio!.currentTime;
    updateProgress();
  }

  function handleLoadedMetadata() {
    duration = audio!.duration;
  }

  function onPlay() {
    requestWakeLock();
  }

  function onPause() {
    releaseWakeLock();
  }

  function handleEnded() {
    releaseWakeLock();
    isPlaying = false;
  }

  function setReciter(reciter: string) {
    if (reciter !== currentReciter) {
      currentReciter = reciter;
      if (isPlaying) {
        togglePlay();
      }
      resetAudio();
      togglePlay();
      isSettingsOpen = false;
    }
  }

  function handleSliderChange(value: number) {
    duaStore.update((state) => ({ ...state, currentVerse: value }));
  }

  function updateProgress() {
    if (syncMode || !audioData) return; // im Sync-Modus wird der Vers manuell gesteuert
    const currentTime = audio!.currentTime * 1000; // Convert to milliseconds
    for (let i = totalVerses; i >= 0; i--) {
      // Add a small offset (e.g. 250ms) so the transition to the next verse is detected slightly earlier.
      // This prevents the first part of the next verse (e.g. the first syllable) from being heard twice:
      // once as the audio naturally continues, and again when the verse index updates and the UI reacts.
      // Without this offset, the UI update lags slightly behind the actual audio playback.
      const offset = 0;
      if (currentTime + offset >= audioData.startTimes[i]) {
        // Avoid updating value if same to be able to scroll to other verses while playing
        if ($duaStore.currentVerse !== i) {
          isProgressUpdate = true;
          duaStore.update((state) => ({ ...state, currentVerse: i }));
          isProgressUpdate = false;
        }
        break;
      }
    }
  }

  function seekToVerse(verseIndex: number) {
    if (audioData) {
      audio!.currentTime = audioData.startTimes[verseIndex] / 1000; // Convert to seconds
    }
  }

  async function toggleSyncMode() {
    if (!canEditSync || hasNoRecitations) return;
    if (!syncMode && !audioData) {
      isLoading = true;
      await fetchAudio();
      isLoading = false;
      if (!audioData) return;
    }
    syncMode = !syncMode;
  }

  async function saveStartTime(verseIndex: number, ms: number) {
    if (!authClient || !audioData) return;
    const lineId = dua.lines[verseIndex]?.id;
    if (lineId == null) {
      toast.error("Zeile nicht gefunden (App neu laden?).");
      return;
    }
    syncSaving = true;
    const { error } = await authClient.rpc("set_line_start_time", {
      p_line_id: lineId,
      p_recitation_uuid: audioData.uuid,
      p_ms: Math.max(0, Math.round(ms)),
    });
    syncSaving = false;
    if (error) {
      console.error(error);
      toast.error("Startzeit konnte nicht gespeichert werden.");
      return;
    }
    audioData.startTimes[verseIndex] = Math.max(0, Math.round(ms));
    toast.success("Startzeit gespeichert.");
  }

  async function markCurrentVerse() {
    const ms = Math.round((audio?.currentTime ?? 0) * 1000);
    await saveStartTime(currentVerse, ms);
    // ohne Seek zum nächsten Vers weitergehen (Audio läuft weiter)
    if (currentVerse < totalVerses) {
      isProgressUpdate = true;
      duaStore.update((state) => ({ ...state, currentVerse: state.currentVerse + 1 }));
      isProgressUpdate = false;
    }
  }

  async function fetchAudio() {
    if (!currentReciter) return;

    const selectedRecitation = dua.recitations.find(
      (rec: DuaRecitation) => rec.reciters?.full_name_tl === currentReciter,
    );

    if (!selectedRecitation) {
      console.error("Kein passender Reciter gefunden");
      return;
    }

    const { data, error } = await supabase.functions.invoke("audios/" + selectedRecitation.uuid);
    if (error) {
      console.error(
        `Error while fetching audio ${selectedRecitation.uuid} with recitator ${currentReciter} for dua ${dua.slug}: ${error}`,
      );
    }
    if (error || !data?.data) {
      toast.error($t("audio.load-error"));
      return;
    }

    audioData = data.data;
    if (data.data.audio_high_quality_url) {
      audio = new Audio(data.data.audio_high_quality_url);
      audio.playbackRate = playbackRate;
      audio.addEventListener("timeupdate", handleTimeUpdate);
      audio.addEventListener("loadedmetadata", handleLoadedMetadata);
      audio.addEventListener("play", onPlay);
      audio.addEventListener("pause", onPause);
      audio.addEventListener("ended", handleEnded);
    }
  }

  async function showNoAudioNotification() {
    toast.info("No audio found!", {
      description: "Upload an audio file to start playing.",
      action: {
        label: "Upload",
        onClick: () => console.info("Open upload modal"),
      },
    });
  }

  async function togglePlay() {
    if (isLoading) {
      return;
    }
    if ($liveReadingStore.inLiveReadingRoom && !$liveReadingStore.isHost) {
      showNoHostToast();
      return;
    }
    if (hasNoRecitations) {
      showNoAudioNotification();
      return;
    }
    isLoading = true;
    if (!audio) {
      await fetchAudio();
      if (!audio) {
        isLoading = false;
        return;
      }
    }

    if (isPlaying) {
      audio?.pause();
    } else {
      seekToVerse($duaStore.currentVerse);
      audio?.play();
    }
    isPlaying = !isPlaying;
    isLoading = false;
  }

  function previousVerse() {
    if ($liveReadingStore.inLiveReadingRoom && !$liveReadingStore.isHost) {
      showNoHostToast();
    } else if ($duaStore.currentVerse > 0) {
      duaStore.update((state) => ({
        ...state,
        currentVerse: state.currentVerse - 1,
      }));
    }
  }

  function nextVerse() {
    if ($liveReadingStore.inLiveReadingRoom && !$liveReadingStore.isHost) {
      showNoHostToast();
    } else if ($duaStore.currentVerse < totalVerses) {
      duaStore.update((state) => ({
        ...state,
        currentVerse: state.currentVerse + 1,
      }));
    }
  }

  function toggleHidden() {
    isHidden = !isHidden;
  }

  function getHeight(offset: number): number {
    const baseHeight = 60;
    return baseHeight + offset;
  }

  function toggleAudioSettings(): void {
    if (justClosedSettings) {
      // verhindere Toggle direkt nach Schließen durch Click-outside
      return;
    }
    if (!hasNoRecitations) {
      if (!isSettingsOpen) {
        isSettingsOpen = true;
      }
    } else {
      showNoAudioNotification();
    }
  }
</script>

<div
  class="fixed bottom-0 left-0 right-0 transition-transform duration-300"
  style:transform={isHidden
    ? `translateY(calc(${getHeight(5)}px + env(safe-area-inset-bottom, 0px)))`
    : "translateY(0)"}>
  {#if canEditSync && !hasNoRecitations}
    <button
      aria-label="Audio-Sync bearbeiten"
      class="fixed left-4 flex h-8 items-center gap-2 rounded-full px-3 py-1 text-sm text-white shadow-md {syncMode
        ? 'bg-green-600'
        : 'bg-primary'}"
      style={`bottom: calc(${getHeight(10)}px + env(safe-area-inset-bottom, 0px));`}
      onclick={toggleSyncMode}>
      <Clock class="h-4 w-4" />
      {syncMode ? "Sync beenden" : "Sync"}
    </button>
  {/if}

  {#if canEditSync && syncMode && audioData}
    <div class="border-t bg-background px-4 py-3">
      <div class="mx-auto flex max-w-md flex-col gap-2">
        <div class="flex items-center justify-between">
          <span class="text-sm font-medium">Sync · Vers {currentVerse + 1} / {totalVerses + 1}</span>
          <span class="text-xs text-neutral-500 dark:text-neutral-400">{formatTime(currentTime)}</span>
        </div>
        <p class="line-clamp-1 text-sm text-neutral-600 dark:text-neutral-300" dir="auto">
          {dua.lines[currentVerse]?.[$settingsStore.systemLanguage] ?? dua.lines[currentVerse]?.["ar"] ?? ""}
        </p>
        <button
          onclick={markCurrentVerse}
          disabled={syncSaving}
          class="flex items-center justify-center gap-2 rounded-lg bg-primary py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50">
          <CircleDot class="h-4 w-4" />
          Vers markieren (jetzt)
        </button>
        <div class="flex items-center gap-2">
          <input
            type="number"
            min="0"
            step="10"
            bind:value={audioData.startTimes[currentVerse]}
            class="w-28 rounded border border-neutral-300 bg-transparent px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 dark:border-neutral-600" />
          <span class="text-xs text-neutral-500 dark:text-neutral-400">ms</span>
          <button
            onclick={() => audioData && saveStartTime(currentVerse, audioData.startTimes[currentVerse])}
            disabled={syncSaving}
            class="rounded-lg bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700 hover:bg-gray-200 disabled:opacity-50 dark:bg-muted dark:text-muted-foreground">
            Speichern
          </button>
        </div>
      </div>
    </div>
  {/if}

  <div
    class="audio-player relative bg-background"
    style="padding-bottom: calc(0px + env(safe-area-inset-bottom, 0px));">
    <!-- Toggle Button -->
    <button
      aria-label="Hide or Display Audio Player"
      class="fixed right-4 flex h-8 items-center gap-2 rounded-full bg-gray-700 bg-primary px-2 py-1 text-sm text-white shadow-md"
      style={`bottom: calc(${getHeight(10)}px + env(safe-area-inset-bottom, 0px));`}
      onclick={toggleHidden}>
      {#if isHidden}
        <ChevronUp class="h-6 w-6" />
      {:else}
        <ChevronDown class="h-6 w-6" />
      {/if}
    </button>

    <div class="px-2" style={`height: calc(${getHeight(0)}px);`}>
      <Slider
        aria-label="Select verse"
        type="single"
        onValueChange={handleSliderChange}
        value={$duaStore.currentVerse}
        max={totalVerses}
        step={1}
        class="w-full" />
      <div class="flex h-full items-center justify-between">
        <span class="min-w-[2.5rem] text-left text-sm text-neutral-600 dark:text-neutral-100">
          {isPlaying || currentTime > 0 ? formatTime(currentTime) : "--:--"}
        </span>
        <div class="flex h-full flex-grow items-center justify-between space-x-2 sm:justify-center">
          <Button
            aria-label="Previous Verse"
            variant="ghost"
            class="h-full w-full p-0 sm:w-auto sm:p-8"
            onclick={previousVerse}>
            <SkipBack class="!h-6 !w-6 py-0" />
          </Button>
          <Button aria-label="Play" variant="ghost" class="h-full w-full p-0 sm:w-auto sm:p-8" onclick={togglePlay}>
            {#if isLoading}
              <Loader2Icon class="animate-spin" />
            {:else if isPlaying}
              <Pause class="!h-6 !w-6" />
            {:else}
              <Play class="!h-6 !w-6" />
            {/if}
          </Button>
          <Button
            aria-label="Next Verse"
            variant="ghost"
            class="h-full w-full p-0 sm:w-auto sm:p-8"
            onclick={nextVerse}>
            <SkipForward class="!h-6 !w-6" />
          </Button>
          <div class="relative h-full w-full sm:w-auto">
            <Button
              aria-label="Audio Settings"
              class="h-full w-full p-0 sm:w-auto sm:p-8"
              variant="ghost"
              onclick={toggleAudioSettings}>
              <Ellipsis class="!h-6 !w-6" />
            </Button>
            {#if isSettingsOpen}
              <AudioSettingsPopover
                {playbackRate}
                {currentReciter}
                {speeds}
                {reciters}
                on:setPlaybackRate={(e) => setPlaybackRate(e.detail)}
                on:setReciter={(e) => setReciter(e.detail)}
                on:close={() => {
                  isSettingsOpen = false;
                  justClosedSettings = true;
                  setTimeout(() => {
                    justClosedSettings = false;
                  }, 200); // 200ms reichen meist
                }} />
            {/if}
          </div>
        </div>
        <span class="min-w-[2.5rem] text-right text-sm text-neutral-600 dark:text-neutral-100">
          {duration > 0 ? formatTime(duration) : "--:--"}
        </span>
      </div>
    </div>
  </div>
</div>
