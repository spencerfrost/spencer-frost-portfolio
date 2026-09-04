<template>
  <!-- Text only. The demo runs in the media pane from first paint, so a second
       large visual here would compete with it — and the old full-bleed
       screenshot backdrop put the project's own display headline within ~100px
       of ours, which read as two competing titles rather than as our work. -->
  <section class="pt-12 pb-10 md:pt-16 md:pb-14">
    <!-- Only projects that have a mark get one; nothing is reserved otherwise. -->
    <NuxtImg
      v-if="project.logo"
      :src="project.logo"
      :alt="`${project.title} logo`"
      class="mb-5 h-10 w-auto max-w-48 object-contain object-left"
      height="40"
      loading="eager"
    />

    <p
      class="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tracking-widest text-subtext0 uppercase"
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

    <p class="mb-6 max-w-2xl text-lg leading-relaxed text-subtext1 md:text-xl">
      {{ project.description }}
    </p>

    <div class="flex flex-wrap gap-3">
      <Button v-if="hasUrl(project.liveUrl)" :variant="accent" as-child>
        <a :href="project.liveUrl" target="_blank" rel="noopener noreferrer">
          <ExternalLink />
          Visit the site
        </a>
      </Button>

      <Button v-if="hasUrl(project.repoUrl)" variant="outline" as-child>
        <a :href="project.repoUrl" target="_blank" rel="noopener noreferrer">
          <Code />
          Read the source
        </a>
      </Button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Code, ExternalLink } from 'lucide-vue-next'
import { DEFAULT_ACCENT, type ProjectData } from '@/composables/useProjects'

const props = defineProps<{
  project: ProjectData
}>()

const primaryRole = computed(() => props.project.role?.[0])
const accent = computed(() => props.project.accent ?? DEFAULT_ACCENT)

const hasUrl = (url?: string) => Boolean(url?.trim())
</script>
