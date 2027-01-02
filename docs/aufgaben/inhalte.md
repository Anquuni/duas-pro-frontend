# Inhalte und Übersetzungen

- [ ] **Neue Duas 152–163** (Schaban, Ramadan-Tage 19/21/23, Sahifa 37/45): Zeilen auf Türkisch, Persisch und Urdu übersetzen (Titel und Beschreibungen sind da)
- [ ] Ramadan, noch offen (alles auf duas.org, `data_v2/…json`): Mondsichtung, jede Nacht (`ramadan-every-night-dua`), letzte zehn Nächte (`ramadan-dua-last-10-nights`, Nachtduas in `ramadan-day-21` bis `-30`), erster Tag, lange Tagesduas und Tasbih (`ramadan-dua-daytime-daily`)
- [ ] Sahifa-Anhang 56–61 reparieren (Umschrift, Englisch, Slugs), dann importieren. `input-todo/20-alternative.json` nicht importieren, enthält fremde Texte
- [ ] Dieselbe Dua doppelt: `dua-tawba`/Sahifa 31, `dua-makaramakhlaq`/Sahifa 20. Beide Seiten behalten, Texte nach Quelle angleichen (in Sahifa 31 fehlt ein Satz), aufeinander verweisen
- [ ] Mafatih al-Jinan vollständig: zuerst eine Liste der Lücken
- [ ] **Tags vergeben:** Alle 135 Duas haben keine. Vorschlag: Anlass (Ramadan, Donnerstagabend, Morgen …) und Thema (Vergebung, Schutz, Dankbarkeit …). Davon hängen Filter, Sammlungen und Startseite ab
- [ ] **Fehlende Sammlungen:** von den 15 Munajat (Imam Zayn al-Abidin) gibt es nur die erste (`dua-munajat-taibeen`), Taqibat (nach den Pflichtgebeten) fehlen ganz
- [ ] Ramadan: Tage 19, 21 und 23 fehlen (liegen vorbereitet in `duas-pro-scripts/duaspro/addition/input-2027-01-02/`)
- [ ] Übersetzungen durchgehen und korrigieren, danach weitere Sprachen
- [ ] Menüstruktur aus `duas.pro-notes.md` mit Tags und Sammlungen abgleichen
- [ ] Ramadan-Tage: einzelne Links behalten, Tagesauswahl ergänzen
- [ ] Zwei Fassungen einer Dua: braucht eine Ebene zwischen `duas` und `dua_lines`

## Übersetzen in der Session (statt OpenAI-Skripte)

- [ ] `/translate` für die Oberfläche von GoMosque übernehmen (Prüfung auf fehlende und veraltete Texte, Glossar)
- [ ] `/translate-dua` für Inhalte: Zeilen als Arbeitsblatt holen (Arabisch, Umschrift, vorhandene Sprachen), in der Session übersetzen, Zeilenzahl und leere Zeilen prüfen, Vorschau, erst nach Freigabe schreiben
- [ ] Glossar für religiöse Begriffe und Gottesnamen je Sprache
- [ ] Je Text festhalten, ob er maschinell übersetzt oder geprüft ist (fehlt in der Datenbank)
- [ ] Danach die alten OpenAI-Skripte entfernen
