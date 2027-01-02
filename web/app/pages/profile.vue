<script setup lang="ts">
const { t } = useI18n();
const { user, ready, isEditor, load, signOut, rpc } = useAuth();
const { show } = useNotice();
useHead({ title: t("nav.account"), meta: [{ name: "robots", content: "noindex" }] });
onMounted(load);
const asking = ref(false);
const busy = ref(false);
async function removeAccount() {
  busy.value = true;
  try {
    await rpc("delete_own_account");
    await signOut();
    show(t("auth.deleted"));
  } catch {
    show(isEditor.value ? t("auth.editorDelete") : t("live.failed"));
  }
  busy.value = asking.value = false;
}
</script>

<template>
  <div>
    <PageHead :title="t('nav.account')" :text="user?.email" />
    <div v-if="ready" class="wrap section--first account">
      <template v-if="user">
        <NuxtLinkLocale v-if="isEditor" to="/admin" class="account__admin">
          <TypeIcon name="pen" /><b>{{ t("auth.admin") }}</b>
        </NuxtLinkLocale>
        <section>
          <h2>{{ t("auth.rooms") }}</h2>
          <RoomList />
        </section>
        <section>
          <h2>{{ t("auth.account") }}</h2>
          <div class="form__row">
            <Button :label="t('auth.signOut')" severity="secondary" @click="signOut" />
            <button v-if="!asking" type="button" class="link" @click="asking = true">{{ t("auth.delete") }}</button>
          </div>
          <div v-if="asking" class="account__delete" role="alert">
            <p>{{ t("auth.deleteText") }}</p>
            <div class="form__row">
              <Button :label="t('auth.deleteNow')" severity="danger" :loading="busy" @click="removeAccount" />
              <button type="button" class="link" @click="asking = false">{{ t("auth.keep") }}</button>
            </div>
          </div>
        </section>
      </template>
      <LoginForm v-else :text="t('auth.why')" />
    </div>
  </div>
</template>
