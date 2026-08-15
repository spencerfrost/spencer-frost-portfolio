<template>
  <figure class="my-14 md:my-20">
    <!-- Diagrams are drawings, not evidence: no crust backing, no accent
         ring, constrained width so they read at a sane size. Screenshots stay
         full-bleed and framed. -->
    <div v-if="isDiagram" class="mx-auto max-w-4xl px-4">
      <img
        :src="visual.src"
        :alt="visual.alt || visual.caption || `${title} diagram`"
        class="w-full"
        loading="lazy"
      />
    </div>

    <div v-else class="relative w-full overflow-hidden bg-crust">
      <img
        :src="visual.src"
        :alt="visual.alt || visual.caption || `${title} screenshot`"
        class="w-full"
        loading="lazy"
      />
      <div
        class="pointer-events-none absolute inset-0 ring-1 ring-inset ring-project/15"
      />
    </div>

    <figcaption
      v-if="visual.caption"
      class="mx-auto mt-3 max-w-5xl px-4 font-mono text-xs leading-relaxed text-subtext0"
    >
      <span class="text-project">—</span>
      {{ visual.caption }}
    </figcaption>
  </figure>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ProjectVisual } from '@/composables/useProjects'

const props = defineProps<{
  visual: ProjectVisual
  title: string
}>()

const isDiagram = computed(() => props.visual.type === 'diagram')
</script>
