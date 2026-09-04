<template>
  <div v-if="hero" :style="accentStyle('sapphire')">
    <section class="container mx-auto px-4 pt-12 pb-10 md:pt-16 md:pb-14">
      <p class="mb-3 font-mono text-xs tracking-widest text-subtext0 uppercase">
        <span class="text-project">Infrastructure</span>
      </p>

      <h1
        class="mb-4 max-w-3xl font-rounded text-4xl font-black tracking-tight text-text md:text-5xl"
      >
        Spencer<span class="text-project">+</span>
      </h1>

      <p
        v-for="line in hero.blurb"
        :key="line"
        class="mb-4 max-w-2xl text-lg leading-relaxed text-subtext1 last:mb-6 md:text-xl"
      >
        {{ line }}
      </p>

      <SpencerPlusSavingsOdometer
        v-if="savings"
        class="mb-6"
        :epoch="savings.epoch"
        :monthly="savings.monthly"
        :subscription-count="savings.subscriptionCount"
      />

      <div class="flex flex-wrap gap-3">
        <Button variant="sapphire" as-child>
          <a :href="hero.liveUrl" target="_blank" rel="noopener noreferrer">
            <ExternalLink />
            Open the live dashboard
          </a>
        </Button>
        <Button v-if="hero.caseStudySlug" variant="outline" as-child>
          <NuxtLink :to="`/projects/${hero.caseStudySlug}`">
            Read the engineering write-up
          </NuxtLink>
        </Button>
      </div>
    </section>

    <section class="container mx-auto px-4 pb-10 md:pb-14">
      <SpencerPlusServicesShowcase :lanes="lanes" :stacks="stacks" />
    </section>

    <section class="container mx-auto px-4 pb-16 md:pb-24">
      <div class="max-w-2xl rounded-lg border border-surface1 bg-card p-6">
        <h2 class="mb-2 font-rounded text-lg font-black text-text">
          This page is a snapshot
        </h2>
        <p class="text-sm leading-relaxed text-subtext1">
          The live dashboard at
          <a
            :href="hero.liveUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="text-project hover:underline"
            >mrspinn.ca</a
          >
          runs on this same server and reports on it in real time &mdash; a
          force-directed graph of the actual Docker networks, live CPU and
          storage stats, and the transcode/DNS numbers ticking as they happen.
          This catalog is what's on the server; that page is how it's doing
          right now.
        </p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ExternalLink } from 'lucide-vue-next'
import { accentStyle } from '~/composables/useProjects'

const { hero, savings, lanes, stacks } = await useSpencerPlus()

usePageSeo({
  title: 'Spencer+ - Home Server Portal',
  description:
    "Spencer Frost's self-hosted server: 48 containers replacing nine subscriptions, cataloged and explained.",
  image: '/images/og/projects/spencer-plus.jpg',
})
</script>
