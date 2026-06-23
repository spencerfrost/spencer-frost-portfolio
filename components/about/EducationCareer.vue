<template>
  <section class="py-16 md:py-24">
    <div class="mx-auto max-w-5xl">
      <!-- Education Section -->
      <div class="mb-12 flex flex-col gap-8 md:flex-row md:gap-12">
        <!-- Image -->
        <div class="flex-shrink-0 md:w-1/3">
          <CircleImage
            src="/images/spencer/developer.png"
            alt="Spencer Frost Developer Illustration"
            color="peach"
            size="lg"
            class="mx-auto"
          />
        </div>

        <!-- Education Content -->
        <div class="flex-1">
          <h2 class="mb-6 font-rounded text-3xl font-bold text-peach">
            Education
          </h2>

          <div v-if="data.education" class="space-y-4">
            <div
              v-for="(edu, index) in data.education"
              :key="index"
              class="rounded-lg bg-surface0 p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <h3 class="mb-2 text-xl font-semibold text-rosewater">
                {{ edu.degree }}
              </h3>
              <p class="mb-3 text-sm text-subtext0">
                {{ edu.desc }}
              </p>
              <p v-if="edu.extra" class="text-sm text-subtext1">
                {{ edu.extra }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <Separator class="my-12 bg-mantle" />

      <!-- Target Career Section -->
      <div class="mt-12">
        <h2 class="mb-6 font-rounded text-3xl font-bold text-blue">
          Target Career
        </h2>

        <div
          class="rounded-lg bg-gradient-to-br from-blue/10 to-sapphire/10 p-6 md:p-8"
        >
          <p class="text-lg leading-relaxed text-text">
            {{ data.targetCareer }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface EducationCareerProps {
  data: {
    education?: Array<{
      degree: string
      desc: string
      extra?: string
    }>
    targetCareer?: string
  }
}

defineProps<EducationCareerProps>()
</script>
