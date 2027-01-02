# Umzug auf Nuxt + PrimeVue

Entschieden am 02.01.2027, kommt zuerst. Das alte Frontend bleibt live, bis das neue alles Nötige kann. Datenbank und API bleiben.

## Schritte

- [ ] Grundgerüst nach Vorbild `gomosque-app/apps/web`: Nuxt 4, PrimeVue mit eigenem Theme, i18n mit `de.json` als Quelle, Tests und CI von Anfang an. Von Beginn an auch als App baubar (Daten direkt von der API, kein reiner Server-Code)
- [ ] Startseite, Menü, Footer, Infoseiten, Impressum, Datenschutz
- [ ] Liste mit Suche und Filter, Ziyarat, Sahifa, Sammlungen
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

## Entschieden

- Es darf sich alles auf einmal ändern (02.01.2027), die Seite wird bisher kaum genutzt. Kein fester Termin, Ramadan ist keine Sperre
- Hosting: Hetzner statt Vercel, eigener kleiner Server (ca. 4–6 € im Monat), Aufbau wie GoMosque (`gomosque-app/deploy/` und `docs/DEPLOY.md`: Docker, Caddy, CI, Monitoring). Liefert auch die Live-Updates der App aus. Vercel bleibt, bis umgeschaltet ist
- Das neue Frontend kommt in einen neuen Ordner im bestehenden Frontend-Repo

## Reihenfolge der Sessions

1. **Eine** Session baut zuerst Grundgerüst, Theme, Startseite, Menü und Footer. Der User schaut sich die Gestaltung an, bevor weitere Seiten folgen
2. Danach lassen sich Dua-Seite, Admin und Live-Lesung getrennt bauen
3. Inhalte ([inhalte.md](inhalte.md)) sind unabhängig vom Umzug und können jederzeit in einer eigenen Session laufen
