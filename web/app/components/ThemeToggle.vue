<script setup lang="ts">
defineProps<{ withLabel?: boolean }>();
const { t } = useI18n();
const { dark, toggle } = useTheme();
const label = computed(() => (dark.value ? t("theme.toLight") : t("theme.toDark")));
</script>

<template>
  <button type="button" class="icon-btn" :aria-label="label" :title="label" @click="toggle">
    <i class="pi" :class="dark ? 'pi-sun' : 'pi-moon'" aria-hidden="true" />
    <span v-if="withLabel">{{ dark ? t("theme.light") : t("theme.dark") }}</span>
  </button>
</template>
