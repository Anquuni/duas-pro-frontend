export default defineEventHandler((event) => {
  const { siteUrl } = useRuntimeConfig().public;
  setHeader(event, "Content-Type", "text/plain; charset=utf-8");
  return `User-agent: *\nDisallow: /*/admin\nDisallow: /*/auth/\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
});
