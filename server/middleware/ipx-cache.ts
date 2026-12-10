import { getRequestHeader, setResponseHeaders, setResponseStatus } from 'h3'

/**
 * In-memory cache in front of IPX.
 *
 * IPX resizes on demand and keeps nothing, so every request re-ran sharp on the
 * full-size source: 0.2s to 1.6s for the hero portrait on a cold visit, longer
 * while a page's worth of images queued up together and slowed the HTML down
 * with them. Here each size is made once per process. A deploy reloads PM2 and
 * starts the cache empty, so a replaced source image never serves stale.
 *
 * Not a `routeRules` cache: Nitro's cachedEventHandler can't serialise the web
 * `Response` the IPX handler returns, and stores `{}` in place of the image.
 */

interface CachedImage {
  status: number
  headers: Record<string, string>
  body: Buffer
}

/** Marks the internal request that fills a miss, so it reaches IPX itself. */
const FILL_HEADER = 'x-ipx-cache-fill'

/**
 * IPX accepts any size in the URL, so the key space is unbounded. The site uses
 * a few dozen variants; the cap only stops a crawler inventing sizes from
 * growing the process without limit. Oldest entry goes first.
 */
const MAX_ENTRIES = 500

const cache = new Map<string, CachedImage>()
/** A cold page asks for the same variant from several tags at once. */
const inFlight = new Map<string, Promise<CachedImage>>()

async function render(path: string): Promise<CachedImage> {
  const response = await useNitroApp().localFetch(path, {
    headers: { [FILL_HEADER]: '1' },
  })
  const headers: Record<string, string> = {}
  response.headers.forEach((value, key) => {
    headers[key] = value
  })
  const image = {
    status: response.status,
    headers,
    body: Buffer.from(await response.arrayBuffer()),
  }

  // Errors (a missing source, a bad modifier) are cheap and not worth keeping.
  if (response.ok) {
    if (cache.size >= MAX_ENTRIES) cache.delete(cache.keys().next().value!)
    cache.set(path, image)
  }
  return image
}

export default defineEventHandler(async event => {
  if (!event.path.startsWith('/_ipx/') || event.method !== 'GET') return
  if (getRequestHeader(event, FILL_HEADER)) return

  let image = cache.get(event.path)
  if (!image) {
    let pending = inFlight.get(event.path)
    if (!pending) {
      pending = render(event.path).finally(() => inFlight.delete(event.path))
      inFlight.set(event.path, pending)
    }
    image = await pending
  }

  setResponseStatus(event, image.status)
  setResponseHeaders(event, image.headers)
  return image.body
})
