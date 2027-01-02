<script setup lang="ts">
const { t } = useI18n();
const route = useRoute();
const localePath = useLocalePath();
const { user, ready, load } = useAuth();
useHead({ title: t("nav.live") });
useSeoMeta({ description: t("home.liveText") });
onMounted(load);
const startWith = computed(() => String(route.query.dua ?? "") || undefined);

const code = ref("");
const invalid = ref(false);
function join() {
  const value = code.value.trim().toUpperCase();
  invalid.value = !/^[A-Z0-9]{1,5}$/.test(value);
  if (!invalid.value) return navigateTo(localePath(`/live/${value}`));
}
</script>

<template>
  <div>
    <PageHead :title="t('nav.live')" :text="t('live.lead')" icon="live" />
    <div class="wrap live-page">
      <section>
        <h2>{{ t("live.joinTitle") }}</h2>
        <p>{{ t("live.joinText") }}</p>
        <form class="field" @submit.prevent="join">
          <InputText
            v-model="code"
            class="live-page__code"
            maxlength="5"
            autocapitalize="characters"
            autocomplete="off"
            :placeholder="t('home.liveCode')"
            :aria-label="t('home.liveCode')"
            :invalid="invalid"
          />
          <Button type="submit" :label="t('home.liveJoin')" />
        </form>
        <p v-if="invalid" class="form-error" role="alert">{{ t("home.liveInvalid") }}</p>
        <LiveScene />
      </section>
      <section>
        <h2>{{ t("live.hostTitle") }}</h2>
        <p>{{ t("live.hostText") }}</p>
        <template v-if="ready">
          <RoomList v-if="user" :start-with="startWith" />
          <LoginForm v-else />
        </template>
      </section>
    </div>
  </div>
</template>
