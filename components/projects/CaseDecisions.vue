<template>
  <ul class="space-y-10">
    <li v-for="(item, index) in decisions" :key="index">
      <!-- Deliberately unlike CaseChallenges: a rounded heading rather than
           the serif problem voice, because this is a call made, not a problem
           hit. The tradeoff gets the emphasis — it's the reason this section
           exists separately at all. -->
      <h3 class="mb-2 font-rounded text-lg font-bold text-text">
        {{ item.decision }}
      </h3>

      <p
        v-if="item.alternatives?.length"
        class="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-subtext0"
      >
        Considered:
        <span v-for="(alt, i) in item.alternatives" :key="alt">
          {{ alt
          }}<span
            v-if="i < item.alternatives.length - 1"
            class="text-project"
            aria-hidden="true"
          >
            ·
          </span>
        </span>
      </p>

      <p class="mb-4 text-[15px] leading-relaxed text-subtext1">
        {{ item.rationale }}
      </p>

      <div class="rounded-lg bg-project/[0.07] px-4 py-3">
        <p
          class="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-project"
        >
          What it cost
        </p>
        <p class="text-[15px] leading-relaxed text-text">
          {{ item.tradeoff }}
        </p>
      </div>
    </li>
  </ul>
</template>

<script setup lang="ts">
import type { ProjectDecision } from '@/composables/useProjects'

defineProps<{
  decisions: ProjectDecision[]
}>()
</script>
