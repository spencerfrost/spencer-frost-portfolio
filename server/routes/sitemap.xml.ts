/**
 * Sitemap is generated rather than checked in, because the project list is
 * content-driven: adding a JSON file under content/projects/ should be enough
 * to get the case study indexed, with no second place to remember to update.
 *
 * Deliberately omitted: /theme (a colour-token demo, not content), /review
 * (dev-only, 404s in production anyway), and /spencer-plus (now a redirect to
 * the live dashboard).
 */
const STATIC_ROUTES = ['/', '/about', '/contact']

function xmlEscape(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export default defineEventHandler(async event => {
  const origin = String(useRuntimeConfig(event).public.siteUrl || '').replace(
    /\/+$/,
    ''
  )

  const projects = await queryCollection(event, 'projects').select('slug').all()

  const paths = [
    ...STATIC_ROUTES,
    ...projects
      .map(p => p.slug)
      .filter(Boolean)
      .map(slug => `/projects/${slug}`),
  ]

  const urls = paths
    .map(path => {
      // The home page carries the most weight, case studies next: they are the
      // pages worth landing on from a search result.
      const priority =
        path === '/' ? '1.0' : path.startsWith('/projects/') ? '0.8' : '0.6'
      return `  <url>\n    <loc>${xmlEscape(origin + (path === '/' ? '/' : path))}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`
    })
    .join('\n')

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  setHeader(event, 'cache-control', 'public, max-age=3600')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
})
