<script setup lang="ts">
import type { DuaSummary } from "~/composables/useDuas";

const { t, locale } = useI18n();
const localePath = useLocalePath();
const isApp = useRuntimeConfig().public.app;
const { list } = useDuas();

useSeoMeta({
  description: () => t("site.description"),
  ogTitle: () => `duas.pro – ${t("site.tagline")}`,
  ogDescription: () => t("site.description"),
  ogImage: `${useRuntimeConfig().public.siteUrl}/og.png`,
});

const { data, error, refresh } = await useAsyncData("home", async () => {
  const [popular, scheduled] = await Promise.all([
    list({ order: "page_views.desc,slug", limit: 6 }),
    // The column is plain json, so the API cannot filter by weekday. The Sahifa has no days at all.
    list({ book: "is.null" }),
  ]);
  // Part of the payload, so the browser does not compute a different "today" than the server
  const today = todayIn("Europe/Berlin");
  return {
    popular,
    today,
    dated: scheduled.filter((d) => isForHijriDate(d.times, today)),
    weekly: scheduled.filter((d) => d.times.some((time) => time.on <= 7)),
  };
});

// Monday first. 2027-01-04 is a Monday; on = 1 is Sunday.
const days = computed(() =>
  [2, 3, 4, 5, 6, 7, 1].map((on, i) => {
    const date = new Date(Date.UTC(2027, 0, 4 + i));
    const name = (weekday: "short" | "long") =>
      new Intl.DateTimeFormat(locale.value, { weekday, timeZone: "UTC" }).format(date);
    return { on, short: name("short"), long: name("long") };
  }),
);
const day = ref(data.value?.today.weekday ?? 1);
// App (no SSR data) and "try again": the day arrives with the data
watch(data, (d, old) => d && !old && (day.value = d.today.weekday));
const isToday = computed(() => day.value === data.value?.today.weekday);
const dayName = computed(() => days.value.find((d) => d.on === day.value)!.long);

const forDay = computed<DuaSummary[]>(() => {
  if (!data.value) return [];
  const weekly = data.value.weekly.filter((d) => isForWeekday(d.times, day.value));
  const all = isToday.value ? [...data.value.dated, ...weekly] : weekly;
  return [...new Map(all.map((d) => [d.slug, d])).values()].slice(0, 6);
});

const HIJRI_MONTHS = [
  "Muharram",
  "Safar",
  "Rabi al-awwal",
  "Rabi al-thani",
  "Dschumada al-ula",
  "Dschumada al-thaniya",
  "Radschab",
  "Schaban",
  "Ramadan",
  "Schawwal",
  "Dhu l-Qada",
  "Dhu l-Hiddscha",
];
const hijri = computed(() => {
  const d = data.value?.today;
  return d ? `${d.hijriDay}. ${HIJRI_MONTHS[d.hijriMonth - 1]} ${d.hijriYear}` : "";
});

// Lights up word by word, like a verse read along with the audio
const VERSE = "اللَّهُمَّ إِنِّي أَسْأَلُكَ بِرَحْمَتِكَ الَّتِي وَسِعَتْ كُلَّ شَيْءٍ".split(" ");

// A'mal get a tile here (icon "amal") and a place in the menu once there are texts
const tiles = [
  { to: "/duas", label: "nav.duas", icon: "dua" },
  { to: "/ziyarat", label: "nav.ziyarat", icon: "ziyarat" },
  { to: "/collections", label: "nav.books", icon: "book" },
  { to: "/live", label: "nav.live", icon: "live" },
];

const query = ref("");
// Same parameter as on the old site
const search = () =>
  navigateTo({ path: localePath("/duas"), query: query.value.trim() ? { "search-word": query.value.trim() } : {} });

const code = ref("");
const codeInvalid = ref(false);
function join() {
  const value = code.value.trim().toUpperCase();
  codeInvalid.value = !/^[A-Z0-9]{1,5}$/.test(value);
  if (!codeInvalid.value) return navigateTo(localePath(`/live/${value}`));
}

// Those with texts of their own in the collection
const narrators = [
  "prophet-muhammad",
  "imam-ali",
  "imam-hussain",
  "imam-sajjad",
  "imam-baqir",
  "imam-sadiq",
  "imam-kadhim",
  "imam-mahdi",
];
</script>

