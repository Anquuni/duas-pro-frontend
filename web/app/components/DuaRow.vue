<script setup lang="ts">
import type { DuaSummary } from "~/composables/useDuas";

/** One dua as a compact row: kind, name, and the Arabic title on the other side. */
const props = defineProps<{ dua: DuaSummary }>();
const { t, locale } = useI18n();
const name = computed(() => props.dua.title.translit ?? props.dua.title[locale.value] ?? props.dua.slug);
const meaning = computed(() => (props.dua.title.translit ? props.dua.title[locale.value] : undefined));
</script>

<template>
  <NuxtLinkLocale :to="duaPath(dua)" class="dua-row" :class="`dua-row--${dua.type}`">
    <span class="dua-row__badge"><TypeIcon :name="dua.type" /></span>
    <span class="dua-row__text">
      <b>{{ name }}</b>
      <span v-if="meaning" class="dua-row__meaning">{{ meaning }}</span>
    </span>
    <span class="dua-row__end">
      <span class="dua-row__arabic arabic" lang="ar" dir="rtl">{{ dua.title.ar }}</span>
      <span class="dua-row__meta">
        <template v-if="dua.reciters.length">
          <i class="pi pi-volume-up" aria-hidden="true" /><span class="sr-only">{{ t("dua.audio") }}</span>
        </template>
        <span v-if="dua.minutes">{{ t("dua.minutes", { n: dua.minutes }) }}</span>
      </span>
    </span>
  </NuxtLinkLocale>
</template>
