<script setup lang="ts">
/** The verse on the home page, to listen to and to read in every language: what duas.pro is for. */
const { t, locale } = useI18n();
const words = HERO_VERSE.arabic.split(" ");
const { path, start, end } = HERO_VERSE.audio;
const { state, progress, toggle } = useVerseAudio(`${useRuntimeConfig().public.supabaseUrl}${path}`, start, end);
const active = computed(() => state.value === "playing" || state.value === "loading");

const code = ref(HERO_VERSE.translations.some((l) => l.code === locale.value) ? locale.value : "en");
const current = computed(() => HERO_VERSE.translations.find((l) => l.code === code.value)!);
</script>

<template>
  <div class="hero__arabic">
    <p class="hero__verse arabic" lang="ar" dir="rtl">
      <template v-for="(word, i) in words" :key="i"
        ><span :style="{ '--i': i }">{{ word }}</span
        >{{ " " }}</template
      >
    </p>
    <div class="hero__player">
      <Button
        rounded
        :icon="state === 'loading' ? 'pi pi-spinner pi-spin' : active ? 'pi pi-pause' : 'pi pi-play'"
        :label="active ? t('home.stop') : t('home.listen')"
        @click="toggle"
      />
      <span class="hero__progress" aria-hidden="true"><span :style="{ transform: `scaleX(${progress})` }" /></span>
      <span v-if="state === 'failed'" role="alert">{{ t("home.audioError") }}</span>
      <NuxtLinkLocale v-else to="/duas/dua-kumayl">{{ t("home.verseSource") }}</NuxtLinkLocale>
    </div>
  </div>
  <div class="hero__meaning">
    <p :lang="current.code" :dir="current.rtl ? 'rtl' : 'ltr'" aria-live="polite">{{ current.text }}</p>
    <div class="hero__languages" role="group" :aria-label="t('home.verseLanguages')">
      <button
        v-for="l in HERO_VERSE.translations"
        :key="l.code"
        type="button"
        :lang="l.code"
        :aria-pressed="l.code === code"
        @click="code = l.code"
      >
        {{ l.name }}
      </button>
    </div>
  </div>
</template>
