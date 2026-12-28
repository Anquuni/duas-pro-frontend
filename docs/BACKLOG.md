# duas.pro – Backlog

Gesammelt am 28.12.2026. Noch nicht priorisiert. Gilt für alle drei Repos (Frontend, `shia-duas-api`, Skripte).

## Aufräumen

- [x] ESLint eingerichtet, `npm run check` und `npm run lint` laufen ohne Fehler (28.12.). ESLint meldet noch ca. 60 Warnungen (`any`, ungenutzte Variablen, fehlende Keys in `{#each}`)
- [x] Liegengebliebene Skripte committet (28.12.). Nicht committet sind die Daten-Ordner `duaspro/addition/input-*` und `output-*` sowie `analyze_customer_success.py`, `dates.txt` und `registrations_*`: Klären, ob die ins Repo gehören
- [ ] Offener Punkt aus `duas.pro-notes.md`: die Spalten `type` und `book` (eventuell auch `narrator`) aus der Dua-Tabelle entfernen
- [ ] Zugangsdaten aus `duas.pro-notes.md` in einen Passwort-Manager verschieben

## Als Nächstes

- [x] **Dependabot-Warnungen abgearbeitet (28.12., deployt):** Kit 2.70.4, Vite 6.4.6, adapter-vercel 6.3.5, Svelte 5.55.10, PostCSS 8.5.35, dazu `npm update`/`audit fix` und `overrides` für `cookie` (in Kit), `tar` (in `@mapbox/node-pre-gyp`, nur beim Build) und `postcss-selector-parser` (in `@tailwindcss/typography`). `npm audit` meldet danach nur noch die 3 Kit-Warnungen, die SvelteKit 3 verlangen. API und Skripte: Dependabot aktiv, keine offenen Warnungen. GitHub zeigt danach noch 4 offene Kit-Warnungen (#115, #117, #125, #164)
- [ ] **Migration auf SvelteKit 3:** Behebt die letzten 4 Dependabot-Warnungen (hoch: DoS in Remote-Function-Formularen; mittel: `query.batch`-Kollision, beides Remote Functions, die wir nicht nutzen; 2× niedrig). Braucht Vite 7+, vite-plugin-svelte 6+, adapter-vercel 7. Dabei Svelte über 5.55 hinaus anheben: Ab 5.6x meldet `check` ca. 20 Deprecation-Warnungen (`use:enhance`, `class:`, `on:`, `<slot>`, Legacy-Props in 13 Dateien). Deshalb ist Svelte vorerst auf `~5.55.10` festgelegt
- [ ] Das Frontend-Repo ist nach `Anquuni/duas-pro-frontend` umgezogen, der Push läuft über die Weiterleitung. Mit dem User klären, ob es zurück in die Organisation `duas-pro` soll; sonst `git remote set-url` auf die neue Adresse

## Erledigt außerhalb der Liste (28.12.)

- Vorschaubild für geteilte Links: Bisher war es ein eingebettetes SVG, das WhatsApp und Facebook nicht anzeigen. Jetzt `static/og.png` (1200×630)
- JSON-LD war bei Titeln mit Anführungszeichen ungültig
- Werte in HTML-Übersetzungen werden escaped (`$tHtml`)
- Der Audio-Player hat beim Wechsel zu einer anderen Dua die alten Vortragenden und Verszahlen behalten
- Prettier lief wegen inkompatibler Plugins gar nicht mehr
- `PUBLIC_BASE_URL` in Vercel auf `https://www.duas.pro` umgestellt: Canonical, Sitemap und hreflang zeigten auf eine Weiterleitung
- Vercel-Build auf Node 24 umgestellt (Node 20 wird nicht mehr unterstützt), Supabase CLI im API-Deploy auf 2.109.1 festgelegt

## Performance

- [x] **Eine Dua lädt zu langsam.** Gemessen am 28.12.: Die Seite braucht live ca. 1,0–1,2 s bis zum ersten Byte, die Edge Function allein nur ca. 0,25 s.
  - [x] Ursache 1: Gerendert wurde in Washington (iad1), die Datenbank liegt in Frankfurt. Jetzt fra1 (deployt am 28.12.)
  - [x] Ursache 2: Die Abfragen liefen nacheinander. Jetzt parallel, Gäste sparen sich die Editor-Abfragen
  - [x] Nach dem Deploy gemessen: Die Zeit bis zum ersten Byte ist von ca. 1,0–1,2 s auf ca. 0,47 s gesunken (bei einem Kaltstart einmalig ca. 1,8 s)
  - [x] HTML-Größe: Die inaktiven Ansichten wurden mitgerendert, jetzt nicht mehr (548 → 506 KB). Komprimiert werden nur ca. 47 KB übertragen, weiteres Verkleinern lohnt sich nicht
  - [x] Caching für Gäste: Die Dua-Daten werden 5 Minuten im Server-Speicher gehalten, eingeloggte Nutzer umgehen den Cache. Ergebnis: ca. 0,15 s bis zum ersten Byte (vorher 1,0–1,2 s). CDN-Caching des HTML ist nicht möglich, ohne das Login umzubauen: Der Vercel-Cache unterscheidet nicht nach Cookies, und das Root-Layout bettet Cookies in die Seite ein
- [x] Bilder als WebP ausliefern (28.12.): 162 Dua-Bilder und 14 Vortragenden-Bilder umgewandelt, mit Qualität 75 (bei 85 wurden die großen Bilder größer als die JPGs). Die JPG-Originale liegen weiter im Storage. Neue Bilder erzeugt `generate_images.py`: Prüfen, ob das schon WebP schreibt

## Architektur

- [ ] **Weg von Deno?** Hängt mit der Ladezeit zusammen. Möglichkeiten: SvelteKit fragt Supabase direkt ab (RLS ist sowieso da) oder es gibt eigene Server-Routen statt Edge Functions. Erst messen, dann entscheiden.
- [ ] **Eine Dua kann zwei Versionen haben** (z. B. unterschiedliche Überlieferungen oder kurze und lange Fassung). Dafür muss das Datenmodell geändert werden. Zu klären: Wie werden Versionen in der URL und in der Ansicht dargestellt?
- [ ] **Jeder Ramadan-Tag hat einen eigenen Link: ist das gut?** Pro: Suchanfragen wie „Dua Tag 5 Ramadan“ finden genau diese Seite. Contra: 30 sehr ähnliche Seiten. Möglicher Kompromiss: eine Seite mit Tagesauswahl und Ankern, die Tage bleiben trotzdem verlinkbar.

## Seiten und UX

- [ ] Eigenes Menü für Mobilgeräte
- [ ] Startseite, die erklärt, was duas.pro ist (bisher leitet `/` direkt auf `/en/duas` weiter)
- [ ] Login und Registrierung auf einer eigenen Seite wie bei GoMosque
- [ ] „So funktioniert's“ für Live-Lesungen: Es gibt schon einen Dialog (`HowToLiveReadingDialog`, zeigt die FAQ) auf der Dua-Seite. Fehlt eine eigene Seite, die man verlinken kann?
- [ ] Seite „Gespeichert“ mit dem Hinweis, dass alles Gespeicherte offline verfügbar ist. Die Technik gibt es schon: `src/service-worker.ts` und `bookmarks/offlineCache.ts` speichern gemerkte Duas samt Bild und Audio. Es fehlen nur die Seite und der Hinweis

## Inhalt

- [ ] Fehlende Duas ergänzen, Ziel: **Mafatih al-Jinan vollständig**. Zuerst eine Liste machen, was im Vergleich zum Inhaltsverzeichnis fehlt. In den Skripten liegen schon vorbereitete Dateien: `input-todo/` (3 Stück) und `input-2026-11-14/ziyarat-fatima-zahra.json`
- [ ] Übersetzungen durchgehen und korrigieren
- [ ] Viele weitere Sprachen anbieten
- [ ] Menüstruktur aus `duas.pro-notes.md` (Bittgebete, Ziyarat, Munajat, Heilige Monate …) mit der Navigation abgleichen

## Apps

- [ ] Apps im App Store und im Play Store anbieten (Capacitor wie bei GoMosque? Das passt auch gut zu „offline verfügbar“)

## Kommunikation

- [ ] Auf die Anfragen über das Kontaktformular antworten. Das Formular ist ein Google Form (`forms.gle/PXRZ8y2fUYiymvnr9`, im Footer verlinkt), die Antworten liegen also in Google Forms bzw. Sheets
