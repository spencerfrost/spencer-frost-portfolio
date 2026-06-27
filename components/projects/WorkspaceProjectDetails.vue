<template>
  <div class="animate-fade-in space-y-8">
    <div
      v-if="!project"
      class="flex h-64 items-center justify-center text-subtext0"
    >
      No projects available.
    </div>

    <template v-else>
      <ProjectHeader
        :description="project.description"
        :liveUrl="project.liveUrl"
        :longDescription="project.longDescription"
        :repoUrl="project.repoUrl"
        :tech="project.tech"
        :title="project.title"
      />

      <ProjectVisualsCarousel
        v-if="project.screenshots?.length"
        :screenshots="project.screenshots"
        :title="project.title"
      />

      <div class="grid gap-6 md:grid-cols-2">
        <div class="rounded-xl border border-surface0 bg-base p-6">
          <h3 class="mb-3 font-rounded text-xl font-bold text-teal">
            Key Features
          </h3>
          <ul class="list-inside list-disc space-y-2 text-subtext0">
            <li v-for="feature in project.features" :key="feature.title">
              {{ feature.title }}
            </li>
          </ul>
        </div>

        <div class="rounded-xl border border-surface0 bg-base p-6">
          <h3 class="mb-3 font-rounded text-xl font-bold text-sapphire">
            Tech Stack & Tools
          </h3>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="tech in project.tech"
              :key="tech"
              class="rounded border border-surface1 bg-surface0 px-2.5 py-1 font-mono text-xs text-text"
            >
              {{ tech }}
            </span>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import ProjectHeader from '~/components/project/Header.vue'
import ProjectVisualsCarousel from '~/components/project/VisualsCarousel.vue'
import type { ProjectData } from '@/composables/useProjectsWorkspace'

defineProps<{
  project: ProjectData | null
}>()
</script>
