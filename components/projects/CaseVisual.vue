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
      <!-- A muted looping video is the GIF idiom done properly: it autoplays
           inline everywhere a GIF would, at a fraction of the weight. Playback
           is set on the element after mount rather than bound in the template,
           so the reduced-motion decision can't mismatch the SSR'd markup. -->
      <video
        v-if="isVideo"
        ref="video"
        :src="visual.src"
        :poster="visual.poster"
        :aria-label="visual.alt || visual.caption || `${title} demo`"
        class="w-full"
        muted
        playsinline
        preload="metadata"
      />
      <img
        v-else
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
import { computed, onMounted, useTemplateRef } from 'vue'
import type { ProjectVisual } from '@/composables/useProjects'

const props = defineProps<{
  visual: ProjectVisual
  title: string
}>()

const isDiagram = computed(() => props.visual.type === 'diagram')
const isVideo = computed(() => props.visual.type === 'video')

const video = useTemplateRef<HTMLVideoElement>('video')

/* The motion here *is* the content, so reduced-motion gets the clip with
   controls rather than losing it: the poster holds until they hit play. */
onMounted(() => {
  const el = video.value
  if (!el) return

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    el.controls = true
    return
  }

  el.loop = true
  el.autoplay = true
  // Safari won't honour the autoplay property set this late; play() will.
  el.play().catch(() => {
    // Blocked by a browser policy we can't talk our way past — hand over
    // the controls rather than leaving a frozen frame with no affordance.
    el.controls = true
  })
})
</script>
