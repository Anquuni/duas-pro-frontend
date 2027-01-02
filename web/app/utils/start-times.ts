/** Start times of the verses in a recording, in milliseconds; null = none yet. */
export type Times = (number | null)[];

/** 83450 → "1:23.4" */
export function formatTime(ms: number): string {
  const tenths = Math.floor(ms / 100);
  return `${Math.floor(tenths / 600)}:${String(Math.floor(tenths / 10) % 60).padStart(2, "0")}.${tenths % 10}`;
}

/** Where the verse ends: the next later start. null = end of the recording. */
export function endOf(times: Times, index: number): number | null {
  const start = times[index] ?? 0;
  return times.slice(index + 1).find((ms): ms is number => ms !== null && ms > start) ?? null;
}

/** A verse that starts before an earlier one: the page would jump back while playing. */
export function isOutOfOrder(times: Times, index: number): boolean {
  const ms = times[index];
  return ms != null && times.slice(0, index).some((before) => before !== null && before > ms);
}

/** Tags are keys, the same in all languages: "Laylat al-Qadr" → "laylat-al-qadr" */
export function toTag(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
