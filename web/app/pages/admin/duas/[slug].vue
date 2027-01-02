<script setup lang="ts">
/** Edit one text. Language editors change wording in their languages, full editors also the structure. */
const { t, te } = useI18n();
const route = useRoute();
const slug = String(route.params.slug);
const { rpc, isFullEditor } = useAuth();
const { get } = useApi();
const { mine } = useEditorLanguages();
const { show } = useNotice();

interface Info {
  title: string;
  description: string;
  seo_description: string;
}
interface EditLine {
  id: number;
  type: string;
  begin_of_section: boolean;
  repetitions_number: number | null;
  texts: Record<string, string>;
}
interface Draft {
  narrator: string;
  tags: string[];
  infos: Record<string, Info>;
  lines: EditLine[];
}
interface ApiRow {
  narrator: string | null;
  tags: string[] | null;
  dua_infos: {
    language_code: string;
    title: string | null;
    description: string | null;
    seo_description: string | null;
  }[];
  dua_lines: (Omit<EditLine, "texts"> & { dua_line_texts: { language_code: string; text: string | null }[] })[];
}

const draft = ref<Draft | null>(null);
/** As loaded: what changed is found by comparing */
let original: Draft | null = null;
const notFound = ref(false);
async function load(): Promise<Draft | null> {
  const [row] = await get<ApiRow[]>("duas", {
    select:
      "narrator,tags,dua_infos(language_code,title,description,seo_description)," +
      "dua_lines(id,type,begin_of_section,repetitions_number,dua_line_texts(language_code,text))",
    slug: `eq.${slug}`,
    "dua_lines.order": "line_number",
  });
  notFound.value = !row;
  if (!row) return null;
  original = {
    narrator: row.narrator ?? "",
    tags: row.tags ?? [],
    infos: Object.fromEntries(
      row.dua_infos.map((i) => [
        i.language_code,
        { title: i.title ?? "", description: i.description ?? "", seo_description: i.seo_description ?? "" },
      ]),
    ),
    lines: row.dua_lines.map(({ dua_line_texts, ...l }) => ({
      ...l,
      texts: Object.fromEntries(dua_line_texts.map((x) => [x.language_code, x.text ?? ""])),
    })),
  };
  draft.value = structuredClone(original);
  return original;
}
const { failed, refresh } = useAdminData(load);

const language = ref(String(route.query.language ?? ""));
watch(
  mine,
  (list) => {
    if (!list.some((l) => l.code === language.value))
      language.value = (list.find((l) => l.code === "de") ?? list[0])?.code ?? "";
  },
  { immediate: true },
);
const empty = (): Info => ({ title: "", description: "", seo_description: "" });
const info = computed(() => draft.value?.infos[language.value] ?? empty());
function setInfo(key: keyof Info, value: string) {
  if (!draft.value) return;
  draft.value.infos[language.value] = { ...info.value, [key]: value };
}
/** Shown above the field being edited */
const references = computed(() =>
  ["ar", language.value === "de" ? "translit" : "de"].filter((c) => c !== language.value),
);
const rtl = computed(() => ["ar", "fa", "ur"].includes(language.value));

const changes = computed(() => {
  const d = draft.value;
  const o = original;
  if (!d || !o) return null;
  const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
  const texts = d.lines.flatMap((l, i) =>
    Object.entries(l.texts)
      .filter(([code, text]) => text !== (o.lines[i]!.texts[code] ?? ""))
      .map(([code, text]) => ({
        line_id: l.id,
        language_code: code,
        old: o.lines[i]!.texts[code] ?? "",
        text: text.trim(),
      })),
  );
  const infos = Object.entries(d.infos)
    .filter(([code, i]) => !same(i, o.infos[code] ?? empty()))
    .map(([code, i]) => ({ language_code: code, old: o.infos[code] ?? empty(), ...i }));
  const structure = ({ id, type, begin_of_section, repetitions_number }: EditLine) => ({
    id,
    type,
    begin_of_section,
    repetitions_number,
  });
  const lines = d.lines.map(structure).filter((l, i) => !same(l, structure(o.lines[i]!)));
  const meta = d.narrator === o.narrator && same(d.tags, o.tags) ? null : { narrator: d.narrator, tags: d.tags };
  return { texts, infos, lines, meta, count: texts.length + infos.length + lines.length + (meta ? 1 : 0) };
});
const count = computed(() => changes.value?.count ?? 0);

