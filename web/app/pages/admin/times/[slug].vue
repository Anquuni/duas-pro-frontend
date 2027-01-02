<script setup lang="ts">
/** Start times of the verses in a recording: it plays, one tap per verse. Full editors only. */
const { t } = useI18n();
const route = useRoute();
const slug = String(route.params.slug);
const { rpc } = useAuth();
const { detail, startTimes } = useDuas();
const { show } = useNotice();

const uuid = ref("");
const times = ref<Times>([]);
/** As loaded: what changed is found by comparing */
let original: Times = [];

const {
  data: dua,
  failed,
  refresh,
} = useAdminData(async () => {
  const found = await detail(slug);
  const id = uuid.value || found?.recitations[0]?.uuid;
  if (found && id) {
    const stored = await startTimes(id);
    original = found.lines.map((l) => (l.id in stored ? Math.round(stored[l.id]! * 1000) : null));
    times.value = [...original];
    uuid.value = id;
  }
  return { found };
});
const lines = computed(() => dua.value?.found?.lines ?? []);
const recitations = computed(() => dua.value?.found?.recitations ?? []);
const recitation = computed(() => recitations.value.find((r) => r.uuid === uuid.value));

const player = useTemplateRef<HTMLAudioElement>("player");
const playing = ref(false);
const audioFailed = ref(false);
/** The verse the next tap is for */
const next = ref(0);
/** The single verse being listened to */
const single = ref<number | null>(null);
let stopAt: number | null = null;
let frame = 0;
function watchEnd() {
  const audio = player.value;
  if (audio && stopAt !== null && audio.currentTime * 1000 >= stopAt) return audio.pause();
  frame = requestAnimationFrame(watchEnd);
}
function onPlay() {
  playing.value = true;
  cancelAnimationFrame(frame);
  watchEnd();
}
function onPause() {
  playing.value = false;
  cancelAnimationFrame(frame);
  stopAt = null;
  single.value = null;
}
onBeforeUnmount(() => cancelAnimationFrame(frame));

