import type { Entry } from "./collections";
import { COLLECTIONS, fillCollection } from "./collections.ts";
import { matches } from "./search.ts";

/** The filters of a list, as they stand in the address. Empty string = off. */
export const FILTER_KEYS = [
  "search-word",
  "narrator",
  "occasion",
  "reciter",
  "length",
  "audio",
  "book",
  "sort",
] as const;
export type FilterKey = (typeof FILTER_KEYS)[number];
export type Filters = Record<FilterKey, string>;

export interface Filterable extends Entry {
  narrator: string | null;
  book: string | null;
  title: Record<string, string>;
  minutes: number | null;
  reciters: string[];
}

export const LENGTHS = { short: [0, 5], medium: [5, 15], long: [15, Infinity] } as const;

export function filterDuas<T extends Filterable>(duas: T[], f: Filters): T[] {
  const occasion = COLLECTIONS.find((c) => c.slug === f.occasion);
  const inOccasion = occasion && new Set(fillCollection(occasion, duas).flatMap((g) => g.duas));
  const length = LENGTHS[f.length as keyof typeof LENGTHS];
  const found = duas.filter(
    (d) =>
      (!f["search-word"] || matches(f["search-word"], [...Object.values(d.title), d.slug])) &&
      (!f.narrator || d.narrator === f.narrator) &&
      (!inOccasion || inOccasion.has(d)) &&
      (!f.reciter || d.reciters.includes(f.reciter)) &&
      (!f.audio || d.reciters.length > 0) &&
      (!f.book || (f.book === "none" ? !d.book : d.book === f.book)) &&
      (!length || (d.minutes !== null && d.minutes > length[0] && d.minutes <= length[1])),
  );
  if (f.sort !== "name") return found;
  // Texts from a book without a transliterated title are numbered in the address: 12-his-supplication-…
  const name = (d: T) => d.title.translit ?? d.slug;
  return found.sort((a, b) => name(a).localeCompare(name(b), "de", { numeric: true }));
}
