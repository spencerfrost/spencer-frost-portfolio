<script setup lang="ts">
import { computed } from 'vue'
import type { SpencerPlusStack } from '~/composables/useSpencerPlus'

const props = defineProps<{
  stack: SpencerPlusStack
}>()

/** The lone group of a single-role stack; undefined when there are several. */
const single = computed(() =>
  props.stack.groups.length === 1 ? props.stack.groups[0] : undefined
)

/*
 * Stations don't deserve equal columns: Fetch holds two nodes, Polish three.
 * Weight each column by node count (1 node ≈ 1fr, 3 nodes ≈ 2fr).
 */
const columns = computed(() =>
  props.stack.groups
    .map(group => `${(0.6 + group.services.length * 0.4).toFixed(1)}fr`)
    .join(' ')
)

/*
 * Go horizontal only when THIS stack fits the container (container query,
 * not viewport): each station needs ~84px per node or ~128px for a readable
 * caption, whichever is larger. Map that to the nearest Tailwind container
 * breakpoint — small stacks go horizontal early, video only with real room.
 * Full literal class strings so Tailwind's scanner picks them up.
 */
const TIERS = {
  md: {
    line: 'relative hidden py-4 @md:block',
    timeline:
      'relative ml-2 list-none space-y-6 border-l border-surface1 p-0 py-2 @md:hidden',
  },
  xl: {
    line: 'relative hidden py-4 @xl:block',
    timeline:
      'relative ml-2 list-none space-y-6 border-l border-surface1 p-0 py-2 @xl:hidden',
  },
  '3xl': {
    line: 'relative hidden py-4 @3xl:block',
    timeline:
      'relative ml-2 list-none space-y-6 border-l border-surface1 p-0 py-2 @3xl:hidden',
  },
  '5xl': {
    line: 'relative hidden py-4 @5xl:block',
    timeline:
      'relative ml-2 list-none space-y-6 border-l border-surface1 p-0 py-2 @5xl:hidden',
  },
} as const

const tier = computed(() => {
  const needed = props.stack.groups.reduce(
    (width, group) => width + Math.max(group.services.length * 68, 128),
    (props.stack.groups.length - 1) * 12
  )
  if (needed <= 448) return TIERS.md
  if (needed <= 576) return TIERS.xl
  if (needed <= 768) return TIERS['3xl']
  return TIERS['5xl']
})
</script>

<template>
  <!-- Single-role stacks: one centered station at any width -->
  <div v-if="single" class="flex flex-col items-center py-10 text-center">
    <div class="flex gap-3">
      <SpencerPlusServiceNode
        v-for="service in single.services"
        :key="service.key"
        :service="service"
      />
    </div>
    <span
      data-flip-enter
      class="mt-4 font-rounded text-[13px] font-semibold tracking-[0.14em] text-foreground uppercase"
      >{{ single.label }}</span
    >
    <p
      data-flip-enter
      class="mt-1 max-w-xs text-[12.5px] leading-snug text-muted-foreground"
    >
      {{ single.caption }}
    </p>
  </div>

  <div v-else class="@container">
    <!-- Wide enough: stations on an assembly line, in role order -->
    <div :class="tier.line">
      <div
        data-flip-enter
        class="absolute top-10 right-0 left-0 h-px bg-surface1"
        aria-hidden="true"
      >
        <span
          class="stack-pulse absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-project shadow-[0_0_10px_var(--color-project)] motion-reduce:hidden"
        />
      </div>

      <ol
        class="relative grid list-none gap-3 p-0"
        :style="{ gridTemplateColumns: columns }"
      >
        <li
          v-for="(group, index) in stack.groups"
          :key="group.label"
          class="flex flex-col items-center text-center"
        >
          <!-- overlap the 76px node boxes so icons sit close; labels have slack -->
          <span class="z-10 flex items-start -space-x-3 bg-background px-2">
            <SpencerPlusServiceNode
              v-for="service in group.services"
              :key="service.key"
              :service="service"
            />
          </span>
          <span
            data-flip-enter
            class="mt-2 font-rounded text-[12px] font-semibold tracking-[0.12em] text-foreground uppercase"
          >
            <span class="mr-1 text-muted-foreground">{{ index + 1 }}.</span
            >{{ group.label }}
          </span>
          <p
            data-flip-enter
            class="mt-1 w-full px-1 text-[11.5px] leading-snug text-muted-foreground"
          >
            {{ group.caption }}
          </p>
        </li>
      </ol>
    </div>

    <!-- Too narrow: vertical timeline -->
    <ol :class="tier.timeline">
      <li
        v-for="(group, index) in stack.groups"
        :key="group.label"
        class="relative pl-6"
      >
        <span
          data-flip-enter
          class="absolute top-4 -left-[5px] h-[9px] w-[9px] rounded-full border-2 border-background bg-project"
          aria-hidden="true"
        />
        <div class="flex items-start gap-2">
          <SpencerPlusServiceNode
            v-for="service in group.services"
            :key="service.key"
            :service="service"
          />
        </div>
        <span
          data-flip-enter
          class="mt-1 block font-rounded text-[13px] font-semibold tracking-[0.14em] text-foreground uppercase"
        >
          <span class="mr-1 text-muted-foreground">{{ index + 1 }}.</span
          >{{ group.label }}
        </span>
        <p
          data-flip-enter
          class="mt-1 text-[12.5px] leading-snug text-muted-foreground"
        >
          {{ group.caption }}
        </p>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.stack-pulse {
  animation: stack-travel 12s linear infinite;
}
@keyframes stack-travel {
  0% {
    left: 0%;
    opacity: 0;
  }
  4% {
    opacity: 1;
  }
  96% {
    opacity: 1;
  }
  100% {
    left: 100%;
    opacity: 0;
  }
}
</style>
