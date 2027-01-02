/** A short message at the bottom of the screen ("Link kopiert"), shown by the layout. */
export function useNotice() {
  const text = useState("notice", () => "");
  let timer: ReturnType<typeof setTimeout> | undefined;
  function show(message: string) {
    clearTimeout(timer);
    text.value = message;
    timer = setTimeout(() => text.value === message && (text.value = ""), 3500);
  }
  return { text, show };
}
