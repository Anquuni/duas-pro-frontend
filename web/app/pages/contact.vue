<script setup lang="ts">
const { t } = useI18n();
const { contactEmail } = useRuntimeConfig().public;
useHead({ title: t("footer.contact") });
useSeoMeta({ description: t("contact.text") });
const topics = ["mistake", "missing", "other"] as const;
const icons = { mistake: "pen", missing: "book", other: "mail" };
const mail = (topic: string) =>
  `mailto:${contactEmail}?subject=${encodeURIComponent(`duas.pro: ${t(`contact.${topic}.title`)}`)}`;
</script>

<template>
  <div>
    <PageHead :title="t('footer.contact')" :text="t('contact.text')" />
    <ul class="wrap section section--first topics">
      <li v-for="topic in topics" :key="topic">
        <a :href="mail(topic)">
          <TypeIcon :name="icons[topic]" />
          <b>{{ t(`contact.${topic}.title`) }}</b>
          <span class="muted">{{ t(`contact.${topic}.text`) }}</span>
        </a>
      </li>
    </ul>
    <p class="wrap contact-mail">
      {{ t("contact.direct") }} <a :href="`mailto:${contactEmail}`">{{ contactEmail }}</a>
    </p>
  </div>
</template>
