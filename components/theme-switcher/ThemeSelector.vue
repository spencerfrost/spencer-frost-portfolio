<template>
  <div class="flex flex-wrap items-center justify-center gap-4">
    <div
      v-for="theme in themes"
      :key="theme"
      class="flex flex-col items-center justify-center"
    >
      <NuxtImg
        :src="`/images/catppuccin-icons/${theme}.webp`"
        :alt="`${formatThemeName(theme)} theme`"
        width="64"
        height="64"
        class="h-16 w-16 cursor-pointer"
        :class="{ 'opacity-30': theme !== preferred }"
        @click="setTheme(theme)"
      />
      <span class="mt-2 text-sm">
        {{ formatThemeName(theme) }}
      </span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { LightThemes, DarkThemes, type Theme } from '~/plugins/theme/themes'

const { $theme } = useNuxtApp()
const preferred = computed(() => $theme.preferred.value)
const themes: readonly Theme[] = [...LightThemes, ...DarkThemes]

function setTheme(theme: Theme) {
  $theme.setPreferredTheme(theme)
}

function formatThemeName(theme: string): string {
  return theme.charAt(0).toUpperCase() + theme.slice(1)
}
</script>
