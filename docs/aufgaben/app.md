# App (iOS und Android)

- [ ] `.well-known/apple-app-site-association` und `assetlinks.json` im neuen Frontend anlegen (`web/public/.well-known/`); auf der alten Seite stehen nur Platzhalter

Capacitor mit mitgelieferter Web-App und signierten Live-Updates, Vorbild `gomosque-app/apps/web` (`capacitor.config.ts`, `plugins/live-update.client.ts`, `scripts/build-app.ts`, `docs/APPSTORE.md`).

- [ ] Im heutigen Frontend laden viele Seiten ihre Daten über Server-Code (`+page.server.ts`). In der App gibt es keinen Server, die Daten müssen direkt von der API kommen. Mit Nuxt entsteht das gleich richtig
- [ ] Live-Updates wie GoMosque: signiert, je nativer Hauptversion ein eigener Ordner, Rückfall bei Fehlstart
- [ ] Haptik sparsam: Merken, Verswechsel, Ergebnis einer Aktion. Zähler für Wiederholungen (Tasbih) mit Vibration
- [ ] Offline: gemerkte Duas mit Audio im Dateisystem statt im Browser-Cache
- [ ] Audio bei gesperrtem Bildschirm mit Titel und Steuerung
- [ ] Links: `.well-known`-Dateien enthalten noch Platzhalter (Team-ID, SHA-256). App-ID `com.duaspro.app` prüfen, sie ist später nicht änderbar

## Native Pakete gleich in Version 1

Live-Updates ändern nur Web-Code. Was nativ ist, muss im Store-Build stecken. Deshalb von Anfang an:

| Zweck                 | Paket                                                                                   |
| --------------------- | --------------------------------------------------------------------------------------- |
| Grundlage             | `app`, `browser`, `network`, `preferences`, `splash-screen`, `keyboard`, `app-launcher` |
| Live-Updates          | `@capawesome/capacitor-live-update`                                                     |
| Bedienung             | `haptics`, `share`, `screen-orientation`, `@capacitor-community/keep-awake`             |
| Offline               | `filesystem`, `file-transfer`                                                           |
| Erinnerungen und Push | `local-notifications`, `@capacitor-firebase/messaging`, `@capawesome/capacitor-badge`   |
| Login                 | natives Apple- und Google-Login (Plugin auswählen)                                      |
| Audio                 | Plugin für Hintergrund-Wiedergabe auswählen, iOS-Hintergrundmodus „Audio“               |
| Bewertung             | `@capacitor-community/in-app-review`                                                    |

Nicht auf Vorrat: Standort, Kamera, Kontakte. Ungenutzte Berechtigungen führen bei der Prüfung zu Rückfragen. QR-Codes der Live-Lesung öffnet die normale Kamera-App.

**Aus GoMosque gelernt:** keine Platzhalter-Formulare in der App (Ablehnungsgrund), native Funktionen nur über eine Hülle aufrufen, die ohne Plugin nichts tut, und Audio-Hintergrundmodus nur mit sichtbar funktionierender Wiedergabe einreichen.
