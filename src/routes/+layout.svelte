<script lang="ts">
  import { Toaster } from "$lib/components/ui/sonner";
  import Header from "$lib/header/Header.svelte";
  import { languages, nonTranslitLanguages, settingsStore } from "$lib/settings/settings.store";
  import "../app.css";
  import Footer from "./Footer.svelte";
  import { PUBLIC_BASE_URL, PUBLIC_ENVIRONMENT } from "$env/static/public";
  import { page } from "$app/state";
  import { invalidate } from "$app/navigation";
  import { onMount, untrack } from "svelte";
  import { duaStore } from "$lib/dua-detail/dua.store";

  let { data, children } = $props();
  let { session, user, supabase } = $derived(data);

  // The URL decides the language. Set it before anything renders, on the server
  // too: otherwise every page is server-rendered (and indexed) in English.
  // Safe with the shared store because a server render is synchronous.
  function applyUrlLanguage(lang: string | undefined) {
    const systemLanguage = nonTranslitLanguages.some((l) => l.value === lang) ? lang! : "en";
    settingsStore.update((s) => (s.systemLanguage === systemLanguage ? s : { ...s, systemLanguage }));
  }
  untrack(() => applyUrlLanguage(page.params.lang));
  $effect.pre(() => applyUrlLanguage(page.params.lang));

  // Without tracking parameters, live-reading codes, verse etc.; only list pages keep their number.
  // Ziyarat are reachable under /duas/ as well, which is the address in the sitemap.
  const canonicalUrl = $derived.by(() => {
    const path = page.url.pathname.replace(/^(\/[a-z]{2})\/ziyarat\/(?=.)/, "$1/duas/");
    const pageNumber = Number(page.url.searchParams.get("page"));
    return PUBLIC_BASE_URL + path + (pageNumber > 1 ? `?page=${pageNumber}` : "");
  });

  const currentLanguage = $derived(
    languages.find((lang) => lang.value === $settingsStore.systemLanguage) || { rtl: false },
  );

  onMount(() => {
    const { data } = supabase.auth.onAuthStateChange((_, newSession) => {
      if (newSession?.expires_at !== session?.expires_at) {
        invalidate("supabase:auth");
      }
    });
    return () => data.subscription.unsubscribe();
  });
</script>

<svelte:head>
  <link rel="canonical" href={canonicalUrl} />
  {#if PUBLIC_ENVIRONMENT === "prod"}
    <!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-RD59M3PRTP"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag() {
        dataLayer.push(arguments);
      }
      gtag("js", new Date());
      gtag("config", "G-RD59M3PRTP");
    </script>
  {/if}
</svelte:head>

<Toaster />

<div class="flex min-h-screen flex-col">
  <Header {user} />
  <div class="flex flex-1 flex-col ${currentLanguage.rtl ? 'rtl' : ''}">
    <main class="flex-1">
      {@render children?.()}
    </main>
    {#if $duaStore.currentView !== "presentation"}
      <Footer />
    {/if}
  </div>
</div>
