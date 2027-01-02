<script lang="ts">
  import LegalOwner from "$lib/legal/LegalOwner.svelte";
</script>

<svelte:head>
  <title>Datenschutzerklärung | duas.pro</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<!-- Legal texts exist in German only. This version describes the current site on Vercel; the new site has its own
     (web/app/pages/privacy-policy.vue). -->
<div class="prose mx-auto max-w-3xl px-4 py-10 dark:prose-invert" lang="de" dir="ltr">
  <h1>Datenschutzerklärung</h1>

  <h2>1. Verantwortlicher</h2>
  <LegalOwner />

  <h2>2. Das Wichtigste in Kürze</h2>
  <ul>
    <li>Zum Lesen und Hören brauchst du kein Konto.</li>
    <li>Wir nutzen keine Werbedienste und keine Besucherstatistik.</li>
    <li>Deine Einstellungen und gemerkten Duas liegen auf deinem Gerät.</li>
  </ul>

  <h2>3. Besuch der Webseite</h2>
  <p>
    Die Webseite wird von der Vercel Inc. (USA) ausgeliefert. Beim Aufruf verarbeitet Vercel technisch notwendig deine
    IP-Adresse, die aufgerufene Adresse, Datum und Uhrzeit sowie Angaben zu Browser und Betriebssystem, um die Seite
    auszuliefern und vor Missbrauch zu schützen. Dabei können Daten in die USA übermittelt werden. Rechtsgrundlage ist
    Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem sicheren und funktionsfähigen Angebot).
  </p>
  <p>
    Texte, Bilder und Audioaufnahmen liegen bei der Supabase Inc. (USA) in der Region Frankfurt am Main. Dein Browser
    lädt sie zum Teil direkt von dort; dabei erhält Supabase deine IP-Adresse und Angaben zu deinem Browser.
    Rechtsgrundlage ist ebenfalls Art. 6 Abs. 1 lit. f DSGVO.
  </p>

  <h2>4. Speicher auf deinem Gerät</h2>
  <p>
    Ansicht, Schriftgrößen, Sprachen und gemerkte Duas speichert dein Browser auf deinem Gerät, damit sie beim nächsten
    Besuch noch da sind. Besuchte Seiten speichert er außerdem zwischen, damit sie auch ohne Internet funktionieren. Du
    kannst alles in den Einstellungen deines Browsers jederzeit löschen. Rechtsgrundlage ist § 25 Abs. 2 Nr. 2 TDDDG
    (von dir gewünschte Funktion).
  </p>

  <h2>5. Konto</h2>
  <p>
    Für eigene Räume der Live-Lesung kannst du dich mit deiner E-Mail-Adresse anmelden. Wir speichern sie bei Supabase
    und schicken dir einen Link zum Anmelden. Damit du angemeldet bleibst, setzen wir technisch nötige Cookies.
    Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Schreib uns, wenn wir dein Konto löschen sollen.
  </p>

  <h2>6. Live-Lesung</h2>
  <p>
    Nimmst du an einer Live-Lesung teil, hält dein Gerät während der Lesung eine Verbindung zu Supabase. Darüber erfährt
    es den aktuellen Vers, und der Raum sieht, wie viele Geräte verbunden sind, aber nicht, wer du bist. Legst du einen
    Raum an, speichern wir dessen Namen und Code. Beides sieht jeder, der den Raum öffnet. Rechtsgrundlage ist Art. 6
    Abs. 1 lit. b DSGVO.
  </p>

  <h2>7. Kontakt</h2>
  <p>
    Schreibst du uns eine E-Mail, verarbeiten wir deine Angaben, um dir zu antworten (Art. 6 Abs. 1 lit. f DSGVO).
    Unsere E-Mails liegen bei der Heinlein Hosting GmbH (mailbox.org), Berlin. Der Link „Kontakt“ im Seitenfuß öffnet
    ein Formular bei Google (Google Ireland Ltd., Gordon House, Barrow Street, Dublin 4, Irland); dort gilt zusätzlich
    die Datenschutzerklärung von Google. Wir löschen Nachrichten, sobald sie erledigt sind und keine gesetzlichen
    Aufbewahrungspflichten entgegenstehen.
  </p>

  <h2>8. Deine Rechte</h2>
  <p>
    Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit
    sowie das Recht, der Verarbeitung auf Grundlage berechtigter Interessen zu widersprechen (Art. 15–21 DSGVO). Eine
    E-Mail an die oben genannte Adresse genügt. Du kannst dich außerdem bei einer Datenschutz-Aufsichtsbehörde
    beschweren.
  </p>

  <p><small>Stand: Januar 2027</small></p>
</div>
