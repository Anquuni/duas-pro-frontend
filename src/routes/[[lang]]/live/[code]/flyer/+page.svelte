<script lang="ts">
  import { Button } from "$lib/components/ui/button";
  import { settingsStore } from "$lib/settings/settings.store";
  import { t } from "$lib/translations/i18n";
  import { PUBLIC_BASE_URL } from "$env/static/public";
  import SvgQR from "@svelte-put/qr/svg/QR.svelte";
  import logo from "$lib/assets/duas-pro-logo.png";
  import { Printer, ArrowLeft } from "@lucide/svelte";
  import { goto } from "$app/navigation";

  let { data } = $props();

  const sysLang = $derived($settingsStore.systemLanguage);
  const landingUrl = $derived(`${PUBLIC_BASE_URL}/${sysLang}/live/${data.code}`);
  const landingUrlDisplay = $derived(landingUrl.replace(/^https?:\/\//, ""));
  const duaTitle = $derived(
    data.room.dua_title["translit"] ?? data.room.dua_title[sysLang] ?? data.room.dua_slug,
  );

  function print() {
    window.print();
  }
</script>

<!-- Screen toolbar (hidden when printing) -->
<div class="no-print container mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
  <Button variant="ghost" size="sm" onclick={() => goto(`/${sysLang}/profile`)}>
    <ArrowLeft size={16} class="mr-1.5" />
    {$t("live-reading.flyer.back")}
  </Button>
  <Button size="sm" onclick={print}>
    <Printer size={16} class="mr-1.5" />
    {$t("live-reading.flyer.print")}
  </Button>
</div>

<!-- The printable flyer -->
<div class="flyer-print mx-auto my-6 max-w-[210mm] px-4">
  <div class="flyer-sheet mx-auto flex flex-col items-center rounded-2xl border bg-white p-10 text-center text-neutral-900 shadow-sm">
    <p class="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
      {$t("live-reading.flyer.eyebrow")}
    </p>
    <h1 class="mt-2 text-3xl font-bold">{data.room.name}</h1>
    <p class="mt-3 max-w-md text-lg text-neutral-600">
      {$t("live-reading.flyer.headline")}
    </p>

    <div class="my-8 rounded-2xl border-4 border-neutral-900 p-4">
      <SvgQR data={landingUrl} {logo} width={260} height={260} />
    </div>

    <p class="text-sm text-neutral-500">{$t("live-reading.flyer.code-label")}</p>
    <p class="font-mono text-4xl font-bold tracking-[0.3em]">{data.code}</p>

    <ol class="mt-8 max-w-md space-y-2 text-left text-base text-neutral-700">
      <li>1. {$t("live-reading.flyer.step-1")}</li>
      <li>2. {$t("live-reading.flyer.step-2")}</li>
      <li>3. {$t("live-reading.flyer.step-3")}</li>
    </ol>

    <p class="mt-6 text-sm text-neutral-500">
      {$t("live-reading.flyer.or-visit")}
      <span class="font-semibold text-neutral-800">{landingUrlDisplay}</span>
    </p>

    <div class="mt-8 flex items-center gap-2 text-sm text-neutral-400">
      <img src={logo} alt="duas.pro" class="h-6 w-6 rounded" />
      <span>duas.pro</span>
    </div>
  </div>
</div>

<style>
  /* The flyer sheet always renders on white, even in dark mode, so it prints clean. */
  .flyer-sheet {
    width: 100%;
  }

  @media print {
    :global(body) {
      background: #fff !important;
    }
    /* Hide the whole app shell (header, footer, toolbar) … */
    :global(body > *) {
      visibility: hidden !important;
    }
    .no-print {
      display: none !important;
    }
    /* … then reveal only the flyer subtree. */
    .flyer-print,
    .flyer-print :global(*) {
      visibility: visible !important;
    }
    .flyer-print {
      position: absolute;
      inset: 0;
      margin: 0 auto;
      max-width: none;
      padding: 0;
    }
    .flyer-sheet {
      border: none !important;
      box-shadow: none !important;
    }
    @page {
      size: A4;
      margin: 15mm;
    }
  }
</style>
