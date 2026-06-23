<template>
  <section class="py-16 md:py-24">
    <div class="mx-auto max-w-6xl">
      <!-- Hero Quote -->
      <div
        class="mb-12 rounded-xl bg-gradient-to-r from-rosewater/20 to-mauve/20 p-8 text-center md:p-12"
      >
        <h2
          class="font-rounded text-3xl font-black text-rosewater md:text-4xl lg:text-5xl"
        >
          "Clean Solutions, Not Quick Fixes"
        </h2>
        <p class="mt-4 text-lg text-mauve">My approach to development</p>
      </div>

      <!-- Philosophy Cards Grid -->
      <div
        v-if="data.philosophy"
        class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <div
          v-for="(item, index) in data.philosophy"
          :key="index"
          class="group rounded-lg bg-surface0 p-6 shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-lg"
        >
          <!-- Icon -->
          <div
            class="mb-4 flex h-12 w-12 items-center justify-center rounded-full"
            :class="getIconBgClass(index)"
          >
            <component
              :is="getIcon(index)"
              :class="getIconColorClass(index)"
              :size="24"
            />
          </div>

          <!-- Title -->
          <h3 class="mb-3 text-xl font-bold text-rosewater">
            {{ item.title }}
          </h3>

          <!-- Description -->
          <p class="text-sm leading-relaxed text-text">
            {{ item.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  Wrench,
  Lightbulb,
  BookOpen,
  Palette,
  Compass,
  Heart,
} from 'lucide-vue-next'

interface PhilosophyWorkStyleProps {
  data: {
    philosophy?: Array<{
      title: string
      description: string
    }>
  }
}

defineProps<PhilosophyWorkStyleProps>()

const icons = [Wrench, Lightbulb, BookOpen, Palette, Compass, Heart]

const getIcon = (index: number) => {
  return icons[index % icons.length]
}

const iconColors = [
  { bg: 'bg-rosewater/20', text: 'text-rosewater' },
  { bg: 'bg-yellow/20', text: 'text-yellow' },
  { bg: 'bg-blue/20', text: 'text-blue' },
  { bg: 'bg-mauve/20', text: 'text-mauve' },
  { bg: 'bg-teal/20', text: 'text-teal' },
  { bg: 'bg-pink/20', text: 'text-pink' },
]

const getIconBgClass = (index: number) => {
  return iconColors[index % iconColors.length].bg
}

const getIconColorClass = (index: number) => {
  return iconColors[index % iconColors.length].text
}
</script>
