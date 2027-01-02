<script lang="ts">
  import LegalOwner from "$lib/legal/LegalOwner.svelte";
</script>

<svelte:head>
  <title>Impressum | duas.pro</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<!-- Legal texts exist in German only -->
<div class="prose mx-auto max-w-3xl px-4 py-10 dark:prose-invert" lang="de" dir="ltr">
  <h1>Impressum</h1>
  <h2>Angaben gemäß § 5 DDG</h2>
  <LegalOwner />

  <h2>Verbraucherstreitbeilegung</h2>
  <p>
    Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
    teilzunehmen.
  </p>

  <h2>Inhalte</h2>
  <p>
    Wir geben Texte, Übersetzungen und Audioaufnahmen sorgfältig wieder, können Fehler aber nicht ausschließen. Für
    Hinweise und Korrekturen genügt eine E-Mail an die oben genannte Adresse.
  </p>
  <p>Für die Inhalte verlinkter externer Seiten sind ausschließlich deren Betreiber verantwortlich.</p>
</div>
