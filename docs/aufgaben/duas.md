# Duas: was fehlt, was zu korrigieren ist

Gemeinsame Arbeitsliste für alle Sitzungen. Stand 02.01.2027. Was hier nicht steht, gilt nicht als offen; vor dem Anlegen trotzdem in der Datenbank prüfen, ob es die Dua schon gibt (arabischen Text vergleichen, nicht nur den Slug).

## So arbeiten mehrere Sitzungen daran

1. `git pull`, dann beim Paket unter „In Arbeit“ Sitzungsname und Datum eintragen, sofort committen und pushen. Ein vergebenes Paket nicht anfassen.
2. Quelle lesen: `python3 duaspro/addition/duas_org.py …` (in `duas-pro-scripts`), arabischen Text mit einer zweiten Fassung abgleichen.
3. Nur Deutsch übersetzen, nach dem arabischen Text. Titel und Beschreibung gleich auch in `tr`, `fa`, `ur`, sonst steht dort „undefined“ im Seitentitel.
4. Eigener Ordner je Paket: `duas-pro-scripts/duaspro/addition/input-JJJJ-MM-TT-<paket>/`. Quelle (`source_url`, wenn bekannt `source_reference`) ist Pflicht, Bilder lassen wir weg.
5. Probelauf, **Vorschau für den User, erst nach Freigabe schreiben**. Import und Format: `duas-pro-scripts/CLAUDE.md`.
6. Live prüfen, Zeile hier löschen, committen und pushen.

## Fehlt

| Paket                          | Inhalt                                                                           | Quelle auf duas.org                                                    | Umfang                                     | In Arbeit                                           |
| ------------------------------ | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------ | --------------------------------------------------- |
| **A** vor Ramadan (ca. 08.02.) | Mondsichtung: vier kurze Duas (Text 4 dort ist Sahifa 43, schon da)              | `ramadan-dua-moonsighting`                                             | ca. 35 Zeilen                              | „Fehlende Duas für Schaban und Ramadan“, 02.01.2027 |
| **A**                          | Jede Nacht: „Allahumma Rabba Schahri Ramadan“ und vier weitere                   | `ramadan-every-night-dua`                                              | 69 Zeilen                                  | „Fehlende Duas für Schaban und Ramadan“, 02.01.2027 |
| **A**                          | Letzte zehn Nächte, allgemeine Duas; letzter Freitag                             | `ramadan-dua-last-10-nights`                                           | ca. 35 Zeilen ohne die lange „Innaka Kult“ | „Fehlende Duas für Schaban und Ramadan“, 02.01.2027 |
| **B** vor Ramadan              | Eigene Dua je Nacht 21–30                                                        | `ramadan-day-21` bis `-30`, Nacht 21 auch `ramadan-dua-last-10-nights` | ca. 250 Zeilen                             |                                                     |
| **C** zurückgestellt           | Lange Tagesduas, Salawat, Tasbih                                                 | `ramadan-dua-daytime-daily`                                            | ca. 1.200 Zeilen                           |                                                     |
| **C**                          | Erster Ramadan-Tag: nach Fadschr, Dua von Imam al-Kazim                          | `ramadan-amaal-dua-first-day`                                          | 119 Zeilen                                 |                                                     |
| **D**                          | Sahifa-Anhang 56–61, siehe „Zu korrigieren“                                      | Dateien liegen vor                                                     | ca. 195 Zeilen                             |                                                     |
| **E**                          | 15 Munajat von Imam Zain al-Abidin: nur die erste ist da (`dua-munajat-taibeen`) | noch suchen                                                            | offen                                      |                                                     |
| **E**                          | Taqibat (nach den Pflichtgebeten)                                                | `regular-after-salaat-taqibat` (Inhalt noch nicht geprüft)             | offen                                      |                                                     |
| **F**                          | Mafatih al-Jinan: zuerst eine Liste der Lücken                                   |                                                                        | offen                                      |                                                     |
| **G**                          | Dua Yastasheer, Dua Sabaasab, Dua Adeela                                         | `dua-yastasheer`, `sabaasab.htm`, `mobile/dua-adeelah.html`            | noch offen                                 | „Yastasheer, Sabaasab, Adeela“, 02.01.2027          |

Achtung Paket B: Die Nachtdua bei `ramadan-day-29` beginnt wie die von Tag 28, und bei `ramadan-day-27` steht an dieser Stelle ein anderer Text ohne Übersetzung. Nicht ungeprüft übernehmen.

## Zu korrigieren

| Was                                                | Details                                                                                                                                                                                                                                                            | In Arbeit |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------- |
| Sahifa 31 (id 121)                                 | Ein Satz fehlt, er steht in `dua-tawba` (id 72): „لأنك الرب الكريم الذي لا يتعاظمه غفران الذنب العظيم …“. Dazu abweichende Wörter                                                                                                                                  |           |
| Sahifa 20 (id 109) und `dua-makaramakhlaq` (id 21) | Dieselbe Dua, eine Stelle gegen Ende weicht ab, mehrere Tippfehler in beiden. Nach Quelle angleichen                                                                                                                                                               |           |
| Sahifa-Anhang 56–61                                | `duas-pro-scripts/duaspro/addition/output-2026-04-27/` (56–59) und `input-todo/` (60, 61): In der Umschrift steht ganz oder teilweise Englisch, Englisch fehlt oder ist verrutscht (58), 60 und 61 ohne Slug                                                       |           |
| Lücken in Übersetzungen                            | Zeilen ohne Text: `dua-abu-hamza-thumali` (tr 4, fa 2), `dua-iftitah` (fa 5, ur 1), `dua-ya-uddati` (fa 2, tr 1), `ziyarat-imam-hussayn-eid` (fa 3), Sahifa 44 (fa 2, ur 1), `dua-mujeer` (fa 1), `dua-jawshan-kabir` (fa 1). Geprüft wurden nur die Ramadan-Texte |           |
| Übrige Sahifa                                      | Die vorbereiteten Dateien zu 37 und 45 hatten fehlende Stellen. Die anderen stammen aus demselben Import und sind nicht auf Vollständigkeit geprüft                                                                                                                |           |

Entschieden: Doppelte Duas (`dua-tawba`/Sahifa 31, `dua-makaramakhlaq`/Sahifa 20) bleiben beide als eigene Seite.

Nicht importieren: `input-todo/20-alternative.json`, enthält offenbar fremde Texte.

## Später

- Zeilen der Duas 152–163 auf Türkisch, Persisch und Urdu (vom User am 02.01.2027 zurückgestellt)

## Erledigt (02.01.2027)

Schaban: Salawat, Munadschat, 3. Schaban, letztes Bittgebet von Imam Husain, Nacht des 15. Schaban mit Ziyarat, letzte Nacht. Ramadan: Tage 19, 21, 23, damit alle 30. Sahifa 37 und 45, damit 1–55 vollständig in der Sammlung.
