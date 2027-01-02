/** Plays one verse out of a long recording: seeks to its start and stops at the start of the next. */
export function useVerseAudio(url: string, start: number, end: number) {
  const state = ref<"idle" | "loading" | "playing" | "failed">("idle");
  const progress = ref(0);
  let audio: HTMLAudioElement | undefined;
  let frame = 0;

  function stop() {
    cancelAnimationFrame(frame);
    audio?.pause();
    progress.value = 0;
    state.value = "idle";
  }

  function tick() {
    if (!audio) return;
    progress.value = Math.min(1, Math.max(0, (audio.currentTime - start) / (end - start)));
    if (audio.currentTime >= end) return stop();
    frame = requestAnimationFrame(tick);
  }

  async function toggle() {
    if (state.value === "playing" || state.value === "loading") return stop();
    state.value = "loading";
    audio ??= new Audio(url);
    audio.currentTime = start;
    try {
      await audio.play();
      state.value = "playing";
      tick();
    } catch (e) {
      // Stopped again before it began is not a failure
      if ((e as Error).name !== "AbortError") state.value = "failed";
    }
  }

  onBeforeUnmount(stop);
  return { state, progress, toggle };
}
