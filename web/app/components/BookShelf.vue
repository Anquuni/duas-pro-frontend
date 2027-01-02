<script setup lang="ts">
const { t } = useI18n();
</script>

<template>
  <ul class="shelf">
    <li v-for="(book, i) in BOOKS" :key="book.to">
      <NuxtLinkLocale :to="book.to" class="book" :class="`book--${i % 3}`">
        <span class="book__cover">
          <LogoMark />
          <span class="arabic" lang="ar" dir="rtl">{{ book.arabic }}</span>
        </span>
        <b>{{ t(book.label) }}</b>
        <span class="muted">{{ t(book.by) }}</span>
      </NuxtLinkLocale>
    </li>
  </ul>
</template>
