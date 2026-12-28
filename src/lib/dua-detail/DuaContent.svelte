<script lang="ts">
  import { Button } from "$lib/components/ui/button";
  import { settingsStore } from "$lib/settings/settings.store";
  import { t, tHtml } from "$lib/translations/i18n";
  import { bookmarksStore, toggleBookmark } from "$lib/bookmarks/bookmarks.store";
  import CreateSessionDialog from "$lib/live-reading/CreateSessionDialog.svelte";
  import { Bookmark, Share2, Pencil, Save, X } from "@lucide/svelte";
  import { Input } from "$lib/components/ui/input";
  import { Textarea } from "$lib/components/ui/textarea/index.js";
  import Label from "$lib/components/ui/label/label.svelte";
  import { toast } from "svelte-sonner";
  import { page } from "$app/state";
  import { onMount } from "svelte";

  let { dua, user, supabase, editableLanguages = [], rooms = [] } = $props();

  let bookmarked = $derived($bookmarksStore.some((b) => b.slug === dua.slug));

  function canEdit(lang: string | undefined): boolean {
    if (!lang) return false;
    return editableLanguages.includes("*") || editableLanguages.includes(lang);
  }

  let sysLang = $derived($settingsStore.systemLanguage);
  // Titles are shown for arabic, transliteration and the system language.
  let titleLangs = $derived([...new Set(["ar", "translit", sysLang])]);
  // Description / SEO are shown for the system language.
  let descLang = $derived(sysLang);
  let canEditInfo = $derived(titleLangs.some((l) => canEdit(l)) || canEdit(descLang));

  // dua_infos row id per language (fetched for editors).
  let infoIds = $state<Record<string, number>>({});
  function infoIdFor(lang: string): number | undefined {
    return infoIds[lang];
  }

  async function loadInfoIds() {
    if (!supabase) return;
    const { data, error } = await supabase
      .from("dua_infos")
      .select("id, language_code, duas!inner(slug)")
      .eq("duas.slug", dua.slug);
    if (error) {
      console.error(error);
      return;
    }
    const map: Record<string, number> = {};
    for (const row of data ?? []) map[row.language_code] = row.id;
    infoIds = map;
  }

  onMount(() => {
    if (editableLanguages.length > 0) loadInfoIds();
  });

  // --- Editing --------------------------------------------------------------
  let editing = $state(false);
  let saving = $state(false);
  let edited = $state<Record<string, string>>({}); // `${lang}__${field}` overrides
  let drafts = $state<Record<string, string>>({});

  function titleDisplay(lang: string): string {
    return edited[`${lang}__title`] ?? dua.title[lang] ?? "";
  }
  function descDisplay(lang: string): string {
    return edited[`${lang}__description`] ?? dua.description[lang] ?? "";
  }
  function seoDisplay(lang: string): string {
    return edited[`${lang}__seo_description`] ?? dua.seo_description?.[lang] ?? "";
  }

  function startEdit() {
    const d: Record<string, string> = {};
    for (const l of titleLangs) if (canEdit(l)) d[`${l}__title`] = titleDisplay(l);
    if (canEdit(descLang)) {
      d[`${descLang}__description`] = descDisplay(descLang);
      d[`${descLang}__seo_description`] = seoDisplay(descLang);
    }
    drafts = d;
    editing = true;
  }

  function cancelEdit() {
    editing = false;
  }

  async function saveInfos() {
    if (!supabase) return;
    saving = true;
    let changed = 0;
    let failed = 0;

    // eslint-disable-next-line svelte/prefer-svelte-reactivity -- local temporary, not state
    const langs = new Set<string>();
    for (const key of Object.keys(drafts)) langs.add(key.split("__")[0]);

    for (const lang of langs) {
      const id = infoIdFor(lang);
      if (id == null) {
        failed++;
        continue;
      }
      const upd: Record<string, string> = {};
      for (const field of ["title", "description", "seo_description"] as const) {
        const key = `${lang}__${field}`;
        if (!(key in drafts)) continue;
        const cur =
          field === "title" ? titleDisplay(lang) : field === "description" ? descDisplay(lang) : seoDisplay(lang);
        if (drafts[key] !== cur) upd[field] = drafts[key];
      }
      if (Object.keys(upd).length === 0) continue;

      const { data, error } = await supabase.from("dua_infos").update(upd).eq("id", id).select("id");
      if (error || !data || data.length === 0) {
        console.error(error);
        failed++;
        continue;
      }
      for (const f of Object.keys(upd)) edited[`${lang}__${f}`] = upd[f];
      changed++;
    }

    saving = false;
    if (failed > 0) {
      toast.error(
        changed > 0
          ? "Einige Änderungen konnten nicht gespeichert werden (fehlende Berechtigung)."
          : "Speichern fehlgeschlagen – keine Berechtigung für diese Sprache.",
      );
      if (changed > 0) editing = false;
    } else if (changed > 0) {
      toast.success("Gespeichert.");
      editing = false;
    } else {
      toast("Keine Änderungen.");
      editing = false;
    }
  }

  async function share() {
    const url = page.url.toString();
    const shareData: ShareData = { url, title: "duas.pro" };
    if (navigator.canShare && navigator.canShare(shareData)) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(url);
    }
  }
