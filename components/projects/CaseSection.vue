<template>
  <!-- The label used to sit in a sticky 13rem gutter beside the prose. CaseToc
       owns that job now for the whole article, so this is a plain section and
       the width comes from the page grid. -->
  <section
    :id="id"
    :class="['scroll-mt-36', dense ? 'py-6' : 'py-10 md:py-14']"
  >
    <div v-if="label" class="mb-6">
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
  </section>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    id?: string
    label?: string
    width?: 'prose' | 'wide'
    dense?: boolean
  }>(),
  { id: undefined, label: '', width: 'prose', dense: false }
)
</script>
