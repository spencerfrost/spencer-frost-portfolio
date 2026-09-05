<template>
  <!-- This is the old per-section label gutter promoted: CaseSection used to
       render its own sticky label, which was this list revealed one entry at a
       time. Showing all of them at once costs no space and gives the reader
       somewhere to go. -->
  <nav class="xl:sticky xl:top-[var(--case-sticky-top)]" aria-label="Sections">
    <ul class="space-y-1 border-l border-surface0">
      <li v-for="section in sections" :key="section.id">
        <a
          :href="`#${section.id}`"
          :aria-current="section.id === activeId ? 'true' : undefined"
          :class="[
            '-ml-px block border-l-2 py-1.5 pl-4 text-sm leading-snug transition-colors',
            'focus-visible:ring-2 focus-visible:ring-project focus-visible:outline-none',
            section.id === activeId
              ? 'border-project font-semibold text-project'
              : 'border-transparent text-subtext0 hover:text-text',
          ]"
          @click="onJump(section.id, $event)"
        >
          {{ section.label }}
        </a>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useCaseStickyTop } from '@/composables/useCaseChrome'

const props = defineProps<{
  sections: Array<{ id: string; label: string }>
}>()

const stickyTop = useCaseStickyTop()

const activeId = ref('')
let observer: IntersectionObserver | null = null

/** Biased to the upper third so the active entry flips when a heading reaches
 *  reading position, not when it crosses the middle of the viewport. */
const ROOT_MARGIN = '-20% 0px -70% 0px'

function observe() {
  observer?.disconnect()
  if (typeof IntersectionObserver === 'undefined') return

  const visible = new Set<string>()

  observer = new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        const id = entry.target.id
        if (entry.isIntersecting) visible.add(id)
        else visible.delete(id)
      }
      // Keep document order rather than intersection order, so scrolling up
      // and down lands on the same entry at the same place.
      const first = props.sections.find(s => visible.has(s.id))
      if (first) activeId.value = first.id
    },
    { rootMargin: ROOT_MARGIN, threshold: 0 }
  )

  for (const section of props.sections) {
    const el = document.getElementById(section.id)
    if (el) observer.observe(el)
  }
}

/** Anchor jumps land under two sticky bars otherwise. */
function onJump(id: string, event: MouseEvent) {
  const el = document.getElementById(id)
  if (!el) return
  event.preventDefault()
  const top = el.getBoundingClientRect().top + window.scrollY - stickyTop.value
  window.scrollTo({
    top,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth',
  })
  activeId.value = id
  history.replaceState(null, '', `#${id}`)
}

onMounted(() => {
  activeId.value = props.sections[0]?.id ?? ''
  observe()
})

// Route changes swap the whole section list under us.
watch(() => props.sections, observe, { flush: 'post' })

onBeforeUnmount(() => observer?.disconnect())
</script>
