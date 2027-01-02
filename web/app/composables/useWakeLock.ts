/** Keeps the screen on while `active`: nobody taps the phone during a recitation. */
export function useWakeLock(active: Ref<boolean>) {
  let lock: WakeLockSentinel | null = null;
  async function update() {
    try {
      if (active.value && document.visibilityState === "visible") lock ??= await navigator.wakeLock?.request("screen");
      else {
        await lock?.release();
        lock = null;
      }
    } catch {
      // Battery saver, or not supported
    }
  }
  // The browser lets go of it when the tab is hidden
  const onVisible = () => {
    if (document.visibilityState === "visible") lock = null;
    void update();
  };
  onMounted(() => {
    document.addEventListener("visibilitychange", onVisible);
    void update();
  });
  watch(active, update);
  onBeforeUnmount(() => {
    document.removeEventListener("visibilitychange", onVisible);
    void lock?.release();
  });
}
