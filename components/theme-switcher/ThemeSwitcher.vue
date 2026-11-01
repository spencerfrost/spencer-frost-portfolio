<template>
  <Card class="w-full gap-4">
    <CardHeader class="items-center gap-y-2 text-center ">
      <CardTitle class="text-xl font-bold font-rounded">
        Welcome to Spencer's Code Café!
      </CardTitle>
      <NuxtImg
        src="/images/spencer/barista.png"
        alt="Spencer Frost as a barista"
        width="1024"
        height="434"
        class="w-full max-w-none rounded-lg object-cover"
      />
    </CardHeader>
    <div class="flex items-center justify-between px-6">
      <span
        v-for="swatch in paletteSwatches"
        :key="swatch"
        :class="swatch"
        class="h-3 w-3 rounded-full"
      />
    </div>
    <CardDescription class="text-xs sm:text-sm text-center">
      <p class="font-bold">What's your flavour preference?</p>
    </CardDescription>
    <CardContent class="pb-1 flex flex-col items-center justify-center gap-4">
      <ThemeSwitcherThemeSelector />
      <p class="text-center text-xs text-muted-foreground">
        Select a flavour to change the site theme.
      </p>
    </CardContent>
    <CardFooter class="flex flex-col justify-center">
      <Button variant="outline" class="w-full" @click="$emit('close')">
        Close
      </Button>
    </CardFooter>
  </Card>
</template>

<script setup lang="ts">
defineEmits<{
  close: []
}>()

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
</script>
