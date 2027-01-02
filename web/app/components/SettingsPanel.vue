<script setup lang="ts">
/** Display and reading settings: from the side on large screens, from below on phones. */
const { t, locale } = useI18n();
const { settings, open, load, update } = useSettings();
const position = ref<"right" | "bottom">("right");
onMounted(load);
watch(open, (o) => o && (position.value = matchMedia("(max-width: 860px)").matches ? "bottom" : "right"));

const themes = computed(() => [
  { value: "light", name: t("settings.light") },
  { value: "dark", name: t("settings.dark") },
]);
const sizes = computed(() => [
  { key: "primaryDuaFontSize" as const, name: t("settings.arabic") },
  ...(settings.value.showTranslit ? [{ key: "secondaryDuaFontSize" as const, name: t("settings.translit") }] : []),
  { key: "tertiaryDuaFontSize" as const, name: t("settings.translation") },
]);
const second = computed(() => [
  { code: null, name: t("settings.none") },
  ...LANGUAGES.filter((l) => l.code !== "ar" && l.code !== locale.value),
]);
</script>

<template>
  <Drawer
    v-model:visible="open"
    :position="position"
    class="sheet settings"
    :header="t('settings.title')"
    :close-button-props="{ 'aria-label': t('nav.close'), severity: 'secondary', text: true, rounded: true }"
  >
    <div class="settings__sample">
      <p class="arabic" lang="ar" dir="rtl" :style="{ fontSize: `${settings.primaryDuaFontSize + 16}px` }">
        وَسِعَتْ كُلَّ شَيْءٍ
      </p>
      <p v-if="settings.showTranslit" lang="ar-Latn" :style="{ fontSize: `${settings.secondaryDuaFontSize}px` }">
        wasiʿat kulla shayʾ
      </p>
      <p :style="{ fontSize: `${settings.tertiaryDuaFontSize}px` }">{{ t("settings.sample") }}</p>
    </div>

    <h3>{{ t("settings.reading") }}</h3>
    <label v-for="s in sizes" :key="s.key" class="settings__size">
      <span>{{ s.name }}</span>
      <input
        type="range"
        min="8"
        max="64"
        :value="settings[s.key]"
        @input="update({ [s.key]: Number(($event.target as HTMLInputElement).value) })"
      />
    </label>
    <div class="settings__row">
      <label for="set-translit">{{ t("settings.showTranslit") }}</label>
      <ToggleSwitch
        input-id="set-translit"
        :model-value="settings.showTranslit"
        @update:model-value="update({ showTranslit: $event })"
      />
    </div>
    <div class="settings__row">
      <span id="set-second">{{ t("settings.second") }}</span>
      <Select
        :model-value="settings.secondTranslationLanguage"
        :options="second"
        option-value="code"
        option-label="name"
        :placeholder="t('settings.none')"
        aria-labelledby="set-second"
        @update:model-value="update({ secondTranslationLanguage: $event })"
      />
    </div>

    <h3>{{ t("settings.display") }}</h3>
    <div class="settings__row">
      <span id="set-theme">{{ t("settings.theme") }}</span>
      <SelectButton
        :model-value="settings.theme"
        :options="themes"
        option-value="value"
        option-label="name"
        :allow-empty="false"
        aria-labelledby="set-theme"
        @update:model-value="update({ theme: $event })"
      />
    </div>
    <div class="settings__row">
      <span>{{ t("language.label") }}</span>
      <LangMenu />
    </div>
  </Drawer>
</template>
