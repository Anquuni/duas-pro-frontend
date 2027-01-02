<script setup lang="ts">
const { t } = useI18n();
const isApp = useRuntimeConfig().public.app;
const route = useRoute();
const moreOpen = ref(false);
// Only visitors who signed in before; everyone else is spared the download
const { load: loadAccount } = useAuth();
onMounted(() => document.cookie.includes("sb-") && loadAccount());
const { open: settingsOpen } = useSettings();
const { text: notice } = useNotice();
watch(
  () => route.fullPath,
  () => (moreOpen.value = false),
);

const nav = [
  { to: "/duas", label: "nav.duas" },
  { to: "/ziyarat", label: "nav.ziyarat" },
  { to: "/collections", label: "nav.collections" },
  { to: "/live", label: "nav.live" },
];
// Bottom bar on phones; the fifth entry "Mehr" opens MoreSheet
const tabs = [
  { to: "/", label: "nav.home", icon: "pi-home", exact: true },
  { to: "/duas", label: "nav.duas", icon: "pi-book" },
  { to: "/live", label: "nav.liveShort", icon: "pi-users" },
  { to: "/saved", label: "nav.saved", icon: "pi-bookmark" },
];
</script>

<template>
  <div class="shell">
    <a href="#main" class="skip-link">{{ t("nav.skip") }}</a>
    <header class="site-header">
      <div class="wrap site-header__inner">
        <NuxtLinkLocale to="/" class="brand" aria-label="duas.pro">
          <LogoMark :size="38" />
          <span class="wordmark" dir="ltr">duas.pro</span>
        </NuxtLinkLocale>
        <nav class="main-nav" :aria-label="t('nav.main')">
          <NuxtLinkLocale v-for="n in nav" :key="n.to" :to="n.to" active-class="active">{{
            t(n.label)
          }}</NuxtLinkLocale>
        </nav>
        <div class="header-actions">
          <NuxtLinkLocale to="/duas" class="icon-btn" :aria-label="t('nav.search')" :title="t('nav.search')">
            <i class="pi pi-search" aria-hidden="true" />
          </NuxtLinkLocale>
          <button
            type="button"
            class="icon-btn hide-mobile"
            aria-haspopup="dialog"
            :aria-label="t('settings.title')"
            :title="t('settings.title')"
            @click="settingsOpen = true"
          >
            <i class="pi pi-sliders-h" aria-hidden="true" />
          </button>
          <NuxtLinkLocale to="/saved" class="icon-btn hide-mobile" :aria-label="t('nav.saved')" :title="t('nav.saved')">
            <i class="pi pi-bookmark" aria-hidden="true" />
          </NuxtLinkLocale>
          <NuxtLinkLocale to="/profile" class="icon-btn" :aria-label="t('nav.account')" :title="t('nav.account')">
            <i class="pi pi-user" aria-hidden="true" />
          </NuxtLinkLocale>
        </div>
      </div>
      <LiveBar />
    </header>

    <main id="main" class="main" tabindex="-1">
      <slot />
    </main>

    <!-- The app has no footer; its links are in the "Mehr" sheet -->
    <SiteFooter v-if="!isApp" />

    <nav class="tab-bar" :aria-label="t('nav.main')">
      <NuxtLinkLocale
        v-for="tab in tabs"
        :key="tab.to"
        :to="tab.to"
        :active-class="tab.exact ? undefined : 'active'"
        :exact-active-class="tab.exact ? 'active' : undefined"
      >
        <i class="pi" :class="tab.icon" aria-hidden="true" />
        <span>{{ t(tab.label) }}</span>
      </NuxtLinkLocale>
      <button type="button" aria-haspopup="dialog" :aria-expanded="moreOpen" @click="moreOpen = true">
        <i class="pi pi-bars" aria-hidden="true" />
        <span>{{ t("nav.more") }}</span>
      </button>
    </nav>
    <MoreSheet v-model:visible="moreOpen" />
    <SettingsPanel />
    <p v-if="notice" class="toast" role="status">{{ notice }}</p>
  </div>
</template>
