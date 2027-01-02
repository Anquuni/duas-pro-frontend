import assert from "node:assert/strict";
import { test } from "node:test";
import { daysUntilMonth, isForHijriDate, isForWeekday, todayIn } from "../app/utils/today.ts";

test("weekday and Hijri date in the given time zone", () => {
  const today = todayIn("Europe/Berlin", new Date("2027-01-02T09:00:00Z"));
  assert.deepEqual(today, { weekday: 7, hijriDay: 24, hijriMonth: 7, hijriYear: 1448 });
  // 23:30 UTC on Saturday is already Sunday in Berlin
  assert.equal(todayIn("Europe/Berlin", new Date("2027-01-02T23:30:00Z")).weekday, 1);
});

test("recommended by weekday", () => {
  const kumayl = [
    { on: 5, time: 4 },
    { on: 54, time: 0 },
  ];
  assert.equal(isForWeekday(kumayl, 5), true);
  assert.equal(isForWeekday(kumayl, 6), false);
});

test("recommended by Hijri date: a single day or the whole month", () => {
  const ramadan19 = { weekday: 1, hijriDay: 19, hijriMonth: 9, hijriYear: 1448 };
  assert.equal(isForHijriDate([{ on: 79, day: 19, time: 5 }], ramadan19), true);
  assert.equal(isForHijriDate([{ on: 79, day: 21 }], ramadan19), false);
  assert.equal(isForHijriDate([{ on: 79 }], ramadan19), true);
  assert.equal(isForHijriDate([{ on: 82, day: 19 }], ramadan19), false);
});

test("days until a Hijri month", () => {
  const now = new Date("2027-01-02T09:00:00Z");
  assert.equal(daysUntilMonth(7, "Europe/Berlin", now), 0);
  const days = daysUntilMonth(9, "Europe/Berlin", now);
  assert.ok(days >= 36 && days <= 38, String(days));
});
