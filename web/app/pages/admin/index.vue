<script setup lang="ts">
interface Row {
  slug: string;
  type: string;
  titles: Record<string, string> | null;
  lines: number;
  missing: Record<string, number>;
  descriptions: string[];
  recitations: number;
  missing_times: number;
  tags: number;
  open_reports: number;
}
const { t } = useI18n();
const { rpc } = useAuth();
const { mine } = useEditorLanguages();
const { data, failed, refresh } = useAdminData(() => rpc<Row[]>("admin_overview"));
useHead({ title: t("auth.admin") });
const query = ref("");
const language = ref<string | null>(null);
const rows = computed(() =>
  (data.value ?? []).filter(
    (r) =>
      (!query.value || matches(query.value, [...Object.values(r.titles ?? {}), r.slug])) &&
      (!language.value || r.missing[language.value] || !r.descriptions.includes(language.value)),
  ),
);
const name = (r: Row) => r.titles?.translit ?? r.titles?.de ?? r.slug;
const gaps = (r: Row) => mine.value.filter((l) => r.missing[l.code]).map((l) => `${l.name} ${r.missing[l.code]}`);
</script>

<template>
  <AdminShell :title="t('auth.admin')">
    <p v-if="failed" class="form-error" role="alert">
      {{ t("live.failed") }} <button type="button" class="link" @click="refresh">{{ t("home.retry") }}</button>
    </p>
    <template v-if="data">
      <div class="admin__bar">
        <InputText v-model="query" type="search" :placeholder="t('filter.search')" :aria-label="t('filter.search')" />
        <Select
          v-model="language"
          :options="mine"
          option-value="code"
          option-label="name"
          show-clear
          :placeholder="t('admin.missingIn')"
          :aria-label="t('admin.missingIn')"
        />
      </div>
      <p class="muted" role="status">{{ t("filter.count", { n: rows.length }, rows.length) }}</p>
      <ul class="admin-list">
        <li v-for="r in rows" :key="r.slug">
          <NuxtLinkLocale :to="{ path: `/admin/duas/${r.slug}`, query: language ? { language } : {} }">
            <b>{{ name(r) }}</b>
            <span class="muted">{{ t("admin.lines", { n: r.lines }) }}</span>
          </NuxtLinkLocale>
          <span class="tags">
            <span v-if="r.open_reports" class="tag tag--alert">{{
              t("admin.openReports", { n: r.open_reports })
            }}</span>
            <span v-for="g in gaps(r)" :key="g" class="tag">{{ t("admin.gap", { what: g }) }}</span>
            <span v-if="language && !r.descriptions.includes(language)" class="tag">{{
              t("admin.noDescription")
            }}</span>
            <span v-if="r.missing_times" class="tag">{{ t("admin.noTimes", { n: r.missing_times }) }}</span>
          </span>
        </li>
      </ul>
    </template>
  </AdminShell>
</template>
