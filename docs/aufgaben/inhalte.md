# Inhalte und Übersetzungen

- [ ] **Neue Duas 152–158** (Schaban, Ramadan-Tage 19/21/23): Zeilen auf Türkisch, Persisch und Urdu übersetzen (Titel sind da)
- [ ] Sahifa 45 (Abschied vom Ramadan) und 37 importieren: liegen in `duas-pro-scripts/duaspro/addition/output-2026-04-27-done/`, fehlen aber in der Datenbank; Deutsch, Türkisch, Persisch, Urdu fehlen
- [ ] Schaban, noch offen: 3. Schaban (`duas.org/mobile/shaaban-3rd-duaa.html`), letzte Nacht (`duas.org/ramadan-shaaban-dua-first-night.html`)
- [ ] Ramadan, noch offen: Duas der letzten zehn Nächte, jede Nacht („Allahumma Rabba Schahri Ramadan“), Mondsichtung, erster Tag, tägliche Duas und Tasbih (alles auf duas.org)
- [ ] Sahifa-Anhang 56–61 reparieren (Umschrift, Englisch, Slugs), dann importieren. `input-todo/20-alternative.json` nicht importieren, enthält fremde Texte
- [ ] Sahifa 47: deutscher Titel falsch („Gesundheit und Genesung“), englischer fehlt. Fast doppelt: `dua-tawba`/Sahifa 31, `dua-makaramakhlaq`/Sahifa 20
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
