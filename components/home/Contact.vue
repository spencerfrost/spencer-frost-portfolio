<template>
  <section id="contact" class="mx-auto mt-16 w-full px-4">
    <Card
      class="mx-auto flex max-w-4xl flex-col gap-x-4 rounded-none border-0 md:flex-row md:rounded-xl md:border"
    >
      <div
        class="flex flex-col items-center gap-6 p-6 md:w-64 md:shrink-0 md:py-10 md:pr-6 md:pl-8"
      >
        <CircleImage
          src="/images/spencer/mailman.webp"
          color="sapphire"
          size="sm"
          alt="Spencer as a friendly mailman"
        />
        <div class="w-full space-y-8">
          <div>
            <h2
              class="mb-3 font-rounded text-sm font-bold tracking-wide text-subtext0 uppercase"
            >
              Elsewhere
            </h2>
            <SocialLinks labelled vertical size="sm" />
          </div>

          <div class="space-y-2 text-sm text-subtext0">
            <p>{{ contact?.availability }}</p>
            <p>{{ contact?.responseNote }}</p>
          </div>
        </div>
      </div>
      <div class="flex-1">
        <CardHeader>
          <CardTitle class="text-2xl">{{ contact?.heading }}</CardTitle>
          <CardDescription>
            {{ contact?.intro }}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ContactForm />
        </CardContent>
      </div>
    </Card>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const { data } = await useAsyncData('contact-page', () =>
  queryCollection('about').first()
)

const contact = computed(() => data.value?.contact)
</script>
