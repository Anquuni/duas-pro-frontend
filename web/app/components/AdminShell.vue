<script setup lang="ts">
/** Frame of the admin: signing in, rights, sections. Everything inside renders in the browser only. */
defineProps<{ title: string; full?: boolean }>();
const { t } = useI18n();
const { user, ready, isEditor, isFullEditor, load } = useAuth();
useHead({ meta: [{ name: "robots", content: "noindex" }] });
onMounted(load);
const tabs = computed(() => [
  { to: "/admin", name: t("admin.texts") },
  { to: "/admin/reports", name: t("admin.reports") },
  { to: "/admin/history", name: t("admin.history") },
  ...(isFullEditor.value ? [{ to: "/admin/editors", name: t("admin.editors") }] : []),
]);
</script>

<template>
  <div class="wrap admin">
    <h1>{{ title }}</h1>
    <template v-if="ready">
      <LoginForm v-if="!user" />
      <p v-else-if="full ? !isFullEditor : !isEditor">{{ t("admin.noAccess") }}</p>
      <template v-else>
        <nav class="admin__tabs" :aria-label="t('auth.admin')">
          <NuxtLinkLocale v-for="tab in tabs" :key="tab.to" :to="tab.to" exact-active-class="active">{{
            tab.name
          }}</NuxtLinkLocale>
        </nav>
        <slot />
      </template>
    </template>
  </div>
</template>
