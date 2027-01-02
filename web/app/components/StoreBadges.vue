<script setup lang="ts">
/**
 * App Store / Google Play badges. Links come from NUXT_PUBLIC_APP_STORE_URL / NUXT_PUBLIC_PLAY_STORE_URL;
 * without a link the badge is shown as "coming soon" (not clickable). Not shown inside the app.
 */
const { t } = useI18n();
const config = useRuntimeConfig().public;
const badges = computed(() => [
  {
    key: "apple",
    href: config.appStoreUrl as string,
    small: t("stores.apple"),
    big: "App Store",
    // simple-icons "apple" (CC0)
    path: "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701",
  },
  {
    key: "google",
    href: config.playStoreUrl as string,
    small: t("stores.google"),
    big: "Google Play",
    // simple-icons "googleplay" (CC0)
    path: "M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z",
  },
]);
</script>

<template>
  <ul v-if="!config.app" class="store-badges">
    <li v-for="b in badges" :key="b.key">
      <component
        :is="b.href ? 'a' : 'span'"
        class="store-badge"
        :class="{ 'store-badge--soon': !b.href }"
        v-bind="b.href ? { href: b.href, target: '_blank', rel: 'noopener' } : { 'aria-disabled': 'true' }"
        :title="b.href ? undefined : t('stores.soon')"
      >
        <svg class="store-badge__icon" viewBox="0 0 24 24" aria-hidden="true">
          <path :d="b.path" fill="currentColor" />
        </svg>
        <span class="store-badge__text">
          <small>{{ b.small }}</small>
          <b>{{ b.big }}</b>
        </span>
        <em v-if="!b.href" class="store-badge__soon">{{ t("stores.soon") }}</em>
      </component>
    </li>
  </ul>
</template>

<style scoped>
.store-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 20px 0 0;
  padding: 0;
  list-style: none;
}

.store-badges .store-badge {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-width: 150px;
  padding: 7px 14px 7px 11px;
  border: 1px solid rgb(255 255 255 / 0.35);
  border-radius: 8px;
  background: #000;
  color: #fff;
  line-height: 1.1;
  text-decoration: none;
}

.store-badge__icon {
  width: 24px;
  height: 24px;
  flex: none;
}

.store-badge__text {
  display: flex;
  flex-direction: column;
}

.store-badge__text small {
  font-size: 0.7rem;
}

.store-badge__text b {
  font-size: 1.05rem;
  font-weight: 600;
}

.store-badge__soon {
  position: absolute;
  inset-block-start: -9px;
  inset-inline-end: -6px;
  padding: 3px 8px;
  border-radius: 999px;
  background: #2cc4bd;
  color: #06262b;
  font-size: 0.7rem;
  font-style: normal;
  font-weight: 700;
}
</style>
