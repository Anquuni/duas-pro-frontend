<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();
const { t } = useI18n();
const localePath = useLocalePath();
const title = computed(() => {
  if (props.error.statusCode !== 404) return t("error.generic");
  return props.error.message === "room" ? t("live.notFound") : t("error.notFound");
});
useHead({ title });
</script>

<template>
  <NuxtLayout>
    <div class="wrap notice">
      <h1>{{ title }}</h1>
      <Button :label="t('error.home')" @click="clearError({ redirect: localePath('/') })" />
    </div>
  </NuxtLayout>
</template>
