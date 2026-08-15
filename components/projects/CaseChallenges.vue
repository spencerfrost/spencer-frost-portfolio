<template>
  <ol class="space-y-12">
    <li v-for="(item, index) in challenges" :key="index">
      <!-- The problem gets the serif voice: it's the thing a person hit.
           The solution sits under an accent rule as the technical answer. -->
      <h3 class="mb-4 font-serif text-lg leading-snug text-text md:text-xl">
        {{ item.challenge }}
      </h3>

      <div class="border-l-2 border-project pl-5">
        <p
          class="mb-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-subtext0"
        >
          How I solved it
        </p>
        <p class="text-[15px] leading-relaxed text-subtext1">
          {{ item.solution }}
        </p>

        <figure v-if="item.code" class="mt-4">
          <pre
            class="overflow-x-auto rounded-lg bg-crust p-4 font-mono text-[13px] leading-relaxed text-text"
          ><code>{{ item.code.snippet }}</code></pre>
          <figcaption
            v-if="item.code.caption"
            class="mt-2 font-mono text-[11px] text-subtext0"
          >
            {{ item.code.caption }}
          </figcaption>
        </figure>
      </div>
    </li>
  </ol>
</template>

<script setup lang="ts">
import type { ProjectChallenge } from '@/composables/useProjects'

defineProps<{
  challenges: ProjectChallenge[]
}>()
</script>
