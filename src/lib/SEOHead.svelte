<script>
  import { page } from "$app/state";
  import { PUBLIC_BASE_URL } from "$env/static/public";

  export const SeoSchemaType = {
    ORGANIZATION: "organization",
    WEBPAGE: "webpage"
  };

  let {
    title,
    description,
    type, // andere Option ist: Organization mit duas.pro als Title und logo als image
  } = $props();

  const domain = new URL(page.url).hostname;
  const schemaType = $derived(type === SeoSchemaType.ORGANIZATION ? "Organization" : "WebPage");
  const imageKey = $derived(type === SeoSchemaType.ORGANIZATION ? "logo" : "image");
  const currentUrl = PUBLIC_BASE_URL + page.url.pathname.toString();
  // Absolute PNG: social previews (WhatsApp, Facebook, X) ignore SVG and data URLs.
  const image = `${PUBLIC_BASE_URL}/og.png`;
  const jsonLd = $derived(
    JSON.stringify({
      "@context": "https://schema.org",
      "@type": schemaType,
      name: `${title} | ${domain}`,
      url: currentUrl,
      [imageKey]: image,
    }).replace(/</g, "\\u003c"),
  );
</script>

<svelte:head>
  <title>{title} | {domain}</title>
  <meta name="description" content={description} />
  <meta property="og_site_name" content={domain} />
  <meta property="og:url" content="{currentUrl}" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={image} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta property="twitter:domain" content={domain} />
  <meta property="twitter:url" content="{currentUrl}" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={image} />
  <!-- eslint-disable-next-line svelte/no-at-html-tags -- JSON.stringify + escaped "<" keeps titles from breaking out of the script tag -->
  {@html `<script type="application/ld+json">${jsonLd}</` + `script>`}
</svelte:head>
