# Umzug auf Nuxt + PrimeVue

Entschieden am 02.01.2027, kommt zuerst. Das alte Frontend bleibt live, bis das neue alles Nötige kann. Datenbank und API bleiben.

## Schritte

Gestaltung am 02.01.2027 freigegeben. Gebaut: Startseite, Menü, Footer, Einstellungen, Sammlungen, Infoseiten, Impressum, Datenschutz (Entwurf).

- [ ] Liste mit Suche und Filter, Ziyarat, Sahifa
- [ ] Dua-Seite: drei Ansichten, Audio mit Vers-Sprung, Schriftgrößen, zweite Übersetzung, Teilen, Fehler melden
- [ ] Gespeichert mit Offline, Login-Seite, Profil
- [ ] Admin zum Bearbeiten ([technik.md](technik.md)); in der Dua nur ein Link dorthin
- [ ] Live-Lesung gleich nach dem neuen Modell, nicht das alte nachbauen ([live-lesung.md](live-lesung.md))
- [ ] Blog nicht übernehmen

## Darf beim Umschalten nicht kaputtgehen

- [ ] Alle Adressen der Sitemap antworten gleich (automatischer Vergleich alt gegen neu: Status, Titel, Canonical, Übersetzung im HTML)
- [ ] Parameter in geteilten Links: `verse`, `view`, `lang2`, `code`
- [ ] Gedruckte QR-Codes der Live-Räume (`/…/live/CODE`)
- [ ] Angemeldete Nutzer, gemerkte Duas und Einstellungen (liegen im Browser) übernehmen
- [ ] Alter Service Worker wird sauber ersetzt, sonst sehen Stammnutzer weiter die alte Seite
- [ ] Datenschutzerklärung (`web/app/pages/privacy-policy.vue`) mit dem tatsächlichen Betrieb abgleichen (Hetzner, keine Statistik) und rechtlich prüfen lassen
- [ ] `NUXT_PUBLIC_LEGAL_NAME` und `NUXT_PUBLIC_LEGAL_ADDRESS` auf dem Server setzen, sonst fehlt im Impressum der Betreiber
- [ ] Platzhalterseite `web/app/pages/[...path].vue` löschen

## Entschieden

- **Worum es geht** (User, 02.01.2027): Der größte Nutzen sind Live-Lesung, Audio pro Zeile, später die Übersetzung jeder Zeile in allen Sprachen und vollständige Duas. Das soll die Seite zuerst zeigen
- Es darf sich alles auf einmal ändern (02.01.2027), die Seite wird bisher kaum genutzt. Kein fester Termin, Ramadan ist keine Sperre
- Hosting: Hetzner statt Vercel, eigener kleiner Server (ca. 4–6 € im Monat), Aufbau wie GoMosque (`gomosque-app/deploy/` und `docs/DEPLOY.md`: Docker, Caddy, CI, Monitoring). Liefert auch die Live-Updates der App aus. Vercel bleibt, bis umgeschaltet ist
- Das neue Frontend liegt im Ordner `web/` im bestehenden Frontend-Repo (eigenes pnpm-Projekt)

## Reihenfolge der Sessions

1. **Eine** Session baut zuerst Grundgerüst, Theme, Startseite, Menü und Footer. Der User schaut sich die Gestaltung an, bevor weitere Seiten folgen
2. Danach lassen sich Dua-Seite, Admin und Live-Lesung getrennt bauen
3. Inhalte ([inhalte.md](inhalte.md)) sind unabhängig vom Umzug und können jederzeit in einer eigenen Session laufen
