/**
 * Loads `content/about.json` under one shared key. Nuxt 4 dedupes
 * useAsyncData by key, so the home sections and the about/contact pages all
 * read the same ref instead of each fetching the same document.
 */
export function useAbout() {
  return useAsyncData('about', () => queryCollection('about').first())
}
