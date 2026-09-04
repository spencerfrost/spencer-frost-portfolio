<template>
  <section class="py-16 md:py-24">
    <div class="mx-auto max-w-5xl">
      <h2
        class="mb-8 text-center font-rounded text-3xl font-bold text-lavender md:text-4xl"
      >
        Education
      </h2>
      <div
        class="flex flex-col items-center gap-8 md:flex-row md:items-stretch md:gap-12"
      >
        <!-- Image -->
        <div class="flex flex-shrink-0 items-center md:w-1/3">
          <NuxtImg
            src="/images/spencer/graduate.png"
            alt="Spencer Frost with his cat, Marigold"
            :width="400"
            :height="400"
            sizes="xs:100vw md:33vw"
            loading="lazy"
            class="w-full rounded-lg object-cover"
          />
        </div>

        <!-- Education Content -->
        <div class="flex flex-1 flex-col justify-center">
          <div v-if="data.education" class="space-y-4">
            <div
              v-for="(edu, index) in data.education"
              :key="index"
              class="rounded-lg p-6 transition-shadow"
              :class="
                edu.honors?.length
                  ? 'bg-gradient-to-br from-peach/10 to-flamingo/10 shadow-sm hover:shadow-md'
                  : 'bg-surface0/50'
              "
            >
              <p class="text-sm font-medium text-rosewater">
                {{ edu.degree }}
              </p>
              <h3
                v-if="edu.program"
                class="mt-1 font-semibold text-text"
                :class="edu.honors?.length ? 'text-xl' : 'text-base'"
              >
                {{ edu.program }}
              </h3>
              <p
                v-if="edu.institution || edu.period"
                class="mt-1 text-sm font-medium text-muted-foreground"
              >
                {{ edu.institution }}
                <span v-if="edu.institution && edu.period">·</span>
                {{ edu.period }}
              </p>

              <div v-if="edu.honors?.length" class="mt-4 flex flex-wrap gap-2">
                <span
                  v-for="(honor, honorIndex) in edu.honors"
                  :key="honorIndex"
                  class="rounded-full bg-peach/15 px-3 py-1 text-xs font-medium text-peach"
                >
                  {{ honor }}
                </span>
              </div>

              <p
                v-if="edu.extra"
                class="mt-4 flex items-start gap-2 text-sm text-subtext1"
              >
                <Icon
                  name="lucide:arrow-right"
                  class="mt-0.5 h-4 w-4 flex-shrink-0 text-peach"
                />
                {{ edu.extra }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface EducationProps {
  data: {
    education?: Array<{
      degree: string
      program?: string
      institution?: string
      period?: string
      honors?: string[]
      extra?: string
    }>
  }
}

defineProps<EducationProps>()
</script>
