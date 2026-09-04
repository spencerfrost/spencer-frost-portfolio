<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps<{
  /** ISO date the savings clock started */
  epoch: string
  /** combined monthly cost of replaced subscriptions (CAD) */
  monthly: number
  subscriptionCount: number
}>()

const SECONDS_PER_MONTH = 30.44 * 86400

// Seeded to the epoch (not Date.now()) so SSR and the pre-hydration client
// render the same value; onMounted immediately advances it to the real time.
const now = ref(new Date(props.epoch).getTime())
let timerId = 0

const total = computed(() => {
  const elapsedSeconds = (now.value - new Date(props.epoch).getTime()) / 1000
  return Math.max(0, elapsedSeconds * (props.monthly / SECONDS_PER_MONTH))
})

const display = computed(() =>
  total.value.toLocaleString('en-CA', {
    minimumFractionDigits: 4,
    maximumFractionDigits: 4,
  })
)

const epochYear = computed(() => new Date(props.epoch).getUTCFullYear())

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  now.value = Date.now()
  timerId = window.setInterval(
    () => (now.value = Date.now()),
    reduced ? 60_000 : 120
  )
})

onBeforeUnmount(() => clearInterval(timerId))
</script>

<template>
  <div>
    <div class="flex items-baseline gap-2.5">
      <div
        class="font-rounded text-[clamp(32px,3.4vw,46px)] leading-none font-black text-project tabular-nums"
      >
        ${{ display }}
      </div>
      <span
        class="text-xs font-medium tracking-wide whitespace-nowrap text-muted-foreground uppercase"
      >
        since {{ epochYear }}
      </span>
    </div>
    <p class="mt-1.5 text-xs text-muted-foreground">
      saved vs. {{ subscriptionCount }} subscriptions it replaces &middot;
      ticking at ${{ monthly.toFixed(2) }}/mo
    </p>
  </div>
</template>
