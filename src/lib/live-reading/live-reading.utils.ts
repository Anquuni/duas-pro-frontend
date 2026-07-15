import { duaStore } from "$lib/dua-detail/dua.store";
import { supabase } from "$lib/supabase.config";
import { toast } from "svelte-sonner";
import { get } from "svelte/store";
import { howToLiveReadingDialogStore, liveReadingStore } from "./live-reading.store";
import { releaseWakeLock, requestWakeLock } from "$lib/dua-detail/wakeLock";
import { settingsStore } from "$lib/settings/settings.store";
import { t } from "$lib/translations/i18n";

const verseChangedEvent = "verse-changed";

type HostPresence = { currentVerse?: number; role: string };

export function showNoHostToast() {
  const translate = get(t);
  toast.info(translate("live-reading.no-host.title"), {
    description: translate("live-reading.no-host.description"),
    action: {
      label: translate("live-reading.no-host.learn-more"),
      onClick: () => howToLiveReadingDialogStore.set(true),
    },
  });
}

export async function joinLiveReadingRoom(inputCode: string) {
  await leaveLiveReadingRoom();
  const code = inputCode.toUpperCase();
  const participantChannel = supabase.channel(code);
  participantChannel
    .on("presence", { event: "sync" }, () => {
      const newState = participantChannel.presenceState<{ currentVerse: number; role: string }>();
      const hosts = Object.values(newState)
        .flat()
        .filter((p) => p.role === "host");
      liveReadingStore.update((state) => ({
        ...state,
        participantsNumber: Object.values(newState).length,
        isHostOnline: hosts.length > 0,
      }));
    })
    .on("broadcast", { event: verseChangedEvent }, (message) => {
      if (!get(settingsStore).followHost) {
        return;
      }
      duaStore.update((state) => ({ ...state, currentVerse: message.payload.currentVerse }));
    })
    .subscribe((status) => {
      if (status !== "SUBSCRIBED") {
        return;
      }
      requestWakeLock();

      // Notify channel that you as participant subsribed to the channel
      participantChannel.track({ role: "participant" });

      if (!get(liveReadingStore).inLiveReadingRoom) {
        liveReadingStore.update((state) => ({
          ...state,
          inLiveReadingRoom: true,
          liveReadingRoomCode: code,
          isHost: false,
          room: participantChannel,
        }));
      }
    });
}

export async function startLiveReadingRoom(code: string) {
  await leaveLiveReadingRoom();
  const hostChannel = supabase.channel(code);

  // Keep the host's verse fresh in presence WITHOUT spamming track(): presence track()
  // is heavily rate-limited (rapid calls permanently close the socket), so throttle to
  // at most once per 5s (the trailing call uses the latest verse). This lets the public
  // landing page show a near-current verse even after a reload; live updates for active
  // participants still travel over the un-throttled broadcast.
  const TRACK_THROTTLE_MS = 5000;
  let lastTrackAt = 0;
  let latestVerse = get(duaStore).currentVerse;
  let pendingTrack: ReturnType<typeof setTimeout> | null = null;
  const trackHostVerse = (verse: number, immediate = false) => {
    latestVerse = verse;
    const doTrack = () => {
      lastTrackAt = Date.now();
      pendingTrack = null;
      hostChannel.track({ role: "host", currentVerse: latestVerse });
    };
    const elapsed = Date.now() - lastTrackAt;
    if (immediate || elapsed >= TRACK_THROTTLE_MS) {
      if (pendingTrack) clearTimeout(pendingTrack);
      doTrack();
    } else if (!pendingTrack) {
      pendingTrack = setTimeout(doTrack, TRACK_THROTTLE_MS - elapsed);
    }
  };

  hostChannel
    .on("presence", { event: "sync" }, () => {
      const newState = hostChannel.presenceState<{ currentVerse: number; role: string }>();
      liveReadingStore.update((state) => ({ ...state, participantsNumber: Object.values(newState).length }));
    })
    .subscribe((status) => {
      if (status !== "SUBSCRIBED") {
        liveReadingStore.update((state) => ({ ...state, isHostOnline: false }));
        return;
      }
      liveReadingStore.update((state) => ({ ...state, isHostOnline: true }));
      requestWakeLock();
      // Re-track presence on every (re)subscribe so a reconnect restores the host as
      // online with the current verse. Uses the throttled tracker (immediate here) so
      // rejoins never approach the presence rate limit.
      trackHostVerse(get(duaStore).currentVerse, true);

      // Notify all participants of the initial state of the host
      hostChannel.send({
        type: "broadcast",
        event: verseChangedEvent,
        payload: { currentVerse: get(duaStore).currentVerse },
      });

      if (!get(liveReadingStore).inLiveReadingRoom) {
        // On every host verse change: broadcast immediately (un-throttled, cheap) so
        // active participants stay in sync, and refresh presence via the throttled
        // tracker so a late observer / page reload reads a near-current verse.
        duaStore.subscribe((duaState) => {
          hostChannel.send({
            type: "broadcast",
            event: verseChangedEvent,
            payload: { currentVerse: duaState.currentVerse },
          });
          trackHostVerse(duaState.currentVerse);
        });

        liveReadingStore.update((state) => ({
          ...state,
          inLiveReadingRoom: true,
          liveReadingRoomCode: code,
          isHost: true,
          room: hostChannel,
          participantsNumber: 1,
        }));
      }
    });
}

export async function leaveLiveReadingRoom() {
  await releaseWakeLock();
  const liveReadingState = get(liveReadingStore);
  await liveReadingState.room?.untrack();
  await liveReadingState.room?.unsubscribe();
  liveReadingStore.update((state) => ({
    ...state,
    inLiveReadingRoom: false,
    liveReadingRoomCode: null,
    isHost: false,
    room: null,
  }));
}

export function generateCode(): string {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // No I, L, O, 0, 1
  let result = "";
  const length = 5;
  const array = new Uint8Array(length);
  crypto.getRandomValues(array);
  for (let i = 0; i < length; i++) {
    result += chars[array[i] % chars.length];
  }
  return result;
}

/**
 * Subscribe to a room's Realtime channel as a passive observer — WITHOUT tracking
 * presence, so the observer is invisible and does not inflate the participant count.
 * Used by the public landing page to show whether a reading is live right now,
 * the current verse, and how many people are reading. Returns a cleanup function.
 */
export function observeLiveReadingRoom(
  code: string,
  onUpdate: (state: { isHostOnline: boolean; participantsNumber: number; currentVerse: number | null }) => void,
): () => void {
  const channel = supabase.channel(code.toUpperCase());
  let currentVerse: number | null = null;
  // Once a live broadcast arrives it is authoritative for the verse. Before that,
  // seed the verse from the host's presence (the verse at the host's subscribe time).
  // Without this guard, a presence sync would overwrite a fresher broadcast value with
  // the stale presence value, freezing the displayed verse.
  let hasLiveVerse = false;

  const emit = () => {
    const presence = channel.presenceState<HostPresence>();
    const members = Object.values(presence).flat();
    const host = members.find((p) => p.role === "host");
    if (!hasLiveVerse && host && typeof host.currentVerse === "number") {
      currentVerse = host.currentVerse;
    }
    onUpdate({
      isHostOnline: !!host,
      participantsNumber: Object.values(presence).length,
      currentVerse,
    });
  };

  channel
    .on("presence", { event: "sync" }, emit)
    .on("broadcast", { event: verseChangedEvent }, (message) => {
      hasLiveVerse = true;
      currentVerse = message.payload.currentVerse;
      emit();
    })
    .subscribe();

  return () => {
    channel.unsubscribe();
  };
}
