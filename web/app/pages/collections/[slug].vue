<script setup lang="ts">
const { t, locale } = useI18n();
const route = useRoute();
const { list } = useDuas();
const collection = COLLECTIONS.find((c) => c.slug === route.params.slug);
// The book keeps its own address, as on the old site
if (!collection) throw createError({ statusCode: 404, fatal: true });

const title = t(`collection.${collection.slug}.title`);
const text = t(`collection.${collection.slug}.text`);
useHead({ title });
useSeoMeta({ description: text, ogTitle: title, ogDescription: text });

const { data, error, refresh } = await useAsyncData(`collection-${collection.slug}`, async () => ({
  duas: await list({ book: "is.null", order: "page_views.desc,slug" }),
  today: todayIn("Europe/Berlin"),
}));
const groups = computed(() => fillCollection(collection, data.value?.duas ?? []));

const heading = (g: Group) => {
  if (g.label) return t(`collection.group.${g.label}`);
  if (!g.weekday) return "";
  // 2027-01-03 is a Sunday
  return new Intl.DateTimeFormat(locale.value, { weekday: "long", timeZone: "UTC" }).format(
    new Date(Date.UTC(2027, 0, 2 + g.weekday)),
  );
};
const isToday = (day: number) => data.value?.today.hijriMonth === 9 && data.value.today.hijriDay === day;
</script>

<template>
  <div>
    <PageHead :icon="collection.icon" :title="title" :text="text" />
    <div v-if="error" class="wrap notice">
      <p>{{ t("home.loadError") }}</p>
      <Button :label="t('home.retry')" @click="refresh()" />
    </div>
    <section v-for="(g, i) in groups" :key="i" class="wrap section" :class="{ 'section--first': i === 0 }">
      <h2 v-if="heading(g.group)">{{ heading(g.group) }}</h2>
      <ol v-if="g.group.calendar" class="calendar">
        <li v-for="d in g.duas" :key="d.slug">
          <NuxtLinkLocale
            :to="duaPath(d)"
            :aria-label="d.title[locale] ?? d.title.translit"
            :class="{ 'is-today': isToday(ramadanDay(d.slug)) }"
            >{{ ramadanDay(d.slug) }}</NuxtLinkLocale
          >
        </li>
      </ol>
      <div v-else class="dua-list dua-list--two">
        <DuaRow v-for="d in g.duas" :key="d.slug" :dua="d" />
      </div>
    </section>
    <div v-if="data && !groups.length" class="wrap notice">
      <p>{{ t("collection.empty") }}</p>
    </div>
  </div>
</template>
