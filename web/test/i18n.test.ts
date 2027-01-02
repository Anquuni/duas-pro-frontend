import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { COLLECTIONS } from "../app/utils/collections.ts";

type Messages = { [key: string]: string | Messages };
const root = join(import.meta.dirname, "..");
const de = JSON.parse(readFileSync(join(root, "i18n/locales/de.json"), "utf8")) as Messages;
const lookup = (key: string) =>
  key.split(".").reduce<string | Messages | undefined>((n, k) => (typeof n === "object" ? n[k] : undefined), de);

test("every text used in the code exists in German", () => {
  const files = readdirSync(join(root, "app"), { recursive: true, encoding: "utf8" }).filter((f) =>
    /\.(vue|ts)$/.test(f),
  );
  const missing = files.flatMap((file) => {
    const code = readFileSync(join(root, "app", file), "utf8");
    // t("a.b") and the label keys kept in lists: label: "nav.duas"
    const keys = [...code.matchAll(/\bt\("([\w.-]+)"|\blabel: "([\w-]+\.[\w.-]+)"/g)].map((m) => m[1] ?? m[2]!);
    return keys.filter((key) => typeof lookup(key) !== "string").map((key) => `${file}: ${key}`);
  });
  assert.deepEqual(missing, []);
});

test("every collection has its texts", () => {
  const missing = COLLECTIONS.flatMap((c) => [
    `collection.${c.slug}.title`,
    `collection.${c.slug}.text`,
    ...c.groups.flatMap((g) => (g.label ? [`collection.group.${g.label}`] : [])),
  ]).filter((key) => typeof lookup(key) !== "string");
  assert.deepEqual(missing, []);
});
