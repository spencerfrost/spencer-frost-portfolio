<template>
  <section class="py-16 md:py-24">
    <div class="mx-auto max-w-5xl">
      <!-- Professional Experience -->
      <h2
        class="mb-8 text-center font-rounded text-3xl font-bold text-sapphire md:text-4xl"
      >
        Professional Experience
      </h2>

      <!-- Timeline -->
      <div
        v-if="data.professionalExperience?.jobs || data.independentWork"
        class="relative space-y-8"
      >
        <!-- Timeline Line -->
        <div
          class="absolute left-4 top-0 h-full w-0.5 bg-gradient-to-b from-red via-sapphire via-60% to-green to-80% md:left-8"
        />

        <!-- Job Entries -->
        <div
          v-for="(job, index) in data.professionalExperience?.jobs"
          :key="index"
          class="pl-12 md:pl-20"
        >
          <!-- Job Card -->
          <div
            class="relative rounded-lg bg-surface0 p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <!-- Timeline Dot -->
            <div
              class="absolute -left-10 top-6 h-5 w-5 rounded-full border-4 md:-left-14"
              :class="
                index === 0
                  ? 'border-red bg-red/50'
                  : 'border-sapphire bg-sapphire/50'
              "
            />
            <div class="mb-4">
              <h3
                class="text-xl font-semibold"
                :class="index === 0 ? 'text-red' : 'text-sapphire'"
              >
                {{ job.role }}
              </h3>
              <p
                v-if="job.company"
                class="mt-1 text-sm font-medium text-muted-foreground"
              >
                {{ job.company }}
                <span v-if="job.period">· {{ job.period }}</span>
                <span v-if="job.location">· {{ job.location }}</span>
              </p>
            </div>

            <ul v-if="job.points?.length" class="space-y-2">
              <li
                v-for="(point, pointIndex) in job.points"
                :key="pointIndex"
                class="flex items-start gap-2 text-sm text-text"
              >
                <span
                  class="mt-1 flex-shrink-0 text-xs"
                  :class="index === 0 ? 'text-red' : 'text-sapphire'"
                >
                  •
                </span>
                <span>{{ point }}</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Independent Work Entry -->
        <div v-if="data.independentWork" class="pl-12 md:pl-20">
          <h2
            class="mb-8 text-center font-rounded text-3xl font-bold text-green md:text-4xl"
          >
            {{ data.independentWork.title }}
          </h2>

          <div class="relative rounded-lg bg-surface0 p-6 md:p-8">
            <!-- Timeline Dot -->
            <div
              class="absolute -left-10 top-6 h-5 w-5 rounded-full border-4 border-green bg-green/50 md:-left-14"
            />
            <h3 class="text-xl font-semibold text-green">
              {{ data.independentWork.role }}
            </h3>
            <p
              v-if="data.independentWork.period"
              class="mb-2 text-sm font-medium text-muted-foreground"
            >
              {{ data.independentWork.period }}
            </p>
            <p
              v-if="data.independentWork.desc"
              class="mb-6 text-base leading-relaxed text-text"
            >
              {{ data.independentWork.desc }}
            </p>

            <ul
              v-if="data.independentWork.points?.length"
              class="divide-y divide-green/15"
            >
              <li
                v-for="(point, index) in data.independentWork.points"
                :key="index"
                class="py-3 text-sm text-text first:pt-0 last:pb-0"
              >
                <span class="font-semibold text-green">{{ point.title }}</span>
                <span class="text-muted-foreground">
                  — {{ point.description }}</span
                >
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface ExperienceJourneyProps {
  data: {
    professionalExperience?: {
      jobs?: Array<{
        role: string
        company?: string
        period?: string
        location?: string
        points: string[]
      }>
    }
    independentWork?: {
      title: string
      role?: string
      period?: string
      desc?: string
      pointsTitle?: string
      image?: string
      points?: Array<{ title: string; description: string }>
    }
  }
}

defineProps<ExperienceJourneyProps>()
</script>
