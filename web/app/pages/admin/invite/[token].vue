<script setup lang="ts">
/** Opened by the invited person: sign in, accept, start. */
const { t } = useI18n();
const token = String(useRoute().params.token);
const localePath = useLocalePath();
const { user, ready, load, loadLanguages, rpc } = useAuth();
useHead({ title: t("admin.inviteTitle"), meta: [{ name: "robots", content: "noindex" }] });
onMounted(load);
const state = ref<"idle" | "busy" | "failed">("idle");
async function accept() {
  state.value = "busy";
  try {
    await rpc("accept_editor_invitation", { p_token: token });
    await loadLanguages();
    await navigateTo(localePath("/admin"));
  } catch {
    state.value = "failed";
  }
}
</script>

<template>
  <div class="wrap notice">
    <h1>{{ t("admin.inviteTitle") }}</h1>
    <p>{{ t("admin.inviteWelcome") }}</p>
    <template v-if="ready">
      <LoginForm v-if="!user" />
      <p v-else-if="state === 'failed'" class="form-error" role="alert">{{ t("admin.inviteFailed") }}</p>
      <Button v-else :label="t('admin.accept')" :loading="state === 'busy'" @click="accept" />
    </template>
  </div>
</template>
