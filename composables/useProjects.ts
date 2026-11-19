import { computed, type Ref } from 'vue'

export type ProjectAccent =
  | 'rosewater'
  | 'flamingo'
  | 'pink'
  | 'mauve'
  | 'red'
  | 'maroon'
  | 'peach'
  | 'yellow'
  | 'green'
  | 'teal'
  | 'sky'
  | 'sapphire'
  | 'blue'
  | 'lavender'

export interface ProjectVisual {
  src: string
  caption: string
  alt?: string
  type?: 'screenshot' | 'diagram' | 'video'
  poster?: string
  audio?: boolean
}

export interface ProjectTimelineEntry {
  date: string
  title: string
  description?: string
  stack?: string[]
}

export interface ProjectDecision {
  decision: string
  alternatives?: string[]
  rationale: string
  tradeoff: string
}

export interface ProjectMetric {
  label: string
  value: string
  note?: string
}

export interface ProjectChallenge {
  challenge: string
  solution: string
  code?: {
    language: string
    snippet: string
    caption?: string
  }
}

export interface ProjectData {
  slug: string
  title: string
  description: string
  longDescription?: string
  kind?: string
  accent?: ProjectAccent
  year?: string
  order?: number
  reviewed?: boolean
  tech?: string[]
  role?: string[]
  techStack?: string | string[]
  goals?: string | string[]
  coverImage?: string
  logo?: string
  screenshots?: string[]
  visuals?: ProjectVisual[]
  features?: Array<{ title: string; description: string }>
  challenges?: ProjectChallenge[]
  timeline?: ProjectTimelineEntry[]
  decisions?: ProjectDecision[]
  metrics?: ProjectMetric[]
  learnings?: string | string[]
  liveUrl?: string
  repoUrl?: string
  opensource?: boolean
}

export const DEFAULT_ACCENT: ProjectAccent = 'mauve'

/**
 * Deliberate showcase order: `order` ascending, anything without one falls to
 * the end alphabetically. Alphabetical alone buried the strongest work.
 */
function byShowcaseOrder(a: ProjectData, b: ProjectData) {
  const ao = a.order ?? Number.MAX_SAFE_INTEGER
  const bo = b.order ?? Number.MAX_SAFE_INTEGER
  return ao === bo ? a.title.localeCompare(b.title) : ao - bo
}

export async function useProjectList() {
  const { data, status, error, refresh } = await useAsyncData(
    'projects-showcase',
    async () => {
      const all = await queryCollection('projects').all()
      return [...(all as unknown as ProjectData[])].sort(byShowcaseOrder)
    }
  )

  const projects = computed<ProjectData[]>(() => data.value ?? [])

  return { projects, status, error, refresh }
}

/** Resolves a project's accent to the flavour-adaptive Catppuccin var. */
export function accentVar(accent?: ProjectAccent) {
  return `var(--catppuccin-color-${accent ?? DEFAULT_ACCENT})`
}

/** Style binding that re-tints everything using the `project` colour token. */
export function accentStyle(accent?: ProjectAccent) {
  return { '--project-accent': accentVar(accent) }
}

/**
 * Turns a project's visuals into a captioned list. Falls back to bare
 * `screenshots` so projects that haven't been rewritten yet still render.
 */
export function useProjectVisuals(
  project: Ref<ProjectData | null | undefined>
) {
  return computed<ProjectVisual[]>(() => {
    const p = project.value
    if (!p) return []
    if (p.visuals?.length) return p.visuals
    return (p.screenshots ?? []).map(src => ({ src, caption: '' }))
  })
}
