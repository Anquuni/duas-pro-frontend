/** Light/dark. Stored in the old frontend's "settings" entry; applied before first paint in nuxt.config. */
export function useTheme() {
  const dark = useState("dark", () => false);
  onMounted(() => (dark.value = document.documentElement.classList.contains("app-dark")));

  function toggle() {
    dark.value = !dark.value;
    document.documentElement.classList.toggle("app-dark", dark.value);
    try {
      const settings = JSON.parse(localStorage.getItem("settings") || "{}");
      localStorage.setItem("settings", JSON.stringify({ ...settings, theme: dark.value ? "dark" : "light" }));
    } catch {
      // Storage blocked: the choice lasts until the page is reloaded
    }
  }
  return { dark, toggle };
}
