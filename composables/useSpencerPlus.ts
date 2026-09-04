import { computed } from 'vue'

export interface SpencerPlusCatalogService {
  key: string
  name: string
  description: string
  url?: string
  projectSlug?: string
  icon?: string
  custom?: boolean
  /** ids of the replacement stacks this service belongs to */
  stacks: string[]
}

export interface SpencerPlusStackGroup {
  label: string
  caption: string
  services: SpencerPlusCatalogService[]
}

export interface SpencerPlusStack {
  id: string
  label: string
  capability: string
  serviceCount: number
  groups: SpencerPlusStackGroup[]
}

/**
 * Loads the Spencer+ catalog and reshapes it into the lanes/stacks props
 * ServicesShowcase expects, deriving each service's stack membership from
 * the stacks' own groups rather than storing it — one source of truth, no
 * chance of the JSON drifting out of sync with itself.
 */
export async function useSpencerPlus() {
  const { data } = await useAsyncData('spencer-plus', () =>
    queryCollection('spencerPlus').first()
  )

  const stacksByService = computed(() => {
    const map: Record<string, string[]> = {}
    for (const stack of data.value?.stacks ?? []) {
      for (const group of stack.groups) {
        for (const key of group.services) {
          ;(map[key] ??= []).push(stack.id)
        }
      }
    }
    return map
  })

  const catalog = computed(() => {
    const map: Record<string, SpencerPlusCatalogService> = {}
    for (const service of data.value?.catalog ?? []) {
      map[service.key] = {
        ...service,
        stacks: stacksByService.value[service.key] ?? [],
      }
    }
    return map
  })

  const lanes = computed<Record<string, SpencerPlusCatalogService[]>>(() => {
    const result: Record<string, SpencerPlusCatalogService[]> = {}
    for (const lane of data.value?.lanes ?? []) {
      result[lane.label] = lane.services
        .map(key => catalog.value[key])
        .filter((service): service is SpencerPlusCatalogService => !!service)
    }
    return result
  })

  const stacks = computed<Record<string, SpencerPlusStack>>(() => {
    const result: Record<string, SpencerPlusStack> = {}
    for (const stack of data.value?.stacks ?? []) {
      const groups = stack.groups.map(group => ({
        label: group.label,
        caption: group.caption,
        services: group.services
          .map(key => catalog.value[key])
          .filter((service): service is SpencerPlusCatalogService => !!service),
      }))
      result[stack.id] = {
        id: stack.id,
        label: stack.label,
        capability: stack.capability,
        serviceCount: new Set(groups.flatMap(g => g.services.map(s => s.key)))
          .size,
        groups,
      }
    }
    return result
  })

  return {
    hero: computed(() => data.value?.hero),
    savings: computed(() => data.value?.savings),
    lanes,
    stacks,
  }
}
