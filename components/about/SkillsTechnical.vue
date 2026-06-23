<template>
  <section class="py-16 md:py-24">
    <div class="mx-auto max-w-5xl">
      <h2
        class="mb-8 text-center font-rounded text-3xl font-bold text-lavender md:text-4xl"
      >
        Skills & Technical Depth
      </h2>

      <!-- Skills Categories -->
      <div v-if="data.skills" class="space-y-6">
        <div
          v-for="(skillCategory, index) in data.skills"
          :key="index"
          class="rounded-lg bg-surface0 p-6 shadow-sm transition-shadow hover:shadow-md"
        >
          <!-- Category Header -->
          <button
            @click="toggleCategory(index)"
            class="flex w-full items-center justify-between text-left"
            :aria-expanded="expandedCategories.includes(index)"
            :aria-controls="`skill-content-${index}`"
          >
            <h3
              class="text-xl font-semibold"
              :class="getCategoryColor(skillCategory.title)"
            >
              {{ skillCategory.title }}
            </h3>
            <Icon
              :name="
                expandedCategories.includes(index)
                  ? 'lucide:chevron-up'
                  : 'lucide:chevron-down'
              "
              class="h-5 w-5 transition-transform"
            />
          </button>

          <!-- Category Content (Collapsible) -->
          <div
            v-show="expandedCategories.includes(index)"
            :id="`skill-content-${index}`"
            class="mt-4 space-y-3"
          >
            <ul class="space-y-2">
              <li
                v-for="(point, pointIndex) in skillCategory.points"
                :key="pointIndex"
                class="flex items-start gap-2 text-sm text-text"
              >
                <span
                  class="mt-1 flex-shrink-0 text-xs"
                  :class="getCategoryColor(skillCategory.title)"
                >
                  •
                </span>
                <span>{{ point }}</span>
              </li>
            </ul>

            <!-- Spencer Plus Callout (for DevOps section) -->
            <div
              v-if="skillCategory.title.includes('DevOps')"
              class="mt-4 rounded-md bg-blue/10 p-4"
            >
              <p class="mb-2 text-sm text-subtext1">
                Want to see my DevOps skills in action?
              </p>
              <NuxtLink href="/spencer-plus">
                <Button variant="link" class="h-auto p-0 text-blue">
                  Check out Spencer Plus →
                </Button>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>

      <!-- Key Highlights (if available) -->
      <div v-if="data.keyHighlights" class="mt-12">
        <h3 class="mb-6 text-center text-2xl font-semibold text-mauve">
          Key Highlights
        </h3>
        <div class="flex flex-wrap justify-center gap-3">
          <Badge
            v-for="(highlight, index) in data.keyHighlights"
            :key="index"
            variant="secondary"
            class="px-4 py-2 text-sm"
          >
            {{ highlight.title }}
          </Badge>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface SkillsTechnicalProps {
  data: {
    skills?: Array<{
      title: string
      points: string[]
    }>
    keyHighlights?: Array<{
      title: string
      description: string
    }>
  }
}

const props = defineProps<SkillsTechnicalProps>()

// Track expanded categories (all expanded by default)
const expandedCategories = ref<number[]>([])

// Toggle category expansion
const toggleCategory = (index: number) => {
  const idx = expandedCategories.value.indexOf(index)
  if (idx > -1) {
    expandedCategories.value.splice(idx, 1)
  } else {
    expandedCategories.value.push(index)
  }
}

// Color mapping for different skill categories
const getCategoryColor = (category: string): string => {
  if (category.toLowerCase().includes('frontend')) return 'text-lavender'
  if (category.toLowerCase().includes('backend')) return 'text-green'
  if (category.toLowerCase().includes('devops')) return 'text-blue'
  if (
    category.toLowerCase().includes('ai') ||
    category.toLowerCase().includes('ml')
  )
    return 'text-pink'
  if (
    category.toLowerCase().includes('leadership') ||
    category.toLowerCase().includes('management')
  )
    return 'text-mauve'
  if (
    category.toLowerCase().includes('ci/cd') ||
    category.toLowerCase().includes('deployment')
  )
    return 'text-sapphire'
  return 'text-text'
}

// Expand all categories on mount
onMounted(() => {
  if (props.data.skills) {
    expandedCategories.value = Array.from(
      { length: props.data.skills.length },
      (_, i) => i
    )
  }
})
</script>
