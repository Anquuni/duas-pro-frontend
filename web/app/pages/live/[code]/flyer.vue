<script setup lang="ts">
/** A4 sheet for the mosque: scan, and you are in the room. */
definePageMeta({ layout: false });
const { t } = useI18n();
const code = String(useRoute().params.code).toUpperCase();
const { room: loadRoom } = useLive();
const { siteUrl } = useRuntimeConfig().public;
const localePath = useLocalePath();
const { data: room, error } = await useAsyncData(`room-${code}`, () => loadRoom(code));
if (!room.value && !error.value) throw createError({ statusCode: 404, message: "room", fatal: true });
const qr = qrCode(`${siteUrl}${localePath(`/live/${code}`)}`);
useHead({ title: () => room.value?.name, meta: [{ name: "robots", content: "noindex" }] });
const print = () => window.print();
</script>

<template>
  <div class="flyer-page">
    <p class="flyer-page__bar">
      <NuxtLinkLocale to="/live" class="chip">
        <i class="pi pi-arrow-left" aria-hidden="true" />{{ t("nav.live") }}
      </NuxtLinkLocale>
      <Button :label="t('live.print')" icon="pi pi-print" @click="print" />
    </p>
    <article class="flyer">
      <header>
        <LogoMark :size="64" />
        <h1>{{ room?.name ?? t("nav.live") }}</h1>
        <p>{{ t("live.flyerText") }}</p>
      </header>
      <TileFrieze />
      <img :src="qr" :alt="t('live.qrAlt', { code })" />
      <p class="flyer__code">
        duas.pro<span>{{ t("live.flyerCode") }}</span>
        <b dir="ltr">{{ code }}</b>
      </p>
      <p class="flyer__languages">{{ LANGUAGES.map((l) => l.name).join(" · ") }}</p>
    </article>
  </div>
</template>
