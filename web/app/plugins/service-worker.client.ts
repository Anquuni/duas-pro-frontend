/** Offline reading of saved duas. Not in development (stale files) and not in the app (files are local). */
export default defineNuxtPlugin(() => {
  if (import.meta.dev || useRuntimeConfig().public.app || !("serviceWorker" in navigator)) return;
  navigator.serviceWorker.register("/service-worker.js").catch(() => {});
});
