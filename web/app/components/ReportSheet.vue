<script setup lang="ts">
/** Report a mistake in a verse: lands in the admin, without an account. */
const props = defineProps<{ slug: string; lineId: number | null; number: number }>();
const visible = defineModel<boolean>("visible", { required: true });
const { t, locale } = useI18n();
const { rpc } = useApi();
const text = ref("");
const email = ref("");
const state = ref<"idle" | "sending" | "sent" | "failed" | "short">("idle");
watch(visible, (v) => v && (state.value = "idle"));

async function send() {
  if (text.value.trim().length < 3) return (state.value = "short");
  state.value = "sending";
  try {
    await rpc("report_error", {
      p_dua_slug: props.slug,
      p_line_id: props.lineId,
      p_language_code: locale.value,
      p_text: text.value.trim(),
      p_email: email.value.trim() || null,
    });
    text.value = "";
    state.value = "sent";
  } catch {
    state.value = "failed";
  }
}
</script>

<template>
  <Drawer
    v-model:visible="visible"
    position="bottom"
    class="sheet"
    :header="`${t('report.title')} · ${t('dua.verse', { n: number })}`"
    :close-button-props="{ 'aria-label': t('nav.close'), severity: 'secondary', text: true, rounded: true }"
  >
    <p v-if="state === 'sent'" class="report__thanks" role="status">{{ t("report.thanks") }}</p>
    <form v-else class="report" @submit.prevent="send">
      <p class="muted">{{ t("report.text") }}</p>
      <label>
        <span>{{ t("report.what") }}</span>
        <textarea v-model="text" class="p-inputtext" rows="4" maxlength="2000" />
      </label>
      <label>
        <span>{{ t("report.email") }}</span>
        <InputText v-model="email" type="email" autocomplete="email" maxlength="200" />
      </label>
      <p v-if="state === 'short' || state === 'failed'" class="form-error" role="alert">
        {{ state === "short" ? t("report.short") : t("report.failed") }}
      </p>
      <Button type="submit" :label="t('report.send')" :loading="state === 'sending'" />
    </form>
  </Drawer>
</template>
