<template>
  <div class="flex min-h-screen flex-col font-body">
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
</script>
