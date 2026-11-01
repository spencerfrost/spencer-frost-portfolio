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
    <DialogContent
      class="w-max-screen max-h-[85vh] overflow-y-auto border-none p-0 sm:w-lg"
    >
      <ThemeSwitcher class="p-4" @close="isOpen = false" />
    </DialogContent>
  </Dialog>
</template>

<script lang="ts" setup>
defineProps<{
  icon?: boolean
}>()

const isOpen = ref(false)

onMounted(() => {
  if (!localStorage.getItem('hasSeenThemeSwitcher')) {
    localStorage.setItem('hasSeenThemeSwitcher', 'true')
    isOpen.value = true
  }
})
</script>
