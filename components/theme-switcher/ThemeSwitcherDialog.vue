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
    <DialogContent class="w-max-screen sm:w-128 h-64 border-none p-0">
      <ThemeSwitcher class="flex flex-col gap-4 p-4" @close="isOpen = false" />
    </DialogContent>
  </Dialog>
</template>

<script lang="ts" setup>
defineProps<{
  icon?: boolean
}>()

const isOpen = ref(false)
</script>
