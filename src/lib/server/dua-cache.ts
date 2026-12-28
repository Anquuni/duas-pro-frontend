import type { Cookies } from "@sveltejs/kit";
import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Short-lived in-memory cache for the `duas/:slug` edge function, per warm
 * server instance. Dua content changes rarely, and skipping the edge function
 * saves a round trip on every guest page view.
 *
 * Signed-in users bypass it: editors must see their own changes immediately.
 */
const TTL_MS = 5 * 60 * 1000;
const MAX_ENTRIES = 300;

type Entry = { at: number; data: unknown };
const cache = new Map<string, Entry>();

/** Supabase stores its auth session in `sb-…` cookies. */
export function hasAuthCookie(cookies: Cookies): boolean {
  return cookies.getAll().some((c) => c.name.startsWith("sb-"));
}

/**
 * Returns the raw `data` of the edge function response (never mutate it: it may
 * be shared between requests), or `null` if the dua does not exist.
 */
export async function fetchDua(
  supabase: SupabaseClient,
  slug: string,
  languages: string[],
  useCache: boolean,
): Promise<unknown | null> {
  const key = `${slug}?${languages.join(",")}`;
  const hit = useCache ? cache.get(key) : undefined;
  if (hit && Date.now() - hit.at < TTL_MS) return hit.data;

  const { data: response, error } = await supabase.functions.invoke(`duas/${slug}?languages=${languages}`);
  if (error || !response?.data) return null;

  // Fresh data from a signed-in request refreshes the entry for guests too.
  cache.delete(key);
  if (cache.size >= MAX_ENTRIES) cache.delete(cache.keys().next().value!);
  cache.set(key, { at: Date.now(), data: response.data });
  return response.data;
}
