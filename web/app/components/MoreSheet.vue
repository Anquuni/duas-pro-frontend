<script setup lang="ts">
/** Bottom sheet behind "Mehr" in the tab bar: everything that has no tab of its own. */
const visible = defineModel<boolean>("visible", { required: true });
const { t } = useI18n();
const { open: settingsOpen } = useSettings();
function openSettings() {
  visible.value = false;
  settingsOpen.value = true;
}
// Duas and the live reading have their own tabs
const groups = [
  [...DISCOVER_LINKS.filter((l) => l.to !== "/duas" && l.to !== "/live"), { to: "/profile", label: "nav.account" }],
  ABOUT_LINKS,
  LEGAL_LINKS,
];
</script>

<template>
  <Drawer
    v-model:visible="visible"
    position="bottom"
    class="sheet more-sheet"
    :header="t('nav.more')"
    :close-button-props="{ 'aria-label': t('nav.close'), severity: 'secondary', text: true, rounded: true }"
  >
    <button type="button" class="more-sheet__settings" @click="openSettings">
      <i class="pi pi-sliders-h" aria-hidden="true" />{{ t("settings.title") }}
    </button>
    <ul v-for="(links, i) in groups" :key="i">
      <li v-for="l in links" :key="l.to">
        <NuxtLinkLocale :to="l.to">{{ t(l.label) }}<i class="pi pi-angle-right" aria-hidden="true" /></NuxtLinkLocale>
      </li>
    </ul>
  </Drawer>
</template>
