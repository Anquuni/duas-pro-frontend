/** Plays single verses out of one long recording. Made for editing: one recording, many verses. */
export function useVerseClip() {
  /** The verse being played */
  const current = ref<number | null>(null);
  const failed = ref(false);
  let audio: HTMLAudioElement | undefined;
  let source = "";
  let end = Infinity;
  let frame = 0;

  function stop() {
    cancelAnimationFrame(frame);
    audio?.pause();
    current.value = null;
  }
  function tick() {
    if (!audio || audio.ended || audio.currentTime >= end) return stop();
    frame = requestAnimationFrame(tick);
  }
  /** Seconds; `until` null = to the end of the recording */
  async function play(id: number, url: string, from: number, until: number | null) {
    stop();
    failed.value = false;
    if (source !== url) {
      audio = new Audio(url);
      source = url;
    }
    current.value = id;
    end = until ?? Infinity;
    audio!.currentTime = from;
    try {
      await audio!.play();
      if (current.value === id) tick();
    } catch (e) {
      // Another verse was chosen before this one began
      if ((e as Error).name === "AbortError") return;
      current.value = null;
      failed.value = true;
    }
  }
  onBeforeUnmount(stop);
  return { current, failed, play, stop };
}
