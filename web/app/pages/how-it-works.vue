<script setup lang="ts">
const { t } = useI18n();
useHead({ title: t("how.title") });
useSeoMeta({ description: t("how.text") });
const features = ["read", "listen", "languages", "save"] as const;
const icons = { read: "book", listen: "sound", languages: "languages", save: "bookmark" };
const steps = ["1", "2", "3"];
const questions = ["1", "2", "3", "4"];
</script>

<template>
  <div>
    <PageHead :title="t('how.title')" :text="t('how.text')" />
    <ul class="wrap section section--first features">
      <li v-for="f in features" :key="f">
        <TypeIcon :name="icons[f]" />
        <h2>{{ t(`how.${f}.title`) }}</h2>
        <p class="muted">{{ t(`how.${f}.text`) }}</p>
      </li>
    </ul>
    <section id="live" class="live">
      <div class="wrap live__inner live__inner--steps">
        <div>
          <h2>{{ t("nav.live") }}</h2>
          <ol class="steps">
            <li v-for="s in steps" :key="s">{{ t(`how.live.step${s}`) }}</li>
          </ol>
        </div>
        <LiveScene />
      </div>
    </section>
    <section class="wrap section faq">
      <h2>{{ t("how.faq") }}</h2>
      <details v-for="q in questions" :key="q">
        <summary>{{ t(`how.q${q}`) }}</summary>
        <p>{{ t(`how.a${q}`) }}</p>
      </details>
    </section>
  </div>
</template>
