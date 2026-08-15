<template>
  <section
    :class="['mx-auto max-w-5xl px-4', dense ? 'py-8' : 'py-14 md:py-20']"
  >
    <!-- Label sits in a gutter beside the prose rather than above it, so the
         horizontal space carries structure instead of reading as dead air.
         Everything shares the hero's left edge. -->
    <div class="md:grid md:grid-cols-[13rem_1fr] md:gap-12">
      <div v-if="label" class="mb-6 md:sticky md:top-32 md:mb-0 md:self-start">
        <span class="mb-3 block h-0.5 w-8 bg-project" aria-hidden="true" />
        <h2
          class="font-rounded text-2xl font-black leading-[1.15] tracking-tight text-text md:text-[1.75rem]"
        >
          {{ label }}
        </h2>
      </div>

      <div :class="[width === 'wide' ? 'max-w-3xl' : 'max-w-[38rem]']">
        <slot />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    label?: string
    width?: 'prose' | 'wide'
    dense?: boolean
  }>(),
  { label: '', width: 'prose', dense: false }
)
</script>
