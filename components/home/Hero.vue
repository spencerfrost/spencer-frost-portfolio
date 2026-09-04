<template>
  <section class="flex flex-col items-center justify-center px-4 py-8">
    <div class="text-center">
      <h1
        class="mb-4 animate-in font-rounded font-black text-rosewater duration-500 fade-in slide-in-from-top-4"
      >
        Spencer<span class="text-mauve">Frost</span>
      </h1>

      <div
        class="mb-6 flex animate-in justify-center delay-150 duration-500 fade-in zoom-in-95"
      >
        <HomeSpinningCircleImage
          front="/images/spencer/kawaii.png"
          back="/images/spencer/finger-guns.jpeg"
          alt="Spencer Frost"
        />
      </div>

      <h4
        class="animate-in rounded-md bg-card/80 p-2 font-medium delay-300 duration-500 fade-in slide-in-from-bottom-2 md:p-4 sm:p-3"
      >
        Mindful Modern Development
      </h4>

      <div
        class="mt-6 flex animate-in justify-center gap-4 delay-500 duration-500 fade-in"
      >
        <SocialLinks size="lg" />
      </div>

      <div
        class="mt-8 flex animate-in flex-col justify-center gap-4 delay-700 duration-500 fade-in slide-in-from-bottom-4 sm:flex-row"
      >
        <NuxtLink to="/about" as="div">
          <Button variant="rosewater" class="w-3/4 sm:w-auto">
            More about me
          </Button>
        </NuxtLink>
        <NuxtLink to="/projects" as="div">
          <Button variant="mauve" class="w-3/4 sm:w-auto">
            Check out my work
          </Button>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
