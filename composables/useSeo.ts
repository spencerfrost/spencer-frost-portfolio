import { computed, toValue, type MaybeRefOrGetter } from 'vue'

/**
 * Social scrapers (LinkedIn, Slack, Facebook, iMessage) discard relative image
 * paths and relative og:url values outright — a card with a root-relative
 * `/images/...` renders as a blank grey box. Every URL this site puts in a meta
 * tag or a sitemap therefore has to be absolute, which means one origin has to
 * be the authority. That origin is `runtimeConfig.public.siteUrl`.
 */

export const SITE_NAME = 'Spencer Frost'
export const DEFAULT_OG_IMAGE = '/images/og/default.png'

/** Trailing-slash-free origin, e.g. `https://spencerfrost.ca`. */
export function useSiteUrl(): string {
  return String(useRuntimeConfig().public.siteUrl || '').replace(/\/+$/, '')
}

/** Joins a site-relative path onto the canonical origin. Passes through URLs
 *  that are already absolute, so content can hardcode an off-site image. */
export function toAbsoluteUrl(origin: string, path?: string): string {
  if (!path) return origin
  if (/^https?:\/\//i.test(path)) return path
  return `${origin}/${path.replace(/^\/+/, '')}`
}

export interface PageSeoInput {
  title: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  /** Site-relative or absolute. Falls back to the site-wide card image. */
  image?: MaybeRefOrGetter<string | undefined>
  type?: MaybeRefOrGetter<'website' | 'article'>
}

/**
 * The single entry point for per-page metadata. Sets the title, description,
 * canonical link, Open Graph tags and Twitter card together, so a page can't
 * end up with a title but no card — the failure mode this replaced.
 *
 * `useRuntimeConfig` and `useRequestURL` are read once here, in setup, and the
 * computeds close over the results; calling them lazily inside a computed would
 * escape the Nuxt instance during SSR.
 */
export function usePageSeo(input: PageSeoInput) {
  const origin = useSiteUrl()
  const path = useRequestURL().pathname
  // Trailing slash on the root keeps <link rel="canonical"> byte-identical
  // to the <loc> the sitemap emits for the same page.
  const canonical = path === '/' ? `${origin}/` : toAbsoluteUrl(origin, path)

  const title = computed(() => toValue(input.title))
  const description = computed(() => toValue(input.description))
  const image = computed(() =>
    toAbsoluteUrl(origin, toValue(input.image) || DEFAULT_OG_IMAGE)
  )
  const type = computed(() => toValue(input.type) ?? 'website')

  useHead({
    link: [{ rel: 'canonical', href: canonical }],
  })

  useSeoMeta({
    title: () => title.value,
    description: () => description.value,

    ogTitle: () => title.value,
    ogDescription: () => description.value,
    ogImage: () => image.value,
    ogImageAlt: () => title.value,
    ogUrl: canonical,
    ogType: () => type.value,
    ogSiteName: SITE_NAME,
    ogLocale: 'en_CA',

    twitterCard: 'summary_large_image',
    twitterTitle: () => title.value,
    twitterDescription: () => description.value,
    twitterImage: () => image.value,
    twitterImageAlt: () => title.value,
  })

  return { canonical, image }
}
