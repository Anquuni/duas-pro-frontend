<script setup lang="ts">
/** What the QR code opens: joins the room and goes to the dua as soon as the host begins. */
const { t, locale } = useI18n();
const route = useRoute();
const code = String(route.params.code).toUpperCase();
const { live, room: loadRoom, join, follow } = useLive();
const { list } = useDuas();
const { data: room, error, refresh } = await useAsyncData(`room-${code}`, () => loadRoom(code));
if (!room.value && !error.value) throw createError({ statusCode: 404, message: "room", fatal: true });
useHead({ title: () => room.value?.name ?? t("nav.live"), meta: [{ name: "robots", content: "noindex" }] });

const { data: duas } = useAsyncData("all-duas", () => list(), { lazy: true });
const program = computed(() =>
  (room.value?.program ?? []).map(
    (slug) => duas.value?.find((d) => d.slug === slug) ?? { slug, title: {} as Record<string, string> },
  ),
);
const inRoom = computed(() => live.value.code === code);
onMounted(() => {
  if (room.value && !inRoom.value) void join(room.value);
});
</script>

<template>
  <div>
    <PageHead :title="room?.name ?? t('nav.live')" :text="t('live.room', { code })" icon="live" />
    <div class="wrap lobby">
      <template v-if="room">
        <div class="lobby__state" role="status">
          <span class="live-dot" :class="{ 'is-live': inRoom && live.live }" aria-hidden="true" />
          <b>{{ inRoom && live.live ? t("live.isLive") : t("live.waiting") }}</b>
        </div>
        <Button v-if="inRoom && live.live && live.role === 'guest'" :label="t('live.follow')" @click="follow" />
        <p v-else-if="!live.live" class="muted">{{ t("live.waitingText") }}</p>
        <template v-if="program.length">
          <h2>{{ t("live.program") }}</h2>
          <ol class="program">
            <li v-for="d in program" :key="d.slug">
              <NuxtLinkLocale :to="duaPath(d)">
                <b>{{ duaName(d.title, d.slug) }}</b>
                <span class="muted">{{ d.title[locale] }}</span>
              </NuxtLinkLocale>
            </li>
          </ol>
        </template>
      </template>
      <div v-else class="notice">
        <p>{{ t("home.loadError") }}</p>
        <Button :label="t('home.retry')" @click="refresh()" />
      </div>
    </div>
  </div>
</template>
