<script setup lang="ts">
/** Under the header while in a room: who leads, how many follow, back to the host. */
const { t } = useI18n();
const { live, follow, stop, sync } = useLive();
const { state: reader } = useReader();
const localePath = useLocalePath();
sync();
const next = computed(() => {
  const { program, role } = live.value;
  return role === "host" ? program[program.indexOf(reader.value.slug) + 1] : undefined;
});
const goNext = () => navigateTo(localePath(`/duas/${next.value}`));
</script>

<template>
  <div v-if="live.role" class="live-bar" role="region" :aria-label="t('nav.live')">
    <div class="wrap live-bar__inner">
      <NuxtLinkLocale :to="`/live/${live.code}`" class="live-bar__room">
        <span class="live-dot" :class="{ 'is-live': live.live && live.connected }" aria-hidden="true" />
        <b>{{ live.name }}</b>
      </NuxtLinkLocale>
      <span v-if="!live.connected" role="status">{{ t("live.reconnecting") }}</span>
      <span v-else class="live-bar__count" :aria-label="t('live.listeners', { n: live.listeners }, live.listeners)">
        <i class="pi pi-users" aria-hidden="true" />{{ live.listeners }}
      </span>
      <button v-if="next" type="button" class="live-bar__btn" @click="goNext">
        {{ t("live.nextText") }}<i class="pi pi-angle-right" aria-hidden="true" />
      </button>
      <button
        v-if="live.role === 'guest' && live.live && !live.following"
        type="button"
        class="live-bar__btn live-bar__btn--main"
        @click="follow"
      >
        {{ t("live.backToHost") }}
      </button>
      <button type="button" class="live-bar__btn" @click="stop">
        {{ live.role === "host" ? t("live.end") : t("live.leave") }}
      </button>
    </div>
  </div>
</template>
