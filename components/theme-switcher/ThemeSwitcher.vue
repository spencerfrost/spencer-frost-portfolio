<template>
  <Card class="w-full">
    <CardHeader class="text-center">
      <CardTitle>Theme Switcher</CardTitle>
      <CardDescription>Select your preferred theme.</CardDescription>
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
