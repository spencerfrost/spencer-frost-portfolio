<template>
  <div v-if="projects?.length" class="w-full">
    <Carousel
      class="w-full overflow-hidden rounded-xl md:overflow-visible"
      :key="projects?.length"
    >
      <CarouselContent class="-ml-4">
        <CarouselItem
          v-for="(project, index) in projects"
          :key="project.slug"
          class="pl-4"
        >
          <div
            class="relative flex min-h-[400px] w-full flex-col overflow-hidden rounded-xl md:min-h-[500px] md:flex-row"
            :class="[
              index === 0
                ? 'bg-gradient-to-br from-rosewater/20 to-mauve/20'
                : '',
              index === 1
                ? 'bg-gradient-to-br from-blue/20 to-sapphire/20'
                : '',
              index === 2 ? 'bg-gradient-to-br from-green/20 to-teal/20' : '',
            ]"
          >
            <!-- Image Section -->
            <div class="w-full md:w-1/2">
              <NuxtLink
                :to="{ path: '/projects', query: { project: project.slug } }"
                class="block h-full"
              >
                <img
                  :src="project.coverImage"
                  :alt="`${project.title} cover image`"
                  class="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </NuxtLink>
            </div>

            <!-- Content Section -->
            <div
              class="flex w-full flex-col justify-center p-6 md:w-1/2 md:p-10"
            >
              <div class="mb-3 flex items-center gap-2">
                <Badge variant="secondary" class="text-xs font-semibold">
                  Featured
                </Badge>
                <Badge
                  v-if="project.opensource"
                  variant="outline"
                  class="border-green text-xs text-green"
                >
                  Open Source
                </Badge>
              </div>

              <h2
                class="mb-4 font-rounded text-3xl font-black md:text-4xl"
                :class="[
                  index === 0 ? 'text-rosewater' : '',
                  index === 1 ? 'text-blue' : '',
                  index === 2 ? 'text-green' : '',
                ]"
              >
                {{ project.title }}
              </h2>

              <p class="mb-4 text-base leading-relaxed text-text md:text-lg">
                {{ project.longDescription || project.description }}
              </p>

              <!-- Tech Stack -->
              <div class="mb-6 flex flex-wrap gap-2">
                <Badge
                  v-for="tech in project.tech.slice(0, 6)"
                  :key="tech"
                  variant="primary"
                  class="text-xs"
                >
                  {{ tech }}
                </Badge>
                <Badge
                  v-if="project.tech.length > 6"
                  variant="outline"
                  class="text-xs"
                >
                  +{{ project.tech.length - 6 }}
                </Badge>
              </div>

              <!-- CTA Buttons -->
              <div class="flex flex-wrap gap-3">
                <NuxtLink :to="{ path: '/projects', query: { project: project.slug } }">
                  <Button
                    size="lg"
                    :class="[
                      index === 0
                        ? 'bg-rosewater text-crust hover:bg-rosewater/90'
                        : '',
                      index === 1 ? 'bg-blue text-crust hover:bg-blue/90' : '',
                      index === 2
                        ? 'bg-green text-crust hover:bg-green/90'
                        : '',
                    ]"
                  >
                    View Project
                  </Button>
                </NuxtLink>

                <NuxtLink
                  v-if="hasExternalUrl(project.liveUrl)"
                  :href="project.liveUrl"
                  target="_blank"
                >
                  <Button size="lg" variant="outline"> Live Demo </Button>
                </NuxtLink>

                <NuxtLink
                  v-if="hasExternalUrl(project.repoUrl)"
                  :href="project.repoUrl"
                  target="_blank"
                >
                  <Button size="lg" variant="outline"> View Code </Button>
                </NuxtLink>
              </div>
            </div>
          </div>
        </CarouselItem>
      </CarouselContent>

      <ClientOnly>
        <CarouselPrevious class="-left-12 z-30 hidden md:flex" />
        <CarouselNext class="-right-12 z-30 hidden md:flex" />
      </ClientOnly>
    </Carousel>
  </div>
</template>

<script setup lang="ts">
interface FeaturedHeroProps {
  projects?: Array<{
    slug: string
    title: string
    description: string
    longDescription?: string
    coverImage: string
    tech: string[]
    liveUrl?: string
    repoUrl?: string
    opensource?: boolean
  }>
}

defineProps<FeaturedHeroProps>()

const hasExternalUrl = (url?: string) => Boolean(url?.trim())
</script>
