import { COLLECTIONS } from "../../app/utils/collections";

/** Addresses without a language ("/duas/dua-kumayl") go to the visitor's, like on the old site. */
const LOCALES = ["de"]; // those in nuxt.config.ts
const LANGUAGES = ["de", "en", "ar", "fa", "tr", "ur"]; // all that have addresses on the old site
const COLLECTION_SLUGS = new Set(COLLECTIONS.map((c) => c.slug));

export default defineEventHandler((event) => {
  const url = getRequestURL(event);
  const [, first = "", section, slug] = url.pathname.split("/");
  // Files, build output, Nuxt's own routes
  if (/\.\w+$/.test(url.pathname) || first.startsWith("_") || first.startsWith(".")) return;
  if (LOCALES.includes(first)) {
    // The old site had other collections, one of them a book
    if (section === "collections" && slug === "sahifa-sajjadia") return sendRedirect(event, `/${first}/${slug}`, 301);
    if (section === "collections" && slug && !COLLECTION_SLUGS.has(slug))
      return sendRedirect(event, `/${first}/collections`, 302);
    return;
  }
  const wanted = (getHeader(event, "accept-language") ?? "")
    .split(",")
    .map((l) => l.split(";")[0]!.trim().split("-")[0]!)
    .find((l) => LOCALES.includes(l));
  // A language that is not translated yet keeps the page, in German
  const rest = LANGUAGES.includes(first) ? url.pathname.slice(first.length + 1) : url.pathname;
  setHeader(event, "Vary", "Accept-Language");
  // Temporary: depends on the visitor, and more languages will come
  return sendRedirect(event, `/${wanted ?? LOCALES[0]}${rest === "/" ? "" : rest}${url.search}`, 302);
});
