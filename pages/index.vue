<template>
  <div class="-mt-16 flex flex-col justify-center gap-y-16 pb-16">
    <HomeHero class="min-h-screen" />
    <HomeAbout />
    <HomeProjects />
    <HomeContact />
    <BackgroundBubbles />
    <ScrollPrompt
      prompt-text="Discover More"
      icon-name="uil:angle-double-down"
    />
  </div>
</template>

<script setup lang="ts">
usePageSeo({
  title: 'Spencer Frost - Mindful Modern Development',
  description:
    'Spencer Frost is a front-end developer focused on clean, purposeful code and engaging user interfaces.',
})
</script>
