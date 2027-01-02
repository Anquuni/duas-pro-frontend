<script setup lang="ts">
import type { DuaSummary } from "~/composables/useDuas";

/** The filters of a list, side by side on large screens and in a sheet on phones. Only useful ones appear. */
const props = defineProps<{ duas: DuaSummary[]; filters: Filters; showBook?: boolean }>();
const emit = defineEmits<{ change: [change: Partial<Filters>] }>();
const { t, te } = useI18n();

const unique = (values: (string | null)[]) => [...new Set(values.filter((v): v is string => !!v))].sort();
const narrators = computed(() =>
  NARRATORS.filter((n) => props.duas.some((d) => d.narrator === n)).map((value) => ({
    value,
    name: t(`narrator.${value}`),
  })),
);
const occasions = computed(() =>
  COLLECTIONS.filter((c) => countCollection(c, props.duas)).map((c) => ({
    value: c.slug,
    name: t(`collection.${c.slug}.title`),
  })),
);
const reciters = computed(() =>
  unique(props.duas.flatMap((d) => d.reciters)).map((value) => ({
    value,
    name: value === "Unknown" ? t("dua.unknownReciter") : value,
  })),
);
const books = computed(() => [
  ...unique(props.duas.map((d) => d.book)).map((value) => ({
    value,
    name: te(`book.${value}`) ? t(`book.${value}`) : value,
  })),
  { value: "none", name: t("filter.noBook") },
]);
const lengths = computed(() => [
  { value: "short", name: t("filter.short") },
  { value: "medium", name: t("filter.medium") },
  { value: "long", name: t("filter.long") },
]);
const sorts = computed(() => [
  { value: "popular", name: t("filter.popular") },
  { value: "name", name: t("filter.name") },
]);
const selects = computed(() =>
  [
    { key: "occasion" as const, label: t("filter.occasion"), options: occasions.value },
    { key: "narrator" as const, label: t("filter.narrator"), options: narrators.value },
    { key: "length" as const, label: t("filter.length"), options: lengths.value },
    { key: "reciter" as const, label: t("filter.reciter"), options: reciters.value },
    ...(props.showBook ? [{ key: "book" as const, label: t("filter.book"), options: books.value }] : []),
  ].filter((s) => s.options.length > 1),
);
</script>

<template>
  <div class="filters">
    <button
      v-if="reciters.length"
      type="button"
      class="chip"
      :aria-pressed="!!filters.audio"
      @click="emit('change', { audio: filters.audio ? '' : '1' })"
    >
      <i class="pi pi-volume-up" aria-hidden="true" />{{ t("dua.audio") }}
    </button>
    <Select
      v-for="s in selects"
      :key="s.key"
      :model-value="filters[s.key] || null"
      :options="s.options"
      option-value="value"
      option-label="name"
      :placeholder="s.label"
      :aria-label="s.label"
      show-clear
      :class="{ 'is-set': filters[s.key] }"
      @update:model-value="emit('change', { [s.key]: $event ?? '' })"
    />
    <Select
      v-if="showBook"
      class="filters__sort"
      :model-value="filters.sort || 'popular'"
      :options="sorts"
      option-value="value"
      option-label="name"
      :aria-label="t('filter.sort')"
      @update:model-value="emit('change', { sort: $event === 'popular' ? '' : $event })"
    />
  </div>
</template>
