// plugins/theme/settings.ts
import { useCookie, useState } from 'nuxt/app'
import { computed } from 'vue'
import type { Theme } from './themes'
import { isDarkTheme, isLightTheme } from './themes'

const DEFAULT_THEME: Theme = 'mocha'

export function useThemeSettings() {
  const preferred = useState<Theme>('theme-preference', () => {
    const cookiePref = useCookie<Theme>('theme-preference')
    return cookiePref.value ?? DEFAULT_THEME
  })

  const isLight = computed(() => isLightTheme(preferred.value))
  const isDark = computed(() => isDarkTheme(preferred.value))

  function setCookiePreference(newPreference: Theme) {
    const cookiePref = useCookie<Theme>('theme-preference')
    cookiePref.value = newPreference
  }

  function setPreferredTheme(preference: Theme) {
    preferred.value = preference
    setCookiePreference(preference)
  }

  return {
    preferred,
    isLight,
    isDark,
    setPreferredTheme,
  }
}
