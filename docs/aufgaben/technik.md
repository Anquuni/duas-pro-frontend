# Technik

## Bearbeiten und Admin

Entschieden am 02.01.2027: **Bearbeitet wird nur im Admin**, nicht mehr in der Dua selbst. So lassen sich andere zum Korrigieren einladen und ganze Duas in einem Zug bearbeiten. In der Dua sehen Berechtigte nur einen Link „Bearbeiten“, der genau diese Zeile im Admin öffnet.

Gebaut (02.01.2027) unter `/de/admin`: Übersicht mit Lücken, Bearbeiten (Texte, Titel, Beschreibung, Überlieferer, Verse einfügen, verschieben, löschen), Meldungen, Verlauf mit Wiederherstellen, Bearbeiter. Die Rechte prüft die Datenbank in jeder Funktion selbst. Dazu Startzeiten je Aufnahme (`/de/admin/times/…`: Aufnahme läuft, ein Tipp pro Vers), jeden Vers einzeln anhören und Tags. Tags sind Schlüssel ohne Umlaute und Leerzeichen, für alle Sprachen gleich. Eingeladen wird mit einem geheimen Link statt per E-Mail-Adresse, weil neue Konten ohne Bestätigung gelten.

- [ ] Verse teilen
- [ ] Sammlungen bearbeiten
- [ ] Eine Startzeit in der Produktion ist falsch gereiht (Vers beginnt vor einem früheren). Die Seite „Startzeiten“ der Dua zeigt sie rot

### Änderungsverlauf (`audit_log`)

Läuft seit dem 02.01.2027 per Trigger in der Datenbank, unabhängig davon, woher eine Änderung kommt. Erfasst alle Inhalte und die Bearbeitungsrechte. Bewusst nicht: Zähler, Live-Räume und der Inhalt von Fehlermeldungen (persönliche Daten der Besucher).

## API schützen

Beschlossen am 02.01.2027, zusammen mit dem Umzug auf Hetzner. Ziel: Nutzung sehen, begrenzen und sperren können. Kopieren ganz verhindern geht nicht, die Texte stehen öffentlich auf der Website.

- [ ] Website und App lesen Duas über `duas.pro/api` (Nuxt-Server, mit Zwischenspeicher und Anfragelimit pro IP). Derzeit liest `web/` direkt aus der Datenbank
- [ ] Andere Anbieter: eigener Schlüssel je Anbieter mit eigenem Limit, einzeln sperrbar, nur für deren Server
- [ ] Bestehende Nutzer finden (siehe unten) und vor dem Sperren informieren, auch die Anfragen aus dem Kontaktformular
- [ ] README von `shia-duas-api` und Postman-Seite anpassen: Dort steht, dass jeder die API frei nutzen darf
- [ ] Erst danach das direkte Lesen der Dua-Tabellen für `anon` sperren und die alten Edge Functions abschalten. Login und Live-Lesung bleiben direkt an Supabase
- [ ] `count_dua_view` bremsen, der Zähler hat kein Limit

**Wer nutzt die API?** Die Zähler sagen es nicht: `api_calls` stand am 02.01.2027 bei rund 283.000, enthält aber auch die eigene Website, Suchmaschinen und Tests. Herkunft steht nur in den Supabase-Logs (Dashboard → Logs, nur wenige Tage zurück). Abfrage (ClickHouse-SQL, Quelle „Logs“, Zeitraum oben wählen; noch nicht ausprobiert):

```sql
select
  log_attributes['request.headers.referer'] as referer,
  log_attributes['request.headers.user_agent'] as user_agent,
  log_attributes['request.headers.x_client_info'] as client,
  count() as n
from logs
where source = 'edge_logs'
  and (log_attributes['request.path'] like '/functions/v1/%'
    or log_attributes['request.path'] like '/rest/v1/%')
group by referer, user_agent, client
order by n desc
limit 100
```

Ausgewertet am 02.01.2027: Mindestens eine fremde Website lädt direkt aus dem Browser. Rund 48.800 Datenbankabfragen kamen von den eigenen Edge Functions. Wer diese aufruft, steht nicht in `edge_logs`, sondern in `function_edge_logs` (noch nicht ausprobiert):

```sql
select
  log_attributes['request.headers.user_agent'] as user_agent,
  log_attributes['request.pathname'] as path,
  count() as n
from logs
where source = 'function_edge_logs'
group by user_agent, path
order by n desc
limit 300
```

## Datenbank

- [ ] **Blog entfernen** (`posts` und `post_translations` sind leer). Reihenfolge: Frontend (Seiten, Footer, Sprachwechsel), dann die Funktionen `posts` und `routes`, zuletzt die Tabellen. Andersherum fällt die Sitemap aus
- [ ] `type`, `book`, `narrator` behalten: `type` trennt Dua und Ziyarat, nach allen dreien wird gefiltert
- [ ] Filter nach Wortanzahl in der API entfernen (ohne Wirkung); das neue Frontend filtert im Browser

## Code

- [ ] Nach dem Umschalten: altes Frontend löschen, Edge Functions prüfen (das neue Frontend liest direkt aus der Datenbank)
- [ ] Nicht committete Daten in `duas-pro-scripts` sichten (`input-*`, `output-*`, `registrations_*`)
