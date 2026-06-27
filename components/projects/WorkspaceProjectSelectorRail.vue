<template>
  <div
    :class="[
      'sticky top-16 z-40 mb-8 backdrop-blur-md transition-all duration-300',
      isCompacted
        ? 'border-b border-surface0 bg-crust/80 py-2 shadow-md'
        : 'bg-transparent py-4',
    ]"
  >
    <div class="scrollbar-none flex items-center gap-3 overflow-x-auto pb-2">
      <button
        v-for="project in projects"
        :key="project.slug"
        :class="[
          'flex-shrink-0 rounded-lg border font-rounded text-sm font-bold transition-all',
          isCompacted
            ? 'px-4 py-2 text-xs'
            : 'flex min-w-[160px] flex-col gap-1 p-4 text-left md:min-w-[200px]',
          activeSlug === project.slug
            ? 'border-mauve bg-mauve text-crust shadow-sm shadow-mauve/20'
            : 'border-surface1 bg-mantle text-text hover:border-overlay0',
        ]"
        type="button"
        @click="$emit('select', project.slug)"
      >
        <template v-if="!isCompacted">
          <span class="text-[10px] uppercase tracking-wider opacity-70">
            Project
          </span>
          <span class="truncate text-base font-bold">{{ project.title }}</span>
        </template>

        <span v-else class="truncate font-medium">{{ project.title }}</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ProjectData } from '@/composables/useProjectsWorkspace'

defineProps<{
  projects: ProjectData[]
  activeSlug: string
  isCompacted: boolean
}>()

defineEmits<{
  select: [slug: string]
}>()
</script>

<style scoped>
.scrollbar-none::-webkit-scrollbar {
  display: none;
}

.scrollbar-none {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
