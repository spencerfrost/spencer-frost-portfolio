<template>
  <section class="py-16 md:py-24">
    <div class="mx-auto max-w-5xl">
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
  </section>
</template>

<script setup lang="ts">
interface TargetCareerProps {
  data: {
    targetCareer?: string
  }
}

defineProps<TargetCareerProps>()
</script>
