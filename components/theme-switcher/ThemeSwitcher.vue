<template>
  <Card class="w-full">
    <CardHeader class="text-center">
      <CardTitle>Theme Switcher</CardTitle>
      <CardDescription>Select your preferred theme.</CardDescription>
    </CardHeader>
    <CardContent class="flex flex-col gap-4 justify-center">
      <ThemeSelector />
      <p class="text-xs text-muted-foreground text-center">
        Click on a theme to select it.
      </p>
    </CardContent>
    <CardFooter class="flex flex-col justify-center">
      <Button @click="$emit('close')" variant="outline" class="w-full">
        Close
      </Button>
    </CardFooter>
  </Card>
</template>

<script setup lang="ts">
defineEmits<{
  close: []
}>();
</script>
