<script setup lang="ts">
import type { Line } from "~/composables/useDuas";

/** One verse: Arabic, transliteration, translation. Tapping it makes it the current one. */
defineProps<{ line: Line; number: number; current: boolean; second?: string; secondLanguage?: string | null }>();
const emit = defineEmits<{ select: [] }>();
const { t, locale } = useI18n();
const { settings } = useSettings();
// Selecting text is not a tap
const tap = () => !getSelection()?.toString() && emit("select");
</script>

<template>
  <li :id="`v${number}`" class="verse" :class="{ 'is-current': current, 'verse--hint': line.instruction }">
    <h2 v-if="line.section && line.text[locale] && line.instruction" class="sr-only">{{ line.text[locale] }}</h2>
    <div class="verse__body" @click="tap">
      <button
        type="button"
        class="verse__number"
        :aria-label="t('dua.goTo', { n: number })"
        :aria-current="current || undefined"
        @click.stop="emit('select')"
      >
        {{ number }}
      </button>
      <div class="verse__text">
        <p v-if="line.text.ar" class="verse__arabic arabic" lang="ar" dir="rtl">{{ line.text.ar }}</p>
        <p v-if="settings.showTranslit && line.text.translit" class="verse__translit" lang="ar-Latn" dir="ltr">
          {{ line.text.translit }}
        </p>
        <p v-if="line.text[locale]" class="verse__translation">{{ line.text[locale] }}</p>
        <p v-if="second" class="verse__translation verse__second" :lang="secondLanguage ?? undefined" dir="auto">
          {{ second }}
        </p>
      </div>
      <span v-if="line.repeat && line.repeat > 1" class="verse__repeat">{{ t("dua.repeat", { n: line.repeat }) }}</span>
    </div>
    <slot v-if="current" />
  </li>
</template>
