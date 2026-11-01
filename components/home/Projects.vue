<template>
  <section class="my-8 px-4">
    <div class="container mx-auto">
      <h1 class="mb-6 text-center font-rounded font-black text-rosewater">
        My Work
      </h1>
      <div
        v-if="projects?.length"
        class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <Card
          v-for="project in projects"
          :key="project.slug"
          :style="accentStyle(project.accent)"
          class="flex flex-col overflow-hidden"
        >
          <NuxtLink :to="`/projects/${project.slug}`" class="block">
            <NuxtImg
              :src="project.coverImage"
              :alt="project.title"
              :width="448"
              :height="252"
              sizes="100vw sm:50vw lg:400px"
              format="webp"
              loading="lazy"
              class="aspect-video w-full object-cover"
            />
          </NuxtLink>
          <CardHeader>
            <span
              class="mb-1 block font-mono text-[10px] tracking-[0.14em] text-project uppercase"
            >
              {{ project.kind || 'Project' }}
            </span>
            <CardTitle>
              <NuxtLink :to="`/projects/${project.slug}`">
                {{ project.title }}
              </NuxtLink>
            </CardTitle>
            <CardDescription class="line-clamp-2">
              {{ project.description }}
            </CardDescription>
          </CardHeader>
          <CardContent class="mt-auto">
            <div class="flex flex-wrap gap-2">
              <Badge
                v-for="tag in project.tech?.slice(0, 3)"
                :key="tag"
                :variant="project.accent"
              >
                {{ tag }}
              </Badge>
            </div>
          </CardContent>
          <CardFooter>
            <NuxtLink :to="`/projects/${project.slug}`">
              <Button variant="link" class="px-0 text-project">
                View Project
              </Button>
            </NuxtLink>
          </CardFooter>
        </Card>
      </div>
      <div v-else class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="n in 3" :key="n" class="flex flex-col space-y-4">
          <Skeleton class="aspect-video rounded-xl" />
          <div>
            <Skeleton class="mb-2 h-6 w-2/3" />
            <Skeleton class="h-4 w-1/2" />
          </div>
          <div class="flex flex-wrap gap-2">
            <Skeleton class="h-6 w-16 rounded-full" />
            <Skeleton class="h-6 w-20 rounded-full" />
            <Skeleton class="h-6 w-14 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { accentStyle, useProjectList } from '@/composables/useProjects'

const { projects } = await useProjectList()
</script>