<template>
  <div>
    <section class="hero">
      <div class="wrap hero__inner">
        <p class="hero__verse arabic" lang="ar" dir="rtl">
          <template v-for="(word, i) in VERSE" :key="i"
            ><span :style="{ '--i': i }">{{ word }}</span
            >{{ " " }}</template
          >
        </p>
        <div class="hero__meaning">
          <p>{{ t("home.verse") }}</p>
          <NuxtLinkLocale to="/duas/dua-kumayl" :aria-label="t('home.verseLink')">
            {{ t("home.verseSource") }}
          </NuxtLinkLocale>
        </div>
        <div class="hero__search">
          <h1>{{ t("home.title") }}</h1>
          <form class="field" role="search" @submit.prevent="search">
            <InputText
              v-model="query"
              type="search"
              enterkeyhint="search"
              :placeholder="t('home.search')"
              :aria-label="t('home.search')"
            />
            <Button type="submit" :label="t('home.searchButton')" />
          </form>
        </div>
      </div>
    </section>
    <TileFrieze />

    <nav class="wrap tiles" :aria-label="t('footer.discover')">
      <NuxtLinkLocale v-for="tile in tiles" :key="tile.to" :to="tile.to" :class="`tile tile--${tile.icon}`">
        <TypeIcon :name="tile.icon" />
        <b>{{ t(tile.label) }}</b>
      </NuxtLinkLocale>
    </nav>

    <div v-if="error" class="wrap notice">
      <p>{{ t("home.loadError") }}</p>
      <Button :label="t('home.retry')" @click="refresh()" />
    </div>

    <template v-if="data">
      <section class="wrap section today">
        <div class="today__head">
          <h2>{{ isToday ? t("home.today") : t("home.forDay", { day: dayName }) }}</h2>
          <p v-if="isToday" class="muted">{{ dayName }}, {{ hijri }}</p>
          <div class="days" role="group" :aria-label="t('home.days')">
            <button
              v-for="d in days"
              :key="d.on"
              type="button"
              :aria-pressed="d.on === day"
              :aria-label="d.long"
              :class="{ 'is-today': d.on === data.today.weekday }"
              @click="day = d.on"
            >
              {{ d.short }}
            </button>
          </div>
        </div>
        <div class="dua-list" aria-live="polite">
          <DuaRow v-for="d in forDay" :key="d.slug" :dua="d" />
        </div>
      </section>

      <section class="wrap section">
        <h2>{{ t("home.popular") }}</h2>
        <div class="dua-list dua-list--two">
          <DuaRow v-for="d in data.popular" :key="d.slug" :dua="d" />
        </div>
        <p class="section__links">
          <NuxtLinkLocale to="/duas">{{ t("home.allDuas") }}</NuxtLinkLocale>
          <NuxtLinkLocale to="/ziyarat">{{ t("home.allZiyarat") }}</NuxtLinkLocale>
        </p>
      </section>
    </template>

    <section class="live">
      <div class="wrap live__inner">
        <div>
          <h2>{{ t("home.liveTitle") }}</h2>
          <p>{{ t("home.liveText") }}</p>
          <NuxtLinkLocale to="/how-it-works">{{ t("home.liveHow") }}</NuxtLinkLocale>
        </div>
        <LiveScene />
        <form novalidate @submit.prevent="join">
          <label for="live-code">{{ t("home.liveCode") }}</label>
          <div class="field">
            <InputText
              id="live-code"
              v-model="code"
              maxlength="5"
              autocomplete="off"
              autocapitalize="characters"
              spellcheck="false"
              :invalid="codeInvalid"
              :aria-describedby="codeInvalid ? 'live-code-error' : undefined"
              @update:model-value="codeInvalid = false"
            />
            <Button type="submit" :label="t('home.liveJoin')" />
          </div>
          <p v-if="codeInvalid" id="live-code-error" role="alert">{{ t("home.liveInvalid") }}</p>
        </form>
      </div>
    </section>

    <section class="wrap section browse">
      <div>
        <h2>{{ t("home.books") }}</h2>
        <ul class="shelf">
          <li v-for="(book, i) in BOOKS" :key="book.to">
            <NuxtLinkLocale :to="book.to" class="book" :class="`book--${i % 3}`">
              <span class="book__cover">
                <LogoMark />
                <span class="arabic" lang="ar" dir="rtl">{{ book.arabic }}</span>
              </span>
              <b>{{ t(book.label) }}</b>
              <span class="muted">{{ t(book.by) }}</span>
            </NuxtLinkLocale>
          </li>
        </ul>
      </div>
      <div>
        <h2>{{ t("home.narrators") }}</h2>
        <ul class="narrators">
          <li v-for="n in narrators" :key="n">
            <NuxtLinkLocale :to="{ path: '/duas', query: { narrator: n } }">{{ t(`narrator.${n}`) }}</NuxtLinkLocale>
          </li>
        </ul>
      </div>
    </section>

    <section v-if="!isApp" class="wrap section app-note">
      <div>
        <h2>{{ t("home.appTitle") }}</h2>
        <p class="muted">{{ t("home.appText") }}</p>
      </div>
      <StoreBadges />
    </section>
  </div>
</template>
