<template>
  <div :class="spacing">
    <p v-for="(paragraph, i) in paragraphs" :key="i" :class="tone">
      {{ paragraph }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    /** A single paragraph, or several. Blank lines in a string also split. */
    content?: string | string[]
    variant?: 'serif' | 'body'
  }>(),
  { content: () => [], variant: 'serif' }
)

const paragraphs = computed<string[]>(() => {
  const raw = Array.isArray(props.content) ? props.content : [props.content]
  return raw
    .flatMap(part => (part ?? '').split(/\n{2,}/))
    .map(part => part.trim())
    .filter(Boolean)
})

const tone = computed(() =>
  props.variant === 'serif'
    ? 'font-serif text-lg leading-[1.75] text-subtext1'
    : 'text-[15px] leading-[1.8] text-subtext1'
)

const spacing = computed(() =>
  props.variant === 'serif' ? 'space-y-5' : 'space-y-4'
)
</script>
