<script setup lang="ts">
import type { Dua } from "~/composables/useDuas";
import type { Player } from "~/composables/usePlayer";

/** One verse filling the screen: for the projector in the mosque, or the phone on the lap. */
const props = defineProps<{
  dua: Dua;
  player: Player;
  second: Record<number, string>;
  secondLanguage?: string | null;
}>();
const emit = defineEmits<{ close: [] }>();
const { t, locale } = useI18n();
const { settings } = useSettings();
const { state: reader, go } = useReader();
const line = computed(() => props.dua.lines[reader.value.verse]);

// Latecomers scan it from the wall
const { live } = useLive();
const localePath = useLocalePath();
const { siteUrl } = useRuntimeConfig().public;
const showCode = ref(live.value.role === "host");
const qr = computed(() => qrCode(`${siteUrl}${localePath(`/live/${live.value.code}`)}`));

const root = ref<HTMLElement>();
const text = ref<HTMLElement>();
/** As large as fits: text of 20 words and of 200 words share the same screen */
function fit() {
  const el = text.value;
  const box = el?.parentElement;
  if (!el || !box) return;
  let low = 0.3;
  let high = 4;
  for (let i = 0; i < 9; i++) {
    const mid = (low + high) / 2;
    el.style.setProperty("--fit", String(mid));
    if (el.scrollHeight <= box.clientHeight && el.scrollWidth <= box.clientWidth) low = mid;
    else high = mid;
  }
  el.style.setProperty("--fit", String(low));
}
let observer: ResizeObserver | undefined;
onMounted(() => {
  const shell = document.querySelector<HTMLElement>(".shell");
  if (shell) shell.inert = true;
  document.documentElement.style.overflow = "hidden";
  root.value?.focus();
  document.documentElement.requestFullscreen?.().catch(() => {}); // iPhone has none
  observer = new ResizeObserver(fit);
  observer.observe(text.value!.parentElement!);
  void document.fonts.ready.then(fit);
});
onBeforeUnmount(() => {
  const shell = document.querySelector<HTMLElement>(".shell");
  if (shell) shell.inert = false;
  document.documentElement.style.overflow = "";
  observer?.disconnect();
  if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
});
watch([line, settings, () => props.second], () => nextTick(fit), { deep: false });

// Swiping like turning pages
let startX = 0;
let startY = 0;
const down = (e: TouchEvent) => ([startX, startY] = [e.touches[0]!.clientX, e.touches[0]!.clientY]);
function up(e: TouchEvent) {
  const dx = e.changedTouches[0]!.clientX - startX;
  const dy = e.changedTouches[0]!.clientY - startY;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(reader.value.verse + (dx < 0 ? 1 : -1));
}
</script>

<template>
  <Teleport to="body">
    <div
      ref="root"
      class="presentation"
      role="dialog"
      aria-modal="true"
      tabindex="-1"
      :aria-label="duaName(dua.title, dua.slug)"
      @keydown.esc="emit('close')"
      @touchstart.passive="down"
      @touchend.passive="up"
    >
      <header class="presentation__head">
        <b>{{ duaName(dua.title, dua.slug) }}</b>
        <template v-if="live.role">
          <span class="live-dot" :class="{ 'is-live': live.live && live.connected }" aria-hidden="true" />
          <span class="live-bar__count"><i class="pi pi-users" aria-hidden="true" />{{ live.listeners }}</span>
          <button
            v-if="live.role === 'host'"
            type="button"
            class="chip"
            :aria-pressed="showCode"
            @click="showCode = !showCode"
          >
            <i class="pi pi-qrcode" aria-hidden="true" />{{ t("live.showCode") }}
          </button>
        </template>
        <button type="button" class="icon-btn" :aria-label="t('dua.exit')" @click="emit('close')">
          <i class="pi pi-times" aria-hidden="true" />
        </button>
      </header>
      <div class="presentation__middle">
        <div class="presentation__stage">
          <div v-if="line" ref="text" class="presentation__text">
            <p v-if="line.text.ar" class="arabic" lang="ar" dir="rtl">{{ line.text.ar }}</p>
            <p
              v-if="settings.showTranslit && line.text.translit"
              class="presentation__translit"
              lang="ar-Latn"
              dir="ltr"
            >
              {{ line.text.translit }}
            </p>
            <p v-if="line.text[locale]">{{ line.text[locale] }}</p>
            <p v-if="second[line.id]" :lang="secondLanguage ?? undefined" dir="auto">{{ second[line.id] }}</p>
          </div>
        </div>
        <aside v-if="showCode && live.role === 'host'" class="presentation__code">
          <img :src="qr" :alt="t('live.qrAlt', { code: live.code })" />
          <b dir="ltr">{{ live.code }}</b>
        </aside>
      </div>
      <PlayerBar :dua="dua" :player="player" />
    </div>
  </Teleport>
</template>
