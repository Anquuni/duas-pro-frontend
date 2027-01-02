/** Loads something for the admin once the rights are known, and again on demand. */
export function useAdminData<T>(load: () => Promise<T>) {
  const { isEditor } = useAuth();
  const data = shallowRef<T | null>(null);
  const failed = ref(false);
  async function refresh() {
    try {
      data.value = await load();
      failed.value = false;
    } catch {
      failed.value = true;
    }
  }
  onMounted(() => watch(isEditor, (ok) => ok && void refresh(), { immediate: true }));
  return { data, failed, refresh };
}

/** Languages a text exists in, for editors. "*" opens all of them, with Arabic and the transliteration. */
export function useEditorLanguages() {
  const { t } = useI18n();
  const { languages, isFullEditor } = useAuth();
  const all = [{ code: "translit", name: t("settings.translit") }, ...LANGUAGES];
  return {
    all,
    mine: computed(() => all.filter((l) => isFullEditor.value || languages.value.includes(l.code))),
    nameOf: (code: string) =>
      code === "*" ? t("admin.allLanguages") : (all.find((l) => l.code === code)?.name ?? code),
  };
}
