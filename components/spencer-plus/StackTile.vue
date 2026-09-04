<script setup lang="ts">
import type { SpencerPlusStack } from '~/composables/useSpencerPlus'

defineProps<{
  stack: SpencerPlusStack
  /** highlighted (hovered/selected, or a hovered grid service belongs to it) */
  lit: boolean
  /** faded out because a sibling tile is the active one */
  dimmed: boolean
  /** this tile's stack is the one currently assembled in the stack view */
  selected: boolean
}>()

defineEmits<{
  select: []
  hover: []
  unhover: []
}>()
</script>

<template>
  <button
    class="w-[184px] rounded-lg border border-surface1 bg-card px-4 py-3.5 text-left transition-all duration-150 outline-none"
    :class="[
      lit ? '-translate-y-0.5 border-project ring-1 ring-project/30' : '',
      dimmed ? 'opacity-40 saturate-0' : '',
    ]"
    :aria-pressed="selected"
    @click="$emit('select')"
    @pointerenter="$emit('hover')"
    @pointerleave="$emit('unhover')"
    @focus="$emit('hover')"
    @blur="$emit('unhover')"
  >
    <span class="block font-rounded font-bold text-foreground">
      {{ stack.label }}
    </span>
    <span
      class="mt-1 block font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase"
    >
      {{ stack.serviceCount }}
      {{ stack.serviceCount === 1 ? 'service' : 'services' }}
    </span>
  </button>
</template>
