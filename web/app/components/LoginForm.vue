<script setup lang="ts">
/** E-mail, then the six digits from the mail. Used wherever an account is needed. */
defineProps<{ text?: string }>();
const { t } = useI18n();
const { sendCode, verify } = useAuth();
const email = ref("");
const code = ref("");
const sent = ref(false);
const busy = ref(false);
const error = ref("");
const codeInput = ref<HTMLElement>();

async function send() {
  const address = email.value.trim();
  if (!/^\S+@\S+\.\S+$/.test(address)) return (error.value = t("auth.invalidEmail"));
  busy.value = true;
  const key = await sendCode(address).catch(() => "auth.sendFailed");
  busy.value = false;
  error.value = key ? t(key) : "";
  if (key) return;
  sent.value = true;
  await nextTick();
  codeInput.value?.querySelector("input")?.focus();
}
async function check() {
  const digits = code.value.replace(/\D/g, "");
  if (digits.length !== 6) return (error.value = t("auth.invalidCode"));
  busy.value = true;
  const ok = await verify(email.value.trim(), digits).catch(() => false);
  busy.value = false;
  error.value = ok ? "" : t("auth.wrongCode");
}
function back() {
  sent.value = false;
  code.value = error.value = "";
}
</script>

<template>
  <form class="form" novalidate @submit.prevent="sent ? check() : send()">
    <p v-if="text && !sent">{{ text }}</p>
    <label v-if="!sent">
      <span>{{ t("auth.email") }}</span>
      <InputText v-model="email" type="email" name="email" autocomplete="email" />
    </label>
    <template v-else>
      <p>{{ t("auth.sent", { email: email.trim() }) }}</p>
      <label ref="codeInput">
        <span>{{ t("auth.code") }}</span>
        <InputText v-model="code" class="form__code" inputmode="numeric" autocomplete="one-time-code" maxlength="7" />
      </label>
    </template>
    <p v-if="error" class="form-error" role="alert">{{ error }}</p>
    <div class="form__row">
      <Button type="submit" :label="sent ? t('auth.signIn') : t('auth.send')" :loading="busy" />
      <button v-if="sent" type="button" class="link" @click="back">{{ t("auth.otherEmail") }}</button>
    </div>
    <p v-if="!sent" class="muted">{{ t("auth.noPassword") }}</p>
  </form>
</template>
