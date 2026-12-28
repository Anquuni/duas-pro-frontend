<script lang="ts">
  import { settingsStore } from "$lib/settings/settings.store";
  import DuaVerse from "./DuaVerse.svelte";
  import { toast } from "svelte-sonner";
  import { invalidateAll } from "$app/navigation";
  import { Plus, BookOpen, X } from "@lucide/svelte";

  let { duaSlug, lines, currentVerseIndex, user, supabase, editableLanguages = [] } = $props();

  let canEditAnything = $derived(editableLanguages.length > 0);
  let canInsert = $derived(editableLanguages.includes("*"));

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

  // (Re)load the id map whenever the lines change (e.g. after inserting a line),
  // but only for users who may edit.
  $effect(() => {
    // reference `lines` so the effect re-runs when the array is replaced
    void lines;
    if (canEditAnything) loadTextIds();
  });

  // --- Inserting new lines --------------------------------------------------
  let openGap = $state<number | null>(null); // the "after line number" whose chooser is open
  let inserting = $state(false);

  async function insertLine(after: number, type: "SUPPLICATION" | "INSTRUCTION") {
    if (inserting || !supabase) return;
    inserting = true;
    const { error } = await supabase.rpc("insert_dua_line", {
      p_dua_slug: duaSlug,
      p_after_line_number: after,
      p_type: type,
    });
    inserting = false;
    openGap = null;
    if (error) {
      console.error(error);
      toast.error("Zeile konnte nicht eingefügt werden.");
      return;
    }
    await invalidateAll();
    toast.success("Zeile eingefügt.");
  }
</script>

{#snippet insertZone(after: number)}
  {#if canInsert}
    <div class="my-1 flex items-center justify-center">
      {#if openGap === after}
        <div class="flex items-center gap-2">
          <button
            type="button"
            disabled={inserting}
            onclick={() => insertLine(after, "SUPPLICATION")}
            class="inline-flex items-center gap-1 rounded-lg bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-200 disabled:opacity-50 dark:bg-muted dark:text-muted-foreground">
            <Plus class="h-3 w-3" /> Vers
          </button>
          <button
            type="button"
            disabled={inserting}
            onclick={() => insertLine(after, "INSTRUCTION")}
            class="inline-flex items-center gap-1 rounded-lg bg-tertiary/10 px-3 py-1 text-xs font-medium text-tertiary hover:bg-tertiary/20 disabled:opacity-50 dark:bg-tertiary/20 dark:text-tertiary-foreground">
            <BookOpen class="h-3 w-3" /> Anweisung
          </button>
          <button
            type="button"
            aria-label="Abbrechen"
            disabled={inserting}
            onclick={() => (openGap = null)}
            class="text-neutral-500 hover:text-neutral-700 disabled:opacity-50 dark:hover:text-neutral-200">
            <X class="h-4 w-4" />
          </button>
        </div>
      {:else}
        <button
          type="button"
          aria-label="Zeile einfügen"
          title="Zeile einfügen"
          onclick={() => (openGap = after)}
          class="inline-flex h-6 w-6 items-center justify-center rounded-full border border-dashed border-neutral-300 text-neutral-400 opacity-60 transition hover:border-primary hover:text-primary hover:opacity-100 dark:border-neutral-600">
          <Plus class="h-4 w-4" />
        </button>
      {/if}
    </div>
  {/if}
{/snippet}

{@render insertZone(0)}

{#each lines as line, index (line.id ?? line.line_number)}
    {#if lines[index]["section_title_" + $settingsStore.systemLanguage] && (index === 0 || lines[index - 1]["section_title_" + $settingsStore.systemLanguage] !== lines[index]["section_title_" + $settingsStore.systemLanguage])}
  <span
    class="rounded-lg px-4 py-2 text-center text-sm font-semibold tracking-wide
           bg-gray-100 text-gray-700
           dark:bg-muted dark:text-muted-foreground"
  >
    {lines[index]["section_title_" + $settingsStore.systemLanguage]}
  </span>
{/if}
  <DuaVerse
    {duaSlug}
    {line}
    {index}
    {currentVerseIndex}
    {user}
    {supabase}
    {canEdit}
    {textIdFor} />
  {@render insertZone(line.line_number)}
{/each}
