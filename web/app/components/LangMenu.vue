<script setup lang="ts">
/** Languages without an interface yet are shown as "bald". */
const { locale, locales, t } = useI18n();
const switchLocalePath = useSwitchLocalePath();
const menu = useTemplateRef<{ toggle: (e: Event) => void }>("menu");
const items = computed(() =>
  LANGUAGES.map((l) => {
    const ready = locales.value.some((x) => x.code === l.code);
    return {
      label: ready ? l.name : `${l.name} (${t("language.soon")})`,
      disabled: !ready,
      icon: l.code === locale.value ? "pi pi-check" : undefined,
      command: () => navigateTo(switchLocalePath(l.code as typeof locale.value)),
    };
  }),
);
const current = computed(() => LANGUAGES.find((l) => l.code === locale.value)?.name);
</script>

<template>
  <button type="button" class="icon-btn lang-btn" aria-haspopup="menu" @click="menu?.toggle($event)">
    <i class="pi pi-globe" aria-hidden="true" />
    <span class="sr-only">{{ t("language.label") }}: </span>{{ current }}
  </button>
  <Menu ref="menu" :model="items" popup />
</template>