</script>

<div class="mb-6 text-center">
  {#if editing}
    <div class="mx-auto flex max-w-xl flex-col gap-3 text-left">
      {#if canEdit("ar")}
        <div>
          <Label class="text-sm font-medium">Titel (Arabisch)</Label>
          <Input dir="rtl" class="arabic-font" bind:value={drafts["ar__title"]} />
        </div>
      {/if}
      {#if canEdit("translit")}
        <div>
          <Label class="text-sm font-medium">Titel (Transliteration)</Label>
          <Input bind:value={drafts["translit__title"]} />
        </div>
      {/if}
      {#if sysLang !== "ar" && canEdit(sysLang)}
        <div>
          <Label class="text-sm font-medium">Titel ({sysLang})</Label>
          <Input bind:value={drafts[`${sysLang}__title`]} />
        </div>
      {/if}
      {#if canEdit(descLang)}
        <div>
          <Label class="text-sm font-medium">Beschreibung ({descLang})</Label>
          <Textarea rows={3} bind:value={drafts[`${descLang}__description`]} />
        </div>
        <div>
          <Label class="text-sm font-medium">SEO-Beschreibung ({descLang})</Label>
          <Textarea rows={2} bind:value={drafts[`${descLang}__seo_description`]} />
        </div>
      {/if}
    </div>
  {:else}
    <h2 class="arabic-font mb-2 text-4xl font-bold">{titleDisplay("ar")}</h2>
    <h1 class="mb-2 text-4xl">{titleDisplay("translit")}</h1>
    {#if sysLang !== "ar"}
      <h2 class="mb-4 text-xl">{titleDisplay(sysLang)}</h2>
    {/if}
  {/if}

  {#if dua.collections.length > 0}
    <div class="mb-4 mt-4 flex flex-wrap justify-center gap-2">
      {#each dua.collections as collection}
        {#if collection.type === "book"}
          <a
            href="/{$settingsStore.systemLanguage}/{collection.slug}"
            class="rounded-full bg-primary/90 px-2 py-0.5 text-xs font-medium text-white transition-colors hover:bg-primary/20 hover:text-black">
            {collection.title[$settingsStore.systemLanguage]}
          </a>
        {/if}
        <!-- <Badge variant="outline">{tag}</Badge> -->
      {/each}
    </div>
  {/if}

  <div class="mb-4">
    {#if dua.narrator}
      <p class="text-sm text-neutral-600 dark:text-neutral-100">
        <!-- eslint-disable-next-line svelte/no-at-html-tags -- markup comes from our translation strings, values are escaped by $tHtml -->
        {@html $tHtml("dua.by", { narrator: $t("narrator." + dua.narrator) })}
      </p>
    {/if}
  </div>

  {#if !editing}
    <p class="mx-2 mb-4 text-neutral-600 dark:text-neutral-100 sm:mx-8 md:mx-32 lg:mx-64">
      {descDisplay(sysLang)}
    </p>
  {/if}

  <div class="flex flex-wrap items-center justify-center gap-2">
    <Button variant="outline" size="icon" onclick={share} aria-label="Teilen">
      <Share2 size={20} />
    </Button>
    <Button
      variant="outline"
      size="icon"
      onclick={() => {
        const audioUrls = dua.recitations.flatMap(
          (r: { audio_low_quality_url?: string; audio_high_quality_url?: string }) =>
            [r.audio_low_quality_url, r.audio_high_quality_url].filter((u): u is string => !!u),
        );
        toggleBookmark({ slug: dua.slug, title: dua.title, image_url: dua.image_url }, audioUrls);
      }}>
      <Bookmark size={20} class={bookmarked ? "fill-current" : ""} />
    </Button>
    {#if user}
      <CreateSessionDialog {dua} {rooms} />
    {/if}
    {#if canEditInfo}
      {#if editing}
        <Button variant="outline" size="icon" disabled={saving} onclick={saveInfos} aria-label="Speichern">
          <Save size={20} />
        </Button>
        <Button variant="outline" size="icon" disabled={saving} onclick={cancelEdit} aria-label="Abbrechen">
          <X size={20} />
        </Button>
      {:else}
        <Button variant="outline" size="icon" onclick={startEdit} aria-label="Titel/Beschreibung bearbeiten">
          <Pencil size={20} />
        </Button>
      {/if}
    {/if}
  </div>
</div>
