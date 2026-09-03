<template>
  <div :style="accentStyle(project?.accent)">
    <ProjectsProjectRail :projects="projects" :active-slug="slug" />

    <Transition name="case" mode="out-in">
      <article
        v-if="project"
        :key="project.slug"
        class="mx-auto max-w-[120rem] px-4 xl:px-8"
      >
        <ProjectsProjectHero :project="project" />

        <!-- TOC | prose | media. The prose and TOC are both capped, so every
             pixel the container gains lands in the pane — which is the only
             element here actually short on width.

             No `items-start` on purpose: these two side columns must stretch to
             the row height set by the prose, because a sticky element can only
             travel inside its containing block. Sized to their own content they
             have nowhere to go and just scroll away. Stretching also means the
             pane releases naturally at the end of the article — no JS.

             Below xl everything stacks and the pane rides above the prose. -->
        <div
          class="xl:grid xl:grid-cols-[13rem_minmax(0,38rem)_minmax(0,1fr)] xl:gap-12"
        >
          <div class="hidden xl:block">
            <ProjectsCaseToc :sections="sections" />
          </div>

          <div class="xl:order-2">
            <ProjectsProjectMediaPane
              v-if="paneVisuals.length"
              :visuals="paneVisuals"
              :title="project.title"
              :live-url="project.liveUrl"
              class="mb-10 xl:mb-0"
            />
          </div>

          <div class="min-w-0 xl:order-1">
            <ProjectsCaseSection
              v-if="project.longDescription"
              id="overview"
              label="Overview"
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

            <ProjectsCaseSection
              v-if="project.goals"
              id="why"
              label="Why it exists"
            >
              <ProjectsProseBlock :content="project.goals" variant="serif" />
            </ProjectsCaseSection>

            <ProjectsCaseSection
              v-if="project.features?.length"
              id="what"
              label="What it does"
            >
              <ProjectsCaseFeatures :features="project.features" />
            </ProjectsCaseSection>

            <ProjectsCaseSection
              v-if="project.techStack"
              id="how"
              label="How it's built"
            >
              <ProjectsProseBlock :content="project.techStack" variant="body" />

              <!-- Diagrams are the one visual that still belongs in the prose:
                   they explain the mechanism the paragraph just described. -->
              <ProjectsCaseVisual
                v-for="visual in diagrams"
                :key="visual.src"
                :visual="visual"
                :title="project.title"
              />
            </ProjectsCaseSection>

            <ProjectsCaseSection
              v-if="project.challenges?.length"
              id="problems"
              label="Problems worth talking about"
              width="wide"
            >
              <ProjectsCaseChallenges :challenges="project.challenges" />
            </ProjectsCaseSection>

            <ProjectsCaseSection
              v-if="project.decisions?.length"
              id="calls"
              label="Calls I'd defend"
              width="wide"
            >
              <ProjectsCaseDecisions :decisions="project.decisions" />
            </ProjectsCaseSection>

            <ProjectsCaseSection
              v-if="project.timeline?.length"
              id="timeline"
              label="How it got here"
            >
              <ProjectsCaseTimeline :entries="project.timeline" />
            </ProjectsCaseSection>

            <ProjectsCaseSection
              v-if="project.learnings"
              id="takeaways"
              label="What I took away"
            >
              <ProjectsProseBlock
                :content="project.learnings"
                variant="serif"
              />
            </ProjectsCaseSection>
          </div>
        </div>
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
  useProjectVisuals,
  type ProjectData,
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

const visuals = useProjectVisuals(project)

/** Screenshots and video go to the pane; diagrams stay in the prose. */
const paneVisuals = computed(() =>
  visuals.value.filter(v => v.type !== 'diagram')
)
const diagrams = computed(() => visuals.value.filter(v => v.type === 'diagram'))

/**
 * One registry, two consumers: CaseToc lists these and each CaseSection takes
 * its id from the same place, so the nav can't drift from what's rendered.
 */
const SECTIONS: Array<{
  id: string
  label: string
  has: (p: ProjectData) => unknown
}> = [
  { id: 'overview', label: 'Overview', has: p => p.longDescription },
  { id: 'why', label: 'Why it exists', has: p => p.goals },
  { id: 'what', label: 'What it does', has: p => p.features?.length },
  { id: 'how', label: "How it's built", has: p => p.techStack },
  {
    id: 'problems',
    label: 'Problems worth talking about',
    has: p => p.challenges?.length,
  },
  { id: 'calls', label: "Calls I'd defend", has: p => p.decisions?.length },
  { id: 'timeline', label: 'How it got here', has: p => p.timeline?.length },
  { id: 'takeaways', label: 'What I took away', has: p => p.learnings },
]

const sections = computed(() => {
  const p = project.value
  if (!p) return []
  return SECTIONS.filter(s => s.has(p)).map(({ id, label }) => ({ id, label }))
})

const nextProject = computed<ProjectData | undefined>(() => {
  const list = projects.value
  if (list.length < 2) return undefined
  const i = list.findIndex(p => p.slug === slug.value)
  return list[(i + 1) % list.length]
})

usePageSeo({
  title: () =>
    project.value
      ? `${project.value.title} - Spencer Frost`
      : 'Projects - Spencer Frost',
  description: () => project.value?.description ?? '',
  // Purpose-built 1200x630 card, generated per project by
  // `pnpm og:generate`. Regenerate after adding or renaming a project.
  image: () => `/images/og/projects/${slug.value}.jpg`,
  type: 'article',
})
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
