import type { RecitationTime } from "./today";

/**
 * Collections of duas by occasion or person. Most follow from the recitation times in the database
 * (codes: today.ts), so a newly imported dua shows up by itself, and a collection without any text yet
 * stays hidden. Those about a person are picked by hand; they move to the database (`collections`) once
 * the admin can edit them.
 */
export interface Entry {
  slug: string;
  times: RecitationTime[];
}
export interface Group {
  /** Key in de.json under collection.group */
  label?: string;
  /** 1 = Sunday … 7 = Saturday: the heading is the name of the day */
  weekday?: number;
  /** Numbered days of a month, shown as a calendar instead of rows */
  calendar?: boolean;
  match: (dua: Entry) => boolean;
}
export interface Collection {
  slug: string;
  icon: string;
  /** Hijri month it belongs to: for "in 37 days" */
  month?: number;
  groups: Group[];
}

const on =
  (code: number, test: (t: RecitationTime) => boolean = () => true) =>
  (d: Entry) =>
    d.times.some((t) => t.on === code && test(t));
const slugs = (list: string[]) => (d: Entry) => list.includes(d.slug);
const QADR = [19, 21, 23];
const isQadr = on(79, (t) => QADR.includes(t.day ?? 0));
/** dua-ramadan-7 → 7 */
export const ramadanDay = (slug: string) => Number(/^dua-ramadan-(\d+)$/.exec(slug)?.[1] ?? 0);

export const COLLECTIONS: Collection[] = [
  {
    slug: "daily-prayers",
    icon: "sunrise",
    groups: [
      {
        label: "beforePrayer",
        match: slugs(["dua-wudu", "dua-before-prayer", "dua-between-adhan-iqamah", "dua-after-iqamah"]),
      },
      {
        label: "afterPrayer",
        match: slugs([
          "tasbih-fatima-zahra",
          "dua-wahda",
          "dua-allahumma-anta-as-salam",
          "dua-allahumma-ihdini-min-indik",
          "dua-ilahi-hadhihi-salati",
          "dua-allahumma-inna-maghfirataka",
        ]),
      },
      {
        label: "byPrayer",
        match: slugs([
          "dua-after-fajr",
          "dua-after-fajr-maghrib",
          "dua-after-dhuhr",
          "dua-after-asr",
          "dua-after-maghrib",
          "dua-after-isha",
        ]),
      },
    ],
  },
  { slug: "shaban", icon: "crescent", month: 8, groups: [{ match: on(78) }] },
  {
    slug: "ramadan",
    icon: "crescent",
    month: 9,
    groups: [
      { label: "days", calendar: true, match: (d) => ramadanDay(d.slug) > 0 },
      { label: "qadr", match: isQadr },
      // Times of day as used by duaplayer.org: 102 before dawn, 111 at sunset, 12 after the prayers
      { label: "suhoor", match: on(79, (t) => t.time === 102) },
      { label: "iftar", match: on(79, (t) => t.time === 111) },
      { label: "prayers", match: on(79, (t) => t.time === 12) },
      { label: "dates", match: on(79, (t) => !!t.day) },
      { label: "more", match: on(79) },
    ],
  },
  { slug: "laylat-al-qadr", icon: "stars", groups: [{ match: (d) => isQadr(d) && !ramadanDay(d.slug) }] },
  {
    slug: "weekdays",
    icon: "week",
    groups: [2, 3, 4, 5, 6, 7, 1].map((weekday) => ({ weekday, match: on(weekday) })),
  },
  {
    slug: "imam-mahdi",
    icon: "sunrise",
    groups: [{ match: slugs(["dua-aahad", "dua-nudbah", "dua-hujjat", "ziyarat-aal-yaseen"]) }],
  },
  {
    slug: "imam-husayn",
    icon: "flag",
    groups: [
      {
        match: (d) => slugs(["ziyarat-ashura", "ziyarat-warith"])(d) || d.slug.startsWith("ziyarat-imam-hussayn"),
      },
    ],
  },
  { slug: "eid-al-fitr", icon: "lantern", month: 10, groups: [{ match: on(80) }] },
];

/** The texts of a collection by group. Each appears once, in the first group it fits; empty groups are dropped. */
export function fillCollection<T extends Entry>(collection: Collection, duas: T[]) {
  const left = new Set(duas);
  return collection.groups
    .map((group) => {
      const found = [...left].filter(group.match);
      // A text for two weekdays belongs under both
      if (group.weekday === undefined) found.forEach((d) => left.delete(d));
      if (group.calendar) found.sort((a, b) => ramadanDay(a.slug) - ramadanDay(b.slug));
      return { group, duas: found };
    })
    .filter((g) => g.duas.length);
}

export const countCollection = (collection: Collection, duas: Entry[]) =>
  new Set(fillCollection(collection, duas).flatMap((g) => g.duas)).size;
