<template>
  <div class="container mx-auto flex flex-col items-center px-4 py-8">
    <WipBanner />
    <h1 class="mb-6 text-3xl font-bold">Home Server Portal</h1>
    <div
      class="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
    >
      <Card
        v-for="service in services"
        :key="service.name"
        class="m-2 flex w-48 flex-col items-center p-4"
      >
        <CardHeader>
          <CardTitle class="text-lg font-semibold">
            {{ service.name }}
          </CardTitle>
        </CardHeader>
        <CardContent class="flex flex-1 flex-col items-center">
          <p class="text-center text-sm text-muted-foreground">
            {{ service.description }}
          </p>
          <NuxtImg
            :src="service.image"
            alt=""
            :width="64"
            :height="64"
            sizes="64px"
            loading="lazy"
            class="mb-2 mt-auto h-16 w-16 object-contain"
          />
        </CardContent>
        <CardFooter v-if="service.url">
          <a
            :href="service.url"
            target="_blank"
            rel="noopener noreferrer"
            class="text-primary hover:underline"
          >
            Go to {{ service.name }}
          </a>
        </CardFooter>
      </Card>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { data, error } = await useAsyncData(route.path, () => {
  return queryCollection('spencerPlus').first()
})
const services = data.value?.services || []

useHead({
  title: 'Spencer+ - Home Server Portal',
  meta: [
    {
      name: 'description',
      content:
        "Spencer Frost's self-hosted server services and home infrastructure showcase.",
    },
  ],
})
</script>
