# Technik

## Admin-Bereich

Entscheidung (Vorschlag 02.01.2027): **beides**. Direkt in der Dua bleibt das Korrigieren einzelner Zeilen, weil man den Zusammenhang sieht. Die Admin-Seite ist für Überblick und Massenarbeit.

- [ ] Tabelle aller Duas: Sprachen vollständig?, Audio, Startzeiten, Tags, Beschreibung, zuletzt geändert
- [ ] Je Dua eine Tabelle: Zeilen untereinander, Sprachen nebeneinander, bearbeiten wie in einer Tabellenkalkulation
- [ ] Zeilen einfügen, löschen, verschieben, teilen; Tags und Sammlungen pflegen
- [ ] Fehlermeldungen der Nutzer (`error_reports`) abarbeiten; heute gibt es dafür keine Ansicht
- [ ] Änderungsverlauf mit alter Fassung wie `audit_log` bei GoMosque; heute steht nur da, wer zuletzt geändert hat

## Datenbank

- [ ] **Blog entfernen** (`posts` und `post_translations` sind leer). Reihenfolge: Frontend (Seiten, Footer, Sprachwechsel), dann die Funktionen `posts` und `routes`, zuletzt die Tabellen. Andersherum fällt die Sitemap aus
- [ ] `type`, `book`, `narrator` behalten: `type` trennt Dua und Ziyarat, nach allen dreien wird gefiltert
- [ ] Filter nach Wortanzahl in der API umsetzen oder entfernen, heute ohne Wirkung

## Code

- [ ] Automatische Tests und Prüfung bei jedem Push; heute gibt es keine Tests
- [ ] Hydration-Warnung auf allen geprüften Seiten (Server- und Browser-Ausgabe weichen ab), bestand schon vor dem 02.01.2027
- [ ] Seiten für Dua und Ziyarat zusammenlegen
- [ ] 64 Lint-Warnungen
- [ ] SvelteKit 3 nur, falls wir nicht auf Nuxt umziehen (braucht Vite 7, adapter-vercel 7; Svelte ist bis dahin auf `~5.55.10` festgelegt)
- [ ] Edge Functions behalten; die Seiten sind seit dem 28.12.2026 schnell genug
- [ ] Nicht committete Daten in `duas-pro-scripts` sichten (`input-*`, `output-*`, `registrations_*`)
