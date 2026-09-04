<template>
  <footer class="border-t border-border bg-card py-6">
    <div class="container mx-auto px-4">
      <div class="flex flex-col items-center justify-between md:flex-row">
        <div class="mb-4 md:mb-0">
          <p class="text-sm text-muted-foreground">
            &copy; {{ new Date().getFullYear() }} Spencer Frost. All rights
            reserved.
          </p>
        </div>
        <SocialLinks size="sm" />
      </div>
    </div>
  </footer>
</template>
