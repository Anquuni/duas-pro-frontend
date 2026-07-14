<script lang="ts">
  import { settingsStore } from "$lib/settings/settings.store";
  import DuaVerse from "./DuaVerse.svelte";
  import { toast } from "svelte-sonner";
  import { onMount } from "svelte";

  let { duaSlug, lines, currentVerseIndex, user, supabase, editableLanguages = [] } = $props();

  let canEditAnything = $derived(editableLanguages.length > 0);

  function canEdit(lang: string | undefined): boolean {
    if (!lang) return false;
    return editableLanguages.includes("*") || editableLanguages.includes(lang);
  }

  // Maps `${line_number}__${language_code}` -> dua_line_texts.id
  let textIds = $state<Record<string, number>>({});

  function textIdFor(lineNumber: number, lang: string): number | undefined {
    return textIds[`${lineNumber}__${lang}`];
  }

  async function loadTextIds() {
    if (!supabase) return;
    const { data, error } = await supabase
      .from("dua_line_texts")
      .select("id, language_code, dua_lines!inner(line_number, duas!inner(slug))")
      .eq("dua_lines.duas.slug", duaSlug);
    if (error) {
      console.error(error);
      toast.error("Bearbeitung konnte nicht geladen werden.");
      return;
    }
    const map: Record<string, number> = {};
    for (const row of data ?? []) {
      const lineNumber = row.dua_lines?.line_number;
      if (lineNumber != null) {
        map[`${lineNumber}__${row.language_code}`] = row.id;
      }
    }
    textIds = map;
  }

  onMount(() => {
    if (canEditAnything) loadTextIds();
  });
</script>

{#each lines as line, index}
    {#if lines[index]["section_title_" + $settingsStore.systemLanguage] && (index === 0 || lines[index - 1]["section_title_" + $settingsStore.systemLanguage] !== lines[index]["section_title_" + $settingsStore.systemLanguage])}
  <span
    class="rounded-lg px-4 py-2 text-center text-sm font-semibold tracking-wide
           bg-gray-100 text-gray-700
           dark:bg-muted dark:text-muted-foreground"
  >
    {lines[index]["section_title_" + $settingsStore.systemLanguage]}
  </span>
{/if}
  <DuaVerse {duaSlug} {line} {index} {currentVerseIndex} {user} {supabase} {canEdit} {textIdFor} />
{/each}
