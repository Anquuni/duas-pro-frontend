<script setup lang="ts">
useHead({ title: "Datenschutzerklärung" });
useSeoMeta({ robots: "noindex" });
</script>

<!-- ENTWURF für den Betrieb nach dem Umzug (Hetzner, ohne Google Analytics). Vor dem Umschalten mit dem
     tatsächlichen Stand abgleichen und rechtlich prüfen lassen (docs/aufgaben/umzug-nuxt.md). -->
<template>
  <div lang="de" dir="ltr">
    <PageHead title="Datenschutzerklärung" />
    <div class="wrap section section--first prose">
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
        Die Webseite wird bei der Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen, betrieben. Beim Aufruf
        verarbeitet der Server technisch notwendig deine IP-Adresse, die aufgerufene Adresse, Datum und Uhrzeit sowie
        Angaben zu Browser und Betriebssystem, um die Seite auszuliefern. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO
        (berechtigtes Interesse an einem sicheren und funktionsfähigen Angebot).
      </p>
      <p>
        Texte, Bilder und Audioaufnahmen liegen bei der Supabase Inc. (USA) in der Region Frankfurt am Main. Dein
        Browser lädt sie zum Teil direkt von dort; dabei erhält Supabase deine IP-Adresse und Angaben zu deinem Browser.
        Rechtsgrundlage ist ebenfalls Art. 6 Abs. 1 lit. f DSGVO.
      </p>

      <h2>4. Speicher auf deinem Gerät</h2>
      <p>
        Ansicht, Schriftgrößen, Sprachen und gemerkte Duas samt Aufnahme speichert dein Browser auf deinem Gerät, damit
        sie beim nächsten Besuch noch da sind. Du kannst sie in den Einstellungen deines Browsers jederzeit löschen.
        Rechtsgrundlage ist § 25 Abs. 2 Nr. 2 TDDDG (von dir gewünschte Funktion).
      </p>

      <h2>5. Konto</h2>
      <p>
        Für eigene Räume der Live-Lesung kannst du dich mit deiner E-Mail-Adresse anmelden. Wir speichern sie bei
        Supabase und schicken dir einen Code zum Anmelden. Damit du angemeldet bleibst, setzen wir technisch nötige
        Cookies. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Im Profil kannst du dein Konto jederzeit samt deinen
        Räumen löschen.
      </p>

      <h2>6. Live-Lesung</h2>
      <p>
        Nimmst du an einer Live-Lesung teil, hält dein Gerät während der Lesung eine Verbindung zu Supabase. Darüber
        erfährt es den aktuellen Vers, und der Raum sieht, wie viele Geräte verbunden sind, aber nicht, wer du bist.
        Legst du einen Raum an, speichern wir dessen Namen, Code, Programm und den aktuellen Vers. Das sieht jeder, der
        den Raum öffnet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO.
      </p>

      <h2>7. Fehler melden und Kontakt</h2>
      <p>
        Meldest du einen Fehler oder schreibst du uns, verarbeiten wir deine Angaben, um den Hinweis zu prüfen und dir
        zu antworten (Art. 6 Abs. 1 lit. f DSGVO). Unsere E-Mails liegen bei der Heinlein Hosting GmbH (mailbox.org),
        Berlin. Wir löschen Nachrichten, sobald sie erledigt sind und keine gesetzlichen Aufbewahrungspflichten
        entgegenstehen.
      </p>

      <h2>8. Deine Rechte</h2>
      <p>
        Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit
        sowie das Recht, der Verarbeitung auf Grundlage berechtigter Interessen zu widersprechen (Art. 15–21 DSGVO).
        Eine E-Mail an die oben genannte Adresse genügt. Du kannst dich außerdem bei einer Datenschutz-Aufsichtsbehörde
        beschweren.
      </p>

      <p class="muted">Stand: Januar 2027</p>
    </div>
  </div>
</template>
