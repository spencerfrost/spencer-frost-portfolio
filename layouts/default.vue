<template>
  <div class="flex min-h-screen flex-col font-sans">
    <AppHeader />
    <main class="flex-1 pt-16">
      <slot />
    </main>
    <AppFooter />
    <!-- Mounted once here rather than per-page: useToast() is a module-level
         singleton, so a page that fires a toast without a viewport in the tree
         silently renders nothing. That was the contact form's failure mode. -->
    <Toaster />
  </div>
</template>

<script setup>
import AppFooter from '~/components/AppFooter.vue'
import AppHeader from '~/components/AppHeader.vue'
import { Toaster } from '~/components/ui/toast'

useHead({
  link: [
    {
      rel: 'icon',
      type: 'image/png',
      href: '/favicon-96x96.png',
      sizes: '96x96',
    },
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    { rel: 'shortcut icon', href: '/favicon.ico' },
    {
      rel: 'apple-touch-icon',
      sizes: '180x180',
      href: '/apple-touch-icon.png',
    },
    { rel: 'manifest', href: '/site.webmanifest' },
  ],
  meta: [
    { name: 'apple-mobile-web-app-title', content: 'Spencer Frost Portfolio' },
  ],
})
</script>
