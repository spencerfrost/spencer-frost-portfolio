<template>
  <NuxtLink
    :to="`/projects/${project.slug}`"
    :style="accentStyle(project.accent)"
    class="group block border-t border-surface0 transition-colors hover:bg-project/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-project"
  >
    <div class="mx-auto flex max-w-4xl items-center gap-6 px-4 py-14 md:py-20">
      <div class="min-w-0 flex-1">
        <p
          class="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-subtext0"
        >
          Next project
        </p>
        <p
          class="mb-1 font-rounded text-2xl font-black text-text transition-colors group-hover:text-project md:text-3xl"
        >
          {{ project.title }}
        </p>
        <p class="line-clamp-2 text-sm text-subtext0">
          {{ project.description }}
        </p>
      </div>

      <ArrowRight
        class="h-7 w-7 flex-shrink-0 text-project transition-transform duration-300 group-hover:translate-x-1.5"
      />
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { accentStyle, type ProjectData } from '@/composables/useProjects'

defineProps<{
  project: ProjectData
}>()
</script>
