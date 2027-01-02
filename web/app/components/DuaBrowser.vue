<script setup lang="ts">
/** A list with search and filters. Everything is loaded once and filtered here: each tap works at once. */
const props = defineProps<{ title: string; text?: string; icon: string; type?: string; book?: string }>();
const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const { list } = useDuas();

const { data, error, refresh } = await useAsyncData("all-duas", () => list());

const param = (key: string) => String(route.query[key] ?? "");
const filters = computed(() => Object.fromEntries(FILTER_KEYS.map((k) => [k, param(k)])) as Filters);
/** Searching on the page of the duas also finds ziyarat */
const pool = computed(() =>
  (data.value ?? []).filter(
    (d) =>
      (!props.book || d.book === props.book) &&
      (!props.type || d.type === props.type || !!filters.value["search-word"]),
  ),
);
const found = computed(() =>
  // A book keeps its own order
  filterDuas(pool.value, props.book ? { ...filters.value, sort: "name" } : filters.value),
);
const active = computed(
  () => FILTER_KEYS.filter((k) => k !== "search-word" && k !== "sort" && filters.value[k]).length,
);

function change(values: Partial<Filters>) {
  const query = { ...route.query, ...values };
  void router.replace({
    query: Object.fromEntries(Object.entries(query).filter(([k, v]) => v && k !== "page" && k !== "size")),
  });
}
const reset = () => change(Object.fromEntries(FILTER_KEYS.map((k) => [k, ""])));

const query = ref(filters.value["search-word"]);
let timer: ReturnType<typeof setTimeout> | undefined;
watch(query, (q) => {
  clearTimeout(timer);
  timer = setTimeout(() => q.trim() !== filters.value["search-word"] && change({ "search-word": q.trim() }), 150);
});
// Back button and links from elsewhere
watch(
  () => filters.value["search-word"],
  (q) => q !== query.value.trim() && (query.value = q),
);
onBeforeUnmount(() => clearTimeout(timer));
const sheet = ref(false);
</script>

<template>
  <div>
    <PageHead :title="title" :text="text" :icon="icon" />
    <div class="wrap browser">
      <div class="browser__bar">
        <div class="browser__search">
          <i class="pi pi-search" aria-hidden="true" />
          <InputText
            v-model="query"
            type="search"
            enterkeyhint="search"
            :placeholder="t('filter.search')"
            :aria-label="t('filter.search')"
          />
        </div>
        <button type="button" class="chip browser__open" aria-haspopup="dialog" @click="sheet = true">
          <i class="pi pi-sliders-h" aria-hidden="true" />{{ t("filter.title") }}
          <span v-if="active" class="browser__badge">{{ active }}</span>
        </button>
      </div>
      <FilterFields class="browser__fields" :duas="pool" :filters="filters" :show-book="!book" @change="change" />

      <div v-if="error" class="notice">
        <p>{{ t("home.loadError") }}</p>
        <Button :label="t('home.retry')" @click="refresh()" />
      </div>
      <template v-else-if="data">
        <p class="browser__count muted" role="status">
          {{ t("filter.count", { n: found.length }, found.length) }}
          <button v-if="active || filters['search-word']" type="button" class="link" @click="reset">
            {{ t("filter.reset") }}
          </button>
        </p>
        <div v-if="found.length" class="dua-list dua-list--two">
          <DuaRow v-for="d in found" :key="d.slug" :dua="d" />
        </div>
        <div v-else class="notice">
          <p>{{ t("filter.empty") }}</p>
        </div>
      </template>
    </div>
    <Drawer
      v-model:visible="sheet"
      position="bottom"
      class="sheet"
      :header="t('filter.title')"
      :close-button-props="{ 'aria-label': t('nav.close'), severity: 'secondary', text: true, rounded: true }"
    >
      <FilterFields :duas="pool" :filters="filters" :show-book="!book" @change="change" />
      <Button
        class="browser__apply"
        :label="t('filter.show', { n: found.length }, found.length)"
        @click="sheet = false"
      />
    </Drawer>
  </div>
</template>
