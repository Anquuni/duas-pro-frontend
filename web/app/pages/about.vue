<script setup lang="ts">
const { t } = useI18n();
useHead({ title: t("footer.about") });
useSeoMeta({ description: t("about.lead") });
const goals = ["live", "audio", "languages", "complete"] as const;
const icons = { live: "live", audio: "sound", languages: "languages", complete: "shelf" };
</script>

<template>
  <div>
    <PageHead :title="t('footer.about')" :text="t('about.lead')" />
    <section class="wrap section section--first">
      <h2>{{ t("about.goals") }}</h2>
      <ul class="features">
        <li v-for="g in goals" :key="g">
          <TypeIcon :name="icons[g]" />
          <h3>{{ t(`about.${g}.title`) }}</h3>
          <p class="muted">{{ t(`about.${g}.text`) }}</p>
        </li>
      </ul>
    </section>
    <section class="wrap section prose">
      <h2>{{ t("about.whoTitle") }}</h2>
      <p>{{ t("about.who") }}</p>
      <h2>{{ t("about.helpTitle") }}</h2>
      <p>{{ t("about.help") }}</p>
      <NuxtLinkLocale to="/contact">{{ t("about.helpLink") }}</NuxtLinkLocale>
    </section>
  </div>
</template>
