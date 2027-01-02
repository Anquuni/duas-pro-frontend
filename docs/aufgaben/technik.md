# Technik

## Bearbeiten und Admin

Entschieden am 02.01.2027: **Bearbeitet wird nur im Admin**, nicht mehr in der Dua selbst. So lassen sich andere zum Korrigieren einladen und ganze Duas in einem Zug bearbeiten. In der Dua sehen Berechtigte nur einen Link „Bearbeiten“, der genau diese Zeile im Admin öffnet.

- [ ] **Übersicht:** je Dua Lücken bei Sprachen, Audio, Startzeiten, Tags, Beschreibung; dazu offene Fehlermeldungen
- [ ] **Dua bearbeiten:** Zeilen untereinander, Arabisch und Umschrift immer sichtbar, daneben die gewählte Sprache, Audio je Zeile abspielbar. Alles zusammen speichern, mit optionaler Begründung
- [ ] Zeilen einfügen, löschen, verschieben, teilen; Startzeiten; Titel, Beschreibung, Tags, Sammlungen (nur Voll-Editoren)
- [ ] **Fehlermeldungen** (`error_reports`) mit Link zur Zeile; brauchen einen Status (offen, erledigt, abgelehnt)
- [ ] **Einladen** per E-Mail mit Rechten je Sprache (`translation_editors`). Eingeladene sehen nur ihre Sprachen
- [ ] **Verlauf** anzeigen: je Dua und gesamt, gruppiert nach `tx_id` (ein Speichern = ein Eintrag), alte Fassung wiederherstellen. Eingeladene sollen auch den Verlauf ihrer Sprachen sehen (heute nur Voll-Editoren)

### Änderungsverlauf (`audit_log`)

Läuft seit dem 02.01.2027 per Trigger in der Datenbank, unabhängig davon, woher eine Änderung kommt. Erfasst alle Inhalte und die Bearbeitungsrechte. Bewusst nicht: Zähler, Live-Räume und der Inhalt von Fehlermeldungen (persönliche Daten der Besucher).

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
