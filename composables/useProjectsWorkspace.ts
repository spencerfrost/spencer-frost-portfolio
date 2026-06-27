import { computed, onMounted, onUnmounted, ref, watch } from 'vue'

export interface ProjectData {
  slug: string
  title: string
  description: string
  longDescription?: string
  tags?: string[]
  features?: Array<{ title: string; description: string }>
  tech?: string[]
  screenshots?: string[]
  liveUrl?: string
  repoUrl?: string
}

const omittedSlugs = ['after-funk', 'leafydex']

function normalizeProjectSlug(value: unknown): string {
  return typeof value === 'string' ? value.trim().toLowerCase() : ''
}

export async function useProjectsWorkspace() {
  const route = useRoute()
  const router = useRouter()
  const activeProjectSlug = ref('')
  const isCompacted = ref(false)
  const sentinel = ref<HTMLElement | null>(null)

  const {
    data: allProjects,
    status,
    error,
    refresh,
  } = await useAsyncData('workspace-projects-list', () =>
    queryCollection('projects').order('title', 'ASC').all()
  )

  const filteredProjects = computed<ProjectData[]>(() => {
    if (!allProjects.value) return []

    return (allProjects.value as unknown as ProjectData[]).filter(
      project => !omittedSlugs.includes(project.slug)
    )
  })

  const currentRouteProjectSlug = computed(() => {
    return normalizeProjectSlug(route.query.project)
  })

  const activeProject = computed<ProjectData | null>(() => {
    if (!filteredProjects.value.length) return null

    if (!activeProjectSlug.value) {
      return filteredProjects.value[0]
    }

    return (
      filteredProjects.value.find(
        project => project.slug === activeProjectSlug.value
      ) || filteredProjects.value[0]
    )
  })

  function selectProject(slug: string) {
    activeProjectSlug.value = slug
  }

  watch(
    filteredProjects,
    nextProjects => {
      if (!nextProjects.length) return

      if (currentRouteProjectSlug.value) {
        const routeProject = nextProjects.find(
          project => project.slug === currentRouteProjectSlug.value
        )

        if (routeProject) {
          activeProjectSlug.value = routeProject.slug
          return
        }

        router.replace({
          query: {
            ...route.query,
            project: undefined,
          },
        })
      }

      if (!activeProjectSlug.value) {
        activeProjectSlug.value = nextProjects[0].slug
      }
    },
    { immediate: true }
  )

  watch(currentRouteProjectSlug, nextSlug => {
    if (!nextSlug) return
    if (nextSlug === activeProjectSlug.value) return

    const exists = filteredProjects.value.find(
      project => project.slug === nextSlug
    )

    if (exists) {
      activeProjectSlug.value = nextSlug
      return
    }

    router.replace({
      query: {
        ...route.query,
        project: undefined,
      },
    })
  })

  watch(activeProjectSlug, async nextSlug => {
    if (!nextSlug || nextSlug === currentRouteProjectSlug.value) return

    await router.replace({
      query: {
        ...route.query,
        project: nextSlug,
      },
    })
  })

  let observer: IntersectionObserver | null = null

  onMounted(() => {
    if (!sentinel.value) return

    observer = new IntersectionObserver(
      ([entry]) => {
        isCompacted.value = !entry.isIntersecting
      },
      { threshold: [1.0] }
    )

    observer.observe(sentinel.value)
  })

  onUnmounted(() => {
    if (observer) observer.disconnect()
  })

  return {
    allProjects,
    activeProject,
    activeProjectSlug,
    error,
    filteredProjects,
    isCompacted,
    refresh,
    selectProject,
    sentinel,
    status,
  }
}
