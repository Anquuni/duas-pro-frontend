<script setup lang="ts">
const { t } = useI18n();
useHead({ title: t("nav.ziyarat") });
useSeoMeta({ description: t("site.ziyarat") });
</script>

<template>
  <DuaBrowser :title="t('nav.ziyarat')" :text="t('site.ziyaratLead')" icon="ziyarat" type="ziyarat" />
</template>
