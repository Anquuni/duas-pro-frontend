import assert from "node:assert/strict";
import { test } from "node:test";
import { FILTER_KEYS, filterDuas, type Filters } from "../app/utils/filter.ts";
import { matches } from "../app/utils/search.ts";

test("search forgives spelling, vowel signs and apostrophes", () => {
  const kumayl = ["دعاء كميل", "Dua Kumayl", "Bittgebet von Kumayl"];
  for (const q of ["kumayl", "Kumail", "dua kumeil", "kumyl", "كميل", "كُمَيْل", "bitt kum"])
    assert.ok(matches(q, kumayl), q);
  for (const q of ["nudba", "kumayl ashura", "abc"]) assert.ok(!matches(q, kumayl), q);
  assert.ok(matches("aschura", ["Ziyarat Ashura"]));
  assert.ok(matches("arafa", ["Du'a Arafah"]));
  assert.ok(matches("jumma", ["Dua al-Jumma"]));
});

const dua = (slug: string, more = {}) => ({
  slug,
  times: [],
  narrator: null,
  book: null,
  title: { translit: slug },
  minutes: 3,
  reciters: [] as string[],
  ...more,
});
const filters = (f: Partial<Filters>) => ({ ...Object.fromEntries(FILTER_KEYS.map((k) => [k, ""])), ...f }) as Filters;

test("filters combine, sorting by name counts numbers", () => {
  const duas = [
    dua("day-10", { reciters: ["Ali Fani"], narrator: "imam-ali" }),
    dua("day-2", { reciters: ["Ali Fani"], minutes: 20 }),
    dua("sahifa-1", { book: "sahifa-sadschadiyya" }),
  ];
  const slugs = (f: Partial<Filters>) => filterDuas(duas, filters(f)).map((d) => d.slug);
  assert.deepEqual(slugs({}), ["day-10", "day-2", "sahifa-1"]);
  assert.deepEqual(slugs({ sort: "name" }), ["day-2", "day-10", "sahifa-1"]);
  assert.deepEqual(slugs({ audio: "1", length: "short" }), ["day-10"]);
  assert.deepEqual(slugs({ length: "long" }), ["day-2"]);
  assert.deepEqual(slugs({ book: "none" }), ["day-10", "day-2"]);
  assert.deepEqual(slugs({ narrator: "imam-ali", reciter: "Ali Fani" }), ["day-10"]);
});
