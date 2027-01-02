<script setup lang="ts">
interface Report {
  id: number;
  created_at: string;
  dua_slug: string;
  line_number: number | null;
  language_code: string;
  error_description: string;
  user_email: string | null;
  dua_title: string | null;
}
const { t, d } = useI18n();
const { rpc } = useAuth();
const { nameOf } = useEditorLanguages();
const { show } = useNotice();
useHead({ title: t("admin.reports") });
const status = ref("open");
const { data, failed, refresh } = useAdminData(() => rpc<Report[]>("list_reports", { p_status: status.value }));
watch(status, refresh);
const states = computed(() => [
  { value: "open", name: t("admin.open") },
  { value: "done", name: t("admin.done") },
  { value: "rejected", name: t("admin.rejected") },
]);
async function resolve(id: number, to: string) {
  try {
    await rpc("resolve_report", { p_id: id, p_status: to });
    await refresh();
  } catch {
    show(t("live.failed"));
  }
}
</script>

<template>
  <AdminShell :title="t('admin.reports')">
    <div class="chips" role="group" :aria-label="t('admin.reports')">
      <button
        v-for="s in states"
        :key="s.value"
        type="button"
        class="chip"
        :aria-pressed="status === s.value"
        @click="status = s.value"
      >
        {{ s.name }}
      </button>
    </div>
    <p v-if="failed" class="form-error" role="alert">{{ t("live.failed") }}</p>
    <p v-else-if="data && !data.length">{{ t("admin.noReports") }}</p>
    <ul v-else-if="data" class="admin-list admin-list--cards">
      <li v-for="r in data" :key="r.id">
        <NuxtLinkLocale
          :to="{
            path: `/admin/duas/${r.dua_slug}`,
            query: { language: r.language_code },
            hash: r.line_number ? `#line-${r.line_number}` : '',
          }"
        >
          <b>{{ r.dua_title ?? r.dua_slug }}</b>
          <span class="muted">
            <template v-if="r.line_number">{{ t("dua.verse", { n: r.line_number }) }} · </template
            >{{ nameOf(r.language_code) }} · {{ d(new Date(r.created_at)) }}
          </span>
        </NuxtLinkLocale>
        <p class="admin-list__text">{{ r.error_description }}</p>
        <a v-if="r.user_email" :href="`mailto:${r.user_email}`">{{ r.user_email }}</a>
        <div class="chips">
          <template v-if="status === 'open'">
            <button type="button" class="chip" @click="resolve(r.id, 'done')">{{ t("admin.markDone") }}</button>
            <button type="button" class="chip" @click="resolve(r.id, 'rejected')">{{ t("admin.reject") }}</button>
          </template>
          <button v-else type="button" class="chip" @click="resolve(r.id, 'open')">{{ t("admin.reopen") }}</button>
        </div>
      </li>
    </ul>
  </AdminShell>
</template>
