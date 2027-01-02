# Seiten und Design

Neue Texte nur auf Deutsch, Übersetzung später mit `/translate`.

## Neue Seiten

- [ ] Startseite der App: schlankere Fassung
- [ ] Kontakt: eigenes Formular. Bis dahin öffnen die drei Anliegen eine vorbereitete E-Mail
- [ ] Anmelden mit Apple und Google (E-Mail-Code geht schon). Braucht zuerst die Einrichtung bei Apple, Google und in Supabase. In der iOS-App verlangt Apple neben Google eine gleichwertige datensparsame Anmeldung, „Mit Apple anmelden“ erfüllt das

## Menü

Mobil eine Leiste unten wie bei GoMosque: **Start · Duas · Live · Gespeichert · Mehr**. Am Desktop oben: Duas, Ziyarat, Sammlungen, Live-Lesung, dazu Suche und Konto.

Im alten Header auskommentiert: Startseite (`/`), Mafatihul-Jinan (`/mafatih-ul-jinan`), Sammlungen mit „Monat Ramadan“ und „Imam Mahdi“ sowie Shop (die letzten alle nur mit Platzhalter `/collections`). Im Footer: `/duas`, `/tags`, `/blog`, dazu Impressum, FAQ und API (alle Platzhalter `/about`).

- [ ] Mafatih aufnehmen, sobald Inhalte da sind. Shop weglassen

## Sammlungen

Übersicht unter `/collections` mit Anlässen und Büchern. Ramadan, Schaban, Nächte der Bestimmung, Wochentage und Eid füllen sich aus den Vortragszeiten in der Datenbank. Imam Mahdi und Imam Husayn sind von Hand gewählt. Alles steht in `web/app/utils/collections.ts`; eine Sammlung ohne Texte bleibt unsichtbar.

- [ ] 15 Munajat und Taqibat anlegen, sobald die Texte da sind ([inhalte.md](inhalte.md))
- [ ] Mit dem Admin in die Tabelle `collections` verlegen, damit Sammlungen ohne Code entstehen. Heute hat sie kein Feld für „veröffentlicht“, neue Zeilen wären sofort auf der alten Seite sichtbar

- **Einstellungen** (Schriftgrößen, Umschrift, zweite Übersetzung, hell/dunkel, Sprache) in einem Blatt: am Desktop über das Regler-Symbol oben, am Handy unter „Mehr“
- **Weitere Bücher** stehen in der Übersicht der Sammlungen im Regal. Ein neues Buch ist ein Eintrag in `web/app/utils/books.ts`
- [ ] Große Bücher wie Mafatih brauchen eine eigene Buchseite mit Kapiteln und Suche im Buch. Eine Dua darf in mehreren Büchern stehen, ohne doppelt angelegt zu sein
- [ ] **A'mal** (Name entschieden) als eigene Kategorie neben Duas und Ziyarat, sobald Inhalte da sind. Vorschlag: eigener Seitenaufbau als Schritte zum Abhaken, mit Zähler und Links zu den Duas. Symbol ist fertig (`TypeIcon`, `amal`)

## Footer

Kurzer Leitsatz, Social Media als Icon-Reihe (Instagram, TikTok, YouTube, Facebook, X), Store-Badges. Spalten: **Entdecken** (Duas, Ziyarat, Sammlungen, Live-Lesung), **duas.pro** (So funktioniert's, Über uns, Kontakt), **Rechtliches** (Impressum, Datenschutz). Darunter Sprachwahl, großer Schriftzug und „Ein Projekt von Kawthar Studio“. In der App kein Footer, die Links stehen unter „Mehr“.

- [ ] „No Copyright“ klären: Was genau ist frei nutzbar? Gilt das auch für Übersetzungen und Audio?

## Filter

Wie bei GoMosque: am Handy ein Blatt von unten, jeder Tipp wirkt sofort, der Knopf zeigt die Trefferzahl. Am Desktop eine Reihe Chips.

Gebaut: Mit Audio, Anlass (aus den Sammlungen), Überlieferer, Länge, Vortragender, Buch, Sortierung. Die Suche verzeiht Schreibweisen („kumeil“) und findet auch ohne Vokalzeichen.

- [ ] Thema/Anlass braucht zuerst Tags, siehe [inhalte.md](inhalte.md)
