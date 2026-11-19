<template>
  <header
    :class="['fixed top-0 z-50 w-full px-4', isSolid ? 'bg-base' : 'bg-base/0']"
  >
    <div class="mdcontainer mx-auto">
      <nav class="flex h-16 items-center justify-between">
        <div class="flex flex-1 items-center gap-2">
          <NuxtLink
            as="a"
            href="/"
            class="cursor-pointer font-rounded text-3xl font-black"
          >
            <span class="hidden text-rosewater lg:inline">
              <span>Spencer</span>
              <span class="text-primary">Frost</span>
            </span>
            <span class="inline text-rosewater lg:hidden">
              <span>S</span>
              <span class="text-primary">F</span>
            </span>
          </NuxtLink>
        </div>

        <!-- Desktop Navigation - hidden on mobile -->
        <!-- One translucent pill holds the group, and each link takes its own
             on hover. Four coloured pills side by side would fight; a neutral
             container keeps the per-link colours as the only accent while
             still giving the labels something to sit on when the header is
             transparent over page content. -->
        <div class="hidden flex-1 md:flex md:justify-center">
          <div
            class="flex items-center gap-1 rounded-full border border-surface1/50 bg-surface0/40 px-2 py-1 backdrop-blur-md"
          >
            <NuxtLink
              href="/about"
              class="rounded-full px-4 py-1 text-lg font-medium text-green transition-colors hover:bg-surface1/60 hover:text-flamingo lg:text-xl"
            >
              About
            </NuxtLink>
            <NuxtLink
              href="/projects"
              class="rounded-full px-4 py-1 text-lg font-medium text-red transition-colors hover:bg-surface1/60 hover:text-blue lg:text-xl"
            >
              Projects
            </NuxtLink>
            <NuxtLink
              href="/contact"
              class="rounded-full px-4 py-1 text-lg font-medium text-sapphire transition-colors hover:bg-surface1/60 hover:text-yellow lg:text-xl"
            >
              Contact
            </NuxtLink>
            <a
              href="https://mrspinn.ca"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 rounded-full px-4 py-1 text-lg font-medium text-flamingo transition-colors hover:bg-surface1/60 hover:text-yellow lg:text-xl"
            >
              Spencer+
              <ExternalLink class="size-3.5 opacity-70" aria-hidden="true" />
              <span class="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
        <!-- Theme Switcher and Mobile Menu -->
        <div class="flex flex-1 items-center justify-end space-x-4">
          <ThemeSwitcherDialog v-model="showThemeDialog" icon />

          <!-- Mobile Menu (Hamburger + Sheet) -->
          <Sheet v-model:open="isSheetOpen">
            <SheetTrigger as-child class="md:hidden">
              <Button variant="ghost" size="icon">
                <MenuIcon class="h-5 w-5" />
                <span class="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" class="w-[250px] sm:w-[300px]">
              <SheetHeader>
                <SheetTitle>
                  <span
                    class="font-rounded text-xl font-black text-rosewater md:text-2xl"
                  >
                    Spencer<span class="text-mauve">Frost</span>
                  </span>
                </SheetTitle>
              </SheetHeader>
              <div class="mt-6 flex flex-col gap-3">
                <NuxtLink
                  href="/about"
                  variant="ghost"
                  class="justify-start text-md font-medium text-green transition-colors hover:text-flamingo md:text-xl"
                >
                  About
                </NuxtLink>
                <NuxtLink
                  href="/projects"
                  variant="ghost"
                  class="justify-start text-md font-medium text-red transition-colors hover:text-blue md:text-xl"
                >
                  Projects
                </NuxtLink>
                <NuxtLink
                  href="/contact"
                  variant="ghost"
                  class="justify-start text-md font-medium text-sapphire transition-colors hover:text-yellow md:text-xl"
                >
                  Contact
                </NuxtLink>
                <a
                  href="https://mrspinn.ca"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1 text-md font-medium text-flamingo transition-colors hover:text-yellow md:text-xl"
                >
                  Spencer+
                  <ExternalLink
                    class="size-3.5 opacity-70"
                    aria-hidden="true"
                  />
                  <span class="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ExternalLink, MenuIcon } from 'lucide-vue-next'
import { computed, ref } from 'vue'

const isSheetOpen = ref(false)
const showThemeDialog = ref(false)

const route = useRoute()

/** The project rail is a second bar right below the header; letting the page
 *  show through both reads as a gap, so /projects gets a solid header. */
const isSolid = computed(() => route.path.startsWith('/projects'))
</script>
