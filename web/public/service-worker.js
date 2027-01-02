/*
 * Saved duas without a connection. Same address as the service worker of the old site, so it takes over
 * from that one. It stores nothing by itself: useSaved.ts fills the caches, this only answers from them.
 */
const SAVED = "duas-pro-bookmarks"; // pages and recordings
const ASSETS = "duas-pro-assets"; // scripts, styles, texts and fonts of these pages

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== SAVED && k !== ASSETS).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (request.mode === "navigate") event.respondWith(page(request, url));
  else if (url.pathname.endsWith(".mp3")) event.respondWith(recording(request));
  else if (url.origin === self.location.origin && /^\/(_nuxt|_i18n|fonts)\//.test(url.pathname))
    event.respondWith(caches.match(request, { cacheName: ASSETS }).then((hit) => hit ?? fetch(request)));
});

async function page(request, url) {
  try {
    return await fetch(request);
  } catch (error) {
    const cache = await caches.open(SAVED);
    const language = url.pathname.split("/")[1];
    const hit =
      (await cache.match(url.pathname)) ??
      // Also under the other address of the same text, otherwise the list of what is there
      (await cache.match(url.pathname.replace("/ziyarat/", "/duas/"))) ??
      (await cache.match(`/${language}/saved`)) ??
      (await cache.match("/de/saved"));
    if (hit) return hit;
    throw error;
  }
}

/** Players ask for parts of the file (Safari insists on it); the cache holds the whole. */
async function recording(request) {
  const hit = await caches.match(request.url, { cacheName: SAVED, ignoreVary: true });
  if (!hit) return fetch(request);
  const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.get("range") ?? "");
  if (!range) return hit;
  const blob = await hit.blob();
  const start = Number(range[1]);
  const end = Math.min(range[2] ? Number(range[2]) : blob.size - 1, blob.size - 1);
  if (start >= blob.size)
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${blob.size}` } });
  return new Response(blob.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type": hit.headers.get("Content-Type") ?? "audio/mpeg",
      "Content-Range": `bytes ${start}-${end}/${blob.size}`,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes",
    },
  });
}
