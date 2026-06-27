<template>
  <div class="container mx-auto px-4 py-8">
    <div class="mb-6 text-center">
      <h1 class="font-rounded text-4xl font-black text-rosewater md:text-5xl">
        Projects Workspace
      </h1>
      <p class="mt-2 text-subtext0">
        Select a project below to explore its details instantly.
      </p>
    </div>

    <div id="projects-top-sentinel" ref="sentinel" class="h-1 w-full" />

    <WorkspaceProjectSelectorRail
      :active-slug="activeProjectSlug"
      :is-compacted="isCompacted"
      :projects="filteredProjects"
      @select="selectProject"
    />

    <div class="relative min-h-[500px]">
      <div
        v-if="status === 'pending'"
        class="flex h-64 items-center justify-center"
      >
        <div
          class="h-10 w-10 animate-spin rounded-full border-4 border-mauve border-t-transparent"
        />
      </div>

      <div
        v-else-if="error"
        class="rounded-lg bg-red/10 p-6 text-center text-red"
      >
        <p class="font-bold">Failed to load workspace projects.</p>
        <button
          @click="() => refresh()"
          class="mt-2 text-sm underline hover:text-rosewater"
        >
          Try Again
        </button>
      </div>

      <WorkspaceProjectDetails :project="activeProject" />
    </div>
  </div>
</template>

<script setup lang="ts">
import WorkspaceProjectDetails from '~/components/projects/WorkspaceProjectDetails.vue'
import WorkspaceProjectSelectorRail from '~/components/projects/WorkspaceProjectSelectorRail.vue'

const {
  activeProject,
  activeProjectSlug,
  error,
  filteredProjects,
  isCompacted,
  refresh,
  selectProject,
  sentinel,
  status,
} = await useProjectsWorkspace()

useHead({
  title: 'Workspace - Spencer Frost Projects',
})
</script>
