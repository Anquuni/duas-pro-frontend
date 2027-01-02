# SEO

**Behoben am 02.01.2027, noch nicht live:** Der Server hat jede Sprachversion auf Englisch gerendert. Auf deutschen Dua-Seiten fehlte im HTML die deutsche Übersetzung, Titel und Beschreibung der Listen waren englisch. Dazu leere Beschreibungen bei Duas, ein 404-Link in der Sitemap, doppelte Adressen für Ziyarat, Parameter in der Canonical-Adresse und eine dauerhafte statt vorübergehende Sprachweiterleitung.

- [ ] Nach dem Deploy: Sitemap in der Search Console neu einreichen, einige Seiten prüfen, IndexNow auslösen
- [ ] Beschreibungen für Suchergebnisse (`seo_description`): fehlen in de, tr, fa, ur komplett, in en und ar bei 53 von 135. Bis dahin wird die normale Beschreibung genutzt
- [ ] Vorschaubild je Dua statt überall dasselbe
- [ ] Strukturierte Daten: Breadcrumbs, Website; heute nur „WebPage“
- [ ] `hreflang` steht nur in der Sitemap, das reicht. Nach dem Umbau prüfen
- [ ] Interne Links: verwandte Duas, Themen, „Heute passend“
- [ ] Sammelseiten für Ramadan, Muharram und Wochentage, jeweils einige Wochen vorher
- [ ] Nach einem Umzug auf Nuxt: alle Adressen der Sitemap automatisch gegen die neue Seite prüfen
