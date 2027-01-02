<script setup lang="ts">
const { t } = useI18n();
const { list } = useDuas();
useHead({ title: t("collection.title") });
useSeoMeta({ description: t("collection.seo"), ogTitle: t("collection.title"), ogDescription: t("collection.seo") });

const { data, error, refresh } = await useAsyncData("collections", () => list({ book: "is.null" }));
</script>

<template>
  <div>
    <PageHead icon="shelf" :title="t('collection.title')" />
    <div v-if="error" class="wrap notice">
      <p>{{ t("home.loadError") }}</p>
      <Button :label="t('home.retry')" @click="refresh()" />
    </div>
    <section v-if="data" class="wrap section section--first">
      <h2>{{ t("collection.occasions") }}</h2>
      <CollectionArches :duas="data" />
    </section>
    <section class="wrap section">
      <h2>{{ t("home.books") }}</h2>
      <BookShelf />
    </section>
  </div>
</template>
