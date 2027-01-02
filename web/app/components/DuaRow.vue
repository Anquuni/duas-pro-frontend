<script setup lang="ts">
import type { DuaSummary } from "~/composables/useDuas";

/** One dua as a compact row: name and details on one side, the Arabic title on the other. */
const props = defineProps<{ dua: DuaSummary }>();
const { t, locale } = useI18n();
const name = computed(() => props.dua.title.translit ?? props.dua.title[locale.value] ?? props.dua.slug);
const meaning = computed(() => (props.dua.title.translit ? props.dua.title[locale.value] : undefined));
</script>

<template>
  <NuxtLinkLocale :to="duaPath(dua)" class="dua-row">
    <span class="dua-row__text">
      <b>{{ name }}</b>
      <span v-if="meaning" class="dua-row__meaning">{{ meaning }}</span>
      <span class="dua-row__meta">
        <span v-if="dua.narrator">{{ t(`narrator.${dua.narrator}`) }}</span>
        <span v-if="dua.minutes">{{ t("dua.minutes", { n: dua.minutes }) }}</span>
        <span v-if="dua.hasAudio"><i class="pi pi-volume-up" aria-hidden="true" /> {{ t("dua.audio") }}</span>
      </span>
    </span>
    <span class="dua-row__arabic arabic" lang="ar" dir="rtl">{{ dua.title.ar }}</span>
  </NuxtLinkLocale>
</template>
