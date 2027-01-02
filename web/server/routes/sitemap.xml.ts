import { COLLECTIONS } from "../../app/utils/collections";

const PAGES = ["", "duas", "ziyarat", "sahifa-sajjadia", "collections", "live", "how-it-works", "about"];
const LOCALES = ["de"]; // those in nuxt.config.ts

/** Ziyarat are listed under /duas/, their canonical address */
export default defineEventHandler(async (event) => {
  const { siteUrl, supabaseUrl, supabaseAnonKey } = useRuntimeConfig().public;
  const duas = await $fetch<{ slug: string }[]>(`${supabaseUrl}/rest/v1/duas`, {
    headers: { apikey: supabaseAnonKey },
    query: { select: "slug", order: "slug" },
  });
  const paths = [
    ...PAGES,
    ...COLLECTIONS.map((c) => `collections/${c.slug}`),
    ...duas.map((d) => `duas/${encodeURIComponent(d.slug)}`),
  ];
  const address = (locale: string, path: string) => `${siteUrl}/${locale}${path && `/${path}`}`;
  const urls = paths.flatMap((path) => {
    const alternates = LOCALES.map(
      (l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${address(l, path)}"/>`,
    ).join("");
    return LOCALES.map((l) => `<url><loc>${address(l, path)}</loc>${alternates}</url>`);
  });
  setHeader(event, "Content-Type", "application/xml; charset=utf-8");
  setHeader(event, "Cache-Control", "public, max-age=3600");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
});
