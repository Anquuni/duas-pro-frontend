<script setup lang="ts">
/** Target of the link in the sign-in mail. Needs a tap: mail programs open links on their own, and it works once. */
const { t } = useI18n();
const route = useRoute();
const localePath = useLocalePath();
const { verifyLink } = useAuth();
useHead({ title: t("auth.signIn"), meta: [{ name: "robots", content: "noindex" }] });
const state = ref<"idle" | "busy" | "failed">("idle");

/** Only addresses of this site */
function target(): string {
  try {
    const url = new URL(String(route.query.redirect_to ?? ""), location.origin);
    if (url.origin === location.origin && !url.pathname.includes("/auth/")) return url.pathname + url.search;
  } catch {
    // Damaged link: go to the profile
  }
  return localePath("/profile");
}
async function confirm() {
  state.value = "busy";
  const ok = await verifyLink(String(route.query.token_hash ?? "")).catch(() => false);
  if (ok) await navigateTo(target(), { replace: true });
  else state.value = "failed";
}
</script>

<template>
  <div class="wrap notice">
    <h1>{{ t("auth.signIn") }}</h1>
    <template v-if="state === 'failed'">
      <p role="alert">{{ t("auth.linkFailed") }}</p>
      <Button as="NuxtLinkLocale" to="/profile" :label="t('auth.newCode')" />
    </template>
    <template v-else>
      <p>{{ t("auth.confirmText") }}</p>
      <Button :label="t('auth.signIn')" :loading="state === 'busy'" @click="confirm" />
    </template>
  </div>
</template>
