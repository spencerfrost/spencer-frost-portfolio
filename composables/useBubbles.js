// Precomputed bubble data for the decorative scroll background.
//
// Generated once (on the server under SSR) and serialized into the Nuxt payload
// by BackgroundBubbles.vue, so the markup the client hydrates matches exactly.
// Every value the animation needs is baked in here — nothing calls Math.random
// after hydration.

// Kept in this file so the class strings live next to the data that uses them.
// `composables/` is in tailwind.config.js `content` so these survive the JIT.
export const BUBBLE_COLORS = [
  'bg-rosewater',
  'bg-flamingo',
  'bg-pink',
  'bg-mauve',
  'bg-red',
  'bg-maroon',
  'bg-peach',
  'bg-yellow',
  'bg-green',
  'bg-teal',
  'bg-sky',
  'bg-sapphire',
  'bg-blue',
  'bg-lavender',
]

// Scroll points are fractions of total page scroll. Negative means "already on
// screen before the user scrolls at all".
const LOAD_VISIBLE_SHARE = 0.25 // first quarter: on screen at scroll 0
const PERSISTENT_SHARE = 0.25 // last quarter: never pop, live to the bottom

// Latest point a bubble may appear. Without a cap, a bubble drawn at 0.98 gets
// a 2%-of-page window and its entrance never plays.
const LATEST_APPEAR = 0.85

// Bubble sizes are in px but positions are in %, so collision testing assumes a
// reference viewport width to convert between them. Approximate on other widths
// (and on the y-axis, which is a % of height) — fine for blurred decoration.
const REFERENCE_VIEWPORT_WIDTH = 1600
const MAX_PLACEMENT_ATTEMPTS = 10

// Bubbles cluster toward the left and right gutters so they stay clear of the
// centre column where the text lives.
const EDGE_BIAS = 0.8
const EDGE_WIDTH = 20

const MIN_OPACITY = 0.15
const MAX_OPACITY = 0.4

export function useBubbles(count = 25) {
  const loadVisibleCount = Math.floor(count * LOAD_VISIBLE_SHARE)
  const persistentFrom = Math.floor(count * (1 - PERSISTENT_SHARE))

  const bubbles = []

  for (let i = 0; i < count; i++) {
    const visibleOnLoad = i < loadVisibleCount
    const persistent = i >= persistentFrom

    const appear = visibleOnLoad
      ? Math.random() * -0.05
      : Math.random() * LATEST_APPEAR

    let pop
    if (persistent) {
      // Reaches the bottom of the page still on screen — see `persists` below.
      pop = 1
    } else if (visibleOnLoad) {
      // These are already on screen, so give them a life measured from the top
      // of the page rather than from their (negative) appear point.
      pop = 0.3 + Math.random() * 0.2
    } else {
      pop = Math.min(1, appear + (0.05 + Math.random() * 0.1))
    }

    let left, top, size
    let attempts = 0
    let overlaps

    do {
      left =
        Math.random() < EDGE_BIAS
          ? Math.random() < 0.5
            ? Math.random() * EDGE_WIDTH
            : 100 - EDGE_WIDTH + Math.random() * EDGE_WIDTH
          : Math.random() * 100
      top = Math.random() * 100
      size = 80 + Math.random() * 120

      // Two circles overlap when the distance between centres is less than the
      // sum of their radii.
      overlaps = bubbles.some(b => {
        const dx = left - b.left
        const dy = top - b.top
        const minDistance =
          ((size / 2 + b.size / 2) / REFERENCE_VIEWPORT_WIDTH) * 100
        return Math.sqrt(dx * dx + dy * dy) < minDistance
      })

      attempts++
    } while (overlaps && attempts < MAX_PLACEMENT_ATTEMPTS)

    // If we never found a clear spot we keep the last candidate anyway — an
    // occasional overlap between blurred, semi-transparent circles is invisible.

    // Fade toward the centre so bubbles never compete with body copy.
    const distFromCentre = Math.abs(left - 50) / 50
    const opacity = MIN_OPACITY + (MAX_OPACITY - MIN_OPACITY) * distFromCentre

    const rotation = (Math.random() - 0.5) * 20

    bubbles.push({
      id: i,
      size,
      left,
      top,
      color: BUBBLE_COLORS[Math.floor(Math.random() * BUBBLE_COLORS.length)],
      appearScrollPoint: appear,
      popScrollPoint: pop,
      // Whether the bubble pops at all. The last group rides out the page and
      // stays on screen at the bottom, so something is still visible there —
      // don't infer this from `popScrollPoint === 1`, which a clamped window
      // can also produce.
      persists: persistent,
      opacity,
      rotation,
      // Where the bubble twists to as it pops.
      popRotation: rotation + (Math.random() - 0.5) * 20,
    })
  }

  return bubbles
}
