export type View = "translation" | "reading" | "presentation";
export const VIEWS: View[] = ["translation", "reading", "presentation"];

/**
 * Where we are in which dua. Shared by the page, the audio player and the live reading: each of them
 * moves the verse and follows the others. `by` tells who moved it.
 */
export function useReader() {
  const state = useState("reader", () => ({
    slug: "",
    count: 0,
    verse: 0,
    by: "start" as "start" | "user" | "audio" | "live",
  }));
  function go(verse: number, by: "start" | "user" | "audio" | "live" = "user") {
    if (!state.value.count) return;
    state.value = { ...state.value, verse: Math.min(Math.max(verse, 0), state.value.count - 1), by };
  }
  return { state, go };
}
