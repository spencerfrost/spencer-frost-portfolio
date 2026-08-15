<template>
  <section class="relative">
    <div
      class="relative h-[52vh] min-h-[320px] w-full overflow-hidden md:h-[72vh]"
    >
      <img
        :src="image"
        :alt="`${project.title} interface`"
        class="h-full w-full object-cover object-top"
        fetchpriority="high"
      />

      <!-- Scrim is the page's own background, so the shot dissolves into the
           page instead of ending at a hard edge. Held to the lower third so
           the screenshot itself stays vivid, since it's the strongest image
           here. -->
      <div class="hero-scrim absolute inset-0" />
      <div
        class="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-project/40 to-transparent"
      />
    </div>

    <div class="relative z-10 mx-auto -mt-28 max-w-5xl px-4 md:-mt-36">
      <p
        class="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.16em] text-subtext0"
      >
        <span class="text-project">{{ project.kind || 'Project' }}</span>
        <span v-if="project.year" aria-hidden="true">·</span>
        <span v-if="project.year">{{ project.year }}</span>
        <span v-if="primaryRole" aria-hidden="true">·</span>
        <span v-if="primaryRole">{{ primaryRole }}</span>
      </p>

      <h1
        class="mb-4 max-w-3xl font-rounded text-4xl font-black tracking-tight text-text md:text-6xl"
      >
        {{ project.title }}
      </h1>

      <p
        class="mb-6 max-w-2xl font-serif text-lg leading-relaxed text-subtext1 md:text-xl"
      >
        {{ project.description }}
      </p>

      <div class="flex flex-wrap gap-3">
        <a
          v-if="hasUrl(project.liveUrl)"
          :href="project.liveUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-lg bg-project px-4 py-2 font-rounded text-sm font-bold text-crust transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-project focus-visible:ring-offset-2 focus-visible:ring-offset-base"
        >
          <ExternalLink class="h-4 w-4" />
          Visit the site
        </a>

        <a
          v-if="hasUrl(project.repoUrl)"
          :href="project.repoUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-lg border border-surface1 px-4 py-2 font-rounded text-sm font-bold text-text transition-colors hover:border-project hover:text-project focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-project"
        >
          <Code class="h-4 w-4" />
          Read the source
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Code, ExternalLink } from 'lucide-vue-next'
import type { ProjectData } from '@/composables/useProjects'

const props = defineProps<{
  project: ProjectData
}>()

const image = computed(
  () =>
    props.project.visuals?.[0]?.src ||
    props.project.screenshots?.[0] ||
    props.project.coverImage
)

const primaryRole = computed(() => props.project.role?.[0])

const hasUrl = (url?: string) => Boolean(url?.trim())
</script>

<style scoped>
/* Solid only where the title sits; clear across the top two thirds so the
   screenshot reads at full saturation. */
.hero-scrim {
  background: linear-gradient(
    to top,
    rgba(var(--ctp-base), 1) 0%,
    rgba(var(--ctp-base), 0.92) 14%,
    rgba(var(--ctp-base), 0.45) 32%,
    rgba(var(--ctp-base), 0) 62%
  );
}
</style>
