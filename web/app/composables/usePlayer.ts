import type { Dua, Recitation } from "./useDuas";

/** Plays the recording of a dua along with the verses: audio moves the verse, choosing a verse moves the audio. */
export function usePlayer(dua: Dua) {
  const { state: reader, go } = useReader();
  const { startTimes } = useDuas();
  const { isSaved, savedTimes } = useSaved();

  const recitation = ref<Recitation | undefined>(dua.recitations[0]);
  const status = ref<"idle" | "loading" | "playing" | "paused" | "failed">("idle");
  const rate = ref(1);
  const time = ref(0);
  let audio: HTMLAudioElement | undefined;
  /** Start of each verse in seconds */
  let starts: number[] = [];

  async function load() {
    if (audio || !recitation.value) return;
    const { uuid } = recitation.value;
    const times = await startTimes(uuid).catch(async (e) => {
      const kept = await savedTimes(uuid);
      if (!kept) throw e;
      return kept;
    });
    let last = 0;
    starts = dua.lines.map((l) => (last = times[l.id] ?? last));
    // Saved duas use the recording that is kept offline
    audio = new Audio(
      isSaved(dua.slug) && uuid === dua.recitations[0]?.uuid ? recitation.value.smallUrl : recitation.value.url,
    );
    audio.preload = "auto";
    audio.playbackRate = rate.value;
    audio.ontimeupdate = follow;
    audio.onended = () => (status.value = "paused");
    // Headphones, phone call, lock screen
    audio.onpause = () => status.value === "playing" && (status.value = "paused");
    audio.onplay = () => (status.value = "playing");
    audio.onerror = () => (status.value = "failed");
    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: duaName(dua.title, dua.slug),
        artist: recitation.value.reciter,
        album: "duas.pro",
      });
      navigator.mediaSession.setActionHandler("previoustrack", () => go(reader.value.verse - 1));
      navigator.mediaSession.setActionHandler("nexttrack", () => go(reader.value.verse + 1));
    }
  }

  function follow() {
    if (!audio || audio.seeking) return;
    time.value = audio.currentTime;
    const end = recitation.value?.end;
    if (end && audio.currentTime >= end) return audio.pause();
    let verse = starts.length - 1;
    while (verse > 0 && starts[verse]! > audio.currentTime) verse--;
    if (verse !== reader.value.verse) go(verse, "audio");
  }

  async function play() {
    status.value = "loading";
    try {
      await load();
      if (!audio) return;
      const verse = reader.value.verse;
      const inside = audio.currentTime >= starts[verse]! && audio.currentTime < (starts[verse + 1] ?? Infinity);
      if (!inside) audio.currentTime = starts[verse]!;
      await audio.play();
      status.value = "playing";
    } catch (e) {
      if ((e as Error).name !== "AbortError") status.value = "failed";
    }
  }
  const pause = () => audio?.pause();
  const toggle = () => (status.value === "playing" || status.value === "loading" ? pause() : play());

  function unload() {
    if (audio) {
      audio.ontimeupdate = audio.onended = audio.onpause = audio.onplay = audio.onerror = null;
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    }
    audio = undefined;
    status.value = "idle";
  }

  async function setRecitation(r: Recitation) {
    const wasPlaying = status.value === "playing";
    unload();
    recitation.value = r;
    if (wasPlaying) await play();
  }
  function setRate(value: number) {
    rate.value = value;
    if (audio) audio.playbackRate = value;
  }

  watch(
    () => reader.value,
    ({ verse, by }) => {
      if (audio && by !== "audio") audio.currentTime = starts[verse] ?? 0;
    },
  );
  onBeforeUnmount(unload);

  const playing = computed(() => status.value === "playing" || status.value === "loading");
  return { recitation, status, playing, rate, time, play, pause, toggle, setRecitation, setRate };
}
export type Player = ReturnType<typeof usePlayer>;
