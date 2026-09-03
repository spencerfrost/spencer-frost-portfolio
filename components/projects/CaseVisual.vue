<template>
  <!-- Diagrams only. Screenshots and video moved to ProjectMediaPane, where
       they sit beside the prose instead of interrupting it. A diagram stays
       here because it *is* the argument at the point it appears — no crust
       backing, no ring, constrained width, so it reads as a drawing. -->
  <figure class="my-10">
    <NuxtImg
      :src="visual.src"
      :alt="visual.alt || visual.caption || `${title} diagram`"
      sizes="100vw xl:608px"
      format="webp"
      class="w-full"
      loading="lazy"
    />

    <figcaption
      v-if="visual.caption"
      class="mt-3 font-mono text-xs leading-relaxed text-subtext0"
    >
      <span class="text-project">—</span>
      {{ visual.caption }}
    </figcaption>
  </figure>
</template>

<script setup lang="ts">
import type { ProjectVisual } from '@/composables/useProjects'

defineProps<{
  visual: ProjectVisual
  title: string
}>()
</script>
