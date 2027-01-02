<script setup lang="ts">
useHead({ title: "Impressum" });
useSeoMeta({ robots: "noindex" });
</script>

<!-- Legal texts exist in German only and therefore stand here, not in de.json -->
<template>
  <div lang="de" dir="ltr">
    <PageHead title="Impressum" />
    <div class="wrap section section--first prose">
      <h2>Angaben gemäß § 5 DDG</h2>
      <LegalOwner />

      <h2>Verbraucherstreitbeilegung</h2>
      <p>
        Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle teilzunehmen.
      </p>

      <h2>Inhalte</h2>
      <p>
        Wir geben Texte, Übersetzungen und Audioaufnahmen sorgfältig wieder, können Fehler aber nicht ausschließen. Für
        Hinweise und Korrekturen genügt eine E-Mail an die oben genannte Adresse.
      </p>
      <p>Für die Inhalte verlinkter externer Seiten sind ausschließlich deren Betreiber verantwortlich.</p>
    </div>
  </div>
</template>
