<script setup lang="ts">
import type { Dua, Line } from "~/composables/useDuas";

/** What can be done with the current verse, behind a small "…". */
const props = defineProps<{ dua: Dua; line: Line; number: number; playing: boolean }>();
const emit = defineEmits<{ play: []; report: [] }>();
const { t, locale } = useI18n();
const { line: loadLine } = useDuas();
const { show } = useNotice();
const localePath = useLocalePath();
const { siteUrl } = useRuntimeConfig().public;

/** Hidden behind "…": nothing but the text while reading */
const open = ref(false);
const count = ref(0);
const all = ref<{ code: string; name: string; text: string }[] | null>(null);
const loading = ref(false);
async function toggleLanguages() {
  if (all.value) return (all.value = null);
  loading.value = true;
  try {
    const rows = await loadLine(props.line.id);
    all.value = LANGUAGES.filter((l) => l.code !== "ar" && l.code !== locale.value).flatMap((l) => {
      const text = rows.find((r) => r.language_code === l.code)?.text;
      return text ? [{ ...l, text }] : [];
    });
  } catch {
    show(t("home.loadError"));
  } finally {
    loading.value = false;
  }
}
async function share() {
  const { text } = props.line;
  const copied = await shareOrCopy({
    title: duaName(props.dua.title, props.dua.slug),
    text: [text.ar, text[locale.value]].filter(Boolean).join("\n\n"),
    url: `${siteUrl}${localePath(duaPath(props.dua))}?verse=${props.number}`,
  });
  if (copied) show(t("dua.verseCopied"));
}
</script>

<template>
  <div class="verse-actions">
    <button
      type="button"
      class="verse-actions__more"
      :aria-expanded="open"
      :aria-label="t('dua.moreFor', { n: number })"
      @click="open = !open"
    >
      <i class="pi pi-ellipsis-h" aria-hidden="true" />
    </button>
    <button
      v-if="line.repeat && line.repeat > 1"
      type="button"
      class="chip chip--count"
      @click="count = count >= line.repeat ? 0 : count + 1"
    >
      <i class="pi" :class="count >= line.repeat ? 'pi-check' : 'pi-plus'" aria-hidden="true" />
      {{ t("dua.counted", { n: count, total: line.repeat }) }}
    </button>
    <div v-if="open" class="verse-actions__row">
      <button v-if="dua.recitations.length && !playing" type="button" class="chip" @click="emit('play')">
        <i class="pi pi-play" aria-hidden="true" />{{ t("dua.playHere") }}
      </button>
      <button type="button" class="chip" :aria-expanded="!!all" :disabled="loading" @click="toggleLanguages">
        <i class="pi" :class="loading ? 'pi-spin pi-spinner' : 'pi-language'" aria-hidden="true" />{{
          t("dua.allLanguages")
        }}
      </button>
      <button type="button" class="chip" @click="share">
        <i class="pi pi-share-alt" aria-hidden="true" />{{ t("dua.share") }}
      </button>
      <button type="button" class="chip" @click="emit('report')">
        <i class="pi pi-flag" aria-hidden="true" />{{ t("dua.report") }}
      </button>
    </div>
    <dl v-if="open && all" class="verse-languages">
      <div v-for="l in all" :key="l.code">
        <dt>{{ l.name }}</dt>
        <dd :lang="l.code" dir="auto">{{ l.text }}</dd>
      </div>
    </dl>
  </div>
</template>
