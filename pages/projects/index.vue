<script setup lang="ts">
import { useProjectList } from '@/composables/useProjects'

// /projects has no index of its own: the rail is the index, so land straight
// on the strongest project.
const { projects } = await useProjectList()

const first = projects.value[0]

if (first) {
  await navigateTo(`/projects/${first.slug}`, { redirectCode: 302 })
}
</script>

<template>
  <div class="mx-auto max-w-2xl px-4 py-24 text-center text-subtext0">
    No projects published yet.
  </div>
</template>
