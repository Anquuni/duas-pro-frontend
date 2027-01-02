<script setup lang="ts">
import type { Dua } from "~/composables/useDuas";
import type { Player } from "~/composables/usePlayer";

/** Sticks to the bottom of a dua: steps through the verses and plays the recording. */
const props = defineProps<{ dua: Dua; player: Player }>();
const { t } = useI18n();
const { state: reader, go } = useReader();
const { recitation, status, playing, rate } = props.player;
const options = ref(false);
const RATES = [0.5, 0.75, 1, 1.25, 1.5, 2];
const reciterName = (name: string) => (name === "Unknown" ? t("dua.unknownReciter") : name);
const progress = computed(() => (reader.value.count ? (reader.value.verse + 1) / reader.value.count : 0));
</script>

<template>
  <div class="player" role="region" :aria-label="t('dua.audioOptions')">
    <input
      class="player__track"
      type="range"
      min="1"
      :max="dua.lines.length"
      :value="reader.verse + 1"
      :aria-label="t('dua.verseOf', { n: reader.verse + 1, total: dua.lines.length })"
      :style="{ '--done': progress }"
      @change="go(Number(($event.target as HTMLInputElement).value) - 1)"
    />
    <div class="wrap player__inner">
      <span class="player__where">{{ reader.verse + 1 }} / {{ dua.lines.length }}</span>
      <div class="player__buttons">
        <button type="button" class="icon-btn" :aria-label="t('dua.previous')" @click="go(reader.verse - 1)">
          <i class="pi pi-step-backward" aria-hidden="true" />
        </button>
        <button
          v-if="dua.recitations.length"
          type="button"
          class="player__play"
          :aria-label="playing ? t('dua.pause') : t('dua.play')"
          @click="player.toggle()"
        >
          <i
            class="pi"
            :class="status === 'loading' ? 'pi-spin pi-spinner' : playing ? 'pi-pause' : 'pi-play'"
            aria-hidden="true"
          />
        </button>
        <button type="button" class="icon-btn" :aria-label="t('dua.next')" @click="go(reader.verse + 1)">
          <i class="pi pi-step-forward" aria-hidden="true" />
        </button>
      </div>
      <button
        v-if="recitation"
        type="button"
        class="icon-btn player__options"
        aria-haspopup="dialog"
        :aria-label="t('dua.audioOptions')"
        @click="options = true"
      >
        <span class="player__reciter">{{ reciterName(recitation.reciter) }}</span>
        <span v-if="rate !== 1">{{ rate }}×</span>
        <i class="pi pi-angle-up" aria-hidden="true" />
      </button>
      <span v-else class="player__none">{{ t("dua.noAudio") }}</span>
    </div>
    <p v-if="status === 'failed'" class="wrap player__error" role="alert">{{ t("dua.audioFailed") }}</p>
    <Drawer
      v-model:visible="options"
      position="bottom"
      class="sheet"
      :header="t('dua.audioOptions')"
      :close-button-props="{ 'aria-label': t('nav.close'), severity: 'secondary', text: true, rounded: true }"
    >
      <div class="option-group" role="group" :aria-label="t('dua.speed')">
        <h3>{{ t("dua.speed") }}</h3>
        <button
          v-for="r in RATES"
          :key="r"
          type="button"
          class="chip"
          :aria-pressed="rate === r"
          @click="player.setRate(r)"
        >
          {{ String(r).replace(".", ",") }}×
        </button>
      </div>
      <div v-if="dua.recitations.length > 1" class="option-group" role="group" :aria-label="t('dua.reciter')">
        <h3>{{ t("dua.reciter") }}</h3>
        <button
          v-for="r in dua.recitations"
          :key="r.uuid"
          type="button"
          class="chip"
          :aria-pressed="recitation?.uuid === r.uuid"
          @click="player.setRecitation(r)"
        >
          {{ reciterName(r.reciter) }}
        </button>
      </div>
    </Drawer>
  </div>
</template>
