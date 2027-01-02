<script setup lang="ts">
const { t } = useI18n();
useHead({ title: t("nav.duas") });
useSeoMeta({ description: t("site.description") });
</script>

<template>
  <DuaBrowser :title="t('nav.duas')" icon="dua" type="dua" />
</template>
