# Live-Lesung unabhängig von einer Dua

**Ziel:** Ein Raum gehört nicht mehr zu einer Dua. Der Host wechselt die Dua während der Lesung, und alle Teilnehmer landen automatisch auf der neuen Seite, jeder in seiner Sprache.

**Heute:** Der Raum hat zwar einen festen Code, startet aber auf der Dua-Seite. `beforeNavigate` in `DuaDetailPage.svelte` verlässt ihn bei jedem Seitenwechsel. Übertragen wird nur der Vers.

- [ ] Eigene Seite „Live“: Raum erstellen, per Code beitreten, eigene Räume
- [ ] Verbindung in das Root-Layout verlegen, damit sie Seitenwechsel übersteht; Leiste „Du bist im Raum …“ mit Verlassen
- [ ] Ereignis `dua-changed` mit Slug und Vers, Teilnehmer wechseln per `goto`. Wer „Host folgen“ ausgeschaltet hat, bekommt nur einen Hinweis
- [ ] Aktuelle Dua im Raum speichern, damit Nachzügler richtig landen. `dua_slug` und `dua_title` dürfen dann leer sein (Migration)
- [ ] Ablauf vorbereiten: mehrere Duas in Reihenfolge, z. B. für einen Donnerstagabend
- [ ] **Sicherheit:** Wer den Code kennt, kann sich mit `?isHost=true` selbst zum Host machen. Private Realtime-Kanäle mit Berechtigung, senden darf nur der Besitzer des Raums
- [ ] Auch für Ziyarat (heute fehlt dort die Raumzuordnung)
