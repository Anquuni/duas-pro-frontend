# Inhalte und Übersetzungen

- [ ] Vorbereitete Duas prüfen und importieren: `duas-pro-scripts/duaspro/addition/input-2026-11-14/ziyarat-fatima-zahra.json` und `input-todo/` (3 Dateien). Zuerst mit der Datenbank abgleichen
- [ ] Schaban und Ramadan: fehlende Duas finden
- [ ] Mafatih al-Jinan vollständig: zuerst eine Liste der Lücken
- [ ] **Tags vergeben:** Alle 135 Duas haben keine. Vorschlag: Anlass (Ramadan, Donnerstagabend, Morgen …) und Thema (Vergebung, Schutz, Dankbarkeit …). Davon hängen Filter, Sammlungen und Startseite ab
- [ ] Vokalzeichen bei „شيء“ sitzen falsch (`شَيٍْء` statt `شَيْءٍ`): Dschauschan Kabir 46 Zeilen, `dua-tawba` 1, `20-makaerumul-akhlaq-noble-traits` 1. In Dua Kumayl am 02.01.2027 korrigiert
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
