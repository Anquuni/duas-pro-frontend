<script lang="ts">
  import { page } from "$app/state";
  import SeoHead from "$lib/SEOHead.svelte";
  import { Button } from "$lib/components/ui/button/index.js";
  import { settingsStore } from "$lib/settings/settings.store";
</script>

<SeoHead title="404 - Page Not Found" description="" type="organization" />

<div class="mt-[-60px] flex min-h-screen flex-col items-center justify-center text-center">
  <h1 class="text-[10rem] font-extrabold leading-none text-primary">{page.status}</h1>
  <p class="mt-4 text-2xl font-semibold text-gray-800">
    {page.status === 404 ? "Die Seite konnte nicht gefunden werden." : "Ein unerwarteter Fehler ist aufgetreten."}
  </p>
  <p class="mt-2 text-gray-600">{page.error?.message}</p>
  <Button href="/{$settingsStore.systemLanguage}" class="mt-4 p-6">Zur Startseite</Button>
</div>
