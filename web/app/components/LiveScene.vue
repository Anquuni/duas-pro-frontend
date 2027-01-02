<script setup lang="ts">
/** Three phones, three languages, one verse: explains the live reading without words. */
const el = useTemplateRef<HTMLElement>("el");
const playing = ref(false);
// Plays a few rounds when it comes into view
onMounted(() => {
  const observer = new IntersectionObserver(([entry]) => (playing.value = !!entry?.isIntersecting), { threshold: 0.4 });
  if (el.value) observer.observe(el.value);
  onBeforeUnmount(() => observer.disconnect());
});
const phones = [
  { name: "Deutsch", lines: [92, 70, 84, 58] },
  { name: "العربية", lines: [78, 94, 62, 80], rtl: true },
  { name: "Türkçe", lines: [64, 86, 74, 90] },
];
</script>

<template>
  <div ref="el" class="live-scene" :class="{ 'is-playing': playing }" aria-hidden="true">
    <div v-for="p in phones" :key="p.name" class="live-scene__phone" :dir="p.rtl ? 'rtl' : 'ltr'">
      <b>{{ p.name }}</b>
      <span v-for="(w, i) in p.lines" :key="i" :style="{ width: `${w}%`, '--i': i }" />
    </div>
  </div>
</template>
