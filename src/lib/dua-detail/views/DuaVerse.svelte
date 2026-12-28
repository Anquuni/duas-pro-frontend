<!-- TODO: Add buttons for each verse:
        - Play beginning with the selected verse
        - Share
        - Bookmark
        - Copy arabic text of verse
        - Copy link to the specific verse
     -->
<script lang="ts">
  import { Card, CardContent } from "$lib/components/ui/card";
  import { duaStore } from "$lib/dua-detail/dua.store";
  import { liveReadingStore } from "$lib/live-reading/live-reading.store";
  import { showNoHostToast } from "$lib/live-reading/live-reading.utils";
  import { settingsStore } from "$lib/settings/settings.store";
  import { BookOpen, Redo, Pencil, Save, X } from "@lucide/svelte";
  import { toast } from "svelte-sonner";
  import ReportLineErrrorSheet from "$lib/dua-detail/ReportLineErrrorSheet.svelte";

  let {
    duaSlug,
    line,
    index,
    currentVerseIndex,
    user,
    supabase,
    canEdit = () => false,
    textIdFor = () => undefined,
  } = $props();

  let isInstruction = $derived(line.type === "INSTRUCTION");

  const rtlLangs = new Set(["ar", "fa", "ur"]);
  function dir(lang: string | undefined): "rtl" | undefined {
    return lang && rtlLangs.has(lang) ? "rtl" : undefined;
  }

  // --- Inline editing state (per verse) -------------------------------------
  // Saved overrides so the read-only view reflects edits without relying on
  // deep reactivity of the loaded `line` prop.
  let edited = $state<Record<string, string>>({});
  // Working copies bound to the textareas while editing.
  let drafts = $state<Record<string, string>>({});
  let editing = $state(false);
  let saving = $state(false);

  function display(lang: string): string {
    return edited[lang] ?? line[lang] ?? "";
  }

  // Languages actually shown for this verse, given the current settings.
  let shownLangs = $derived.by(() => {
    const s = $settingsStore;
    if (isInstruction) {
      const langs = s.systemLanguage === "ar" ? ["ar"] : [s.systemLanguage];
      if (s.secondTranslationLanguage) langs.push(s.secondTranslationLanguage);
      return langs;
    }
    const langs = ["ar"];
    if (s.showTranslit) langs.push("translit");
    if (s.systemLanguage !== "ar") langs.push(s.systemLanguage);
    if (s.secondTranslationLanguage) langs.push(s.secondTranslationLanguage);
    return langs;
  });

  // Of the shown languages, those the user may edit and that map to a row id.
  let editableShownLangs = $derived(shownLangs.filter((l) => canEdit(l) && textIdFor(line.line_number, l) != null));

  // Whether the current user may edit at least one shown language of this verse.
  let canEditThisVerse = $derived(shownLangs.some((l) => canEdit(l)));

  function startEdit() {
    const seeded: Record<string, string> = {};
    for (const l of editableShownLangs) seeded[l] = display(l);
    drafts = seeded;
    editing = true;
  }

  function cancelEdit() {
    editing = false;
  }

  async function saveVerse() {
    if (!supabase) return;
    saving = true;
    let changed = 0;
    let failed = 0;
    for (const lang of editableShownLangs) {
      const id = textIdFor(line.line_number, lang);
      const newText = drafts[lang] ?? "";
      if (id == null || newText === display(lang)) continue;
      const { data, error } = await supabase.from("dua_line_texts").update({ text: newText }).eq("id", id).select("id");
      if (error) {
        console.error(error);
        failed++;
        continue;
      }
      if (!data || data.length === 0) {
        // RLS blocked the update (no permission for this language).
        failed++;
        continue;
      }
      edited[lang] = newText;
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
</script>

{#snippet textField(lang: string, cls: string, lower: boolean)}
  {#if editing && canEdit(lang) && textIdFor(line.line_number, lang) != null}
    <textarea
      class="{cls} w-full resize-y rounded border border-primary/40 bg-transparent p-2 text-center focus:outline-none focus:ring-2 focus:ring-primary/50"
      dir={dir(lang)}
      rows="2"
      bind:value={drafts[lang]}></textarea>
  {:else}
    <p class={cls} dir={dir(lang)}>
      {lower ? display(lang)?.toLowerCase() : display(lang)}
    </p>
  {/if}
{/snippet}

<div class="verse-span flex justify-center" id="verse-{index}">
  <Card
    class="mb-4 w-full border-0 ring-1 ring-white/5 transition-colors duration-300 ease-in-out {index ===
    currentVerseIndex
      ? 'bg-gradient-to-b from-secondary/80 to-secondary/50 dark:bg-gray-800'
      : ''} {isInstruction ? 'border-l-4 border-tertiary' : ''}">
    <CardContent class="p-2">
      <div class="text-center">
        <div class="mb-1 flex items-center justify-center space-x-2">
          <span
            class="inline-flex items-center rounded-full px-2 py-1 text-xs font-semibold {isInstruction
              ? 'bg-tertiary/10 text-tertiary dark:bg-tertiary/20 dark:text-tertiary-foreground'
              : 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300'}">
            {#if isInstruction}
              <BookOpen class="mx-1 h-3 w-3" />
            {/if}
            {index + 1}
          </span>

          <button
            aria-label="Jump to {index + 1}. verse"
            class="text-neutral-600 hover:text-primary dark:text-neutral-200"
            onclick={() => {
              if ($liveReadingStore.inLiveReadingRoom && !$liveReadingStore.isHost) {
                showNoHostToast();
              } else {
                duaStore.update((state) => ({ ...state, currentVerse: index }));
              }
            }}>
            <Redo class="h-4 w-4" />
          </button>

          {#if canEditThisVerse}
            {#if editing}
              <button
                aria-label="Speichern"
                title="Speichern"
                disabled={saving}
                class="text-primary hover:opacity-80 disabled:opacity-50"
                onclick={saveVerse}>
                <Save class="h-4 w-4" />
              </button>
              <button
                aria-label="Abbrechen"
                title="Abbrechen"
                disabled={saving}
                class="text-red-600 hover:opacity-80 disabled:opacity-50 dark:text-red-400"
                onclick={cancelEdit}>
                <X class="h-4 w-4" />
              </button>
            {:else}
              <button
                aria-label="Bearbeiten"
                title="Bearbeiten"
                class="text-neutral-600 hover:text-primary dark:text-neutral-200"
                onclick={startEdit}>
                <Pencil class="h-4 w-4" />
              </button>
            {/if}
          {/if}

          <!-- <ReportLineErrrorSheet {duaSlug} {line} lineNumber={index + 1} {user} /> -->
        </div>
        <div class="space-y-2 {isInstruction ? 'text-tertiary-800 dark:text-tertiary-200' : ''}">
          {#if isInstruction}
            {#if $settingsStore.systemLanguage === "ar"}
              {@render textField("ar", "primary-dua-font-size arabic-font italic", false)}
            {:else}
              {@render textField($settingsStore.systemLanguage, "tertiary-dua-font-size italic", false)}
              {#if $settingsStore.secondTranslationLanguage}
                {@render textField(
                  $settingsStore.secondTranslationLanguage,
                  "second-translation-dua-font-size italic",
                  false,
                )}
              {/if}
            {/if}
          {:else}
            {@render textField("ar", "primary-dua-font-size arabic-font", false)}
            {#if $settingsStore.showTranslit}
              {@render textField("translit", "secondary-dua-font-size", true)}
            {/if}
            {#if $settingsStore.systemLanguage !== "ar"}
              {@render textField($settingsStore.systemLanguage, "tertiary-dua-font-size", false)}
            {/if}
            {#if $settingsStore.secondTranslationLanguage}
              {@render textField($settingsStore.secondTranslationLanguage, "second-translation-dua-font-size", false)}
            {/if}
          {/if}
        </div>
      </div>
    </CardContent>
  </Card>
</div>
