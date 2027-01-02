# duas.pro – neues Frontend (Nuxt)

Ersetzt das SvelteKit-Frontend eine Ebene höher, Plan und Stand: `../docs/aufgaben/umzug-nuxt.md`. Aufbau nach `gomosque-app/apps/web`, eigenes pnpm-Projekt.

```bash
cp .env.example .env   # Werte aus ../.env.production
pnpm install
pnpm dev               # http://localhost:3000/de
pnpm format:check && pnpm lint && pnpm typecheck && pnpm test && pnpm build
pnpm build:app         # statische Fassung für die App (.output-app/public)
```

- **Daten** kommen direkt von der Supabase-API (`app/composables/useDuas.ts`), nie über Server-Routen: Die App hat keinen Server.
- **Texte** nur in `i18n/locales/de.json`, per `t("…")`. Ein Test meldet fehlende Schlüssel.
- **Gestaltung „Türkisglasur“**: schwarze Schrift auf Türkis, Granatrot nur für die Live-Lesung. Farben in `app/assets/css/base.css` (Seite) und `app/theme.ts` (PrimeVue). Arabisch in Uthman, Überschriften Readex Pro, Text Source Sans 3.
- **Symbole** je Textart in `app/components/TypeIcon.vue`, das Kachelband in `TileFrieze.vue`. Möglichst wenig Text, lieber Symbol oder Bewegung.
- **Sammlungen** in `app/utils/collections.ts`, Bücher in `books.ts`. Der Vers der Startseite mit Ton und Sprachen steht in `hero-verse.ts`.
- **Betreiber** im Impressum kommt aus `NUXT_PUBLIC_LEGAL_NAME` und `NUXT_PUBLIC_LEGAL_ADDRESS`, weil das Repo öffentlich ist.
- **Einstellungen** in `useSettings` nutzen denselben `localStorage`-Eintrag wie das alte Frontend.
- **PrimeVue-Komponenten** vor der Nutzung in `nuxt.config.ts` unter `components.include` eintragen.
- `app/pages/[...path].vue` ist der Platzhalter für noch fehlende Seiten; vor dem Umschalten löschen.
