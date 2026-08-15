<template>
  <div :style="accentStyle(project?.accent)" class="pb-4">
    <ProjectsProjectRail :projects="projects" :active-slug="slug" />

    <Transition name="case" mode="out-in">
      <article v-if="project" :key="project.slug">
        <ProjectsProjectHero :project="project" />

        <ProjectsCaseSection
          v-if="project.longDescription"
          label="The short of it"
        >
          <p
            class="mb-10 font-serif text-lg leading-[1.75] text-text md:text-xl"
          >
            {{ project.longDescription }}
          </p>
          <ProjectsSpecSheet :project="project" />

          <ProjectsMetricRow
            v-if="project.metrics?.length"
            :metrics="project.metrics"
            class="mt-10"
          />
        </ProjectsCaseSection>

        <ProjectsCaseVisual
          v-if="restVisuals[0]"
          :visual="restVisuals[0]"
          :title="project.title"
        />

        <ProjectsCaseSection v-if="project.goals" label="Why it exists">
          <ProjectsProseBlock :content="project.goals" variant="serif" />
        </ProjectsCaseSection>

        <ProjectsCaseSection
          v-if="project.features?.length"
          label="What it does"
        >
          <ProjectsCaseFeatures :features="project.features" />
        </ProjectsCaseSection>

        <ProjectsCaseVisual
          v-if="restVisuals[1]"
          :visual="restVisuals[1]"
          :title="project.title"
        />

        <ProjectsCaseSection v-if="project.techStack" label="How it's built">
          <ProjectsProseBlock :content="project.techStack" variant="body" />
        </ProjectsCaseSection>

        <ProjectsCaseSection
          v-if="project.challenges?.length"
          label="Problems worth talking about"
          width="wide"
        >
          <ProjectsCaseChallenges :challenges="project.challenges" />
        </ProjectsCaseSection>

        <ProjectsCaseSection
          v-if="project.decisions?.length"
          label="Calls I'd defend"
          width="wide"
        >
          <ProjectsCaseDecisions :decisions="project.decisions" />
        </ProjectsCaseSection>

        <ProjectsCaseVisual
          v-for="visual in restVisuals.slice(2)"
          :key="visual.src"
          :visual="visual"
          :title="project.title"
        />

        <ProjectsCaseSection
          v-if="project.timeline?.length"
          label="How it got here"
        >
          <ProjectsCaseTimeline :entries="project.timeline" />
        </ProjectsCaseSection>

        <ProjectsCaseSection v-if="project.learnings" label="What I took away">
          <ProjectsProseBlock :content="project.learnings" variant="serif" />
        </ProjectsCaseSection>
      </article>
    </Transition>

    <ProjectsNextProject v-if="nextProject" :project="nextProject" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  accentStyle,
  useProjectList,
  type ProjectData,
  type ProjectVisual,
} from '@/composables/useProjects'

const route = useRoute()
const slug = computed(() => String(route.params.slug ?? ''))

const { projects } = await useProjectList()

const project = computed<ProjectData | undefined>(() =>
  projects.value.find(p => p.slug === slug.value)
)

if (!project.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Project not found',
    fatal: true,
  })
}

/** The hero consumes the first visual; the rest thread through the prose. */
const restVisuals = computed<ProjectVisual[]>(() => {
  const p = project.value
  if (!p) return []
  const all = p.visuals?.length
    ? p.visuals
    : (p.screenshots ?? []).map(src => ({ src, caption: '' }))
  return all.slice(1)
})

const nextProject = computed<ProjectData | undefined>(() => {
  const list = projects.value
  if (list.length < 2) return undefined
  const i = list.findIndex(p => p.slug === slug.value)
  return list[(i + 1) % list.length]
})

useHead(() => ({
  title: project.value
    ? `${project.value.title} - Spencer Frost`
    : 'Projects - Spencer Frost',
  meta: [
    {
      name: 'description',
      content: project.value?.description ?? '',
    },
    {
      property: 'og:image',
      content: project.value?.coverImage ?? '',
    },
  ],
}))
</script>

<style scoped>
.case-enter-active,
.case-leave-active {
  transition:
    opacity 280ms ease,
    transform 280ms ease;
}

.case-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.case-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (prefers-reduced-motion: reduce) {
  .case-enter-active,
  .case-leave-active {
    transition: opacity 120ms ease;
  }

  .case-enter-from,
  .case-leave-to {
    transform: none;
  }
}
</style>
