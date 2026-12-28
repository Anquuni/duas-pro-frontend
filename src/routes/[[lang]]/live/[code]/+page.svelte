<script lang="ts">
  import { onMount } from "svelte";
  import { goto } from "$app/navigation";
  import { Button } from "$lib/components/ui/button";
  import { settingsStore } from "$lib/settings/settings.store";
  import { t, tHtml } from "$lib/translations/i18n";
  import { observeLiveReadingRoom } from "$lib/live-reading/live-reading.utils";
  import LiveReadingFaq from "$lib/live-reading/LiveReadingFaq.svelte";
  import SeoHead from "$lib/SEOHead.svelte";
  import { Users, ArrowRight, BookOpen } from "@lucide/svelte";

  let { data } = $props();

  let isHostOnline = $state(false);
  let participantsNumber = $state(0);
  let currentVerse = $state<number | null>(null);

  const sysLang = $derived($settingsStore.systemLanguage);
  const duaTitle = $derived(
    data.room.dua_title["translit"] ?? data.room.dua_title[sysLang] ?? data.room.dua_slug,
  );
  // Pass the current verse (1-based) so the joiner lands where the reading is, not at
  // verse 1. The dua page reads `?verse` on mount. currentVerse is 0-based here.
  const joinUrl = $derived(
    `/${sysLang}/duas/${data.room.dua_slug}?code=${data.code}` +
      (currentVerse !== null ? `&verse=${currentVerse + 1}` : ""),
  );

  function join() {
    goto(joinUrl);
  }

  onMount(() => {
    const stop = observeLiveReadingRoom(data.code, (state) => {
      isHostOnline = state.isHostOnline;
      participantsNumber = state.participantsNumber;
      currentVerse = state.currentVerse;
    });
    return stop;
  });
</script>

<SeoHead
  title={`${data.room.name} – ${$t("live-reading.title")}`}
  description={$t("live-reading.landing.seo-description", { name: data.room.name })}
  type="webpage" />

<div class="container mx-auto max-w-xl px-4 py-8">
  <!-- Room header -->
  <div class="mb-6 text-center">
    <p class="text-sm text-muted-foreground">{$t("live-reading.landing.room-label")}</p>
    <h1 class="text-2xl font-bold">{data.room.name}</h1>
    <p class="mt-1 font-mono text-lg font-bold tracking-widest text-muted-foreground">
      {data.code}
    </p>
  </div>

  <!-- Status card -->
  {#if isHostOnline}
    <div class="rounded-xl border border-red-500/30 bg-red-500/5 p-6 text-center">
      <div class="mb-2 flex items-center justify-center gap-2">
        <span class="h-2.5 w-2.5 animate-pulse rounded-full bg-red-500"></span>
        <span class="font-semibold text-red-500">{$t("live-reading.landing.live-now")}</span>
      </div>

      <p class="text-sm text-muted-foreground">{$t("live-reading.landing.currently-reading")}</p>
      <div class="my-1 flex items-center justify-center gap-2 text-xl font-semibold">
        <BookOpen size={18} class="text-muted-foreground" />
        <span>{duaTitle}</span>
      </div>

      <div class="mb-5 mt-3 flex items-center justify-center gap-4 text-sm text-muted-foreground">
        {#if currentVerse !== null}
          <span>{$t("live-reading.landing.at-verse", { verse: currentVerse + 1 })}</span>
        {/if}
        <span class="flex items-center gap-1.5">
          <Users size={14} />
          <!-- eslint-disable-next-line svelte/no-at-html-tags -- markup comes from our translation strings, values are escaped by $tHtml -->
          {@html $tHtml("live-reading.participants", { count: participantsNumber })}
        </span>
      </div>

      <Button size="lg" class="w-full" onclick={join}>
        {$t("live-reading.landing.join-now")}
        <ArrowRight size={18} class="ml-1.5" />
      </Button>
    </div>
  {:else}
    <div class="rounded-xl border bg-muted/40 p-6 text-center">
      <div class="mb-2 flex items-center justify-center gap-2">
        <span class="h-2.5 w-2.5 rounded-full bg-muted-foreground/40"></span>
        <span class="font-semibold text-muted-foreground">{$t("live-reading.landing.not-live")}</span>
      </div>
      <p class="text-sm leading-relaxed text-muted-foreground">
        {$t("live-reading.landing.not-live-description")}
      </p>
    </div>
  {/if}

  <!-- FAQ -->
  <div class="mt-10">
    <LiveReadingFaq />
  </div>
</div>
