<script setup lang="ts">
const { t } = useI18n();
useHead({ title: t("book.sahifa") });
useSeoMeta({ description: t("site.sahifa") });
</script>

<template>
  <DuaBrowser :title="t('book.sahifa')" :text="t('site.sahifaLead')" icon="book" book="sahifa-sadschadiyya" />
</template>
