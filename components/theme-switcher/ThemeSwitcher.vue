<template>
  <Card class="w-full">
    <CardHeader class="items-center gap-y-2 text-center">
      <CircleImage
        src="/images/spencer/barista.webp"
        alt="Spencer Frost as a barista"
        color="peach"
        size="md"
      />
      <CardTitle class="text-lg leading-tight">
        Welcome to Spencer's Code Café!
      </CardTitle>
      <CardDescription class="text-xs sm:text-sm">
        I'm Spencer, your code barista. What's your flavor preference?
      </CardDescription>
    </CardHeader>
    <CardContent class="flex flex-col items-center justify-center gap-4">
      <ThemeSwitcherThemeSelector />
      <p class="text-center text-xs text-muted-foreground">
        Click on a theme to select it.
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
</script>
