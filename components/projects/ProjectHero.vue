<template>
  <!-- Text only. The demo runs in the media pane from first paint, so a second
       large visual here would compete with it — and the old full-bleed
       screenshot backdrop put the project's own display headline within ~100px
       of ours, which read as two competing titles rather than as our work. -->
  <section class="pb-10 pt-12 md:pb-14 md:pt-16">
    <!-- Only projects that have a mark get one; nothing is reserved otherwise. -->
    <NuxtImg
      v-if="project.logo"
      :src="project.logo"
      :alt="`${project.title} logo`"
      class="mb-5 h-10 w-auto max-w-[12rem] object-contain object-left"
      height="40"
      loading="eager"
    />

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
      class="mb-4 max-w-3xl font-rounded text-4xl font-black tracking-tight text-text md:text-5xl"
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
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Code, ExternalLink } from 'lucide-vue-next'
import type { ProjectData } from '@/composables/useProjects'

const props = defineProps<{
  project: ProjectData
}>()

const primaryRole = computed(() => props.project.role?.[0])

const hasUrl = (url?: string) => Boolean(url?.trim())
</script>
