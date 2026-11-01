<template>
  <section
    v-if="data"
    class="relative mx-auto flex flex-col px-4 md:flex-row lg:container"
  >
    <div class="flex shrink-0 items-center justify-center px-4 md:w-1/3 md:px-0">
      <NuxtImg
        src="/images/spencer/monstera.png"
        alt="Spencer Frost watering a monstera"
        :width="400"
        :height="400"
        sizes="xs:100vw md:33vw"
        loading="lazy"
        class="w-full rounded-lg object-cover"
      />
    </div>
    <div class="flex flex-1 flex-col justify-center md:pl-8 lg:pl-12">
      <Card class="max-w-4xl rounded-none border-none sm:rounded-xl sm:border">
        <CardHeader>
          <CardTitle>About Me</CardTitle>
        </CardHeader>
        <CardContent class="space-y-4">
          <div class="role-display">
            <span class="text-xl font-medium md:text-2xl">I'm a </span>
            <span
              ref="roleText"
              class="text-xl font-medium text-lavender md:text-2xl"
            />
          </div>
          <div class="space-y-4">
            <p class="text-sm md:text-md">{{ data.homeIntro.identity }}</p>
            <p class="text-sm md:text-md">{{ data.homeIntro.personal }}</p>
            <p class="text-sm md:text-md">{{ data.homeIntro.currentFocus }}</p>
            <p class="text-sm md:text-md">
              <a href="#contact">{{ data.homeIntro.cta }}</a>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  </section>
</template>

<script setup lang="ts">
import gsap from 'gsap'
import { TextPlugin } from 'gsap/TextPlugin'

gsap.registerPlugin(TextPlugin)

const { data } = await useAsyncData('home-about', () =>
  queryCollection('about').first()
)

const roleText = ref<HTMLElement | null>(null)

onMounted(() => {
  const roles = data.value?.personal.titles
  if (!roleText.value || !roles?.length) return

  const tl = gsap.timeline({ repeat: -1 })

  roles.forEach((role, index) => {
    tl.to(roleText.value, { duration: 1, text: role, ease: 'none' })
    tl.to({}, { duration: 2 })

    if (index < roles.length - 1) {
      tl.to(roleText.value, { duration: 0.5, text: '', ease: 'none' })
    }
  })
})
</script>

<style scoped>
.role-display {
  min-height: 2.25rem;
}
</style>
