# Technik

## Bearbeiten und Admin

Entschieden am 02.01.2027: **Bearbeitet wird nur im Admin**, nicht mehr in der Dua selbst. So lassen sich andere zum Korrigieren einladen und ganze Duas in einem Zug bearbeiten. In der Dua sehen Berechtigte nur einen Link „Bearbeiten“, der genau diese Zeile im Admin öffnet.

Gebaut (02.01.2027) unter `/de/admin`: Übersicht mit Lücken, Bearbeiten (Texte, Titel, Beschreibung, Überlieferer, Verse einfügen, verschieben, löschen), Meldungen, Verlauf mit Wiederherstellen, Bearbeiter. Die Rechte prüft die Datenbank in jeder Funktion selbst. Eingeladen wird mit einem geheimen Link statt per E-Mail-Adresse, weil neue Konten ohne Bestätigung gelten.

- [ ] Verse teilen
- [ ] Startzeiten setzen, Aufnahme je Vers anhören
- [ ] Tags und Sammlungen bearbeiten

### Änderungsverlauf (`audit_log`)

Läuft seit dem 02.01.2027 per Trigger in der Datenbank, unabhängig davon, woher eine Änderung kommt. Erfasst alle Inhalte und die Bearbeitungsrechte. Bewusst nicht: Zähler, Live-Räume und der Inhalt von Fehlermeldungen (persönliche Daten der Besucher).

## Datenbank

- [ ] **Blog entfernen** (`posts` und `post_translations` sind leer). Reihenfolge: Frontend (Seiten, Footer, Sprachwechsel), dann die Funktionen `posts` und `routes`, zuletzt die Tabellen. Andersherum fällt die Sitemap aus
- [ ] `type`, `book`, `narrator` behalten: `type` trennt Dua und Ziyarat, nach allen dreien wird gefiltert
- [ ] Filter nach Wortanzahl in der API entfernen (ohne Wirkung); das neue Frontend filtert im Browser

## Code

- [ ] Nach dem Umschalten: altes Frontend löschen, Edge Functions prüfen (das neue Frontend liest direkt aus der Datenbank)
- [ ] Nicht committete Daten in `duas-pro-scripts` sichten (`input-*`, `output-*`, `registrations_*`)
