<script setup lang="ts">
const { t } = useI18n();
</script>

<template>
  <footer class="site-footer">
    <div class="wrap">
      <div class="site-footer__grid">
        <div>
          <p class="site-footer__claim">{{ t("site.claim") }}</p>
          <SocialLinks />
          <StoreBadges />
        </div>
        <nav :aria-label="t('footer.discover')">
          <b>{{ t("footer.discover") }}</b>
          <NuxtLinkLocale v-for="l in DISCOVER_LINKS" :key="l.to" :to="l.to">{{ t(l.label) }}</NuxtLinkLocale>
        </nav>
        <nav aria-label="duas.pro">
          <b>duas.pro</b>
          <NuxtLinkLocale v-for="l in ABOUT_LINKS" :key="l.to" :to="l.to">{{ t(l.label) }}</NuxtLinkLocale>
        </nav>
        <nav :aria-label="t('footer.legal')">
          <b>{{ t("footer.legal") }}</b>
          <NuxtLinkLocale v-for="l in LEGAL_LINKS" :key="l.to" :to="l.to">{{ t(l.label) }}</NuxtLinkLocale>
        </nav>
      </div>
      <p class="site-footer__giant" aria-hidden="true" dir="ltr"><LogoMark />duas.pro</p>
      <div class="site-footer__end">
        <LangMenu />
        <a href="https://kawtharstudio.com" target="_blank" rel="noopener">{{ t("footer.studio") }}</a>
      </div>
    </div>
  </footer>
</template>
