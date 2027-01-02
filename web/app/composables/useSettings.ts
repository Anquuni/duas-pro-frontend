/**
 * Display and reading settings. Same localStorage entry ("settings") and names as in the old frontend,
 * so regular visitors keep theirs; fields this site does not know are left alone.
 */
export interface Settings {
  theme: "light" | "dark";
  /** Arabic; shown 16px larger than the number, as before */
  primaryDuaFontSize: number;
  /** Transliteration */
  secondaryDuaFontSize: number;
  /** Translation */
  tertiaryDuaFontSize: number;
  showTranslit: boolean;
  secondTranslationLanguage: string | null;
}

const KEY = "settings";
const stored = (): Partial<Settings> => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}") ?? {};
  } catch {
    return {};
  }
};

export function useSettings() {
  const settings = useState<Settings>("settings", () => ({
    theme: "light",
    primaryDuaFontSize: 24,
    secondaryDuaFontSize: 14,
    tertiaryDuaFontSize: 20,
    showTranslit: true,
    secondTranslationLanguage: null,
  }));
  /** The settings panel (SettingsPanel.vue), opened from the header and the "Mehr" sheet */
  const open = useState("settings-open", () => false);

  /** Once, after hydration: the server does not know the visitor's settings */
  function load() {
    const theme = document.documentElement.classList.contains("app-dark") ? "dark" : "light";
    settings.value = { ...settings.value, ...stored(), theme };
  }

  function update(change: Partial<Settings>) {
    settings.value = { ...settings.value, ...change };
    document.documentElement.classList.toggle("app-dark", settings.value.theme === "dark");
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...stored(), ...change }));
    } catch {
      // Storage blocked: the choice lasts until the page is reloaded
    }
  }

  return { settings, open, load, update };
}
