<template>
  <div
    :style="[
      accentStyle(project?.accent),
      { '--case-sticky-top': `${stickyTop}px` },
    ]"
  >
    <ProjectsProjectRail :projects="projects" :active-slug="slug" />

    <Transition name="case" mode="out-in">
      <article
        v-if="project"
        :key="project.slug"
        class="mx-auto max-w-[120rem] px-4 lg:px-8"
      >
        <!-- hero+prose | media at lg, with the TOC joining as a third column
             at xl. Both tiers split the remaining space evenly between prose
             and pane — an even split never forces the prose past its own
             38rem/48rem cap (CaseSection's `max-w-152`/`max-w-3xl`, not this
             grid), and it gives the pane the width a screenshot needs instead
             of only getting whatever the prose doesn't want. The TOC waits
             for xl because at lg its 13rem column plus a gap would come
             straight out of the pane.

             No `items-start` on purpose: these two side columns must stretch to
             the row height set by the prose, because a sticky element can only
             travel inside its containing block. Sized to their own content they
             have nowhere to go and just scroll away. Stretching also means the
             pane releases naturally at the end of the article — no JS.

             No explicit column/order placement either: the hero and prose are
             two separate 1x1 grid items in DOM order, the TOC and pane are
             both 2-row spans with no column of their own. Auto-placement fills
             row 1 left-to-right (TOC, hero, [pane column]) then drops the
             prose into whatever row-1 spot is left in row 2 — which is always
             directly under the hero, because the TOC and pane already claim
             both rows of their own columns. That happens to be exactly hero
             above prose, pane beside both, TOC beside both, at both lg (2
             columns) and xl (3 columns) without saying so twice.

             Below lg everything stacks in DOM order: hero, pane, prose. -->
        <div
          class="lg:grid lg:grid-cols-2 lg:gap-12"
          :class="{ 'xl:grid-cols-[13rem_minmax(0,1fr)_minmax(0,1fr)]': !lean }"
        >
          <div v-if="!lean" class="hidden xl:row-span-2 xl:block xl:pt-16">
            <ProjectsCaseToc :sections="sections" />
          </div>

          <div class="min-w-0">
            <ProjectsProjectHero :project="project" />
          </div>

          <div class="lg:row-span-2 lg:pt-16">
            <ProjectsProjectMediaPane
              v-if="paneVisuals.length"
              :visuals="paneVisuals"
              :title="project.title"
              :live-url="project.liveUrl"
              class="mb-10 lg:mb-0"
            />
          </div>

          <div class="min-w-0">
            <ProjectsCaseSection
              v-if="shown.has('overview')"
              id="overview"
              :label="lean ? 'Details' : 'Overview'"
              :dense="lean"
            >
              <p
                v-if="!lean"
                class="mb-10 text-lg leading-relaxed text-text md:text-xl"
              >
                {{ project.longDescription }}
              </p>
              <ProjectsSpecSheet :project="project" />

              <ProjectsMetricRow
                v-if="!lean && project.metrics?.length"
                :metrics="project.metrics"
                class="mt-10"
              />
            </ProjectsCaseSection>

            <ProjectsCaseSection
              v-if="shown.has('why')"
              id="why"
              label="Why it exists"
            >
              <ProjectsProseBlock :content="project.goals" variant="lead" />
            </ProjectsCaseSection>

            <ProjectsCaseSection
              v-if="shown.has('what')"
              id="what"
              label="What it does"
            >
              <ProjectsCaseFeatures :features="project.features ?? []" />
            </ProjectsCaseSection>

            <ProjectsCaseSection
              v-if="shown.has('how')"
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
              v-if="shown.has('problems')"
              id="problems"
              label="Problems worth talking about"
              width="wide"
            >
              <ProjectsCaseChallenges :challenges="project.challenges ?? []" />
            </ProjectsCaseSection>

            <ProjectsCaseSection
              v-if="shown.has('calls')"
              id="calls"
              label="Calls I'd defend"
              width="wide"
            >
              <ProjectsCaseDecisions :decisions="project.decisions ?? []" />
            </ProjectsCaseSection>

            <ProjectsCaseSection
              v-if="shown.has('timeline')"
              id="timeline"
              label="How it got here"
            >
              <ProjectsCaseTimeline :entries="project.timeline ?? []" />
            </ProjectsCaseSection>

            <ProjectsCaseSection
              v-if="shown.has('takeaways')"
              id="takeaways"
              label="What I took away"
            >
              <ProjectsProseBlock :content="project.learnings" variant="lead" />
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
import { useCaseStickyTop, usePreviewFull } from '@/composables/useCaseChrome'
import {
  accentStyle,
  useProjectList,
  useProjectVisuals,
  type ProjectData,
} from '@/composables/useProjects'

const stickyTop = useCaseStickyTop()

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

/**
 * Lean mode: until a project's long-form copy has been reviewed (`reviewed:
 * true` in its JSON), the page shows only the hero, media, and the details
 * sheet. Nothing is deleted; every field stays in content/projects/*.json.
 * In dev, the rail's toggle previews the full copy of an unreviewed project.
 */
const previewFull = usePreviewFull()
const lean = computed(
  () => !project.value?.reviewed && !(import.meta.dev && previewFull.value)
)
const LEAN_SECTIONS = new Set(['overview'])

const sections = computed(() => {
  const p = project.value
  if (!p) return []
  return SECTIONS.filter(s => s.has(p))
    .filter(s => !lean.value || LEAN_SECTIONS.has(s.id))
    .map(({ id, label }) =>
      id === 'overview' && lean.value ? { id, label: 'Details' } : { id, label }
    )
})

const shown = computed(() => new Set(sections.value.map(s => s.id)))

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
