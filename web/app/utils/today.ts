/**
 * Which texts are recommended on which day, from `duas.recommended_recitation_times`. The codes come
 * from duaplayer.org:
 *   on 1–7     weekday, 1 = Sunday … 7 = Saturday
 *   on 71–82   Hijri month, 71 = Muharram … 82 = Dhu al-Hijja, optionally with `day`
 * Other codes (51–62, and everything in `time`) are not documented and therefore ignored.
 */
export interface RecitationTime {
  on: number;
  day?: number;
  time?: number;
}

export interface Today {
  /** 1 = Sunday … 7 = Saturday */
  weekday: number;
  hijriDay: number;
  /** 1 = Muharram … 12 = Dhu al-Hijja */
  hijriMonth: number;
  hijriYear: number;
}

export function todayIn(timeZone: string, now = new Date()): Today {
  const short = new Intl.DateTimeFormat("en-US", { timeZone, weekday: "short" }).format(now);
  // Calculated calendar: the sighted moon may differ by a day
  const parts = new Intl.DateTimeFormat("en-US-u-ca-islamic-umalqura-nu-latn", {
    timeZone,
    day: "numeric",
    month: "numeric",
    year: "numeric",
  }).formatToParts(now);
  const num = (type: string) => parseInt(parts.find((p) => p.type === type)?.value ?? "0", 10);
  return {
    weekday: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(short) + 1,
    hijriDay: num("day"),
    hijriMonth: num("month"),
    hijriYear: num("year"),
  };
}

export const isForWeekday = (times: RecitationTime[], weekday: number) => times.some((t) => t.on === weekday);

/** Recommended on exactly this Hijri day, or throughout the month */
export const isForHijriDate = (times: RecitationTime[], today: Today) =>
  times.some((t) => t.on === 70 + today.hijriMonth && (t.day === undefined || t.day === today.hijriDay));

/** Days until a Hijri month begins (calculated, so a day more or less); 0 while it lasts. */
export function daysUntilMonth(month: number, timeZone: string, now = new Date()): number {
  for (let days = 0; days < 360; days++)
    if (todayIn(timeZone, new Date(now.getTime() + days * 86_400_000)).hijriMonth === month) return days;
  return 360;
}
