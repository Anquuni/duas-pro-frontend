import assert from "node:assert/strict";
import { test } from "node:test";
import { endOf, formatTime, isOutOfOrder, toTag } from "../app/utils/start-times.ts";

test("times are shown in minutes, seconds and tenths", () => {
  assert.equal(formatTime(0), "0:00.0");
  assert.equal(formatTime(83450), "1:23.4");
  assert.equal(formatTime(3_599_999), "59:59.9");
});

test("a verse ends where the next later one starts", () => {
  const times = [0, 1000, null, 1000, 4000];
  assert.equal(endOf(times, 0), 1000);
  assert.equal(endOf(times, 1), 4000);
  assert.equal(endOf(times, 4), null);
});

test("finds verses that start before an earlier one", () => {
  const times = [0, 5000, null, 4000, 5000];
  assert.deepEqual(
    times.map((_, i) => isOutOfOrder(times, i)),
    [false, false, false, true, false],
  );
});

test("tags are plain keys", () => {
  assert.equal(toTag("  Laylat al-Qadr "), "laylat-al-qadr");
  assert.equal(toTag("Schutz für Übung, Größe"), "schutz-fuer-uebung-groesse");
  assert.equal(toTag("Duʿāʾ"), "du-a");
  assert.equal(toTag("،؟"), "");
});
