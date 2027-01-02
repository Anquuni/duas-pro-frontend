# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Wo wir weitermachen

Offene Aufgaben, Entscheidungen und Messwerte stehen in **`docs/BACKLOG.md`** (Übersicht und Reihenfolge), Details je Thema in `docs/aufgaben/`. Zu Beginn einer Sitzung dort anfangen, neue Wünsche dort eintragen und Erledigtes streichen (Git kennt die Geschichte).

Kommunikation und Doku auf Deutsch, Code und Commits auf Englisch.

Das neue Frontend (Nuxt) entsteht in `web/`, siehe `web/README.md`. Alles Folgende beschreibt das alte SvelteKit-Frontend.

## Texte und Übersetzungen

- **Oberflächentexte beim Entwickeln nur auf Deutsch:** Neue oder geänderte Texte kommen als Schlüssel in `src/lib/translations/de.ts` und per `$t("…")` in die Komponente, nicht fest in den Code. Die anderen Sprachdateien dabei nicht anfassen; bis zur Übersetzung erscheint dort Deutsch (Rückfall in `i18n.ts`).
- **Übersetzt wird getrennt**, nur auf Anweisung des Users mit `/translate`, wie bei GoMosque (`../../gomosque-app/.claude/skills/translate/SKILL.md`). Den Skill gibt es hier noch nicht, siehe `docs/aufgaben/inhalte.md`. Fehlen nach einer Änderung Übersetzungen, am Ende in einem Satz darauf hinweisen.
- **Auch Duas werden in der Claude-Session übersetzt**, nicht mehr mit den OpenAI-Skripten.

## Commands

```bash
npm run dev       # Start dev server (Vite, listens on 0.0.0.0)
npm run build     # Production build (needs Node 20/22/24, use Node 24 via fnm)
npm run check     # svelte-check (must stay at 0 errors, 0 warnings)
npm run lint      # prettier --check + eslint (0 errors; warnings are tolerated)
npm run format    # Run Prettier formatter
```

No test runner is configured. Before committing: `npm run check` and `npm run lint` green.

For local testing against production data (read-only): `npx vite dev --mode production` uses `.env.production`. `.env.local` points to a local Supabase stack (`supabase start` in `../shia-duas-api`).

## Git & Deploy

- Commit directly on `main`, small topical commits (`feat(dua): …`, `fix: …`, `perf: …`). Pushing is allowed any time without asking (2027-01-02) once check, lint and build are green; verify live afterwards.
- Push to `main` = production deploy on Vercel (project `duas-pro/duas-pro-frontend`).
- If a change needs new DB migrations or RPCs, push `../shia-duas-api` first and wait for its GitHub Action, then the frontend.
- Vercel: functions run in `fra1` next to Supabase (eu-central-1), runtime Node 24 (`svelte.config.js`, `engines` in `package.json`). Env vars via `npx vercel env …` (the CLI is linked; `vercel link` appends a token to `.env.local`, remove it).
- `PUBLIC_BASE_URL` in production is `https://www.duas.pro` (apex redirects to www).

## Stack

- **SvelteKit 2 + Svelte 5** (file-based routing, SSR, runes syntax: `$state`, `$derived`, `$effect`, `$props`)
- **Vite 6** as build tool
- **Tailwind CSS 3** for styling
- **shadcn-svelte / Bits UI** for accessible headless components (`src/lib/components/ui/`)
- **Supabase** for auth and database (via `@supabase/ssr`)
- **TypeScript** with strict mode

## Architecture

### Routing & i18n

All user-facing pages live under `src/routes/[[lang]]/`. The optional `[lang]` segment supports `en`, `ar`, `de`, `fa`, `tr`, and `translit`. Language detection happens in `src/hooks.server.ts` via the `Accept-Language` header, which redirects users to the appropriate language prefix. The root layout sets `settingsStore.systemLanguage` from the URL before rendering, on the server too; never rely on `onMount` for the language, or pages get server-rendered in English.

The server hook chain uses `sequence()`: language redirect → HTML `lang`/`dir` attribute injection → Supabase client setup → auth guard for protected routes.

### State Management

Feature-scoped Svelte stores follow the `{feature}.store.ts` naming convention:

| Store              | Location                                     | Purpose                                                                           |
| ------------------ | -------------------------------------------- | --------------------------------------------------------------------------------- |
| `settingsStore`    | `src/lib/settings/settings.store.ts`         | Theme, language, font sizes, transliteration toggle — persisted to `localStorage` |
| `duaStore`         | `src/lib/dua-detail/dua.store.ts`            | Current view mode (line-by-line, full, presentation) and verse position           |
| `headerStore`      | `src/lib/header/header.store.ts`             | Header visibility and dua page metadata                                           |
| `liveReadingStore` | `src/lib/live-reading/live-reading.store.ts` | Realtime group reading session state                                              |

### Feature Modules

Code is organized by feature under `src/lib/`:

- **`dua-detail/`** — Individual dua page logic: multiple view modes, audio player with timestamp sync, multi-language display
- **`dua-discovery/`** — Dua grid, filtering by tags/narrator/type, pagination
- **`collections/`** — Curated dua collection pages
- **`posts/`** — Blog content
- **`live-reading/`** — Realtime group reading sessions (Supabase Realtime)
- **`settings/`** — Settings panel UI and store
- **`header/`** — Top navigation bar
- **`types/`** — Shared TypeScript types (e.g. `dua.model.ts`: `Dua`, `DuaLine`, `DuaRecitation`)
- **`translations/`** — UI string translations keyed by language
- **`components/ui/`** — shadcn-svelte components (buttons, dialogs, sheets, etc.)

### RTL / Multi-Language

The settings store exposes an `isRtl` flag. Arabic and Persian content uses RTL layout. CSS custom properties are used for dynamic per-language font sizes (primary/secondary/tertiary) set from the settings store.

### Key Utilities

- `src/lib/utils.ts` — `cn()` (Tailwind class merge) and `flyAndScale` Svelte transition
- `src/lib/SEOHead.svelte` — Reusable SEO `<meta>` tag component used on all content pages

### Performance notes

- Dua/ziyarat pages fetch content via `$lib/server/dua-cache.ts`: 5-minute in-memory cache for guests, bypassed when an `sb-…` auth cookie is present. Never mutate the returned object (it is shared).
- Do not add CDN caching (`s-maxage`) to SSR pages: Vercel's cache key ignores cookies, and the root layout serializes the request cookies into the page.
- `DuaLineViews` renders only the active tab; verse elements use `id="verse-N"` and must stay unique.
- In `{@html}` with translations use `$tHtml` (escapes interpolated values), not `$t`.
