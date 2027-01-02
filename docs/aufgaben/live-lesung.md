# Live-Lesung unabhängig von einer Dua

Im neuen Frontend gebaut (02.01.2027), das alte nutzt bis zum Umschalten weiter seinen eigenen Kanal.

**So läuft es:** Ein Raum gehört zu keiner Dua. Der Vorleser startet ihn unter `/live`, blättert oder wechselt die Dua, alle anderen folgen. Senden geht nur über `set_live_state()`, das den Besitzer prüft; Teilnehmer hören auf dem privaten Kanal `room:CODE` zu und werden gezählt. Der letzte Stand liegt im Raum, damit Nachzügler richtig landen. Wer selbst blättert, folgt nicht mehr und kommt mit „Zum Vorleser“ zurück. Code: `web/app/composables/useLive.ts`.

- [ ] Mit echtem Konto und zwei Geräten ausprobieren (User)
- [ ] Nach dem Umschalten in Supabase unter Realtime öffentliche Kanäle abschalten, sonst bleibt der alte, ungeschützte Weg offen
