<script setup lang="ts">
import { X } from 'lucide-vue-next'
import type { SpencerPlusStack } from '~/composables/useSpencerPlus'

defineProps<{
  stack: SpencerPlusStack
}>()

defineEmits<{
  close: []
}>()
</script>

<template>
  <div>
    <div data-flip-enter class="mb-6 flex items-start justify-between gap-4">
      <div>
        <h3
          class="font-rounded text-[17px] font-black tracking-wide text-foreground"
        >
          {{ stack.label }}
        </h3>
        <p class="mt-0.5 text-[13px] text-muted-foreground">
          {{ stack.capability }} &mdash; here's the machinery that does it
        </p>
      </div>
      <button
        class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-surface1 bg-card text-subtext1 transition-colors outline-none hover:border-project/70 hover:text-foreground focus-visible:border-project/70"
        title="Back to all services (Esc)"
        @click="$emit('close')"
      >
        <X class="h-4 w-4" />
      </button>
    </div>

    <SpencerPlusStackLayout :stack="stack" />
  </div>
</template>
