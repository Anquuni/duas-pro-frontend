<script setup lang="ts">
/** A dua or ziyarat with everything around it: three views, recording, saving, sharing, reporting. */
const { t, locale } = useI18n();
const route = useRoute();
const router = useRouter();
const localePath = useLocalePath();
const { siteUrl } = useRuntimeConfig().public;
const { detail, translation } = useDuas();
const { rpc } = useApi();
const slug = String(route.params.slug);

const { data: dua, error, refresh } = await useAsyncData(`dua-${slug}`, () => detail(slug));
if (!dua.value && !error.value) throw createError({ statusCode: 404, fatal: true });

const name = computed(() => (dua.value ? duaName(dua.value.title, slug) : slug));
const meaning = computed(() => (dua.value?.title.translit ? dua.value.title[locale.value] : undefined));
// Ziyarat have always been indexed under /duas/…
const canonical = `${siteUrl}${localePath(`/duas/${slug}`)}`;
useHead({
  title: () => (meaning.value ? `${name.value} – ${meaning.value}` : name.value),
  link: [{ rel: "canonical", href: canonical, key: "i18n-can" }],
});
useSeoMeta({
  description: () => dua.value?.seoDescription.slice(0, 300),
  ogTitle: () => name.value,
  ogDescription: () => dua.value?.seoDescription.slice(0, 300),
  ogUrl: canonical,
  ogType: "article",
  ogImage: `${siteUrl}/og.png`,
});

// Reading position
const { state: reader, go } = useReader();
const count = dua.value?.lines.length ?? 0;
const verse = Math.min(Math.max(Number(route.query.verse) || 1, 1), Math.max(count, 1)) - 1;
// A live reading may already be further on in this dua
if (reader.value.slug !== slug || reader.value.by !== "live" || route.query.verse)
  reader.value = { slug, count, verse, by: "start" };
else reader.value = { ...reader.value, count, verse: Math.min(reader.value.verse, Math.max(count - 1, 0)) };
const current = computed(() => dua.value?.lines[reader.value.verse]);

const view = computed<View>(() => {
  const v = String(route.query.view ?? "");
  return VIEWS.includes(v as View) ? (v as View) : "translation";
});
const setView = (v: View) =>
  router.replace({ query: { ...route.query, view: v === "translation" ? undefined : v, verse: undefined } });
const views = computed(() => VIEWS.map((value) => ({ value, name: t(`dua.view.${value}`) })));
const mounted = ref(false);
const nuxtApp = useNuxtApp();
const { live, room, join } = useLive();
const { isEditor } = useAuth();

const player = usePlayer(dua.value ?? ({ slug, title: {}, lines: [], recitations: [] } as never));
useWakeLock(computed(() => player.playing.value || view.value === "presentation"));

// Second translation: from the address (?lang2=) or the settings
const { settings, open: settingsOpen } = useSettings();
const secondLanguage = computed(() => {
  const code = String(route.query.lang2 ?? "") || settings.value.secondTranslationLanguage;
  return LANGUAGES.some((l) => l.code === code) && code !== locale.value && code !== "ar" ? code : null;
});
const second = ref<Record<number, string>>({});
async function loadSecond() {
  const language = secondLanguage.value;
  if (!language) return (second.value = {});
  const texts = await translation(slug, language).catch(() => ({}));
  if (language === secondLanguage.value) second.value = texts;
}

// Saved for offline use
const { isSaved, add, remove, load: loadSaved } = useSaved();
const { show } = useNotice();
const saved = computed(() => mounted.value && isSaved(slug));
function toggleSaved() {
  if (!dua.value) return;
  if (saved.value) return remove(slug);
  add(dua.value);
  show(t("dua.savedToast"));
}
async function share() {
  if (await shareOrCopy({ title: name.value, url: canonical })) show(t("dua.copied"));
}
const reporting = ref(false);

// Keep the current verse in sight, unless the reader is scrolling
let scrolledAt = 0;
const scrolled = () => (scrolledAt = Date.now());
function reveal(smooth = true) {
  document.getElementById(`v${reader.value.verse + 1}`)?.scrollIntoView({
    block: "center",
    behavior: smooth && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto",
  });
}
watch(
  () => reader.value,
  ({ by }, old) => {
    if (reader.value.verse === old.verse) return;
    if (by === "audio" && Date.now() - scrolledAt < 5000) return;
    void nextTick(() => reveal());
  },
);
watch(view, (v) => v !== "presentation" && nextTick(() => reveal(false)));

function keys(e: KeyboardEvent) {
  const target = e.target as HTMLElement;
  if (e.metaKey || e.ctrlKey || e.altKey || target.closest("input, textarea, select, [role=combobox], .p-drawer"))
    return;
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    e.preventDefault();
    go(reader.value.verse + (e.key === "ArrowRight" ? 1 : -1));
  } else if (e.key === " " && !target.closest("button, a") && dua.value?.recitations.length) {
    e.preventDefault();
    void player.toggle();
  }
}
onMounted(() => {
  mounted.value = true;
  loadSaved();
  watch(secondLanguage, loadSecond, { immediate: true });
  addEventListener("keydown", keys);
  addEventListener("wheel", scrolled, { passive: true });
  addEventListener("touchmove", scrolled, { passive: true });
  if (reader.value.verse > 0) {
    reveal(false);
    // Changing the page scrolls to the top once it is done
    nuxtApp.hooks.hookOnce("page:loading:end", () => {
      setTimeout(() => reveal(false), 60);
    });
  }
  // Links shared from the old site: ?code=ABCDE
  const code = String(route.query.code ?? "").toUpperCase();
  if (code && live.value.code !== code)
    void room(code)
      .then((r) => r && join(r))
      .catch(() => {});
  if (dua.value) void rpc("count_dua_view", { p_dua_slug: slug }).catch(() => {});
});
onBeforeUnmount(() => {
  removeEventListener("keydown", keys);
  removeEventListener("wheel", scrolled);
  removeEventListener("touchmove", scrolled);
});
</script>

