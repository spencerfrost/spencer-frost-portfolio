<template>
  <Card
    class="group overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
  >
    <NuxtLink :to="{ path: '/projects', query: { project: project.slug } }" class="block">
      <img
        :src="project.coverImage"
        :alt="`${project.title} cover image`"
        class="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
        loading="lazy"
      />
    </NuxtLink>

    <CardHeader>
      <CardTitle class="line-clamp-1 text-rosewater">
        {{ project.title }}
      </CardTitle>
      <CardDescription class="line-clamp-2">
        {{ project.description }}
      </CardDescription>
    </CardHeader>

    <CardContent>
      <div class="flex flex-wrap gap-2">
        <Badge
          v-for="tag in displayTech"
          :key="tag"
          :variant="isComplete ? 'primary' : 'secondary'"
          class="text-xs"
        >
          {{ tag }}
        </Badge>
        <Badge
          v-if="project.tech.length > maxTechDisplay"
          variant="outline"
          class="text-xs"
        >
          +{{ project.tech.length - maxTechDisplay }}
        </Badge>
      </div>
    </CardContent>

    <CardFooter class="flex flex-wrap justify-between gap-2">
      <NuxtLink :to="{ path: '/projects', query: { project: project.slug } }" class="flex-1">
        <Button variant="link" class="w-full text-red"> View Project </Button>
      </NuxtLink>

      <NuxtLink
        v-if="hasExternalUrl(project.liveUrl)"
        :href="project.liveUrl"
        target="_blank"
        class="flex-1"
      >
        <Button variant="link" class="w-full text-green"> Live Demo </Button>
      </NuxtLink>

      <NuxtLink
        v-if="hasExternalUrl(project.repoUrl)"
        :href="project.repoUrl"
        target="_blank"
        class="flex-1"
      >
        <Button variant="link" class="w-full text-sapphire"> Repo </Button>
      </NuxtLink>
    </CardFooter>
  </Card>
</template>

<script setup lang="ts">
interface ProjectCardProps {
  project: {
    slug: string
    title: string
    description: string
    coverImage: string
    tech: string[]
    liveUrl?: string
    repoUrl?: string
    learnings?: string
    features?: Array<{ title: string; description: string }>
  }
  maxTechDisplay?: number
}

const props = withDefaults(defineProps<ProjectCardProps>(), {
  maxTechDisplay: 4,
})

const displayTech = computed(() =>
  props.project.tech.slice(0, props.maxTechDisplay)
)

const hasExternalUrl = (url?: string) => Boolean(url?.trim())

const isComplete = computed(() => {
  const hasContent =
    props.project.learnings && !props.project.learnings.includes('Lorem ipsum')
  const hasFeatures =
    props.project.features && props.project.features.length > 1
  return hasContent && hasFeatures
})
</script>
