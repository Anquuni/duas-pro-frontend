<script setup lang="ts">
interface Editor {
  user_id: string | null;
  token: string | null;
  label: string;
  language_codes: string[];
  expires_at: string | null;
}
const { t, d } = useI18n();
const { rpc, user } = useAuth();
const { show } = useNotice();
const localePath = useLocalePath();
const { all, nameOf } = useEditorLanguages();
useHead({ title: t("admin.editors") });
const { data, failed, refresh } = useAdminData(() => rpc<Editor[]>("list_editors"));
const choices = [{ code: "*", name: t("admin.allLanguages") }, ...all];

async function call(name: string, args: Record<string, unknown>) {
  try {
    const result = await rpc<string>(name, args);
    await refresh();
    return result;
  } catch {
    show(t("live.failed"));
  }
}
function toggle(e: Editor, code: string) {
  const has = e.language_codes.includes(code);
  return call("set_editor_languages", {
    p_user_id: e.user_id,
    p_language_codes: has ? e.language_codes.filter((c) => c !== code) : [...e.language_codes, code],
  });
}
const label = ref("");
const codes = ref<string[]>([]);
const link = (token: string) => `${location.origin}${localePath(`/admin/invite/${token}`)}`;
async function copy(token: string) {
  await navigator.clipboard.writeText(link(token)).then(
    () => show(t("dua.copied")),
    () => show(link(token)),
  );
}
async function invite() {
  if (!label.value.trim() || !codes.value.length) return show(t("admin.inviteIncomplete"));
  const token = await call("invite_editor", { p_label: label.value.trim(), p_language_codes: codes.value });
  if (!token) return;
  label.value = "";
  codes.value = [];
  await copy(token);
}
</script>

<template>
  <AdminShell :title="t('admin.editors')" full>
    <p v-if="failed" class="form-error" role="alert">{{ t("live.failed") }}</p>
    <ul v-if="data" class="admin-list admin-list--cards">
      <li v-for="e in data" :key="e.user_id ?? e.token!">
        <b>{{ e.label }}</b>
        <template v-if="e.token">
          <span class="muted">
            {{
              t("admin.invited", {
                languages: e.language_codes.map(nameOf).join(", "),
                date: d(new Date(e.expires_at!)),
              })
            }}
          </span>
          <div class="chips">
            <button type="button" class="chip" @click="copy(e.token)">{{ t("admin.copyLink") }}</button>
            <button type="button" class="chip" @click="call('revoke_editor_invitation', { p_token: e.token })">
              {{ t("admin.revoke") }}
            </button>
          </div>
        </template>
        <div v-else class="chips" role="group" :aria-label="e.label">
          <button
            v-for="c in choices"
            :key="c.code"
            type="button"
            class="chip"
            :disabled="e.user_id === user?.id && c.code === '*'"
            :aria-pressed="e.language_codes.includes(c.code)"
            @click="toggle(e, c.code)"
          >
            {{ c.name }}
          </button>
        </div>
      </li>
    </ul>
    <h2>{{ t("admin.invite") }}</h2>
    <form class="form" @submit.prevent="invite">
      <p>{{ t("admin.inviteText") }}</p>
      <label>
        <span>{{ t("admin.inviteName") }}</span>
        <InputText v-model="label" maxlength="200" />
      </label>
      <div class="chips" role="group" :aria-label="t('dua.readingIn')">
        <button
          v-for="c in choices"
          :key="c.code"
          type="button"
          class="chip"
          :aria-pressed="codes.includes(c.code)"
          @click="codes = codes.includes(c.code) ? codes.filter((x) => x !== c.code) : [...codes, c.code]"
        >
          {{ c.name }}
        </button>
      </div>
      <Button type="submit" :label="t('admin.createLink')" />
    </form>
  </AdminShell>
</template>