<template>
  <div v-if="dua" class="dua">
    <header class="dua-head">
      <div class="wrap dua-head__inner">
        <div class="dua-head__titles">
          <h1>{{ name }}</h1>
          <p v-if="meaning" class="dua-head__meaning">{{ meaning }}</p>
          <p class="dua-head__meta">
            <span v-if="dua.narrator">{{
              $te(`narrator.${dua.narrator}`) ? t(`narrator.${dua.narrator}`) : dua.narrator
            }}</span>
            <span v-if="dua.minutes">{{ t("dua.minutes", { n: dua.minutes }) }}</span>
          </p>
        </div>
        <p class="dua-head__arabic arabic" lang="ar" dir="rtl">{{ dua.title.ar }}</p>
        <div class="dua-head__actions">
          <Button v-if="dua.recitations.length" class="dua-head__play" @click="player.toggle()">
            <i class="pi" :class="player.playing.value ? 'pi-pause' : 'pi-play'" aria-hidden="true" />
            {{ player.playing.value ? t("dua.pause") : t("dua.play") }}
          </Button>
          <NuxtLinkLocale
            v-if="!live.role"
            :to="{ path: '/live', query: { dua: slug } }"
            class="icon-btn icon-btn--live"
          >
            <i class="pi pi-users" aria-hidden="true" />{{ t("dua.live") }}
          </NuxtLinkLocale>
          <button type="button" class="icon-btn" :aria-pressed="saved" @click="toggleSaved">
            <i class="pi" :class="saved ? 'pi-bookmark-fill' : 'pi-bookmark'" aria-hidden="true" />
            <span>{{ saved ? t("dua.saved") : t("dua.save") }}</span>
          </button>
          <button type="button" class="icon-btn" :aria-label="t('dua.share')" @click="share">
            <i class="pi pi-share-alt" aria-hidden="true" />
          </button>
          <button
            type="button"
            class="icon-btn"
            :aria-label="t('settings.title')"
            aria-haspopup="dialog"
            @click="settingsOpen = true"
          >
            <i class="pi pi-sliders-h" aria-hidden="true" />
          </button>
          <NuxtLinkLocale v-if="isEditor" :to="`/admin/duas/${slug}`" class="icon-btn">
            <i class="pi pi-pencil" aria-hidden="true" />{{ t("dua.edit") }}
          </NuxtLinkLocale>
        </div>
      </div>
    </header>
    <TileFrieze />

    <div class="wrap dua-body">
      <details v-if="dua.description" class="dua-about">
        <summary>{{ t("dua.about") }}</summary>
        <p>{{ dua.description }}</p>
      </details>
      <div class="segments" role="group" :aria-label="t('dua.views')">
        <button
          v-for="v in views"
          :key="v.value"
          type="button"
          :aria-pressed="view === v.value"
          @click="setView(v.value)"
        >
          {{ v.name }}
        </button>
      </div>

      <div
        :style="{
          '--size-ar': `${settings.primaryDuaFontSize + 16}px`,
          '--size-translit': `${settings.secondaryDuaFontSize}px`,
          '--size-text': `${settings.tertiaryDuaFontSize}px`,
        }"
      >
        <template v-if="view === 'reading'">
          <div class="flow arabic" lang="ar" dir="rtl">
            <template v-for="(l, i) in dua.lines" :key="l.id">
              <span
                v-if="l.text.ar"
                :id="`v${i + 1}`"
                class="flow__verse"
                :class="{ 'is-current': i === reader.verse, 'is-section': l.section && i }"
                @click="go(i)"
                >{{ l.text.ar
                }}<button type="button" class="flow__number" :aria-label="t('dua.goTo', { n: i + 1 })">
                  {{ i + 1 }}
                </button>
              </span>
            </template>
          </div>
          <div v-if="current" class="flow-meaning">
            <p dir="auto">{{ current.text[locale] }}</p>
            <VerseActions
              :key="current.id"
              :dua="dua"
              :line="current"
              :number="reader.verse + 1"
              :playing="player.playing.value"
              @play="player.play()"
              @report="reporting = true"
            />
          </div>
        </template>
        <ol v-else class="verses">
          <DuaLine
            v-for="(l, i) in dua.lines"
            :key="l.id"
            :line="l"
            :number="i + 1"
            :current="i === reader.verse"
            :second="second[l.id]"
            :second-language="secondLanguage"
            @select="go(i)"
          >
            <VerseActions
              :key="l.id"
              :dua="dua"
              :line="l"
              :number="i + 1"
              :playing="player.playing.value"
              @play="player.play()"
              @report="reporting = true"
            />
          </DuaLine>
        </ol>
      </div>
    </div>

    <PlayerBar :dua="dua" :player="player" />
    <DuaPresentation
      v-if="mounted && view === 'presentation'"
      :dua="dua"
      :player="player"
      :second="second"
      :second-language="secondLanguage"
      @close="setView('translation')"
    />
    <ReportSheet v-model:visible="reporting" :slug="slug" :line-id="current?.id ?? null" :number="reader.verse + 1" />
  </div>
  <div v-else class="wrap notice">
    <p>{{ t("home.loadError") }}</p>
    <Button :label="t('home.retry')" @click="refresh()" />
  </div>
</template>
