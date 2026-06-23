<template>
  <div class="flex flex-wrap items-center justify-center gap-3">
    <Badge
      v-for="category in categories"
      :key="category.id"
      :variant="activeCategory === category.id ? 'default' : 'outline'"
      :class="[
        'cursor-pointer px-4 py-2 text-sm font-medium transition-all duration-200',
        activeCategory === category.id
          ? 'bg-mauve text-crust hover:bg-mauve/90'
          : 'hover:bg-surface0 hover:text-mauve',
      ]"
      @click="emit('update:category', category.id)"
    >
      {{ category.label }}
    </Badge>
  </div>
</template>

<script setup lang="ts">
interface Category {
  id: string
  label: string
}

interface CategoryFilterProps {
  categories: Category[]
  activeCategory: string
}

defineProps<CategoryFilterProps>()

const emit = defineEmits<{
  'update:category': [categoryId: string]
}>()
</script>
