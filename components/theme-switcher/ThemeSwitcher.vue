<template>
  <div class="flex w-full flex-col items-center gap-4">
    <NuxtImg
      src="/images/spencer/barista.png"
      alt="Spencer Frost as a barista"
      width="1493"
      height="640"
      class="w-full max-w-none rounded-lg object-cover"
    />
    <div>
      <p class="text-center font-bold text-muted-foreground">
        Light roast or dark?
      </p>
      <p class="text-center text-xs text-muted-foreground">
        Pick a drink to theme the site.
      </p>
    </div>
    <ThemeSwitcherThemeSelector />
  </div>
</template>
