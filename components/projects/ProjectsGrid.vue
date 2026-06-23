<template>
  <div class="w-full">
    <div
      v-if="projects?.length"
      class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
    >
      <ProjectsProjectCard
        v-for="project in projects"
        :key="project.slug"
        :project="project"
      />
    </div>

    <!-- Empty State -->
    <div
      v-else-if="!loading && projects?.length === 0"
      class="flex flex-col items-center justify-center py-16 text-center"
    >
      <p class="mb-2 text-xl font-semibold text-rosewater">No projects found</p>
      <p class="text-sm text-subtext0">Try selecting a different category</p>
    </div>

    <!-- Loading State -->
    <div v-else class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="i in 6"
        :key="`skeleton-${i}`"
        class="flex flex-col space-y-4"
      >
        <Skeleton class="aspect-video w-full rounded-xl" />
        <div class="space-y-2 px-4">
          <Skeleton class="h-6 w-3/4" />
          <Skeleton class="h-4 w-full" />
          <Skeleton class="h-4 w-5/6" />
          <div class="flex gap-2 pt-2">
            <Skeleton class="h-6 w-20 rounded-full" />
            <Skeleton class="h-6 w-24 rounded-full" />
            <Skeleton class="h-6 w-16 rounded-full" />
          </div>
        </div>
        <div class="flex gap-2 px-4">
          <Skeleton class="h-8 flex-1 rounded" />
          <Skeleton class="h-8 flex-1 rounded" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface ProjectsGridProps {
  projects?: Array<{
    slug: string
    title: string
    description: string
    coverImage: string
    tech: string[]
    liveUrl?: string
    repoUrl?: string
    learnings?: string
    features?: Array<{ title: string; description: string }>
  }>
  loading?: boolean
}

defineProps<ProjectsGridProps>()
</script>
