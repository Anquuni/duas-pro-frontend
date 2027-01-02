<script lang="ts">
  import Pagination from "$lib/dua-discovery/Pagination.svelte";
  import FilterPanel from "$lib/dua-discovery/FilterPanel.svelte";
  import SeoHead from "$lib/SEOHead.svelte";
  import { t } from "$lib/translations/i18n";
  import { onDestroy, untrack } from "svelte";
  import * as Sheet from "$lib/components/ui/sheet/index.js";
  import { page } from "$app/state";
  import { goto } from "$app/navigation";
  import DuaGrid from "$lib/dua-discovery/DuaGrid.svelte";
  import BookmarkedDuas from "$lib/bookmarks/BookmarkedDuas.svelte";

  let {
    data,
    titleKey = "seo.home.title",
    descriptionKey = "seo.home.description",
    fixedType = null,
    basePath = "duas",
  }: {
    data: { duas: any[]; pagination: { totalPages: number; totalCount: number } };
    titleKey?: string;
    descriptionKey?: string;
    fixedType?: string | null;
    basePath?: string;
  } = $props();

  let selectedTypes = $derived(page.url.searchParams.getAll("types"));
  let filterPanelOpen = $state(false);
  const urlSearchTerm = $derived(page.url.searchParams.get("search-word") ?? "");
  let searchTerm = $state(untrack(() => urlSearchTerm));
  // The term we navigated to ourselves: results arriving for it must not reset
  // what has been typed in the meantime.
  let submittedTerm = untrack(() => urlSearchTerm);

  let debounceTimer: ReturnType<typeof setTimeout>;

  // Follow changes from outside the input (back button, links)
  $effect(() => {
    if (urlSearchTerm === submittedTerm) return;
    clearTimeout(debounceTimer);
    submittedTerm = urlSearchTerm;
    searchTerm = urlSearchTerm;
  });

  onDestroy(() => clearTimeout(debounceTimer));

  function handleSearchInput() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      // eslint-disable-next-line svelte/prefer-svelte-reactivity -- local temporary, not state
      const params = new URLSearchParams(page.url.searchParams);
      submittedTerm = searchTerm.trim();
      if (submittedTerm) {
        params.set("search-word", submittedTerm);
      } else {
        params.delete("search-word");
      }
      params.set("page", "1");
      goto(`${page.url.pathname}?${params.toString()}`, { replaceState: true, keepFocus: true, noScroll: true });
    }, 400);
  }

  function removeTypeFilter(typeToRemove: string) {
    // eslint-disable-next-line svelte/prefer-svelte-reactivity -- local temporary, not state
    const params = new URLSearchParams(page.url.searchParams);
    const remaining = params.getAll("types").filter((ty) => ty !== typeToRemove);
    params.delete("types");
    remaining.forEach((ty) => params.append("types", ty));
    params.set("page", "1");
    goto(`${page.url.pathname}?${params.toString()}`, { replaceState: true });
  }
</script>

<SeoHead title={$t(titleKey)} description={$t(descriptionKey)} type="organization" />

<div class="p-4 sm:p-6 md:p-8">
  <div class="mx-auto mb-6 max-w-3xl text-center">
    <h1 class="text-3xl font-bold tracking-tight">
      {$t(titleKey)}
    </h1>
    <p class="mt-3 text-base text-gray-700 dark:text-gray-300">
      {$t(descriptionKey)}
    </p>
  </div>

  <BookmarkedDuas />

  <!-- Search + Filter -->
  <div class="mb-6 mt-2 flex w-full gap-2 sm:mt-0 sm:w-auto">
    <input
      type="text"
      placeholder={$t("duas.search-placeholder")}
      class="w-full flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 placeholder-gray-400 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-500 sm:w-64"
      bind:value={searchTerm}
      oninput={handleSearchInput} />
    <Sheet.Root bind:open={filterPanelOpen}>
      <Sheet.Trigger
        class="rounded-lg border border-gray-300 bg-white px-4 py-2 shadow-sm hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700">
        {$t("filter.title")}
      </Sheet.Trigger>
      <Sheet.Content side="right" class="p-0">
        <FilterPanel bind:filterPanelOpen />
      </Sheet.Content>
    </Sheet.Root>
  </div>

  {#if selectedTypes.filter((ty) => ty !== fixedType).length > 0}
    <div class="mb-4 mt-4 flex flex-wrap gap-2">
      {#each selectedTypes.filter((ty) => ty !== fixedType) as type}
        <div
          class="flex items-center gap-2 rounded-full border border-primary bg-primary/10 px-3 py-1 text-sm text-primary">
          <span>Typ: {type}</span>
          <button
            class="ml-1 text-primary hover:text-red-600 focus:outline-none"
            onclick={() => removeTypeFilter(type)}>
            ✕
          </button>
        </div>
      {/each}
    </div>
  {/if}

  <DuaGrid duas={data.duas} {basePath} />

  <Pagination totalPages={data.pagination.totalPages} totalCount={data.pagination.totalCount} />
</div>
