<script setup lang="ts">
const links = [
  { name: "Instagram", icon: "pi-instagram", href: "https://www.instagram.com/duaspro/" },
  { name: "TikTok", icon: "pi-tiktok", href: "https://www.tiktok.com/@duas.pro" },
  { name: "YouTube", icon: "pi-youtube", href: "https://www.youtube.com/@duaspro" },
  { name: "Facebook", icon: "pi-facebook", href: "https://www.facebook.com/people/Duaspro/61575336283297/" },
  { name: "X", icon: "pi-twitter", href: "https://x.com/duas_pro" },
];
</script>

<template>
  <ul class="social-links">
    <li v-for="l in links" :key="l.name">
      <a :href="l.href" target="_blank" rel="noopener" :aria-label="l.name" :title="l.name">
        <i class="pi" :class="l.icon" aria-hidden="true" />
      </a>
    </li>
  </ul>
</template>
