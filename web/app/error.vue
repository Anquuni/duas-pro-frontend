<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();
const { t } = useI18n();
const localePath = useLocalePath();
const title = computed(() => (props.error.statusCode === 404 ? t("error.notFound") : t("error.generic")));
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
