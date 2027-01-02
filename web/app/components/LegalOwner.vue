<script setup lang="ts">
/** Operator block for Impressum and privacy policy (NUXT_PUBLIC_LEGAL_NAME / NUXT_PUBLIC_LEGAL_ADDRESS). */
const config = useRuntimeConfig().public;
const lines = computed(() => config.legalAddress.split(";").filter(Boolean));
</script>

<template>
  <address>
    <template v-if="config.legalName">
      Kawthar Studio – Inh. {{ config.legalName }}<br />
      <template v-for="l in lines" :key="l">{{ l }}<br /></template>
    </template>
    <template v-else>[Name und Anschrift fehlen: NUXT_PUBLIC_LEGAL_NAME setzen]<br /></template>
    E-Mail: <a :href="`mailto:${config.contactEmail}`">{{ config.contactEmail }}</a>
  </address>
</template>
