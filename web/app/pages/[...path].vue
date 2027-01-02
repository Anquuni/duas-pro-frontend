<script setup lang="ts">
// Stand-in while the new site is being built: menu and footer already link to every planned page.
// Delete this file before switching over, unknown addresses then get the normal 404 (error.vue).
const { t } = useI18n();
const route = useRoute();
const event = useRequestEvent();
if (event) setResponseStatus(event, 404);

// These exist on the old site under the same address
const old = computed(() =>
  /^\/de\/(duas|ziyarat|sahifa-sajjadia|collections|live\/.+)/.test(route.path)
    ? `https://www.duas.pro${route.fullPath}`
    : null,
);
useHead({ title: t("soon.title") });
</script>

<template>
  <div class="wrap notice">
    <h1>{{ t("soon.title") }}</h1>
    <p class="muted">{{ t("soon.text") }}</p>
    <Button v-if="old" as="a" :href="old" :label="t('soon.old')" />
  </div>
</template>
