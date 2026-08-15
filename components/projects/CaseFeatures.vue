<template>
  <ul class="space-y-px">
    <li
      v-for="feature in features"
      :key="feature.title"
      class="group border-b border-surface0 py-5 first:border-t"
    >
      <h3
        class="mb-1.5 font-rounded text-lg font-bold text-text transition-colors group-hover:text-project"
      >
        {{ feature.title }}
      </h3>
      <p class="text-[15px] leading-relaxed text-subtext1">
        {{ feature.description }}
      </p>
    </li>
  </ul>
</template>

<script setup lang="ts">
defineProps<{
  features: Array<{ title: string; description: string }>
}>()
</script>
