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
  import { BookOpen, Redo } from "@lucide/svelte";
  import ReportLineErrrorSheet from "$lib/dua-detail/ReportLineErrrorSheet.svelte";

  let { duaSlug, line, index, currentVerseIndex, user } = $props();

  let isInstruction = line.type === "INSTRUCTION";

  const rtlLangs = new Set(["ar", "fa", "ur"]);
  function dir(lang: string | undefined): "rtl" | undefined {
    return lang && rtlLangs.has(lang) ? "rtl" : undefined;
  }
</script>

<div class="verse-span flex justify-center" id="verse-{index}">
  <Card
    class="w-full mb-4 border-0 ring-1 ring-white/5 transition-colors duration-300 ease-in-out {index === currentVerseIndex
      ? 'bg-gradient-to-b from-secondary/80 to-secondary/50 dark:bg-gray-800'
      : ''} {isInstruction ? 'border-l-4 border-tertiary' : ''}"
  >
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

          <button aria-label="Jump to {index + 1}. verse"
            class="hover:text-primary text-neutral-600 dark:text-neutral-200"
            onclick={() => {
              if ($liveReadingStore.inLiveReadingRoom && !$liveReadingStore.isHost) {
                showNoHostToast();
              } else {
                duaStore.update((state) => ({ ...state, currentVerse: index }));
              }
            }}>
            <Redo class="h-4 w-4" />
          </button>

          <!-- <ReportLineErrrorSheet {duaSlug} {line} lineNumber={index + 1} {user} /> -->
        </div>
        <div class="space-y-2 {isInstruction ? 'text-tertiary-800 dark:text-tertiary-200' : ''}">
          {#if isInstruction}
            {#if $settingsStore.systemLanguage === "ar"}
              <p class="primary-dua-font-size arabic-font italic" dir="rtl">
                {line["ar"]}
              </p>
            {:else}
              <p class="tertiary-dua-font-size italic" dir={dir($settingsStore.systemLanguage)}>
                {line[$settingsStore.systemLanguage]}
              </p>
              {#if $settingsStore.secondTranslationLanguage}
                <p class="second-translation-dua-font-size italic" dir={dir($settingsStore.secondTranslationLanguage)}>
                  {line[$settingsStore.secondTranslationLanguage]}
                </p>
              {/if}
            {/if}
          {:else}
            <p class="primary-dua-font-size arabic-font" dir="rtl">
              {line["ar"]}
            </p>
            {#if $settingsStore.showTranslit}
              <p class="secondary-dua-font-size">
                {line["translit"]?.toLowerCase()}
              </p>
            {/if}
            {#if $settingsStore.systemLanguage !== "ar"}
              <p class="tertiary-dua-font-size" dir={dir($settingsStore.systemLanguage)}>
                {line[$settingsStore.systemLanguage]}
              </p>
            {/if}
            {#if $settingsStore.secondTranslationLanguage}
              <p class="second-translation-dua-font-size" dir={dir($settingsStore.secondTranslationLanguage)}>
                {line[$settingsStore.secondTranslationLanguage]}
              </p>
            {/if}
          {/if}
        </div>
      </div>
    </CardContent>
  </Card>
</div>
