<template>
  <!-- Opaque on purpose: the hero screenshot sits directly behind this bar and
       fades on every route change, so any translucency would show as the rail
       shifting colour mid-transition. Only height and type compact on scroll. -->
  <nav
    ref="navEl"
    class="sticky top-16 z-40 border-b border-surface0 bg-base"
    aria-label="Projects"
  >
    <div class="scrollbar-none overflow-x-auto px-4">
      <!-- `mx-auto w-max` on the track: when it fits, the auto margins center
           it exactly like `justify-center` did. When it overflows, both auto
           margins resolve to 0, so the track starts at the first item —
           `justify-center` on the scroller instead made the overflow
           symmetric, leaving the first project permanently unreachable
           (scroll position can't go negative). -->
      <div
        :class="[
          'mx-auto flex w-max gap-1 transition-all duration-300',
          isCompact ? 'py-1.5' : 'py-3',
        ]"
      >
        <NuxtLink
          v-for="project in projects"
          :key="project.slug"
          :to="`/projects/${project.slug}`"
          :style="accentStyle(project.accent)"
          :aria-current="project.slug === activeSlug ? 'page' : undefined"
          :class="[
            'group relative shrink-0 rounded-lg px-3 text-center transition-all duration-300',
            'focus-visible:ring-2 focus-visible:ring-project focus-visible:outline-none',
            isCompact ? 'py-1.5' : 'py-2',
            project.slug === activeSlug
              ? 'bg-project/10'
              : 'hover:bg-surface0/60',
          ]"
        >
          <!-- 0fr/1fr grid collapse: morphs the eyebrow away instead of
             swapping layouts, which nothing could tween. -->
          <span
            :class="[
              'grid transition-all duration-300',
              isCompact
                ? 'grid-rows-[0fr] opacity-0'
                : 'grid-rows-[1fr] opacity-100',
            ]"
          >
            <span class="overflow-hidden">
              <span
                class="block font-mono text-xs tracking-widest whitespace-nowrap text-subtext0 uppercase"
              >
                {{ project.kind || 'Project' }}
              </span>
            </span>
          </span>

          <span
            :class="[
              'block font-rounded font-bold whitespace-nowrap transition-all duration-300',
              isCompact ? 'text-sm' : 'text-base',
              project.slug === activeSlug
                ? 'text-project'
                : 'text-subtext1 group-hover:text-text',
            ]"
          >
            {{ project.title }}
          </span>

          <!-- Each project carries its own accent, so the rail reads as an
             index of personalities rather than a row of identical tabs. -->
          <span
            :class="[
              'absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-project transition-transform duration-300',
              project.slug === activeSlug
                ? 'scale-x-100'
                : 'scale-x-0 group-hover:scale-x-50',
            ]"
          />
        </NuxtLink>

        <!-- Dev-only: previews an unreviewed project's full long-form copy.
             Reviewed projects are always full, so there's nothing to flip. -->
        <button
          v-if="isDev && !activeReviewed"
          type="button"
          :aria-pressed="previewFull"
          class="ml-3 shrink-0 self-center rounded-md border border-dashed border-overlay0 px-2 py-1 font-mono text-xs tracking-widest text-subtext0 uppercase hover:text-text"
          @click="previewFull = !previewFull"
        >
          {{ previewFull ? 'Full (preview)' : 'Lean' }}
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { accentStyle, type ProjectData } from '@/composables/useProjects'
import { usePreviewFull, useRailHeight } from '@/composables/useCaseChrome'

const props = defineProps<{
  projects: ProjectData[]
  activeSlug: string
}>()

const isCompact = ref(false)
const isDev = import.meta.dev
const previewFull = usePreviewFull()
const activeReviewed = computed(
  () => props.projects.find(p => p.slug === props.activeSlug)?.reviewed
)
const navEl = ref<HTMLElement | null>(null)

/** Siblings (the media pane, the TOC) need to clear this bar, and its height
 *  isn't a constant — it compacts on scroll. Measuring it here and writing it
 *  to shared state means they never have to guess. */
const railHeight = useRailHeight()
let resizeObserver: ResizeObserver | null = null

/** Compacting gives up ~30px of height, and the browser's scroll anchoring
 *  takes that off scrollY to keep the page still. On a single threshold that
 *  drop re-expands the rail, which restores the scroll, which compacts it
 *  again — a flicker loop. These two points sit further apart than the height
 *  involved, so a state change can never undo itself. */
const COMPACT_AT = 96
const EXPAND_AT = 32

let queued = false

function measure() {
  queued = false
  const y = window.scrollY
  if (!isCompact.value && y > COMPACT_AT) isCompact.value = true
  else if (isCompact.value && y < EXPAND_AT) isCompact.value = false
}

function onScroll() {
  if (queued) return
  queued = true
  requestAnimationFrame(measure)
}

onMounted(() => {
  measure()
  window.addEventListener('scroll', onScroll, { passive: true })

  if (navEl.value && typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(([entry]) => {
      if (entry) railHeight.value = entry.target.getBoundingClientRect().height
    })
    resizeObserver.observe(navEl.value)
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  resizeObserver?.disconnect()
})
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
