<template>
  <ol class="relative">
    <li
      v-for="(entry, index) in entries"
      :key="`${entry.date}-${entry.title}`"
      class="relative pb-9 pl-8 last:pb-0"
    >
      <!-- Rail runs between nodes, stopping at the last one so it doesn't
           trail off into nothing. -->
      <span
        v-if="index < entries.length - 1"
        class="absolute top-3 bottom-0 left-[5px] w-px bg-surface1"
        aria-hidden="true"
      />
      <span
        class="absolute top-[7px] left-0 h-[11px] w-[11px] rounded-full border-2 border-project bg-base"
        aria-hidden="true"
      />

      <p
        class="mb-1 font-mono text-[11px] tracking-[0.16em] text-project uppercase"
      >
        {{ entry.date }}
      </p>
      <h3 class="mb-1.5 font-rounded text-lg font-bold text-text">
        {{ entry.title }}
      </h3>
      <p
        v-if="entry.description"
        class="text-[15px] leading-relaxed text-subtext1"
      >
        {{ entry.description }}
      </p>

      <p v-if="entry.stack?.length" class="mt-2 flex flex-wrap gap-x-2 gap-y-1">
        <span
          v-for="item in entry.stack"
          :key="item"
          class="font-mono text-[11px] text-subtext0"
        >
          {{ item }}
        </span>
      </p>
    </li>
  </ol>
</template>

<script setup lang="ts">
import type { ProjectTimelineEntry } from '@/composables/useProjects'

defineProps<{
  entries: ProjectTimelineEntry[]
}>()
</script>
