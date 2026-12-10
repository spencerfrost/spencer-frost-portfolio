<template>
  <!-- Perspective belongs on the parent of the rotating element, not on it. -->
  <div
    class="relative perspective-distant"
    @mouseenter="onEnter"
    @mousemove="onMove"
    @mouseleave="onLeave"
  >
    <!-- Skeleton until the portrait lands. A sibling behind the card, not a
         layer inside it: anything flat inside the 3D card shares the faces'
         plane and z-fights with them mid-spin. -->
    <div
      v-if="!loaded"
      aria-hidden="true"
      class="absolute inset-0 animate-pulse rounded-full bg-surface0"
    />
    <div
      ref="cardRef"
      class="relative h-48 max-h-(--hero-max) w-48 max-w-(--hero-max) will-change-transform [--hero-max:max(9rem,calc(100dvh-30rem))] transform-3d md:h-72 md:w-72 sm:h-64 sm:w-64 lg:h-80 lg:w-80 xl:h-96 xl:w-96"
    >
      <NuxtImg
        :src="front"
        :alt="alt"
        :width="RENDER_WIDTH"
        :height="RENDER_WIDTH"
        :sizes="SIZES"
        format="webp"
        loading="eager"
        fetchpriority="high"
        preload
        :class="loaded ? 'border-green' : 'border-transparent'"
        class="absolute inset-0 h-full w-full rounded-full border-8 object-cover transition-colors backface-hidden"
        @load="loaded = true"
      />
      <!-- Same person, so the back face is decorative: announcing it would
           read Spencer's name to a screen reader twice. Eager, because it has
           to be there the instant a flick starts. -->
      <NuxtImg
        :src="back"
        alt=""
        aria-hidden="true"
        :width="RENDER_WIDTH"
        :height="RENDER_WIDTH"
        :sizes="SIZES"
        format="webp"
        loading="eager"
        class="absolute inset-0 h-full w-full transform-[rotateY(180deg)] rounded-full border-8 border-maroon object-cover backface-hidden"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'
import gsap from 'gsap'
import { usePreferredReducedMotion, useRafFn } from '@vueuse/core'

// The width breakpoints alone assume a tall screen: at xl the disc is 384px,
// which overflows a wide-but-short laptop viewport. `--hero-max` caps it at
// whatever height the rest of the hero (~30rem of text, buttons and padding)
// leaves over, with a 9rem floor so it never shrinks to a thumbnail.
//
// A flywheel, not a hover swap: cursor speed sets how fast the portrait
// spins, friction coasts it down after the cursor has gone, and it always
// settles flat on a face. Sized and coloured for the hero specifically, which
// is why there is no `size` or `color` prop the way CircleImage has.
defineProps<{
  front: string
  back: string
  alt: string
}>()

// The `lg` numbers from CircleImage. `sizes` restates the Tailwind widths
// because the browser picks a srcset candidate before any CSS applies.
const RENDER_WIDTH = 384
const SIZES = '192px sm:256px md:288px lg:320px xl:384px'

/** Angular velocity (deg/ms) reached per px/ms of cursor speed. */
const SPIN_PER_VELOCITY = 2.5
/** Fraction of angular velocity kept per 60Hz frame. */
const FRICTION = 0.97
/** Cursor speed ceiling (px/ms), so one huge jump cannot launch the disc. */
const MAX_VELOCITY = 4
/** How sharply angular velocity chases the cursor, 0 to 1. */
const SMOOTHING = 0.35
/** Below this (deg/ms) the disc counts as stopped and snaps to a face. */
const STOP_EPSILON = 0.01
/** One 60Hz frame, the reference FRICTION is expressed against. */
const FRAME_MS = 1000 / 60

const cardRef = ref<HTMLElement | null>(null)
/**
 * Drives the skeleton and the ring. NuxtImg emits `load` on mount for an image
 * that finished before hydration, so a cached portrait flips this at once and
 * only the ring fades in.
 */
const loaded = ref(false)
const motion = usePreferredReducedMotion()

// These change every frame and are written straight to the DOM, so they are
// deliberately plain variables. As refs they would re-render at 120Hz for a
// value no template reads.
let angle = 0
let angularVelocity = 0
let lastX = 0
let lastTime = 0
let pointerInside = false
let snapTween: gsap.core.Tween | null = null

const clamp = (value: number, limit: number) =>
  Math.min(Math.max(value, -limit), limit)

const { isActive, pause, resume } = useRafFn(
  ({ delta }) => {
    // A backgrounded tab hands back a delta of seconds; clamping stops one
    // stalled frame from teleporting the disc a dozen rotations.
    const dt = Math.min(delta, 32)

    angle += angularVelocity * dt
    // Written per 60Hz frame but applied against real elapsed time, so the
    // coast lasts the same wall-clock duration on a 120Hz display.
    angularVelocity *= Math.pow(FRICTION, dt / FRAME_MS)

    gsap.set(cardRef.value, { rotationY: angle })

    if (!pointerInside && Math.abs(angularVelocity) < STOP_EPSILON) settle()
  },
  { immediate: false }
)

/** Rest flat on a face. Edge-on at 90deg, a circle has no width and vanishes. */
function settle() {
  pause()
  angularVelocity = 0

  const target = Math.round(angle / 180) * 180
  snapTween = gsap.to(cardRef.value, {
    rotationY: target,
    duration: 0.6,
    ease: 'power2.out',
    onComplete: () => {
      // Keep the accumulator and the DOM agreeing. If they drift apart the
      // next flick starts by jumping back to wherever `angle` had wandered.
      angle = target
      snapTween = null
    },
  })
}

function onEnter(event: MouseEvent) {
  if (motion.value === 'reduce') return

  pointerInside = true
  lastX = event.clientX
  lastTime = event.timeStamp

  if (snapTween) {
    // Take the rotation back mid-snap, rather than leaving the tween and the
    // rAF loop writing the same property from different ideas of where it is.
    snapTween.kill()
    snapTween = null
    angle = Number(gsap.getProperty(cardRef.value, 'rotationY'))
  }
}

function onMove(event: MouseEvent) {
  if (motion.value === 'reduce') return

  // A sub-millisecond gap would divide a normal delta into a nonsense speed.
  const dt = Math.max(event.timeStamp - lastTime, 8)
  const velocity = clamp((event.clientX - lastX) / dt, MAX_VELOCITY)

  lastX = event.clientX
  lastTime = event.timeStamp

  // Chase a target velocity instead of adding an impulse per event: adding
  // would let a 120Hz mouse spin the disc twice as hard as a 60Hz one for the
  // same physical gesture.
  angularVelocity +=
    (velocity * SPIN_PER_VELOCITY - angularVelocity) * SMOOTHING

  if (!isActive.value) resume()
}

function onLeave() {
  // The loop keeps running so the disc coasts, then settles itself.
  pointerInside = false
}

onBeforeUnmount(() => {
  pause()
  snapTween?.kill()
})
</script>
