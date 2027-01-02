<script setup lang="ts">
interface Change {
  id: number;
  table: string;
  language: string | null;
  action: string;
  line: number | null;
  changes: Record<string, unknown> | null;
}
interface Entry {
  tx_id: number;
  last_id: number;
  at: string;
  actor: string;
  reason: string | null;
  dua_slug: string | null;
  dua_title: string | null;
  total: number;
  changes: Change[];
}
const { t, te, locale } = useI18n();
const { rpc } = useAuth();
const { nameOf } = useEditorLanguages();
const { show } = useNotice();
useHead({ title: t("admin.history") });
const PAGE = 30;
const fetchPage = (before: number | null) => rpc<Entry[]>("list_history", { p_before: before, p_limit: PAGE });
const { data, failed, refresh } = useAdminData(() => fetchPage(null));
const more = ref(true);
async function loadMore() {
  const next = await fetchPage(data.value!.at(-1)!.last_id).catch(() => null);
  if (!next) return show(t("live.failed"));
  data.value = [...data.value!, ...next];
  more.value = next.length === PAGE;
}
const when = (at: string) =>
  new Intl.DateTimeFormat(locale.value, { dateStyle: "medium", timeStyle: "short" }).format(new Date(at));
/** Wording that was replaced: [old, new] */
const pairs = (c: Change) =>
  c.action === "update"
    ? Object.entries(c.changes ?? {}).filter(
        (e): e is [string, [unknown, unknown]] => Array.isArray(e[1]) && e[1].length === 2,
      )
    : [];
const canRestore = (c: Change) =>
  c.action === "update" &&
  ["dua_line_texts", "dua_infos"].includes(c.table) &&
  pairs(c).every(([f]) => ["text", "section_title", "title", "description", "seo_description"].includes(f));
const what = (c: Change) =>
  [
    te(`admin.table.${c.table}`) ? t(`admin.table.${c.table}`) : c.table,
    c.line && t("dua.verse", { n: c.line }),
    c.language && nameOf(c.language),
    c.action !== "update" && t(`admin.action.${c.action}`),
  ]
    .filter(Boolean)
    .join(" · ");
async function restore(c: Change) {
  try {
    await rpc("restore_change", { p_audit_id: c.id });
    await refresh();
    show(t("admin.restored"));
  } catch (e) {
    show((e as Error).message?.includes("conflict") ? t("admin.changedSince") : t("live.failed"));
  }
}
</script>

<template>
  <AdminShell :title="t('admin.history')">
    <p v-if="failed" class="form-error" role="alert">{{ t("live.failed") }}</p>
    <ul v-if="data" class="admin-list admin-list--cards">
      <li v-for="e in data" :key="e.tx_id">
        <details>
          <summary>
            <b>{{ e.dua_title ?? e.dua_slug ?? t("admin.general") }}</b>
            <span class="muted"
              >{{ when(e.at) }} · {{ e.actor }} · {{ t("admin.changes", { n: e.total }, e.total) }}</span
            >
            <span v-if="e.reason">{{ e.reason }}</span>
          </summary>
          <div v-for="c in e.changes" :key="c.id" class="change">
            <span class="muted">{{ what(c) }}</span>
            <template v-for="[field, [before, after]] in pairs(c)" :key="field">
              <del dir="auto">{{ before ?? "–" }}</del>
              <ins dir="auto">{{ after ?? "–" }}</ins>
            </template>
            <button v-if="canRestore(c)" type="button" class="link" @click="restore(c)">
              {{ t("admin.restore") }}
            </button>
          </div>
          <p v-if="e.total > e.changes.length" class="muted">
            {{ t("admin.moreChanges", { n: e.total - e.changes.length }) }}
          </p>
        </details>
      </li>
    </ul>
    <Button
      v-if="data && more && data.length >= PAGE"
      severity="secondary"
      :label="t('admin.older')"
      @click="loadMore"
    />
  </AdminShell>
</template>
