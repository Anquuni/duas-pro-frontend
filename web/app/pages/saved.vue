<script setup lang="ts">
const { t, locale } = useI18n();
const { detail } = useDuas();
const { saved, loaded, offline, load, remove, download, check } = useSaved();
const { show } = useNotice();
const localePath = useLocalePath();
useHead({ title: t("saved.title"), meta: [{ name: "robots", content: "noindex" }] });

const size = ref("");
onMounted(async () => {
  load();
  await check();
  // Saved on the old site, or interrupted
  if (navigator.onLine) for (const d of saved.value) if (offline.value[d.slug] === "failed") await again(d.slug);
  const { usage } = (await navigator.storage?.estimate?.()) ?? {};
  if (usage && usage > 1e6) size.value = `${Math.round(usage / 1e6)} MB`;
});
async function again(slug: string) {
  const dua = await detail(slug).catch(() => null);
  if (dua) await download(dua);
  else show(t("home.loadError"));
}
const icon = { ready: "pi-check-circle", loading: "pi-spin pi-spinner", failed: "pi-cloud-download" };
</script>

<template>
  <div>
    <PageHead :title="t('saved.title')" :text="t('saved.text')" icon="bookmark" />
    <div v-if="loaded" class="wrap section--first">
      <ul v-if="saved.length" class="saved">
        <li v-for="d in saved" :key="d.slug">
          <!-- A full page load: the service worker has the page, not the data behind it -->
          <a :href="localePath(duaPath(d))">
            <b>{{ duaName(d.title, d.slug) }}</b>
            <span v-if="d.title.translit" class="muted">{{ d.title[locale] }}</span>
          </a>
          <button
            v-if="offline[d.slug] === 'failed'"
            type="button"
            class="icon-btn"
            :title="t('saved.retry')"
            @click="again(d.slug)"
          >
            <i class="pi" :class="icon.failed" aria-hidden="true" /><span>{{ t("saved.failed") }}</span>
          </button>
          <span v-else-if="offline[d.slug]" class="saved__state">
            <i class="pi" :class="icon[offline[d.slug]!]" aria-hidden="true" />{{ t(`saved.${offline[d.slug]}`) }}
          </span>
          <button
            type="button"
            class="icon-btn"
            :aria-label="`${t('saved.remove')}: ${duaName(d.title, d.slug)}`"
            @click="remove(d.slug)"
          >
            <i class="pi pi-trash" aria-hidden="true" />
          </button>
        </li>
      </ul>
      <div v-else class="notice">
        <h2>{{ t("saved.empty") }}</h2>
        <p>{{ t("saved.emptyText") }}</p>
        <Button as="NuxtLinkLocale" to="/duas" :label="t('saved.browse')" />
      </div>
      <p v-if="saved.length && size" class="muted">{{ t("saved.storage", { size }) }}</p>
    </div>
  </div>
</template>
