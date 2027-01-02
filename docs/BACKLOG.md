# duas.pro – Aufgaben

Übersicht und Reihenfolge für alle drei Repos (Frontend, `shia-duas-api`, Skripte). Details je Thema in `aufgaben/`. Erledigtes streichen, Git kennt die Geschichte. Stand 02.01.2027.

## Entscheidung offen

**Auf Nuxt + PrimeVue umziehen?** Empfehlung (02.01.2027): ja. Startseite, Menü, Footer, Filter, Login, Infoseiten, Admin-Tabelle und App werden ohnehin neu gebaut, und GoMosque hat vieles davon schon (Nuxt 4, PrimeVue, Capacitor, signierte Live-Updates, Haptik, `/translate`). Datenbank und API bleiben, alle URLs müssen gleich bleiben. Bis zur Entscheidung im jetzigen Frontend nur Fehler beheben.

## Reihenfolge

1. Korrekturen vom 02.01.2027 pushen: zuerst die API (Action abwarten), dann das Frontend
2. Rechtliches: Datenschutz, Impressum, Google Analytics → [seiten-design.md](aufgaben/seiten-design.md)
3. Inhalte für Schaban (ca. 09./10.01.) und Ramadan (ca. 08.02.) → [inhalte.md](aufgaben/inhalte.md)
4. Entscheidung Nuxt, dann Grundgerüst: Startseite, Menü, Footer, Filter, Infoseiten
5. Login-Seite mit Apple und Google, „Gespeichert“ → [seiten-design.md](aufgaben/seiten-design.md)
6. Live-Lesung unabhängig von einer Dua → [live-lesung.md](aufgaben/live-lesung.md)
7. App mit Live-Updates → [app.md](aufgaben/app.md)
8. Admin-Bereich → [technik.md](aufgaben/technik.md)

Laufend: [seo.md](aufgaben/seo.md), [technik.md](aufgaben/technik.md)

## Nur der User

- [ ] Zugangsdaten aus `duas.pro-notes.md` in den Passwortmanager, Passwort ändern
- [ ] Anfragen aus dem Kontaktformular beantworten (Google Form, im Footer verlinkt)
- [ ] Google Search Console: Sitemap nach dem Deploy neu einreichen
