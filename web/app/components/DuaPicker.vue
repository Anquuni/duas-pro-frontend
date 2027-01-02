<script setup lang="ts">
import type { DuaSummary } from "~/composables/useDuas";

/** Search field that offers texts to choose from: for the programme of an evening. */
defineProps<{ label: string }>();
const emit = defineEmits<{ pick: [dua: DuaSummary] }>();
const { t, locale } = useI18n();
const { list } = useDuas();
const { data } = useAsyncData("all-duas", () => list(), { lazy: true });
const query = ref("");
const hits = computed(() =>
  query.value.trim()
    ? (data.value ?? []).filter((d) => matches(query.value, [...Object.values(d.title), d.slug])).slice(0, 6)
    : [],
);
function pick(d: DuaSummary) {
  query.value = "";
  emit("pick", d);
}
</script>

<template>
  <div class="picker">
    <InputText v-model="query" type="search" :placeholder="label" :aria-label="label" />
    <ul v-if="hits.length">
      <li v-for="d in hits" :key="d.slug">
        <button type="button" @click="pick(d)">
          <b>{{ d.title.translit ?? d.title[locale] }}</b>
          <i class="pi pi-plus" aria-hidden="true" />
        </button>
      </li>
    </ul>
    <p v-else-if="query.trim() && data" class="muted">{{ t("filter.empty") }}</p>
  </div>
</template>
