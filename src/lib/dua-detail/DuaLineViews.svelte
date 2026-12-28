<script lang="ts">
  import { Tabs, TabsContent, TabsList, TabsTrigger } from "$lib/components/ui/tabs";
  import { duaStore } from "$lib/dua-detail/dua.store";
  import DuaPresentationView from "$lib/dua-detail/views/DuaPresentationView.svelte";
  import DuaReadingView from "$lib/dua-detail/views/DuaReadingView.svelte";
  import DuaTranslationView from "$lib/dua-detail/views/DuaTranslationView.svelte";
  import { t } from "$lib/translations/i18n";
  import { Book, Languages, Presentation } from "@lucide/svelte";

  let { dua, user, supabase, editableLanguages = [] } = $props();

  function setActiveTab(tab: string | undefined) {
    if (tab) {
      duaStore.update((state) => ({ ...state, currentView: tab }));
    }
  }
</script>

<Tabs class="w-full" bind:value={$duaStore.currentView} onValueChange={setActiveTab}>
  {#if $duaStore.currentView !== "presentation"}
    <TabsList class="grid w-full grid-cols-3">
      <TabsTrigger value="translation" class="flex items-center justify-center">
        <Languages class="mx-1 h-5 w-5" />
        {$t("dua.views.translation")}
      </TabsTrigger>
      <TabsTrigger value="reading" class="flex items-center justify-center">
        <Book class="mx-1 h-5 w-5" />
        {$t("dua.views.reading")}
      </TabsTrigger>
      <TabsTrigger value="presentation" class="flex items-center justify-center">
        <Presentation class="mx-1 h-5 w-5" />
        {$t("dua.views.presentation")}
      </TabsTrigger>
    </TabsList>
  {/if}
  <!-- Render only the active view: inactive TabsContent still renders its children,
       which doubled the page size and the verse-N ids. -->
  <TabsContent value="translation">
    {#if $duaStore.currentView === "translation"}
      <DuaTranslationView
        duaSlug={dua.slug}
        lines={dua.lines}
        currentVerseIndex={$duaStore.currentVerse}
        {user}
        {supabase}
        {editableLanguages} />
    {/if}
  </TabsContent>
  <TabsContent value="reading">
    {#if $duaStore.currentView === "reading"}
      <DuaReadingView
        lines={dua.lines}
        currentVerseIndex={$duaStore.currentVerse}
        {supabase}
        canEditSection={editableLanguages.includes("*")} />
    {/if}
  </TabsContent>
  <TabsContent value="presentation">
    {#if $duaStore.currentView === "presentation"}
      <DuaPresentationView lines={dua.lines} />
    {/if}
  </TabsContent>
</Tabs>