const reason = ref("");
const busy = ref(false);
const error = ref("");
function explain(e: unknown) {
  const message = (e as Error).message ?? "";
  if (message.includes("conflict")) return t("admin.conflict");
  if (message.includes("not allowed")) return t("admin.notAllowed");
  return t("live.failed");
}
async function save() {
  const c = changes.value;
  if (!c?.count) return;
  if (c.infos.some((i) => !i.title.trim())) return (error.value = t("admin.titleMissing"));
  busy.value = true;
  error.value = "";
  try {
    await rpc("save_dua", {
      p_dua_slug: slug,
      p_texts: c.texts,
      p_infos: c.infos,
      p_lines: c.lines,
      p_meta: c.meta,
      p_reason: reason.value.trim() || null,
    });
    reason.value = "";
    await refresh();
    show(t("admin.savedChanges"));
  } catch (e) {
    error.value = explain(e);
  }
  busy.value = false;
}
/** Adding, moving and deleting happen at once; unsaved wording would get lost */
async function structure(name: string, args: Record<string, unknown>) {
  if (count.value) return show(t("admin.saveFirst"));
  busy.value = true;
  try {
    await rpc(name, args);
    // Start times move along with the verses
    await Promise.all([refresh(), refreshRecording()]);
  } catch (e) {
    show(explain(e));
  }
  busy.value = false;
}
const deleting = ref(0);
function removeLine(id: number) {
  if (deleting.value !== id) return (deleting.value = id);
  deleting.value = 0;
  return structure("delete_dua_line", { p_line_id: id });
}
const narrators = computed(() => [
  { value: "", name: t("admin.noNarrator") },
  ...[...new Set([...NARRATORS, ...(original?.narrator ? [original.narrator] : [])])].map((value) => ({
    value,
    name: te(`narrator.${value}`) ? t(`narrator.${value}`) : value,
  })),
]);

/** Tags of all texts, as suggestions */
const { data: knownTags } = useAdminData(async () => {
  const rows = await get<{ tags: string[] | null }[]>("duas", { select: "tags" });
  return [...new Set(rows.flatMap((row) => row.tags ?? []))].sort();
});
const newTag = ref("");
function addTag() {
  const tag = toTag(newTag.value);
  newTag.value = "";
  if (tag && draft.value && !draft.value.tags.includes(tag)) draft.value.tags.push(tag);
}

/** Listening to single verses in the first recording */
const { detail, startTimes } = useDuas();
const clip = useVerseClip();
const { data: recording, refresh: refreshRecording } = useAdminData(async () => {
  const first = (await detail(slug))?.recitations[0];
  return first ? { ...first, times: await startTimes(first.uuid) } : null;
});
function listen(i: number) {
  const r = recording.value;
  const d = draft.value;
  if (!r || !d) return;
  const id = d.lines[i]!.id;
  if (clip.current.value === id) return clip.stop();
  const times = d.lines.map((l) => (l.id in r.times ? r.times[l.id]! * 1000 : null));
  const end = endOf(times, i);
  void clip.play(id, r.url, r.times[id]!, end === null ? r.end : end / 1000);
}
watch(clip.failed, (failed) => failed && show(t("admin.audioFailed")));

const title = computed(() => draft.value?.infos.translit?.title || draft.value?.infos.de?.title || slug);
useHead({ title });
const warn = (e: BeforeUnloadEvent) => count.value && e.preventDefault();
onMounted(() => addEventListener("beforeunload", warn));
onBeforeUnmount(() => removeEventListener("beforeunload", warn));
onBeforeRouteLeave(() => !count.value || confirm(t("admin.leave")));
</script>

