<script setup lang="ts">
const { t } = useI18n();
// lang/dir on <html>, hreflang alternates and canonical link
const head = useLocaleHead({ seo: true });
useHead(() => ({
  htmlAttrs: { lang: head.value.htmlAttrs?.lang, dir: head.value.htmlAttrs?.dir },
  link: head.value.link,
  meta: [...(head.value.meta ?? []), { name: "theme-color", content: "#2cc4bd" }],
  titleTemplate: (title?: string) => (title ? `${title} · duas.pro` : `duas.pro – ${t("site.tagline")}`),
}));
useSeoMeta({ ogSiteName: "duas.pro" });
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
