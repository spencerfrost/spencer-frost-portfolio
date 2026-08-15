<template>
  <dl class="flex flex-wrap gap-x-10 gap-y-6">
    <div v-for="metric in metrics" :key="metric.label" class="min-w-[7rem]">
      <dd
        class="font-rounded text-3xl font-black leading-none tracking-tight text-project md:text-4xl"
      >
        {{ metric.value }}
      </dd>
      <dt
        class="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-subtext0"
      >
        {{ metric.label }}
      </dt>
      <p v-if="metric.note" class="mt-0.5 text-xs text-subtext0">
        {{ metric.note }}
      </p>
    </div>
  </dl>
</template>

<script setup lang="ts">
import type { ProjectMetric } from '@/composables/useProjects'

defineProps<{
  metrics: ProjectMetric[]
}>()
</script>
