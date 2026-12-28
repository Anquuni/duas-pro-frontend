# duas.pro – Backlog

Gesammelt am 28.12.2026. Noch nicht priorisiert. Gilt für alle drei Repos (Frontend, `shia-duas-api`, Skripte).

## Aufräumen

- [ ] ESLint fertig einrichten (Konfiguration und Pakete liegen uncommittet im Frontend) und die 3 Fehler und 17 Warnungen aus `npm run check` beheben
- [ ] Liegengebliebene Skripte im Skript-Repo committen (`generate_images.py`, `upload_dua_from_json.py`, `indexnow.py`, `fix-titles.mjs` …)
- [ ] Offener Punkt aus `duas.pro-notes.md`: die Spalten `type` und `book` (eventuell auch `narrator`) aus der Dua-Tabelle entfernen
- [ ] Zugangsdaten aus `duas.pro-notes.md` in einen Passwort-Manager verschieben

## Performance

- [ ] **Eine Dua lädt zu langsam.** Zuerst messen, wohin die Zeit geht: Kaltstart der Edge Function, Abfrage, Größe der Antwort (alle Sprachen und Audio-Timings?) oder SSR
- [ ] Bilder als WebP ausliefern

## Architektur

- [ ] **Weg von Deno?** Hängt mit der Ladezeit zusammen. Möglichkeiten: SvelteKit fragt Supabase direkt ab (RLS ist sowieso da) oder es gibt eigene Server-Routen statt Edge Functions. Erst messen, dann entscheiden.
- [ ] **Eine Dua kann zwei Versionen haben** (z. B. unterschiedliche Überlieferungen oder kurze und lange Fassung). Dafür muss das Datenmodell geändert werden. Zu klären: Wie werden Versionen in der URL und in der Ansicht dargestellt?
- [ ] **Jeder Ramadan-Tag hat einen eigenen Link: ist das gut?** Pro: Suchanfragen wie „Dua Tag 5 Ramadan“ finden genau diese Seite. Contra: 30 sehr ähnliche Seiten. Möglicher Kompromiss: eine Seite mit Tagesauswahl und Ankern, die Tage bleiben trotzdem verlinkbar.

## Seiten und UX

- [ ] Eigenes Menü für Mobilgeräte
- [ ] Startseite, die erklärt, was duas.pro ist (bisher leitet `/` direkt auf `/en/duas` weiter)
- [ ] Login und Registrierung auf einer eigenen Seite wie bei GoMosque
- [ ] „So funktioniert's“ für Live-Lesungen
- [ ] Seite „Gespeichert“ mit dem Hinweis, dass alles Gespeicherte offline verfügbar ist (dafür Service Worker und Cache)

## Inhalt

- [ ] Fehlende Duas ergänzen, Ziel: **Mafatih al-Jinan vollständig**. Zuerst eine Liste machen, was im Vergleich zum Inhaltsverzeichnis fehlt
- [ ] Übersetzungen durchgehen und korrigieren
- [ ] Viele weitere Sprachen anbieten
- [ ] Menüstruktur aus `duas.pro-notes.md` (Bittgebete, Ziyarat, Munajat, Heilige Monate …) mit der Navigation abgleichen

## Apps

- [ ] Apps im App Store und im Play Store anbieten (Capacitor wie bei GoMosque? Das passt auch gut zu „offline verfügbar“)

## Kommunikation

- [ ] Auf die Anfragen über das Kontaktformular antworten. Das Formular ist ein Google Form (`forms.gle/PXRZ8y2fUYiymvnr9`, im Footer verlinkt), die Antworten liegen also in Google Forms bzw. Sheets
