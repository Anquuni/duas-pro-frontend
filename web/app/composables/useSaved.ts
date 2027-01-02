import type { Dua } from "./useDuas";

/**
 * Saved duas with text and audio for offline use. Same localStorage entry ("bookmarks") and cache as on
 * the old site, so visitors keep their list; the service worker answers from the cache.
 */
export interface SavedDua {
  slug: string;
  title: Record<string, string>;
  type?: string;
  /** Kept for the old frontend */
  image_url?: string | null;
}

const KEY = "bookmarks";
const CACHE = "duas-pro-bookmarks";
const ASSETS = "duas-pro-assets";
const MANIFEST = "/_bookmark_manifest/";
interface Manifest {
  version: number;
  urls: string[];
}
const timesKey = (uuid: string) => `/_times/${uuid}`;

export function useSaved() {
  const saved = useState<SavedDua[]>("saved", () => []);
  const loaded = useState("saved-loaded", () => false);
  /** slug → what is stored on this device */
  const offline = useState<Record<string, "loading" | "ready" | "failed">>("saved-offline", () => ({}));
  const localePath = useLocalePath();
  const { startTimes } = useDuas();

  function load() {
    if (loaded.value || import.meta.server) return;
    try {
      const raw: unknown = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(raw)) saved.value = raw.filter((d): d is SavedDua => typeof d?.slug === "string");
    } catch {
      // Damaged or blocked: start with an empty list
    }
    loaded.value = true;
  }
  const store = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(saved.value));
    } catch {
      // Storage blocked: lasts until the page is reloaded
    }
  };
  const isSaved = (slug: string) => saved.value.some((d) => d.slug === slug);
  const setOffline = (slug: string, state: "loading" | "ready" | "failed") =>
    (offline.value = { ...offline.value, [slug]: state });

  async function manifest(cache: Cache, slug: string): Promise<Manifest> {
    const entry = await cache.match(MANIFEST + slug);
    const content: unknown = await entry?.json().catch(() => null);
    // A plain list comes from the old site; its pages no longer work offline
    if (Array.isArray(content)) return { version: 1, urls: content };
    return (content as Manifest | null) ?? { version: 0, urls: [] };
  }

  /** A page with the scripts, styles and fonts it needs */
  async function keepPage(cache: Cache, url: string) {
    const response = await fetch(url, { cache: "reload" });
    if (!response.ok) throw new Error(String(response.status));
    const html = await response.clone().text();
    await cache.put(url, response);
    const loaded = performance.getEntriesByType("resource").map((r) => r.name);
    const assets = [...html.matchAll(/["'(](\/_nuxt\/[^"'()\s]+\.\w+)/g)].map((m) => location.origin + m[1]);
    const files = [...loaded, ...assets].filter((u) => /^\/(_nuxt|_i18n|fonts)\//.test(new URL(u).pathname));
    const store = await caches.open(ASSETS);
    await Promise.all(
      [...new Set(files)].map(async (file) => {
        if (await store.match(file)) return;
        const r = await fetch(file);
        if (r.ok) await store.put(file, r);
      }),
    );
  }

  /** Page and one recording. The addresses are noted to remove exactly these again. */
  async function download(dua: Dua, recitation = dua.recitations[0]) {
    if (!("caches" in window)) return;
    setOffline(dua.slug, "loading");
    try {
      await forgetFiles(dua.slug);
      const cache = await caches.open(CACHE);
      const page = localePath(duaPath(dua));
      const urls = [page, ...(recitation ? [recitation.smallUrl, timesKey(recitation.uuid)] : [])];
      await cache.put(MANIFEST + dua.slug, Response.json({ version: 2, urls } satisfies Manifest));
      await Promise.all([
        keepPage(cache, page),
        keepPage(cache, localePath("/saved")),
        ...(recitation
          ? [
              cache.add(recitation.smallUrl),
              startTimes(recitation.uuid).then((t) => cache.put(timesKey(recitation.uuid), Response.json(t))),
            ]
          : []),
      ]);
      setOffline(dua.slug, "ready");
    } catch {
      setOffline(dua.slug, "failed");
    }
  }

  async function forgetFiles(slug: string) {
    const cache = await caches.open(CACHE);
    const { urls } = await manifest(cache, slug);
    await Promise.all([...urls, MANIFEST + slug].map((url) => cache.delete(url)));
  }
  async function forget(slug: string) {
    if ("caches" in window) await forgetFiles(slug);
    offline.value = Object.fromEntries(Object.entries(offline.value).filter(([key]) => key !== slug));
  }

  /** What is complete on this device, after a reload */
  async function check() {
    if (!("caches" in window)) return;
    const cache = await caches.open(CACHE);
    for (const { slug } of saved.value) {
      if (offline.value[slug] === "loading") continue;
      const { version, urls } = await manifest(cache, slug);
      const hits = await Promise.all(urls.map((url) => cache.match(url, { ignoreVary: true })));
      setOffline(slug, version === 2 && hits.every(Boolean) ? "ready" : "failed");
    }
  }

  function add(dua: Dua) {
    if (isSaved(dua.slug)) return;
    saved.value = [...saved.value, { slug: dua.slug, title: dua.title, type: dua.type, image_url: null }];
    store();
    void download(dua);
  }
  function remove(slug: string) {
    saved.value = saved.value.filter((d) => d.slug !== slug);
    store();
    void forget(slug);
  }
  /** Start times of a saved recording, when there is no connection */
  const savedTimes = async (uuid: string): Promise<Record<number, number> | undefined> =>
    "caches" in window ? (await caches.match(timesKey(uuid)))?.json() : undefined;

  return { savedTimes, saved, loaded, offline, load, isSaved, add, remove, download, check };
}
