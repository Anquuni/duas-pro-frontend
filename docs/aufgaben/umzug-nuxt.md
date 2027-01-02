# Umzug auf Nuxt + PrimeVue

Entschieden am 02.01.2027, kommt zuerst. Das alte Frontend bleibt live, bis das neue alles Nötige kann. Datenbank und API bleiben.

## Schritte

- [ ] Grundgerüst nach Vorbild `gomosque-app/apps/web`: Nuxt 4, PrimeVue mit eigenem Theme, i18n mit `de.json` als Quelle, Tests und CI von Anfang an. Von Beginn an auch als App baubar (Daten direkt von der API, kein reiner Server-Code)
- [ ] Startseite, Menü, Footer, Infoseiten, Impressum, Datenschutz
- [ ] Liste mit Suche und Filter, Ziyarat, Sahifa, Sammlungen
- [ ] Dua-Seite: drei Ansichten, Audio mit Vers-Sprung, Schriftgrößen, zweite Übersetzung, Teilen, Fehler melden
- [ ] Gespeichert mit Offline, Login-Seite, Profil
- [ ] Bearbeiten direkt in der Dua (Rechte aus `translation_editors`)
- [ ] Live-Lesung gleich nach dem neuen Modell, nicht das alte nachbauen ([live-lesung.md](live-lesung.md))
- [ ] Blog nicht übernehmen

## Darf beim Umschalten nicht kaputtgehen

- [ ] Alle Adressen der Sitemap antworten gleich (automatischer Vergleich alt gegen neu: Status, Titel, Canonical, Übersetzung im HTML)
- [ ] Parameter in geteilten Links: `verse`, `view`, `lang2`, `code`
- [ ] Gedruckte QR-Codes der Live-Räume (`/…/live/CODE`)
- [ ] Angemeldete Nutzer, gemerkte Duas und Einstellungen (liegen im Browser) übernehmen
- [ ] Alter Service Worker wird sauber ersetzt, sonst sehen Stammnutzer weiter die alte Seite

## Zu klären

- [ ] Umschalten vor oder nach Ramadan (ca. 08.02.). Vorschlag: spätestens Ende Januar, sonst erst danach
- [ ] Hosting: Vercel behalten oder Hetzner wie GoMosque
- [ ] Neues Repo oder neuer Ordner im bestehenden
