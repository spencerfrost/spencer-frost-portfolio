<script setup lang="ts">
import { computed } from 'vue'
import type { SpencerPlusCatalogService } from '~/composables/useSpencerPlus'

const props = defineProps<{
  service: SpencerPlusCatalogService
  /** part of the current highlight set (stack-tile hover) */
  lit?: boolean
  /** outside the current highlight set */
  dimmed?: boolean
  /** fading out ahead of a stack morph */
  vanished?: boolean
}>()

const href = computed(() =>
  props.service.projectSlug
    ? `/projects/${props.service.projectSlug}`
    : props.service.url
)
const isExternal = computed(
  () => !props.service.projectSlug && !!props.service.url
)

const monogram = computed(() => props.service.name.slice(0, 2))
</script>

<template>
  <component
    :is="href ? (isExternal ? 'a' : 'NuxtLink') : 'span'"
    :href="isExternal ? href : undefined"
    :to="!isExternal && href ? href : undefined"
    :target="isExternal ? '_blank' : undefined"
    :rel="isExternal ? 'noopener noreferrer' : undefined"
    :title="`${service.name}: ${service.description}`"
    :data-flip-key="service.key"
    class="group/node flex w-[76px] flex-col items-center gap-1.5 text-center transition-all duration-200 outline-none"
    :class="[
      vanished ? 'opacity-0 saturate-0' : dimmed ? 'opacity-20 saturate-0' : '',
      lit ? 'scale-105' : '',
      href ? 'cursor-pointer' : 'cursor-default',
    ]"
  >
    <span
      class="relative flex h-12 w-12 items-center justify-center transition-transform duration-150"
      :class="[
        href
          ? 'group-hover/node:-translate-y-0.5 group-hover/node:scale-110 group-focus-visible/node:scale-110 motion-reduce:group-hover/node:transform-none'
          : '',
        lit ? 'drop-shadow-[0_0_12px_var(--color-project)]' : '',
      ]"
    >
      <NuxtImg
        v-if="service.icon"
        :src="service.icon"
        :alt="`${service.name} logo`"
        :width="40"
        :height="40"
        sizes="40px"
        loading="lazy"
        class="h-10 w-10 object-contain"
      />
      <span
        v-else
        class="flex h-10 w-10 items-center justify-center rounded-xl bg-project/80 font-rounded text-[15px] font-black text-background"
        >{{ monogram }}</span
      >
    </span>
    <span
      class="text-[12px] leading-tight text-subtext1 group-hover/node:text-foreground"
    >
      {{ service.name }}
    </span>
  </component>
</template>
