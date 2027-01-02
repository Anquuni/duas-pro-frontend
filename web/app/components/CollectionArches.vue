<script setup lang="ts">
/** Collections as a row of arched doorways. Only those that have texts. */
const props = defineProps<{ duas: Entry[] }>();
const { t } = useI18n();
const items = computed(() =>
  COLLECTIONS.map((c) => ({ ...c, count: countCollection(c, props.duas) })).filter((c) => c.count),
);
// From the server's payload, so both sides agree on the day
const { data: until } = await useAsyncData("months", async () =>
  Object.fromEntries(COLLECTIONS.flatMap((c) => (c.month ? [[c.slug, daysUntilMonth(c.month, "Europe/Berlin")]] : []))),
);
function when(slug: string) {
  const days = until.value?.[slug];
  if (days === undefined || days > 60) return null;
  return days === 0 ? t("collection.now") : t("collection.inDays", { n: days }, days);
}
</script>

<template>
  <ul class="arches">
    <li v-for="c in items" :key="c.slug">
      <NuxtLinkLocale :to="`/collections/${c.slug}`" class="arch" :class="`arch--${c.icon}`">
        <TypeIcon :name="c.icon" />
        <b>{{ t(`collection.${c.slug}.title`) }}</b>
        <span>{{ when(c.slug) ?? t("collection.count", { n: c.count }, c.count) }}</span>
      </NuxtLinkLocale>
    </li>
  </ul>
</template>
