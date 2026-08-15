<template>
  <div class="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
    <div
      v-for="bubble in bubbles"
      :key="bubble.id"
      :ref="el => setBubbleRef(bubble.id, el)"
      class="absolute rounded-full blur-[2px]"
      :class="bubble.color"
      :style="restingStyle(bubble)"
    />
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useBubbles } from '~/composables/useBubbles.js'

gsap.registerPlugin(ScrollTrigger)

const NUM_BUBBLES = 25

// useState serializes the generated set into the payload, so the server markup
// and the hydrated client agree on every position, colour and scroll point.
const bubbles = useState('bubbles', () => useBubbles(NUM_BUBBLES))

// Every bubble is rendered for the whole page lifetime; ScrollTrigger owns
// visibility. Filtering the v-for by scroll position instead would mean bubbles
// mount after onMounted has already wired up the timelines, leaving them
// unanimated, and would strand triggers on elements Vue has unmounted.
const bubbleRefs = new Map()
const setBubbleRef = (id, el) => {
  if (el) bubbleRefs.set(id, el)
  else bubbleRefs.delete(id)
}

const restingStyle = bubble => ({
  width: `${bubble.size}px`,
  height: `${bubble.size}px`,
  left: `${bubble.left}%`,
  top: `${bubble.top}%`,
  transform: `rotate(${bubble.rotation}deg)`,
  // Bubbles that enter on scroll render hidden so nothing flashes between
  // hydration and GSAP taking over. With reduced motion on (or JS off) the
  // load-visible bubbles are all that show, statically — which is the point.
  opacity: bubble.appearScrollPoint > 0 ? 0 : bubble.opacity,
})

// Under `scrub` only the ratio between these matters, not their absolute value.
const ENTER_DURATION = 1.5
const SETTLE_DURATION = 0.75
const HOLD_DURATION = 6
const POP_DURATION = 1.5

let mediaQueries

onMounted(() => {
  mediaQueries = gsap.matchMedia()

  mediaQueries.add('(prefers-reduced-motion: no-preference)', () => {
    bubbles.value.forEach(bubble => {
      const el = bubbleRefs.get(bubble.id)
      if (!el) return

      const entersOnScroll = bubble.appearScrollPoint > 0

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: document.body,
          // Measured inside the callbacks so a resize or a change in page
          // height re-derives the scroll offsets instead of reusing whatever
          // the document happened to measure at mount.
          start: () =>
            `top+=${Math.max(0, bubble.appearScrollPoint) * ScrollTrigger.maxScroll(window)} top`,
          end: () =>
            `top+=${bubble.popScrollPoint * ScrollTrigger.maxScroll(window)} top`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      })

      if (entersOnScroll) {
        timeline
          .fromTo(
            el,
            { scale: 0.5, opacity: 0, rotate: 0 },
            {
              scale: 1.15,
              opacity: bubble.opacity,
              rotate: bubble.rotation,
              duration: ENTER_DURATION,
              ease: 'elastic.out(1, 0.5)',
            }
          )
          .to(el, {
            scale: 1,
            duration: SETTLE_DURATION,
            ease: 'elastic.out(1, 0.5)',
          })
      } else {
        timeline.set(el, {
          scale: 1,
          opacity: bubble.opacity,
          rotate: bubble.rotation,
        })
      }

      // Hold, so the entrance and the pop stay snappy regardless of how much
      // scroll distance the bubble's window covers.
      timeline.to(el, { duration: HOLD_DURATION })

      // Persisting bubbles end on that hold, at rest. Popping them would fade
      // them out exactly as the window ends — and since their window ends at
      // the bottom of the page, that leaves the footer with no bubbles at all.
      if (!bubble.persists) {
        timeline.to(el, {
          scale: 1.3,
          opacity: 0,
          rotate: bubble.popRotation,
          duration: POP_DURATION,
          ease: 'back.in(2)',
        })
      }
    })
  })
})

// Reverts the inline styles GSAP wrote and kills every ScrollTrigger it made,
// so navigating between pages that use this component doesn't accumulate them.
onUnmounted(() => mediaQueries?.revert())
</script>
