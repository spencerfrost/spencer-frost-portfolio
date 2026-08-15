<template>
  <nav
    :class="[
      'sticky top-16 z-40 border-b transition-all duration-300',
      isCompact
        ? 'border-surface0 bg-base/85 backdrop-blur-md'
        : 'border-transparent bg-transparent',
    ]"
    aria-label="Projects"
  >
    <div
      :class="[
        'scrollbar-none mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 transition-all duration-300',
        isCompact ? 'py-1.5' : 'py-3',
      ]"
    >
      <NuxtLink
        v-for="project in projects"
        :key="project.slug"
        :to="`/projects/${project.slug}`"
        :style="accentStyle(project.accent)"
        :aria-current="project.slug === activeSlug ? 'page' : undefined"
        :class="[
          'group relative flex-shrink-0 rounded-lg px-3 text-left transition-all duration-300',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-project',
          isCompact ? 'py-1.5' : 'py-2',
          project.slug === activeSlug
            ? 'bg-project/10'
            : 'hover:bg-surface0/60',
        ]"
      >
        <!-- 0fr/1fr grid collapse: morphs the eyebrow away instead of
             swapping layouts, which nothing could tween. -->
        <span
          :class="[
            'grid transition-all duration-300',
            isCompact
              ? 'grid-rows-[0fr] opacity-0'
              : 'grid-rows-[1fr] opacity-100',
          ]"
        >
          <span class="overflow-hidden">
            <span
              class="block whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.14em] text-subtext0"
            >
              {{ project.kind || 'Project' }}
            </span>
          </span>
        </span>

        <span
          :class="[
            'block whitespace-nowrap font-rounded font-bold transition-all duration-300',
            isCompact ? 'text-sm' : 'text-base',
            project.slug === activeSlug
              ? 'text-project'
              : 'text-subtext1 group-hover:text-text',
          ]"
        >
          {{ project.title }}
        </span>

        <!-- Each project carries its own accent, so the rail reads as an
             index of personalities rather than a row of identical tabs. -->
        <span
          :class="[
            'absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-project transition-transform duration-300',
            project.slug === activeSlug
              ? 'scale-x-100'
              : 'scale-x-0 group-hover:scale-x-50',
          ]"
        />
      </NuxtLink>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { accentStyle, type ProjectData } from '@/composables/useProjects'

defineProps<{
  projects: ProjectData[]
  activeSlug: string
}>()

const isCompact = ref(false)

function onScroll() {
  isCompact.value = window.scrollY > 24
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.scrollbar-none::-webkit-scrollbar {
  display: none;
}

.scrollbar-none {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
