<template>
  <Dialog v-model:open="isOpen">
    <DialogTrigger as-child>
      <template #default>
        <Button v-if="icon" variant="ghost" size="icon">
          <Icon name="lucide-lab:coffee" class="h-5 w-5" />
        </Button>
        <Button v-else>Open Theme Switcher</Button>
      </template>
    </DialogTrigger>
    <!-- Sheet and Dialog are both reka Dialogs underneath, so one root drives
         either content: a bottom sheet on touch devices, a centred modal on
         wide mouse-driven screens. -->
    <!-- The base DialogContent slides from the top left. The trigger lives in
         the header's top right, so flip the horizontal slide to match. `!`
         because tailwind-merge doesn't know tw-animate classes and won't drop
         the base's slide-*-left-1/2. -->
    <DialogContent
      v-if="isDesktop"
      class="max-h-[85vh] overflow-y-auto data-[state=closed]:slide-out-to-right-1/2! data-[state=open]:slide-in-from-right-1/2! sm:max-w-2xl"
      @open-auto-focus="focusActiveTheme"
    >
      <ThemeSwitcherTitle />
      <ThemeSwitcher />
    </DialogContent>
    <SheetContent
      v-else
      side="bottom"
      class="max-h-[90dvh] overflow-y-auto rounded-t-2xl px-4 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
      @open-auto-focus="focusActiveTheme"
    >
      <!-- The sheet spans the screen; the content doesn't, or the
           illustration balloons on a landscape tablet. -->
      <div class="mx-auto flex w-full max-w-2xl flex-col gap-4">
        <ThemeSwitcherTitle />
        <ThemeSwitcher />
      </div>
    </SheetContent>
  </Dialog>
</template>

<script lang="ts" setup>
import { useMediaQuery } from '@vueuse/core'

defineProps<{
  icon?: boolean
}>()

const isOpen = ref(false)
// Modal only for a wide screen driven by a mouse. Every touch device gets the
// sheet, whatever its width: a 13" iPad Pro is 1032px wide (1376 landscape),
// so no width cutoff can separate tablets from laptops on its own.
const isDesktop = useMediaQuery(
  '(min-width: 1024px) and (hover: hover) and (pointer: fine)'
)

// The dialog focuses its first button on open, which is always Latte. Its
// focus ring reads as "selected", so start on the active flavour instead.
function focusActiveTheme(event: Event) {
  if (!(event.target instanceof HTMLElement)) return
  const active = event.target.querySelector<HTMLElement>(
    '[aria-pressed="true"]'
  )
  if (!active) return
  event.preventDefault()
  active.focus()
}

onMounted(() => {
  if (!localStorage.getItem('hasSeenThemeSwitcher')) {
    localStorage.setItem('hasSeenThemeSwitcher', 'true')
    isOpen.value = true
  }
})
</script>
