<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { onClickOutside, onKeyStroke } from '@vueuse/core'
import { MORPH, useFlipMorph } from '~/composables/useFlipMorph'
import type {
  SpencerPlusCatalogService,
  SpencerPlusStack,
} from '~/composables/useSpencerPlus'

const props = defineProps<{
  lanes: Record<string, SpencerPlusCatalogService[]>
  stacks: Record<string, SpencerPlusStack>
}>()

const rootEl = ref<HTMLElement | null>(null)
const flip = useFlipMorph(rootEl)

const tiles = computed(() => Object.values(props.stacks))

const hoveredStack = ref<string | null>(null)
const hoveredService = ref<SpencerPlusCatalogService | null>(null)
const selectedStack = ref<string | null>(null)
const activeStack = computed(() =>
  selectedStack.value ? props.stacks[selectedStack.value] : undefined
)
/** stack id whose non-members are fading out ahead of the morph */
const departing = ref<string | null>(null)
const morphing = ref(false)

/** how long the non-member fade-out runs before the FLIP starts (ms) */
const DEPART_MS = 180

async function selectStack(id: string | null): Promise<void> {
  if (morphing.value) return
  if (id === selectedStack.value) id = null
  if (id === null && selectedStack.value === null) return

  morphing.value = true
  try {
    if (
      id !== null &&
      selectedStack.value === null &&
      !flip.reducedMotion.value
    ) {
      departing.value = id
      await new Promise(resolve => setTimeout(resolve, DEPART_MS))
    }
    flip.capture()
    const heightBefore = rootEl.value?.offsetHeight ?? null
    selectedStack.value = id
    departing.value = null
    hoveredStack.value = null
    hoveredService.value = null
    await nextTick()
    // grid ≫ stack view in height — ease the wrapper so content below
    // slides instead of leaping (movers overflow the wrapper mid-flight,
    // so no overflow clipping here)
    if (rootEl.value && heightBefore !== null && !flip.reducedMotion.value) {
      const heightAfter = rootEl.value.offsetHeight
      if (Math.abs(heightAfter - heightBefore) > 1) {
        rootEl.value.animate(
          [{ height: `${heightBefore}px` }, { height: `${heightAfter}px` }],
          { duration: MORPH.duration, easing: MORPH.easing }
        )
      }
    }
    await flip.play()
  } finally {
    morphing.value = false
  }
}

onKeyStroke('Escape', () => void selectStack(null))
onClickOutside(rootEl, () => {
  if (selectedStack.value !== null) void selectStack(null)
})

function nodeState(service: SpencerPlusCatalogService): {
  lit: boolean
  dimmed: boolean
  vanished: boolean
} {
  if (departing.value) {
    const member = service.stacks.includes(departing.value)
    return { lit: member, dimmed: false, vanished: !member }
  }
  if (hoveredStack.value) {
    const lit = service.stacks.includes(hoveredStack.value)
    return { lit, dimmed: !lit, vanished: false }
  }
  return { lit: false, dimmed: false, vanished: false }
}

function tileState(id: string): { lit: boolean; dimmed: boolean } {
  const active = selectedStack.value ?? departing.value
  if (active) {
    return { lit: active === id, dimmed: active !== id }
  }
  if (hoveredStack.value) {
    return { lit: hoveredStack.value === id, dimmed: hoveredStack.value !== id }
  }
  if (hoveredService.value && hoveredService.value.stacks.length > 0) {
    const lit = hoveredService.value.stacks.includes(id)
    return { lit, dimmed: !lit }
  }
  return { lit: false, dimmed: false }
}
</script>

<template>
  <div ref="rootEl">
    <!-- One tile per replacement stack -->
    <div
      class="mb-8 flex flex-wrap items-start gap-3"
      @pointerleave="hoveredStack = null"
    >
      <SpencerPlusStackTile
        v-for="stack in tiles"
        :key="stack.id"
        :stack="stack"
        :lit="tileState(stack.id).lit"
        :dimmed="tileState(stack.id).dimmed"
        :selected="selectedStack === stack.id"
        @select="selectStack(stack.id)"
        @hover="hoveredStack = stack.id"
        @unhover="hoveredStack = null"
      />
    </div>

    <!-- Assembled stack view ⇄ categorized icon grid (FLIP-morphed) -->
    <SpencerPlusStackView
      v-if="activeStack"
      :stack="activeStack"
      @close="selectStack(null)"
    />

    <!-- Categorized icon grid: multicol so the whole catalog fits one viewport.
         Lanes flow top-to-bottom into as many ~16rem columns as fit (1 on
         mobile ≈ the old stacked layout); break-inside keeps lanes whole. -->
    <div v-else class="columns-[16rem] gap-x-10">
      <div
        v-for="(services, lane) in lanes"
        :key="lane"
        class="mb-7 break-inside-avoid"
      >
        <h3
          class="mb-3 font-mono text-[13px] font-semibold tracking-[0.12em] text-muted-foreground uppercase"
        >
          {{ lane }}
        </h3>
        <div class="flex flex-wrap gap-x-1 gap-y-4">
          <SpencerPlusServiceNode
            v-for="service in services"
            :key="service.key"
            :service="service"
            v-bind="nodeState(service)"
            @pointerenter="hoveredService = service"
            @pointerleave="hoveredService = null"
          />
        </div>
      </div>
    </div>
  </div>
</template>
