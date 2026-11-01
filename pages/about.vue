<template>
  <div v-if="data" class="container mx-auto px-4 py-8">
    <!-- Introduction Section (existing) -->
    <AboutIntroduction :data="data" />

    <!-- Target Career Section -->
    <AboutTargetCareer :data="data" />

    <!-- Professional & Independent Experience Section -->
    <AboutExperienceJourney :data="data" />

    <!-- Skills & Technical Depth Section -->
    <AboutSkillsTechnical :data="data" />

    <!-- Education Section -->
    <AboutEducation :data="data" />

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

usePageSeo({
  title: 'About Spencer Frost',
  description:
    "Learn about Spencer Frost's web development career, skills, experience, and philosophy.",
})
</script>
