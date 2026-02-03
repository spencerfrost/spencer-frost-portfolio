<template>
  <div class="flex flex-wrap gap-4 justify-center items-center">
    <div
      v-for="theme in themes"
      :key="theme"
      class="flex flex-col items-center justify-center"
    >
      <img
        :src="`/images/catppuccin-icons/${theme}.webp`"
        :alt="`${formatThemeName(theme)} theme`"
        class="w-16 h-16 cursor-pointer"
        :class="{ 'opacity-30': theme !== preferred }"
        @click="setTheme(theme)"
      />
      <span class="text-sm mt-2">
        {{ formatThemeName(theme) }}
      </span>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { LightThemes, DarkThemes, type Theme } from '~/plugins/theme/themes';

  const { $theme } = useNuxtApp();
  const preferred = computed(() => $theme.preferred.value);
  const themes: readonly Theme[] = [...LightThemes, ...DarkThemes];

  function setTheme(theme: Theme) {
    $theme.setPreferredTheme(theme);
  }

  function formatThemeName(theme: string): string {
    return theme.charAt(0).toUpperCase() + theme.slice(1);
  }
</script>
