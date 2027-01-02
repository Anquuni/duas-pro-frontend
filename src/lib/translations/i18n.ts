import { settingsStore } from "$lib/settings/settings.store";
import { derived } from "svelte/store";
import ar from "./ar";
import de from "./de";
import en from "./en";
import fa from "./fa";
import tr from "./tr";
import ur from "./ur";

const translations: Record<string, Record<string, unknown>> = { ar, de, en, fa, tr, ur };

export const locales = Object.keys(translations);

function lookup(locale: string, key: string): unknown {
  let value: unknown = translations[locale];
  for (const part of key.split(".")) {
    value = (value as Record<string, unknown>)?.[part];
  }
  return value;
}

function translate(locale: string, key: string, vars: Record<string, string | number | null | undefined>): string {
  if (!key) throw new Error("no key provided to $t()");
  if (!locale) throw new Error(`no locale provided for key "${key}"`);

  // New texts are written in German first and translated later
  let value = lookup(locale, key) ?? lookup("de", key);

  if (typeof value !== "string") throw new Error(`no translation found for ${locale}.${key}`);

  Object.keys(vars).forEach((k) => {
    value = (value as string).replace(new RegExp(`{{${k}}}`, "g"), String(vars[k] ?? ""));
  });

  return value as string;
}

const escapeHtml = (v: string | number | null | undefined) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * Like `$t`, but HTML-escapes the interpolated values, so the result can go
 * into `{@html}` when the translation string itself contains markup.
 */
export const tHtml = derived(
  settingsStore,
  ($settingsStore) =>
    (key: string, vars: Record<string, string | number | null | undefined> = {}) =>
      translate(
        $settingsStore.systemLanguage,
        key,
        Object.fromEntries(Object.entries(vars).map(([k, v]) => [k, escapeHtml(v)])),
      ),
);

export const t = derived(
  settingsStore,
  ($settingsStore) =>
    (key: string, vars: Record<string, string | number | null | undefined> = {}) =>
      translate($settingsStore.systemLanguage, key, vars),
);
