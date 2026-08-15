<template>
  <div v-if="data" class="container mx-auto px-4 py-8">
    <!-- Introduction Section (existing) -->
    <AboutIntroduction :data="data" />

    <!-- Education & Target Career Section -->
    <AboutEducationCareer :data="data" />
    <Separator class="my-8 bg-mantle md:my-12" />

    <!-- Philosophy & Work Style Section -->
    <AboutPhilosophyWorkStyle :data="data" />
    <Separator class="my-8 bg-mantle md:my-12" />

    <!-- Skills & Technical Depth Section -->
    <AboutSkillsTechnical :data="data" />
    <Separator class="my-8 bg-mantle md:my-12" />

    <!-- Professional Experience & Career Break Section -->
    <AboutExperienceJourney :data="data" />
  </div>

  <Alert v-else variant="destructive" class="mt-4">
    <AlertTitle>Error</AlertTitle>
    <AlertDescription>
      There was an error loading the data for this page. Please try again later.
    </AlertDescription>
  </Alert>

  <BackgroundBubbles />
</template>

<script setup lang="ts">
const route = useRoute()
const { data, error } = await useAsyncData(route.path, () => {
  return queryCollection('about').first()
})

useHead({
  title: 'About Spencer Frost',
  meta: [
    {
      name: 'description',
      content:
        "Learn about Spencer Frost's web development career, skills, experience, and philosophy.",
    },
  ],
})
</script>
