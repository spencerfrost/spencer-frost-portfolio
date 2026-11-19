<template>
  <!-- Deliberately not scroll-linked. Binding media to sections would mean
       either shooting a matching screenshot for every section or pinning
       images to prose they don't illustrate; letting the reader drive avoids
       both, and lets them go back to a shot while reading a later section. -->
  <aside
    v-if="active"
    class="lg:sticky lg:top-[var(--case-sticky-top)]"
    :aria-label="`${title} media`"
  >
    <figure class="m-0">
      <div
        class="overflow-hidden rounded-xl border border-surface1 bg-crust shadow-lg shadow-crust/40"
      >
        <!-- The bar is what makes a screenshot read as a screenshot. Full-bleed
             images had no edge, so a light marketing site bled into the page
             and a dark app dissolved into it. -->
        <div
          class="flex items-center gap-2 border-b border-surface1 bg-mantle px-3 py-2"
        >
          <span class="flex gap-1.5" aria-hidden="true">
            <span class="h-2.5 w-2.5 rounded-full bg-surface2" />
            <span class="h-2.5 w-2.5 rounded-full bg-surface2" />
            <span class="h-2.5 w-2.5 rounded-full bg-surface2" />
          </span>
          <span
            class="truncate font-mono text-xs text-subtext0"
            :title="frameLabel"
          >
            {{ frameLabel }}
          </span>
        </div>

        <!-- Fixed box so media of different shapes swaps without the sticky
             column resizing under the reader — but everything inside is
             `contain`, never `cover`. These are screenshots: a cropped one is
             evidence with the evidence cut off. Letterboxing against the crust
             is the correct cost. 16/9 matches the taller captures exactly and
             leaves the 2:1 ones only a thin band.

             The cap leaves `--case-sticky-top` of the viewport for the sticky
             chrome above (header + rail), then another 11rem below that for
             this frame's own bar, the caption, and the thumbnail strip, so the
             whole aside still fits on screen. -->
        <div
          class="relative aspect-video max-h-[calc(100vh-var(--case-sticky-top)-11rem)] w-full bg-crust"
        >
          <!-- loop/autoplay are set as properties after mount rather than
               bound here, so the reduced-motion decision can't mismatch the
               SSR'd markup. -->
          <video
            v-if="active.type === 'video'"
            ref="videoEl"
            :key="active.src"
            :src="active.src"
            :poster="active.poster"
            :aria-label="active.alt || active.caption || `${title} demo`"
            class="h-full w-full object-contain"
            muted
            playsinline
            preload="metadata"
          />
          <NuxtImg
            v-else
            :key="active.src"
            :src="active.src"
            :alt="active.alt || active.caption || `${title} screenshot`"
            class="h-full w-full object-contain"
            sizes="100vw lg:520px xl:960px xxl:1024px"
            format="webp"
            loading="lazy"
          />

          <div
            v-if="active.type === 'video'"
            class="absolute right-3 bottom-3 flex gap-2"
          >
            <button
              v-if="active.audio"
              type="button"
              :class="videoControlClass"
              :aria-label="isMuted ? 'Turn sound on' : 'Mute'"
              :aria-pressed="!isMuted"
              @click="toggleMute"
            >
              <VolumeX v-if="isMuted" class="h-3.5 w-3.5" />
              <Volume2 v-else class="h-3.5 w-3.5" />
              {{ isMuted ? 'Sound on' : 'Mute' }}
            </button>
            <button
              type="button"
              :class="videoControlClass"
              :aria-label="isPlaying ? 'Pause demo' : 'Play demo'"
              @click="togglePlay"
            >
              <Pause v-if="isPlaying" class="h-3.5 w-3.5" />
              <Play v-else class="h-3.5 w-3.5" />
              {{ isPlaying ? 'Pause' : 'Play' }}
            </button>
          </div>
        </div>
      </div>

      <figcaption
        v-if="active.caption"
        class="mt-3 font-mono text-xs leading-relaxed text-subtext0"
      >
        <span class="text-project">—</span>
        {{ active.caption }}
      </figcaption>
    </figure>

    <!-- Single-visual projects get no strip; one thumbnail is just noise. -->
    <div
      v-if="visuals.length > 1"
      class="mt-4 flex flex-wrap gap-2"
      role="tablist"
      :aria-label="`${title} media thumbnails`"
      @keydown="onStripKeydown"
    >
      <button
        v-for="(visual, index) in visuals"
        :key="visual.src"
        ref="thumbEls"
        type="button"
        role="tab"
        :aria-selected="index === activeIndex"
        :tabindex="index === activeIndex ? 0 : -1"
        :aria-label="visual.alt || visual.caption || `View ${index + 1}`"
        :class="[
          'relative h-14 w-20 overflow-hidden rounded-md border transition-all',
          'focus-visible:ring-2 focus-visible:ring-project focus-visible:outline-none',
          index === activeIndex
            ? 'border-project opacity-100'
            : 'border-surface1 opacity-60 hover:opacity-100',
        ]"
        @click="select(index)"
      >
        <NuxtImg
          :src="thumbSrc(visual)"
          alt=""
          class="h-full w-full object-cover object-top"
          width="80"
          height="56"
          format="webp"
          loading="lazy"
        />
        <span
          v-if="visual.type === 'video'"
          class="absolute inset-0 flex items-center justify-center bg-crust/40"
          aria-hidden="true"
        >
          <Play class="h-4 w-4 text-text" />
        </span>
      </button>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { Pause, Play, Volume2, VolumeX } from 'lucide-vue-next'
