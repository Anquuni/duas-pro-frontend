# Technik

## Bearbeiten und Admin

Bewertung (02.01.2027): **Bearbeitet wird an einer Stelle, direkt in der Dua.** Dort sieht man Zusammenhang, Umschrift und Audio. Massenarbeit läuft in der Claude-Session. Eine zweite Bearbeitung als Tabelle lohnt sich erst, wenn mehrere Übersetzer regelmäßig ganze Duas durcharbeiten. Was fehlt, ist der Überblick.

- [ ] Admin-Übersicht, nur lesen und verlinken: je Dua Sprachen vollständig?, Audio, Startzeiten, Tags, zuletzt geändert; Klick öffnet die Dua im Bearbeiten-Modus
- [ ] Fehlermeldungen der Nutzer (`error_reports`) als Liste mit Link zur Zeile; heute gibt es dafür keine Ansicht
- [ ] Änderungsverlauf mit alter Fassung wie `audit_log` bei GoMosque, **bevor** weitere Übersetzer dazukommen; heute steht nur da, wer zuletzt geändert hat
- [ ] Später, bei Bedarf: Zeilen-Tabelle mit Sprachen nebeneinander

## Datenbank

- [ ] **Blog entfernen** (`posts` und `post_translations` sind leer). Reihenfolge: Frontend (Seiten, Footer, Sprachwechsel), dann die Funktionen `posts` und `routes`, zuletzt die Tabellen. Andersherum fällt die Sitemap aus
- [ ] `type`, `book`, `narrator` behalten: `type` trennt Dua und Ziyarat, nach allen dreien wird gefiltert
- [ ] Filter nach Wortanzahl in der API umsetzen oder entfernen, heute ohne Wirkung

## Code

- [ ] Automatische Tests und Prüfung bei jedem Push; heute gibt es keine Tests
- [ ] Hydration-Warnung auf allen geprüften Seiten (Server- und Browser-Ausgabe weichen ab), bestand schon vor dem 02.01.2027
- [ ] Seiten für Dua und Ziyarat zusammenlegen
- [ ] 64 Lint-Warnungen
- SvelteKit 3 entfällt durch den Umzug auf Nuxt
- [ ] Edge Functions behalten; die Seiten sind seit dem 28.12.2026 schnell genug
- [ ] Nicht committete Daten in `duas-pro-scripts` sichten (`input-*`, `output-*`, `registrations_*`)