async function start() {
  audioFailed.value = false;
  await player.value?.play().catch((e: Error) => (audioFailed.value = e.name !== "AbortError"));
}
const toggle = () => (playing.value ? player.value?.pause() : start());
function listen(i: number) {
  const audio = player.value;
  if (!audio) return;
  if (single.value === i) return audio.pause();
  audio.currentTime = times.value[i]! / 1000;
  const end = recitation.value?.end;
  stopAt = endOf(times.value, i) ?? (end ? end * 1000 : null);
  single.value = i;
  void start();
}
const list = useTemplateRef<HTMLOListElement>("list");
function choose(i: number) {
  next.value = i;
  list.value?.children[i]?.scrollIntoView({ block: "center", behavior: "smooth" });
}
function tap() {
  const audio = player.value;
  if (!audio || next.value >= lines.value.length) return;
  // Goes on after the verse that was listened to
  stopAt = null;
  single.value = null;
  times.value[next.value] = Math.round(audio.currentTime * 1000);
  choose(next.value + 1);
}
/** Starts a little earlier, to hear the change of verse */
function fromHere(i: number) {
  const audio = player.value;
  if (!audio) return;
  choose(i);
  stopAt = null;
  single.value = null;
  const before = times.value.slice(0, i).findLast((ms) => ms !== null);
  audio.currentTime = Math.max(0, (times.value[i] ?? before ?? 0) / 1000 - 3);
  void start();
}
const nudge = (i: number, by: number) => (times.value[i] = Math.max(0, times.value[i]! + by));
/** Space taps, unless something that uses the key itself has the focus */
function onKey(e: KeyboardEvent) {
  if (e.code !== "Space" || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
  if ((e.target as HTMLElement).closest("input, textarea, button, a, audio, [role=combobox]")) return;
  e.preventDefault();
  tap();
}
const RATES = [1, 1.5, 2];
const rate = ref(1);
watch([rate, player], () => player.value && (player.value.playbackRate = rate.value));
const applyRate = () => player.value && (player.value.playbackRate = rate.value);

const changed = computed(() =>
  lines.value.flatMap((l, i) =>
    times.value[i] === original[i] ? [] : [{ line_id: l.id, old: original[i], ms: times.value[i] }],
  ),
);
const count = computed(() => changed.value.length);
const wrong = computed(() => times.value.filter((_, i) => isOutOfOrder(times.value, i)).length);
const reason = ref("");
const busy = ref(false);
const error = ref("");
async function save() {
  busy.value = true;
  error.value = "";
  try {
    await rpc("save_start_times", {
      p_recitation_uuid: uuid.value,
      p_times: changed.value,
      p_reason: reason.value.trim() || null,
    });
    reason.value = "";
    await refresh();
    show(t("admin.savedChanges"));
  } catch (e) {
    const message = (e as Error).message ?? "";
    error.value = message.includes("conflict")
      ? t("admin.timesConflict")
      : message.includes("not allowed")
        ? t("admin.notAllowed")
        : t("live.failed");
  }
  busy.value = false;
}
async function changeRecitation(id: string) {
  if (count.value) return show(t("admin.saveFirst"));
  player.value?.pause();
  uuid.value = id;
  next.value = 0;
  times.value = [];
  original = [];
  await refresh();
}

const title = computed(() => duaName(dua.value?.found?.title ?? {}, slug));
useHead({ title: () => `${t("admin.times")}: ${title.value}` });
const warn = (e: BeforeUnloadEvent) => count.value && e.preventDefault();
onMounted(() => {
  addEventListener("beforeunload", warn);
  addEventListener("keydown", onKey);
});
onBeforeUnmount(() => {
  removeEventListener("beforeunload", warn);
  removeEventListener("keydown", onKey);
});
onBeforeRouteLeave(() => !count.value || confirm(t("admin.leave")));
</script>

<template>
  <AdminShell :title="title" full>
    <p v-if="failed" class="form-error" role="alert">{{ t("live.failed") }}</p>
    <p v-if="dua && !dua.found">{{ t("error.notFound") }}</p>
    <p v-else-if="dua && !recitation">{{ t("admin.noRecitation") }}</p>
    <template v-if="recitation">
      <div class="admin__bar">
        <Select
          v-if="recitations.length > 1"
          :model-value="uuid"
          :options="recitations"
          option-value="uuid"
          option-label="reciter"
          :aria-label="t('admin.recitation')"
          @update:model-value="changeRecitation"
        />
        <span v-else>{{ recitation.reciter }}</span>
        <div class="chips" role="group" :aria-label="t('admin.speed')">
          <button v-for="r in RATES" :key="r" type="button" class="chip" :aria-pressed="rate === r" @click="rate = r">
            {{ r }}×
          </button>
        </div>
        <NuxtLinkLocale :to="`/admin/duas/${slug}`" class="link">{{ t("admin.editTexts") }}</NuxtLinkLocale>
      </div>
      <p class="muted">{{ t("admin.timesHow") }}</p>
      <p v-if="wrong" class="form-error" role="status">{{ t("admin.wrongOrder", { n: wrong }, wrong) }}</p>

      <ol ref="list" class="editor times">
        <li v-for="(l, i) in lines" :key="l.id" :class="{ 'is-next': i === next, 'is-wrong': isOutOfOrder(times, i) }">
          <div class="editor__head">
            <b>{{ i + 1 }}</b>
            <template v-if="times[i] != null">
              <button
                type="button"
                class="icon-btn"
                :aria-label="t('admin.earlier', { n: i + 1 })"
                @click="nudge(i, -200)"
              >
                <i class="pi pi-minus" aria-hidden="true" />
              </button>
              <span class="times__time" :class="{ 'is-changed': times[i] !== original[i] }">{{
                formatTime(times[i]!)
              }}</span>
              <button
                type="button"
                class="icon-btn"
                :aria-label="t('admin.later', { n: i + 1 })"
                @click="nudge(i, 200)"
              >
                <i class="pi pi-plus" aria-hidden="true" />
              </button>
              <button
                type="button"
                class="icon-btn"
                :aria-label="t(single === i ? 'admin.stopVerse' : 'admin.playVerse', { n: i + 1 })"
                @click="listen(i)"
              >
                <i class="pi" :class="single === i ? 'pi-stop' : 'pi-play'" aria-hidden="true" />
              </button>
            </template>
            <span v-else class="muted">{{ t("admin.noTime") }}</span>
            <span class="editor__tools">
              <button type="button" class="chip" @click="fromHere(i)">{{ t("admin.fromHere") }}</button>
              <button
                v-if="times[i] != null"
                type="button"
                class="icon-btn"
                :aria-label="t('admin.clearTime', { n: i + 1 })"
                @click="times[i] = null"
              >
                <i class="pi pi-times" aria-hidden="true" />
              </button>
            </span>
          </div>
          <p v-if="l.text.ar" class="arabic" dir="rtl" lang="ar">{{ l.text.ar }}</p>
          <p v-else class="muted">{{ l.text.de || l.text.translit }}</p>
        </li>
      </ol>

      <div class="editor__save">
        <div class="wrap times__bar">
          <p v-if="error" class="form-error" role="alert">{{ error }}</p>
          <p v-if="audioFailed" class="form-error" role="alert">{{ t("admin.audioFailed") }}</p>
          <div class="times__tap">
            <button
              type="button"
              class="icon-btn"
              :aria-label="t(playing ? 'admin.pause' : 'admin.play')"
              @click="toggle"
            >
              <i class="pi" :class="playing ? 'pi-pause' : 'pi-play'" aria-hidden="true" />
            </button>
            <Button
              :label="next < lines.length ? t('admin.startsNow', { n: next + 1 }) : t('admin.allDone')"
              :disabled="next >= lines.length"
              @click="tap"
            />
            <button
              type="button"
              class="icon-btn"
              :disabled="!next"
              :aria-label="t('admin.previousVerse')"
              @click="choose(next - 1)"
            >
              <i class="pi pi-arrow-up" aria-hidden="true" />
            </button>
            <button
              type="button"
              class="icon-btn"
              :disabled="next >= lines.length"
              :aria-label="t('admin.skipVerse')"
              @click="choose(next + 1)"
            >
              <i class="pi pi-arrow-down" aria-hidden="true" />
            </button>
          </div>
          <audio
            ref="player"
            :src="recitation.url"
            controls
            preload="metadata"
            @play="onPlay"
            @pause="onPause"
            @loadedmetadata="applyRate"
            @error="audioFailed = true"
          />
          <div v-if="count" class="field">
            <InputText
              v-model="reason"
              maxlength="300"
              :placeholder="t('admin.reason')"
              :aria-label="t('admin.reason')"
            />
            <Button :label="t('admin.save', { n: count }, count)" :loading="busy" @click="save" />
          </div>
        </div>
      </div>
    </template>
  </AdminShell>
</template>
