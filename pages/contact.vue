<template>
  <div class="container mx-auto px-4 py-12 md:py-16">
    <div v-if="contact" class="mx-auto max-w-5xl">
      <header
        class="mb-10 flex flex-col items-center gap-6 md:flex-row md:gap-8"
      >
        <CircleImage
          src="/images/spencer/mailman.webp"
          color="sapphire"
          size="md"
          alt="Spencer as a friendly mailman"
        />
        <div class="text-center md:text-left">
          <h1 class="mb-3 font-rounded font-black text-rosewater">
            {{ contact.heading }}
          </h1>
          <p class="max-w-prose text-lg text-subtext1">{{ contact.intro }}</p>
        </div>
      </header>

      <!-- Form first in the source order so keyboard and screen-reader users
           reach the primary action before the secondary links. -->
      <div class="grid gap-10 md:grid-cols-[minmax(0,1fr)_16rem] md:gap-12">
        <Card class="rounded-none border-0 sm:rounded-xl sm:border">
          <CardContent class="pt-6">
            <ContactForm />
          </CardContent>
        </Card>

        <aside class="space-y-8">
          <div>
            <h2
              class="mb-3 font-rounded text-sm font-bold tracking-wide text-subtext0 uppercase"
            >
              Elsewhere
            </h2>
            <SocialLinks labelled vertical size="sm" />
          </div>

          <div>
            <h2
              class="mb-3 font-rounded text-sm font-bold tracking-wide text-subtext0 uppercase"
            >
              Resume
            </h2>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 rounded-md text-sm font-medium text-text transition-colors hover:text-mauve focus-visible:ring-2 focus-visible:ring-mauve focus-visible:outline-none"
            >
              <FileText class="h-5 w-5" />
              Download PDF
            </a>
          </div>

          <div class="space-y-2 text-sm text-subtext0">
            <p>{{ contact.availability }}</p>
            <p>{{ contact.responseNote }}</p>
          </div>
        </aside>
      </div>
    </div>

    <Alert v-else variant="destructive">
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>
        There was an error loading this page. Please try again later.
      </AlertDescription>
    </Alert>

    <BackgroundBubbles />
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { FileText } from 'lucide-vue-next'

const { data } = await useAsyncData('contact-page', () =>
  queryCollection('about').first()
)

const contact = computed(() => data.value?.contact)

usePageSeo({
  title: 'Contact - Spencer Frost',
  description:
    'Get in touch with Spencer Frost. Send a message about projects, collaborations, or just to say hello.',
})
</script>
