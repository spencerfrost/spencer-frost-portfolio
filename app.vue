<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
useHead({
  bodyAttrs: {
    class: 'text-foreground bg-background transition-colors -z-20',
  },
})

// Card geometry is site-wide because every og:image this site emits is
// generated at 1200x630 — declaring the dimensions lets LinkedIn and Slack
// reserve the large-card layout without fetching the file first.
useSeoMeta({
  ogImageWidth: 1200,
  ogImageHeight: 630,
  themeColor: '#1e1e2e',
})
</script>
