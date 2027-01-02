# Umzug auf Nuxt + PrimeVue

Entschieden am 02.01.2027, kommt zuerst. Das alte Frontend bleibt live, bis das neue alles Nötige kann. Datenbank und API bleiben.

## Schritte

Gestaltung am 02.01.2027 freigegeben. Gebaut (02.01.2027): alle Seiten, auf Deutsch. Startseite, Listen mit Suche und Filter, Dua-Seite, Gespeichert mit Offline, Login, Profil, Live-Lesung, Admin, Infoseiten, Sitemap. Der Blog wird nicht übernommen.

- [ ] User: Seiten ansehen und im Admin (Konto admin@kawtharstudio.com) einmal einen Text ändern. Live-Lesung mit echtem Konto klappt (02.01.2027)
- [ ] Nach dem Umschalten: andere Sprachen mit `/translate`. Bis dahin leiten `/en/…`, `/ar/…` usw. auf Deutsch um (`web/server/middleware/language.ts`). Neue Sprache auch dort und in `web/server/routes/sitemap.xml.ts` eintragen
- [ ] Server bei Hetzner, dann umschalten: [DEPLOY.md](../DEPLOY.md). Umgeschaltet wird nur mit Deutsch, die anderen Sprachen werden kaum genutzt und folgen später (User, 02.01.2027)
- [ ] Nach dem Umschalten (Reihenfolge und Umschalten freigegeben vom User, 02.01.2027): API schützen: Duas über den eigenen Server, Schlüssel für andere Anbieter → [technik.md](technik.md#api-schützen)

## Darf beim Umschalten nicht kaputtgehen

- [ ] Alle Adressen der Sitemap antworten gleich. Für Deutsch am 02.01.2027 verglichen (148 Adressen, alle in Ordnung), für die anderen Sprachen nach dem Übersetzen wiederholen
- [ ] Gedruckte QR-Codes der Live-Räume (`/…/live/CODE`) mit einem echten Raum prüfen
- [ ] Nach dem Umschalten im eigenen Browser prüfen: noch angemeldet, gemerkte Duas da, alter Service Worker ersetzt. Gemerkte Duas der alten Seite lädt „Gespeichert“ neu
- [ ] Der Link in der Anmelde-Mail zeigt auf `/en/auth/confirm`; geht über die Umleitung, in Supabase auf `/de/…` ändern
- [ ] Datenschutzerklärung (`web/app/pages/privacy-policy.vue`) mit dem tatsächlichen Betrieb abgleichen (Hetzner, keine Statistik) und rechtlich prüfen lassen
- [ ] `NUXT_PUBLIC_LEGAL_NAME` und `NUXT_PUBLIC_LEGAL_ADDRESS` auf dem Server setzen, sonst fehlt im Impressum der Betreiber

## Entschieden

- **Worum es geht** (User, 02.01.2027): Der größte Nutzen sind Live-Lesung, Audio pro Zeile, später die Übersetzung jeder Zeile in allen Sprachen und vollständige Duas. Das soll die Seite zuerst zeigen
- Es darf sich alles auf einmal ändern (02.01.2027), die Seite wird bisher kaum genutzt. Kein fester Termin, Ramadan ist keine Sperre
- Hosting: Hetzner statt Vercel, eigener kleiner Server (ca. 4–6 € im Monat), Aufbau wie GoMosque (`gomosque-app/deploy/` und `docs/DEPLOY.md`: Docker, Caddy, CI, Monitoring). Liefert auch die Live-Updates der App aus. Vercel bleibt, bis umgeschaltet ist
- Das neue Frontend liegt im Ordner `web/` im bestehenden Frontend-Repo (eigenes pnpm-Projekt)

## Reihenfolge der Sessions

1. **Eine** Session baut zuerst Grundgerüst, Theme, Startseite, Menü und Footer. Der User schaut sich die Gestaltung an, bevor weitere Seiten folgen
2. Danach lassen sich Dua-Seite, Admin und Live-Lesung getrennt bauen
3. Inhalte ([inhalte.md](inhalte.md)) sind unabhängig vom Umzug und können jederzeit in einer eigenen Session laufen
