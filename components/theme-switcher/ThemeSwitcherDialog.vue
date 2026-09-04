<template>
  <Dialog v-model:open="isOpen">
    <DialogTrigger as-child>
      <template #default>
        <Button
          v-if="icon"
          variant="ghost"
          size="icon"
          class="relative"
          @click="dismissHint"
        >
          <Icon name="lucide-lab:coffee" class="h-5 w-5" />
          <span
            v-if="showHint"
            class="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5"
          >
            <span
              class="absolute inline-flex h-full w-full animate-ping rounded-full bg-peach opacity-75"
            />
            <span
              class="relative inline-flex h-2.5 w-2.5 rounded-full bg-peach"
            />
          </span>
        </Button>
        <Button v-else>Open Theme Switcher</Button>
      </template>
    </DialogTrigger>
    <DialogContent
      class="w-max-screen sm:w-128 max-h-[85vh] overflow-y-auto border-none p-0"
    >
      <ThemeSwitcher class="flex flex-col gap-4 p-4" @close="isOpen = false" />
    </DialogContent>
  </Dialog>
</template>

<script lang="ts" setup>
defineProps<{
  icon?: boolean
}>()

const isOpen = ref(false)
const showHint = ref(false)

onMounted(() => {
  showHint.value = !localStorage.getItem('hasSeenThemeSwitcher')
})

function dismissHint() {
  if (!showHint.value) return
  showHint.value = false
  localStorage.setItem('hasSeenThemeSwitcher', 'true')
}
</script>
