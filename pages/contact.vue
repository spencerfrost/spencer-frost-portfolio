<template>
  <div
    class="container mx-auto flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-8"
  >
    <ContactForm />
  </div>
</template>

<script lang="ts" setup>
useHead({
  title: 'Contact - Spencer Frost',
  meta: [
    {
      name: 'description',
      content:
        'Get in touch with Spencer Frost. Send a message about projects, collaborations, or just to say hello.',
    },
  ],
})
</script>
