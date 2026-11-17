<template>
  <div class="grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
    <!-- The button stays in the page's theme so its focus ring matches the
         rest of the site. The inner card carries the flavour class, which
         rescopes --catppuccin-color-* so it renders in its own flavour's
         surface, text and palette, not the active theme's. -->
    <button
      v-for="theme in themes"
      :key="theme"
      type="button"
      class="cursor-pointer rounded-lg outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid"
      :aria-pressed="theme === preferred"
      @click="setTheme(theme)"
    >
      <div
        :class="[
          theme,
          theme === preferred
            ? 'border-mauve shadow-md'
            : 'border-surface0 hover:border-surface2',
        ]"
        class="flex h-full flex-col items-center rounded-lg border-2 bg-base p-3 text-text transition-colors"
      >
        <NuxtImg
          :src="`/images/catppuccin-icons/${theme}.webp`"
          alt=""
          width="64"
          height="64"
          class="h-14 w-14"
        />
        <span class="mt-2 text-sm">
          {{ formatThemeName(theme) }}
        </span>
        <div
          class="mt-2 flex h-1.5 w-full overflow-hidden rounded-full"
          aria-hidden="true"
        >
          <span
            v-for="swatch in paletteSwatches"
            :key="swatch"
            :class="swatch"
            class="flex-1"
          />
        </div>
      </div>
    </button>
  </div>
</template>

<script lang="ts" setup>
import { LightThemes, DarkThemes, type Theme } from '~/plugins/theme/themes'

const { $theme } = useNuxtApp()
const preferred = computed(() => $theme.preferred.value)
const themes: readonly Theme[] = [...LightThemes, ...DarkThemes]

const paletteSwatches = [
  'bg-rosewater',
  'bg-flamingo',
  'bg-pink',
  'bg-mauve',
  'bg-red',
  'bg-maroon',
  'bg-peach',
  'bg-yellow',
  'bg-green',
  'bg-teal',
  'bg-sky',
  'bg-sapphire',
  'bg-blue',
  'bg-lavender',
] as const

function setTheme(theme: Theme) {
  $theme.setPreferredTheme(theme)
}

function formatThemeName(theme: string): string {
  return theme.charAt(0).toUpperCase() + theme.slice(1)
}
</script>
