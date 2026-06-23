<template>
  <div class="container mx-auto px-4 py-8">
    <!-- Page Title -->
    <h1
      class="mb-8 text-center font-rounded text-4xl font-black text-rosewater md:mb-12 md:text-5xl"
    >
      My Projects
    </h1>

    <!-- Featured Projects Hero -->
    <ProjectsFeaturedHero :projects="featuredProjects" class="mb-16 md:mb-24" />

    <Separator class="mb-12 bg-mantle md:mb-16" />

    <!-- All Projects Section -->
    <div class="mb-8">
      <h2
        class="mb-6 text-center font-rounded text-3xl font-bold text-mauve md:mb-8"
      >
        All Projects
      </h2>

      <ProjectsCategoryFilter
        :categories="categories"
        :active-category="activeCategory"
        @update:category="handleCategoryChange"
        class="mb-8"
      />
    </div>

    <!-- Projects Grid -->
    <ProjectsGrid :projects="filteredProjects" :loading="!allProjects" />
  </div>
</template>

<script setup lang="ts">
// Fetch all projects
const { data: allProjects } = await useAsyncData('projects-list', () =>
  queryCollection('projects').order('title', 'ASC').all()
)

// Define featured project slugs (top 3)
const featuredSlugs = ['open-karaoke-studio', 'leafydex', 'nomnoms']

// Get featured projects in order
const featuredProjects = computed(() => {
  if (!allProjects.value) return []
  return featuredSlugs
    .map(slug => allProjects.value?.find(p => p.slug === slug))
    .filter(Boolean)
})

// Category definitions
const categories = [
  { id: 'all', label: 'All Projects' },
  { id: 'full-stack', label: 'Full-Stack' },
  { id: 'tools', label: 'Tools' },
  { id: 'entertainment', label: 'Entertainment' },
]

// Active category state
const activeCategory = ref('all')

// Handle category change
const handleCategoryChange = (categoryId: string) => {
  activeCategory.value = categoryId
}

// Project categorization mapping
const projectCategories: Record<string, string[]> = {
  'open-karaoke-studio': ['full-stack', 'entertainment'],
  leafydex: ['full-stack', 'tools'],
  nomnoms: ['full-stack', 'tools'],
  'plex-wrapped': ['full-stack', 'entertainment'],
  'wipe-right': ['tools'],
  quickcritic: ['entertainment'],
  'minecraft-skin-merger': ['tools'],
}

// Filtered projects based on active category
const filteredProjects = computed(() => {
  if (!allProjects.value) return []

  if (activeCategory.value === 'all') {
    return allProjects.value
  }

  return allProjects.value.filter(project => {
    const cats = projectCategories[project.slug] || []
    return cats.includes(activeCategory.value)
  })
})

useHead({
  title: 'Projects - Spencer Frost',
  meta: [
    {
      name: 'description',
      content:
        "Explore Spencer Frost's portfolio of web development projects, featuring modern full-stack applications, AI-powered tools, and open-source contributions.",
    },
  ],
})
</script>
