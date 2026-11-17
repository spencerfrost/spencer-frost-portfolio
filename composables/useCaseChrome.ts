import { computed } from 'vue'

/**
 * One source of truth for "how much sticky chrome is above the case study".
 *
 * The header is fixed and the project rail is sticky directly beneath it, so
 * anything else that sticks on this page has to clear both. The rail's height
 * is not a constant — it compacts on scroll — which is why this is measured
 * rather than written down: four places used to hardcode their own guess at
 * this number and they disagreed with each other by up to 17px.
 */

/** AppHeader's nav is `h-16`, and the rail is `sticky top-16` under it. */
export const HEADER_HEIGHT = 64

/** Breathing room between the rail's bottom edge and whatever sticks below. */
export const CHROME_GAP = 16

/**
 * Used only for the server render and the first frame, until the rail measures
 * itself on mount. Matches the expanded rail, since that is what a page at
 * scroll position 0 shows.
 */
const RAIL_HEIGHT_ESTIMATE = 81

/** Measured height of the project rail, written by ProjectRail. */
export function useRailHeight() {
  return useState('case-rail-height', () => RAIL_HEIGHT_ESTIMATE)
}

/**
 * Distance from the top of the viewport to the first pixel a sticky case
 * column may occupy. Exposed to CSS as `--case-sticky-top` by the page.
 */
export function useCaseStickyTop() {
  const railHeight = useRailHeight()
  return computed(() => HEADER_HEIGHT + railHeight.value + CHROME_GAP)
}

/** Dev-only override: show an unreviewed project's full long-form copy, to
 *  review it in place. Shared so the rail's toggle and the page agree. */
export const usePreviewFull = () => useState('case-preview-full', () => false)
