<template>
  <section class="py-16 md:py-24">
    <div class="mx-auto max-w-5xl">
      <!-- Professional Experience -->
      <div class="mb-16">
        <h2
          class="mb-8 text-center font-rounded text-3xl font-bold text-sapphire md:text-4xl"
        >
          Professional Experience
        </h2>

        <!-- Timeline -->
        <div
          v-if="data.professionalExperience?.jobs"
          class="relative space-y-8"
        >
          <!-- Timeline Line -->
          <div
            class="absolute left-4 top-0 h-full w-0.5 bg-gradient-to-b from-red via-sapphire to-transparent md:left-8"
          ></div>

          <!-- Job Entries -->
          <div
            v-for="(job, index) in data.professionalExperience.jobs"
            :key="index"
            class="relative pl-12 md:pl-20"
          >
            <!-- Timeline Dot -->
            <div
              class="absolute left-2 top-1 h-5 w-5 rounded-full border-4 md:left-6"
              :class="
                index === 0
                  ? 'border-red bg-red/50'
                  : 'border-sapphire bg-sapphire/50'
              "
            ></div>

            <!-- Job Card -->
            <div
              class="rounded-lg bg-surface0 p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <h3
                class="mb-4 text-xl font-semibold"
                :class="index === 0 ? 'text-red' : 'text-sapphire'"
              >
                {{ job.role }}
              </h3>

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
        </div>
      </div>

      <Separator class="my-12 bg-mantle" />

      <!-- Career Break Section -->
      <div v-if="data.careerBreak" class="mt-16">
        <h2
          class="mb-8 text-center font-rounded text-3xl font-bold text-green md:text-4xl"
        >
          {{ data.careerBreak.title }}
        </h2>

        <div class="flex flex-col gap-8 md:flex-row md:gap-12">
          <!-- Image -->
          <div class="flex-shrink-0 md:w-1/3">
            <CircleImage
              src="/images/spencer/barista.webp"
              alt="Spencer Frost during career break"
              color="green"
              size="lg"
              class="mx-auto"
            />
          </div>

          <!-- Content -->
          <div class="flex-1">
            <div
              class="rounded-lg bg-gradient-to-br from-green/10 to-teal/10 p-6 md:p-8"
            >
              <p
                v-if="data.careerBreak.desc"
                class="mb-6 text-base leading-relaxed text-text"
              >
                {{ data.careerBreak.desc }}
              </p>

              <h3 class="mb-4 text-lg font-semibold text-green">
                Accomplishments During This Time:
              </h3>

              <ul v-if="data.careerBreak.points?.length" class="space-y-3">
                <li
                  v-for="(point, index) in data.careerBreak.points"
                  :key="index"
                  class="flex items-start gap-3"
                >
                  <Icon
                    name="lucide:check-circle"
                    class="mt-0.5 h-5 w-5 flex-shrink-0 text-green"
                  />
                  <span class="text-sm text-text">{{ point }}</span>
                </li>
              </ul>
            </div>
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
        points: string[]
      }>
    }
    careerBreak?: {
      title: string
      desc?: string
      points?: string[]
    }
  }
}

defineProps<ExperienceJourneyProps>()
</script>