import { usePreferredReducedMotion } from '@vueuse/core'
import type { ProjectVisual } from '@/composables/useProjects'

const props = defineProps<{
  visuals: ProjectVisual[]
  title: string
  liveUrl?: string
}>()

const activeIndex = ref(0)
const videoEl = ref<HTMLVideoElement | null>(null)
const thumbEls = ref<HTMLButtonElement[]>([])
const isPlaying = ref(false)
const isMuted = ref(true)

const videoControlClass =
  'inline-flex items-center gap-1.5 rounded-lg bg-crust/85 px-2.5 py-1.5 font-mono text-xs text-text backdrop-blur transition-colors hover:text-project focus-visible:ring-2 focus-visible:ring-project focus-visible:outline-none'

const reducedMotion = usePreferredReducedMotion()

const active = computed<ProjectVisual | undefined>(
  () => props.visuals[activeIndex.value]
)

/** Strips the protocol so the bar reads as a domain, not a URL. */
const frameLabel = computed(() => {
  const url = props.liveUrl?.trim()
  if (!url) return props.title
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '')
})

const thumbSrc = (visual: ProjectVisual) => visual.poster || visual.src

/** The demo leads when there is one: it's the strongest evidence, and it makes
 *  the pane useful before a reader touches anything. */
function pickDefault() {
  const demo = props.visuals.findIndex(v => v.type === 'video')
  activeIndex.value = demo === -1 ? 0 : demo
}

watch(
  () => props.visuals,
  () => pickDefault(),
  { immediate: true }
)

function select(index: number) {
  activeIndex.value = index
}

/** Arrow keys move between thumbnails, as a tablist is expected to. */
function onStripKeydown(event: KeyboardEvent) {
  const last = props.visuals.length - 1
  let next = activeIndex.value

  if (event.key === 'ArrowRight')
    next = activeIndex.value + 1 > last ? 0 : activeIndex.value + 1
  else if (event.key === 'ArrowLeft')
    next = activeIndex.value - 1 < 0 ? last : activeIndex.value - 1
  else if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = last
  else return

  event.preventDefault()
  activeIndex.value = next
  nextTick(() => thumbEls.value[next]?.focus())
}

function togglePlay() {
  const el = videoEl.value
  if (!el) return
  if (el.paused) el.play().catch(() => undefined)
  else el.pause()
}

/** Unmuting is a click, so it also counts as the gesture that lets a paused
 *  (reduced-motion or autoplay-blocked) clip start: sound on means play. */
function toggleMute() {
  const el = videoEl.value
  if (!el) return
  el.muted = !el.muted
  isMuted.value = el.muted
  if (!el.muted && el.paused) el.play().catch(() => undefined)
}

/** Autoplay only when motion is welcome; otherwise the poster stands and the
 *  play control is the way in — the same rule these case studies take credit
 *  for. A blocked play() needs no fallback here: unlike a bare <video>, the
 *  control is always rendered, and clicking it is the user gesture that
 *  browser policy was holding out for. */
watch(
  [videoEl, reducedMotion],
  ([el, motion]) => {
    if (!el) {
      isPlaying.value = false
      isMuted.value = true
      return
    }

    // Each clip remounts (keyed on src) muted; keep the toggle in step.
    isMuted.value = el.muted

    el.onplay = () => (isPlaying.value = true)
    el.onpause = () => (isPlaying.value = false)
    el.loop = true

    if (motion === 'reduce') {
      el.pause()
      isPlaying.value = false
    } else {
      el.play().catch(() => undefined)
    }
  },
  { flush: 'post' }
)
</script>
