<script setup lang="ts">
/** Glazed head of every page below the home page, closed off by the tile frieze. */
defineProps<{ title: string; text?: string; icon?: string }>();
</script>

<template>
  <header class="page-head">
    <div class="wrap page-head__inner">
      <TypeIcon v-if="icon" :name="icon" />
      <div>
        <h1>{{ title }}</h1>
        <p v-if="text">{{ text }}</p>
      </div>
    </div>
  </header>
  <TileFrieze />
</template>
