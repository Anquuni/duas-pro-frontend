<script setup lang="ts">
/** A band of star and cross tiles, as on shrine walls; the star is the one from the logo. */
const id = `frieze-${useId()}`;
// Colour of each star in the repeat (classes in shell.css)
const stars = ["light", "glaze", "light", "garnet", "light", "glaze"];
</script>

<template>
  <svg class="frieze" aria-hidden="true">
    <defs>
      <pattern :id="id" width="384" height="64" patternUnits="userSpaceOnUse">
        <rect width="384" height="64" class="frieze__cross" />
        <g v-for="(s, i) in stars" :key="i" :transform="`translate(${i * 64 + 32} 32)`">
          <g :class="`frieze__${s}`">
            <rect x="-21" y="-21" width="42" height="42" />
            <rect x="-21" y="-21" width="42" height="42" transform="rotate(45)" />
          </g>
          <g class="frieze__heart">
            <rect x="-7" y="-7" width="14" height="14" />
            <rect x="-7" y="-7" width="14" height="14" transform="rotate(45)" />
          </g>
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="64" :fill="`url(#${id})`" />
  </svg>
</template>
