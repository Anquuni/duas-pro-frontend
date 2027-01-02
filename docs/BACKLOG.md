# duas.pro – Aufgaben

Übersicht und Reihenfolge für alle drei Repos (Frontend, `shia-duas-api`, Skripte). Details je Thema in `aufgaben/`. Erledigtes streichen, Git kennt die Geschichte. Stand 02.01.2027.

## Entschieden (02.01.2027): Umzug auf Nuxt + PrimeVue, zuerst

Startseite, Menü, Footer, Filter, Login, Infoseiten und App werden ohnehin neu gebaut, und GoMosque hat vieles davon schon (Nuxt 4, PrimeVue, Capacitor, signierte Live-Updates, Haptik, `/translate`). Plan: [umzug-nuxt.md](aufgaben/umzug-nuxt.md). Im alten Frontend nur noch Fehler beheben.

## Reihenfolge

1. **Umzug auf Nuxt** → [umzug-nuxt.md](aufgaben/umzug-nuxt.md), Gestaltung und neue Seiten → [seiten-design.md](aufgaben/seiten-design.md)
2. Parallel, weil nicht vom Umzug abhängig: Inhalte für Schaban (ca. 09./10.01.) und Ramadan (ca. 08.02.) → [inhalte.md](aufgaben/inhalte.md)
3. Live-Lesung: nach dem Umschalten den alten Kanal abschalten → [live-lesung.md](aufgaben/live-lesung.md)
4. App mit Live-Updates → [app.md](aufgaben/app.md)
5. Admin: Rest (Startzeiten, Tags, Sammlungen) → [technik.md](aufgaben/technik.md)

Laufend: [seo.md](aufgaben/seo.md), [technik.md](aufgaben/technik.md)

## Nur der User

- [ ] Hetzner: Projekt „duas.pro“ unter admin@kawtharstudio.com anlegen (erst zum Umschalten nötig, Anleitung `gomosque-app/docs/DEPLOY.md`)
- [ ] Ganz zum Schluss, wenn das Backlog abgearbeitet ist (entschieden 02.01.2027): Zugangsdaten aus `duas.pro-notes.md` in den Passwortmanager, Passwort ändern
- [ ] Anfragen aus dem Kontaktformular beantworten (Google Form, im Footer verlinkt)
- [ ] Supabase-Logs: Abfrage aus [technik.md](aufgaben/technik.md#api-schützen) ausführen und Ergebnis an Claude geben (wer nutzt die API?)
- [ ] Google Search Console: Sitemap nach dem Deploy neu einreichen