<template>
  <AdminShell :title="title">
    <p v-if="failed" class="form-error" role="alert">{{ t("live.failed") }}</p>
    <p v-if="notFound">{{ t("error.notFound") }}</p>
    <template v-if="draft">
      <div class="admin__bar">
        <div class="chips" role="group" :aria-label="t('dua.readingIn')">
          <button
            v-for="l in mine"
            :key="l.code"
            type="button"
            class="chip"
            :aria-pressed="language === l.code"
            @click="language = l.code"
          >
            {{ l.name }}
          </button>
        </div>
        <NuxtLinkLocale :to="`/duas/${slug}`" target="_blank" class="link">{{ t("admin.view") }}</NuxtLinkLocale>
        <NuxtLinkLocale v-if="isFullEditor && recording" :to="`/admin/times/${slug}`" class="link">{{
          t("admin.times")
        }}</NuxtLinkLocale>
      </div>

      <div class="form editor__info" :dir="rtl ? 'rtl' : 'ltr'">
        <label>
          <span>{{ t("admin.title") }}</span>
          <InputText :model-value="info.title" @update:model-value="setInfo('title', $event ?? '')" />
        </label>
        <label>
          <span>{{ t("admin.description") }}</span>
          <textarea
            class="p-inputtext"
            rows="3"
            :value="info.description"
            @input="setInfo('description', ($event.target as HTMLTextAreaElement).value)"
          />
        </label>
        <label>
          <span>{{ t("admin.seo") }} ({{ info.seo_description.length }}/160)</span>
          <textarea
            class="p-inputtext"
            rows="2"
            :value="info.seo_description"
            @input="setInfo('seo_description', ($event.target as HTMLTextAreaElement).value)"
          />
        </label>
      </div>
      <label v-if="isFullEditor" class="editor__narrator">
        <span>{{ t("filter.narrator") }}</span>
        <Select v-model="draft.narrator" :options="narrators" option-value="value" option-label="name" />
      </label>

      <div v-if="isFullEditor" class="editor__tags">
        <b id="tags-label">{{ t("admin.tags") }}</b>
        <div class="chips" role="group" aria-labelledby="tags-label">
          <button
            v-for="tag in draft.tags"
            :key="tag"
            type="button"
            class="chip"
            :aria-label="t('admin.removeTag', { tag })"
            @click="draft.tags = draft.tags.filter((x) => x !== tag)"
          >
            {{ tag }} <i class="pi pi-times" aria-hidden="true" />
          </button>
        </div>
        <form class="field" @submit.prevent="addTag">
          <InputText
            v-model="newTag"
            list="known-tags"
            maxlength="40"
            autocapitalize="none"
            :placeholder="t('admin.addTag')"
            :aria-label="t('admin.addTag')"
          />
          <Button type="submit" severity="secondary" icon="pi pi-plus" :aria-label="t('admin.addTag')" />
          <datalist id="known-tags">
            <option v-for="tag in knownTags" :key="tag" :value="tag" />
          </datalist>
        </form>
      </div>

      <ol class="editor">
        <li v-for="(l, i) in draft.lines" :id="`line-${i + 1}`" :key="l.id">
          <div class="editor__head">
            <b>{{ i + 1 }}</b>
            <button
              v-if="recording && l.id in recording.times"
              type="button"
              class="icon-btn"
              :aria-label="t(clip.current.value === l.id ? 'admin.stopVerse' : 'admin.playVerse', { n: i + 1 })"
              @click="listen(i)"
            >
              <i class="pi" :class="clip.current.value === l.id ? 'pi-stop' : 'pi-play'" aria-hidden="true" />
            </button>
            <template v-if="isFullEditor">
              <button
                type="button"
                class="chip"
                :aria-pressed="l.type === 'INSTRUCTION'"
                @click="l.type = l.type === 'INSTRUCTION' ? 'SUPPLICATION' : 'INSTRUCTION'"
              >
                {{ t("dua.instruction") }}
              </button>
              <button
                type="button"
                class="chip"
                :aria-pressed="l.begin_of_section"
                @click="l.begin_of_section = !l.begin_of_section"
              >
                {{ t("admin.section") }}
              </button>
              <label class="editor__repeat">
                {{ t("admin.repeat") }}
                <input
                  type="number"
                  min="1"
                  max="1000"
                  class="p-inputtext"
                  :value="l.repetitions_number ?? ''"
                  @input="l.repetitions_number = Number(($event.target as HTMLInputElement).value) || null"
                />
              </label>
              <span class="editor__tools">
                <button
                  type="button"
                  class="icon-btn"
                  :disabled="busy || !i"
                  :aria-label="t('admin.up', { n: i + 1 })"
                  @click="structure('move_dua_line', { p_line_id: l.id, p_direction: -1 })"
                >
                  <i class="pi pi-arrow-up" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  class="icon-btn"
                  :disabled="busy || i === draft.lines.length - 1"
                  :aria-label="t('admin.down', { n: i + 1 })"
                  @click="structure('move_dua_line', { p_line_id: l.id, p_direction: 1 })"
                >
                  <i class="pi pi-arrow-down" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  class="icon-btn"
                  :disabled="busy"
                  :aria-label="t('admin.insert', { n: i + 1 })"
                  @click="
                    structure('insert_dua_line', {
                      p_dua_slug: slug,
                      p_after_line_number: i + 1,
                      p_type: 'SUPPLICATION',
                    })
                  "
                >
                  <i class="pi pi-plus" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  class="icon-btn"
                  :disabled="busy"
                  :aria-label="t('admin.deleteLine', { n: i + 1 })"
                  @click="removeLine(l.id)"
                >
                  <i class="pi pi-trash" aria-hidden="true" />
                  <span v-if="deleting === l.id">{{ t("live.reallyDelete") }}</span>
                </button>
              </span>
            </template>
          </div>
          <p
            v-for="code in references"
            :key="code"
            :class="code === 'ar' ? 'arabic' : 'muted'"
            :dir="code === 'ar' ? 'rtl' : 'ltr'"
            :lang="code === 'ar' ? 'ar' : undefined"
          >
            {{ l.texts[code] }}
          </p>
          <textarea
            class="p-inputtext"
            :class="{ arabic: language === 'ar', 'is-missing': !l.texts[language] }"
            rows="2"
            :dir="rtl ? 'rtl' : 'ltr'"
            :aria-label="t('dua.verse', { n: i + 1 })"
            :value="l.texts[language] ?? ''"
            @input="l.texts[language] = ($event.target as HTMLTextAreaElement).value"
          />
        </li>
      </ol>

      <div v-if="count" class="editor__save">
        <div class="wrap">
          <p v-if="error" class="form-error" role="alert">{{ error }}</p>
          <div class="field">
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
