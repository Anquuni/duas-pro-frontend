<script lang="ts">
  import { goto } from "$app/navigation";
  import { page } from "$app/state";
  import { Badge } from "$lib/components/ui/badge";
  import { Button } from "$lib/components/ui/button";
  import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "$lib/components/ui/card";
  import { settingsStore } from "$lib/settings/settings.store";
  import { t } from "$lib/translations/i18n";
  import { cn } from "$lib/utils";
  import { bookmarksStore, toggleBookmark } from "$lib/bookmarks/bookmarks.store";
  import { Bookmark, Clock, MicVocal, Share2, User } from "@lucide/svelte";

  let { dua, basePath = "duas" }: { dua: any; basePath?: string } = $props();
  const isPopular = $derived(dua.tags.includes("popular"));
  const isRecommendedToday = $derived(dua.tags.includes("daily"));

  let bookmarked = $derived($bookmarksStore.some((b) => b.slug === dua.slug));

  async function shareDua() {
    const url = page.url.toString() + "/duas/" + dua.slug;
    const shareData: ShareData = { url, title: "duas.pro" };
    if (navigator.canShare && navigator.canShare(shareData)) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(url);
    }
  }

  function handleAction(event: Event, action: () => void) {
    event.preventDefault();
    event.stopPropagation();
    action();
  }

  function navigate() {
    goto(`/${$settingsStore.systemLanguage}/${basePath}/${dua.slug}`);
  }

  function navgiateToCollection(slug: string) {
    goto(`/${$settingsStore.systemLanguage}/${slug}`);
  }

  const readingTime = $derived(Math.ceil((dua.word_count[$settingsStore.systemLanguage] ?? 0) / 100));
</script>

<a
  onclick={(e) => handleAction(e, () => navigate())}
  href="/{$settingsStore.systemLanguage}/{basePath}/{dua.slug}"
  class="block h-full transition-transform duration-500 ease-out active:scale-95">
  <Card class="relative flex h-full flex-col overflow-hidden transition-shadow hover:shadow-lg">
    {#if isPopular || isRecommendedToday}
      <Badge class="absolute right-2 top-2 z-20">
        {isPopular ? "Popular" : "Recommended Today"}
      </Badge>
    {/if}
    <CardHeader
      class={cn(
        "h-30 relative bg-slate-700 bg-cover bg-center py-8",
        "before:absolute before:inset-0 before:z-10 before:bg-black/50 before:content-['']",
      )}
      style={dua.image_url ? `background-image: url(${dua.image_url});` : undefined}>
      <div class="relative z-20 flex items-start justify-between">
        <div>
          <CardTitle class="text-xl font-semibold text-white">{dua.title["translit"]}</CardTitle>
          {#if $settingsStore.systemLanguage !== "ar"}
            <CardDescription class="text-sm text-gray-200">{dua.title[$settingsStore.systemLanguage]}</CardDescription>
          {/if}
        </div>
        <CardTitle class="arabic-font text-right text-2xl text-white">{dua.title["ar"]}</CardTitle>
      </div>
    </CardHeader>
    <CardContent class="flex-1 py-2">
      <div class="mb-2 mt-2 flex flex-wrap gap-2">
        {#each dua.collections as collection}
          {#if collection.type === "book"}
            <a
              href="/{$settingsStore.systemLanguage}/{collection.slug}"
              onclick={(e) => handleAction(e, () => navgiateToCollection(collection.slug))}
              class="rounded-full bg-primary/90 px-2 py-0.5 text-xs font-medium text-white transition-colors hover:bg-primary/20 hover:text-black">
              {collection.title[$settingsStore.systemLanguage]}
            </a>
          {/if}
        {/each}
      </div>

      <p class="mb-2 text-sm text-neutral-600 dark:text-neutral-100">
        <!-- {dua.description[$settingsStore.systemLanguage]} -->
        <!-- Famous dua of Imam Ali taught to his student Kumail which is recommended to recite every thursday evening. -->
      </p>

      <!-- Reading Time & Anzahl Rezitatoren -->
      <div class="flex flex-wrap gap-4 text-xs text-neutral-600 dark:text-neutral-100">
        {#if dua.word_count[$settingsStore.systemLanguage]}
          <div class="flex items-center">
            <Clock size={14} class="mr-1" />
            <span>{$t("dua-card.reading-time", { minutes: readingTime })}</span>
          </div>
        {/if}
        {#if dua.narrator !== null}
          <div class="flex items-center">
            <User size={14} class="mr-1" />
            <span>{$t("narrator." + dua.narrator)}</span>
          </div>
        {/if}

        <!-- Profilbilder -->
        {#if dua.reciters.length > 0}
          <div class="flex items-center">
            <!-- Icon -->
            <MicVocal size={14} class="mr-1 text-muted-foreground" />

            <!-- überlappende Bilder -->
            <div class="flex -space-x-2">
              {#each dua.reciters as reciter}
                <img
                  src={reciter.profile_image_url}
                  alt={reciter.full_name_tl}
                  title={reciter.full_name_tl}
                  class="h-7 w-7 rounded-full border-2 border-white object-cover" />
              {/each}
            </div>
          </div>
        {/if}
      </div>
    </CardContent>
    <CardFooter class="flex items-center justify-between pb-4">
      <Button variant="outline" size="sm">{$t("dua-card.read-full")}</Button>
      <div class="flex space-x-2">
        <Button variant="ghost" size="icon" onclick={(e) => handleAction(e, () => shareDua())}>
          <Share2 size={20} />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onclick={(e) =>
            handleAction(e, () => toggleBookmark({ slug: dua.slug, title: dua.title, image_url: dua.image_url }))}>
          <Bookmark size={20} class={bookmarked ? "fill-current" : ""} />
        </Button>
      </div>
    </CardFooter>
  </Card>
</a>
