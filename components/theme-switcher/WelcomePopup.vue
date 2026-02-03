<template>
  <Dialog v-model:open="isOpen" id="welcome-popup">
    <DialogContent class="w-full md:max-w-2xl h-full sm:h-auto">
      <DialogHeader class="flex flex-col gap-4">
        <img
          src="/images/spencer/barista.webp"
          class="w-32 sm:w-48 md:w-64 rounded-full border-4 border-peach mx-auto mb-2"
          alt="Barista"
        />
        <DialogTitle class="text-center text-lg">Welcome to Spencer's Code Café!</DialogTitle>
        <DialogDescription class="text-center text-xs sm:text-sm flex flex-col gap-2 text-muted-foreground">
          <div>Hey there! I'm Spencer, your code barista today. Ready to serve up the perfect theme for your browsing experience!</div>
          <div>What's your flavor preference? Each brew has its own unique palette that'll transform how you experience my digital space!</div>
        </DialogDescription>
      </DialogHeader>

      <ThemeSelector />

      <div>
        <Button @click="close" variant="outline" class="w-full">
          Close
        </Button>
        <div class="text-xs text-muted-foreground text-center">
          Click on a theme to select it.
        </div>
      </div>
    </DialogContent>
  </Dialog>
</template>

<script lang="ts" setup>
const emit = defineEmits<{
  close: []
}>();

const isOpen = ref(false);

function close() {
  isOpen.value = false;
  emit('close');
}

onMounted(() => {
  const hasVisited = localStorage.getItem("hasVisited");
  if (!hasVisited) {
    localStorage.setItem("hasVisited", "true");
    isOpen.value = true;
  }
});
</script>
