import assert from "node:assert/strict";
import { test } from "node:test";
import { COLLECTIONS, countCollection, fillCollection } from "../app/utils/collections.ts";

const find = (slug: string) => COLLECTIONS.find((c) => c.slug === slug)!;
const labels = (slug: string, duas: Parameters<typeof fillCollection>[1]) =>
  fillCollection(find(slug), duas).map((g) => [g.group.label ?? g.group.weekday, g.duas.map((d) => d.slug)]);

test("Ramadan: days in order, each text in one group only", () => {
  const duas = [
    { slug: "dua-ramadan-19", times: [{ on: 79, day: 19 }] },
    { slug: "dua-ramadan-2", times: [{ on: 79, day: 2 }] },
    {
      slug: "dua-jawshan-kabir",
      times: [
        { on: 79, day: 1 },
        { on: 79, day: 21 },
      ],
    },
    { slug: "dua-baha", times: [{ on: 79, time: 102 }] },
    { slug: "dua-iftitah", times: [{ on: 79 }] },
    { slug: "ziyarat-ladykhadija", times: [{ on: 79, day: 10 }] },
    { slug: "dua-arafat", times: [{ on: 82, day: 9 }] },
  ];
  assert.deepEqual(labels("ramadan", duas), [
    ["days", ["dua-ramadan-2", "dua-ramadan-19"]],
    ["qadr", ["dua-jawshan-kabir"]],
    ["suhoor", ["dua-baha"]],
    ["dates", ["ziyarat-ladykhadija"]],
    ["more", ["dua-iftitah"]],
  ]);
  assert.equal(countCollection(find("ramadan"), duas), 6);
});

test("weekdays: a text for two days appears under both but counts once", () => {
  const duas = [{ slug: "x", times: [{ on: 2 }, { on: 1 }] }];
  assert.deepEqual(labels("weekdays", duas), [
    [2, ["x"]],
    [1, ["x"]],
  ]);
  assert.equal(countCollection(find("weekdays"), duas), 1);
});

test("a collection without texts is empty", () => {
  assert.equal(countCollection(find("shaban"), [{ slug: "dua-kumayl", times: [{ on: 5 }] }]), 0);
});
