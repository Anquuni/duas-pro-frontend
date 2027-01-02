<script setup lang="ts">
/** Our own line icons for the kinds of text. `amal` is ready for the A'mal to come. */
defineProps<{ name: string }>();
</script>

<template>
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    stroke-width="2.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    class="type-icon"
  >
    <!-- Shrine: dome, drum, two minarets -->
    <g v-if="name === 'ziyarat'">
      <path d="M24 5v4M15 27c-3-7 4-12 9-18 5 6 12 11 9 18M13 27h22M15 27v14M33 27v14M5 41h38" />
      <path d="M21 41v-5c0-2 1.5-3.500 3-4.500 1.500 1 3 2.500 3 4.500v5M8 41V19l2-4 2 4v22M36 41V19l2-4 2 4v22" />
    </g>
    <!-- Prayer beads -->
    <g v-else-if="name === 'amal'">
      <circle
        v-for="i in 11"
        :key="i"
        :cx="24 + 14 * Math.sin((i * Math.PI) / 6)"
        :cy="19 - 14 * Math.cos((i * Math.PI) / 6 + Math.PI)"
        r="2.600"
      />
      <path d="M24 5v0M24 33v5M24 38l-3 6M24 38l3 6M24 38v6" />
    </g>
    <!-- Open book -->
    <g v-else-if="name === 'book'">
      <path d="M24 13c-5-4-11-5-19-4v27c8-1 14 0 19 4 5-4 11-5 19-4V9c-8-1-14 0-19 4zM24 13v27" />
      <path
        d="M11 17c3 0 5 .5 7.500 1.500M11 24c3 0 5 .5 7.500 1.500M37 17c-3 0-5 .5-7.500 1.500M37 24c-3 0-5 .5-7.500 1.500"
      />
    </g>
    <!-- Two phones on the same verse -->
    <g v-else-if="name === 'live'">
      <rect x="5" y="9" width="16" height="30" rx="3.500" />
      <rect x="27" y="9" width="16" height="30" rx="3.500" />
      <path d="M10 17h6M10 24h6M32 17h6M32 24h6M10 31h3M32 31h3" />
    </g>
    <!-- Open hands raised in dua, little fingers side by side -->
    <g v-else>
      <path
        d="M22 43V17a2.5 2.5 0 0 0-5 0v9M17 20V9.5a2.5 2.5 0 0 0-5 0V26M12 20v-7a2.5 2.5 0 0 0-5 0v14l-1.5-2a2.1 2.1 0 0 0-3.5 2.3l6 10.2V43"
      />
      <path
        transform="matrix(-1 0 0 1 48 0)"
        d="M22 43V17a2.5 2.5 0 0 0-5 0v9M17 20V9.5a2.5 2.5 0 0 0-5 0V26M12 20v-7a2.5 2.5 0 0 0-5 0v14l-1.5-2a2.1 2.1 0 0 0-3.5 2.3l6 10.2V43"
      />
    </g>
  </svg>
</template>
