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
      <path d="M21 41v-5c0-2 1.5-3.5 3-4.5 1.5 1 3 2.5 3 4.5v5M8 41V19l2-4 2 4v22M36 41V19l2-4 2 4v22" />
    </g>
    <!-- Prayer beads -->
    <g v-else-if="name === 'amal'">
      <circle
        v-for="i in 11"
        :key="i"
        :cx="24 + 14 * Math.sin((i * Math.PI) / 6)"
        :cy="19 - 14 * Math.cos((i * Math.PI) / 6 + Math.PI)"
        r="2.6"
      />
      <path d="M24 5v0M24 33v5M24 38l-3 6M24 38l3 6M24 38v6" />
    </g>
    <!-- Open book -->
    <g v-else-if="name === 'book'">
      <path d="M24 13c-5-4-11-5-19-4v27c8-1 14 0 19 4 5-4 11-5 19-4V9c-8-1-14 0-19 4zM24 13v27" />
      <path d="M11 17c3 0 5 .5 7.5 1.5M11 24c3 0 5 .5 7.5 1.5M37 17c-3 0-5 .5-7.5 1.5M37 24c-3 0-5 .5-7.5 1.5" />
    </g>
    <!-- Two phones on the same verse -->
    <g v-else-if="name === 'live'">
      <rect x="5" y="9" width="16" height="30" rx="3.5" />
      <rect x="27" y="9" width="16" height="30" rx="3.5" />
      <path d="M10 17h6M10 24h6M32 17h6M32 24h6M10 31h3M32 31h3" />
    </g>
    <!-- Books on a shelf -->
    <g v-else-if="name === 'shelf'">
      <path d="M5 41h38M9 41V11h8v30M17 41V16h8v25M25.5 17.5l7.3-2.3 7.7 24.3M11.5 17h3M19.5 22h3" />
    </g>
    <g v-else-if="name === 'crescent'">
      <path d="M33.5 32.5A17 17 0 1 1 25 7.5a13.5 13.5 0 0 0 8.5 25zM36 9v9M31.5 13.5h9" />
    </g>
    <g v-else-if="name === 'stars'">
      <path d="M21 9l3.6 10.4L35 23l-10.4 3.6L21 37l-3.6-10.4L7 23l10.4-3.6zM37 6v8M33 10h8M38 33v7M34.5 36.5h7" />
    </g>
    <!-- Seven days -->
    <g v-else-if="name === 'week'">
      <rect x="6" y="10" width="36" height="31" rx="4" />
      <path d="M6 19h36M15 5v9M33 5v9M14 27h.1M21 27h.1M28 27h.1M35 27h.1M14 34h.1M21 34h.1M28 34h.1" />
    </g>
    <!-- Sun rising behind the horizon -->
    <g v-else-if="name === 'sunrise'">
      <path d="M4 35h40M12 42h24M13 35a11 11 0 0 1 22 0M24 8v8M6.5 17.5l5.5 5M41.5 17.5l-5.5 5" />
    </g>
    <g v-else-if="name === 'flag'">
      <path d="M13 44V5M13 8c8-4 14 4 25 0l-5 9.5 5 9.5c-11 4-17-4-25 0" />
    </g>
    <g v-else-if="name === 'lantern'">
      <path
        d="M24 4v5M16 16c0-4 4-7 8-7s8 3 8 7zM14 16h20M17 16l-3 9 4 12h12l4-12-3-9M14 42h20M24 22c3 3 4 5 4 7a4 4 0 0 1-8 0c0-2 1-4 4-7z"
      />
    </g>
    <g v-else-if="name === 'sound'">
      <path d="M6 18v12h8l10 9V9L14 18zM31 17c4 4 4 10 0 14M36.5 11.5c7 7 7 18 0 25" />
    </g>
    <g v-else-if="name === 'languages'">
      <circle cx="24" cy="24" r="18" />
      <path d="M6 24h36M24 6c-11 11-11 25 0 36M24 6c11 11 11 25 0 36" />
    </g>
    <g v-else-if="name === 'bookmark'">
      <path d="M12 6h24v36L24 32 12 42z" />
    </g>
    <g v-else-if="name === 'pen'">
      <path d="M8 40l2.5-10L32 8.5a4 4 0 0 1 6 0l1.5 1.5a4 4 0 0 1 0 6L18 37.5zM28 12.5l7.5 7.5" />
    </g>
    <g v-else-if="name === 'mail'">
      <rect x="5" y="10" width="38" height="28" rx="4" />
      <path d="M6 13l18 14 18-14" />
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
