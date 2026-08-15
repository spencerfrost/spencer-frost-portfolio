<template>
  <Dialog id="welcome-popup" v-model:open="isOpen">
    <DialogContent class="h-full w-full sm:h-auto md:max-w-2xl">
      <DialogHeader class="flex flex-col gap-4">
        <img
          src="/images/spencer/barista.webp"
          class="mx-auto mb-2 w-32 rounded-full border-4 border-peach sm:w-48 md:w-64"
          alt="Barista"
        />
        <DialogTitle class="text-center text-lg"
          >Welcome to Spencer's Code Café!</DialogTitle
        >
        <DialogDescription
          class="flex flex-col gap-2 text-center text-xs text-muted-foreground sm:text-sm"
        >
          <div>
            Hey there! I'm Spencer, your code barista today. Ready to serve up
            the perfect theme for your browsing experience!
          </div>
          <div>
            What's your flavor preference? Each brew has its own unique palette
            that'll transform how you experience my digital space!
          </div>
        </DialogDescription>
      </DialogHeader>

      <ThemeSwitcherThemeSelector />

      <div>
        <Button variant="outline" class="w-full" @click="close"> Close </Button>
        <div class="text-center text-xs text-muted-foreground">
          Click on a theme to select it.
        </div>
      </div>
    </DialogContent>
  </Dialog>
</template>

<script lang="ts" setup>
const emit = defineEmits<{
  close: []
}>()

const isOpen = ref(false)

function close() {
  isOpen.value = false
  emit('close')
}

onMounted(() => {
  const hasVisited = localStorage.getItem('hasVisited')
  if (!hasVisited) {
    localStorage.setItem('hasVisited', 'true')
    isOpen.value = true
  }
})
</script>
