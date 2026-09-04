<template>
  <ul
    :class="cn('flex items-center gap-4', vertical && 'flex-col items-start')"
  >
    <li v-for="link in LINKS" :key="link.href">
      <a
        :href="link.href"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-2 rounded-md text-text transition-colors hover:text-mauve focus-visible:ring-2 focus-visible:ring-mauve focus-visible:outline-none"
      >
        <Icon :name="link.icon" :class="iconSize" />
        <span :class="labelled ? 'text-sm font-medium' : 'sr-only'">
          {{ link.label }}
        </span>
      </a>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@/lib/utils'

/**
 * Single source for the profile links. These were previously duplicated as raw
 * inline SVG in AppFooter and as Iconify icons in home/Hero, which meant a
 * changed URL had to be found in two unrelated files.
 */
const LINKS = [
  {
    href: 'https://github.com/spencerfrost',
    icon: 'uil:github',
    label: 'GitHub',
  },
  {
    href: 'https://www.linkedin.com/in/spencer-frost-40405463/',
    icon: 'uil:linkedin',
    label: 'LinkedIn',
  },
] as const

const props = withDefaults(
  defineProps<{
    size?: 'sm' | 'md' | 'lg'
    /** Render the platform name beside the icon rather than only to screen readers. */
    labelled?: boolean
    vertical?: boolean
  }>(),
  { size: 'md', labelled: false, vertical: false }
)

const iconSize = computed(
  () =>
    ({ sm: 'h-5 w-5', md: 'h-6 w-6', lg: 'h-8 w-8' })[props.size] ?? 'h-6 w-6'
)
</script>
