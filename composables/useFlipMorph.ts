import type { Ref } from 'vue'
import { useMediaQuery } from '@vueuse/core'

/**
 * FLIP morph between two renderings of the same logical elements.
 *
 * Elements carry `data-flip-key` (stable identity across re-renders) or
 * `data-flip-enter` (decoration that fades in after the movers land).
 * Vue unmounts nodes when they change parents even with matching keys, so
 * `capture()` snapshots rects before the state change and `play()` animates
 * the freshly-mounted elements from their predecessors' positions.
 *
 * Tuning knobs live in MORPH below — tweak by feel.
 */
export const MORPH = {
  /** travel time for a moving node (ms) */
  duration: 450,
  /** per-node delay, in DOM order (ms) */
  stagger: 25,
  /** ease-out-quint-ish — fast launch, soft landing */
  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
  /** decorations start fading in once movers are mostly home (ms) */
  enterDelay: 350,
  /** decoration fade/rise time (ms) */
  enterDuration: 300,
}

export function useFlipMorph(root: Ref<HTMLElement | null>) {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  let snapshot = new Map<string, DOMRect>()

  /** display:none (e.g. the responsive twin of a layout) yields a zero rect */
  function visibleRect(el: HTMLElement): DOMRect | null {
    const rect = el.getBoundingClientRect()
    return rect.width > 0 || rect.height > 0 ? rect : null
  }

  function capture(): void {
    snapshot = new Map()
    if (!root.value) return
    for (const el of root.value.querySelectorAll<HTMLElement>(
      '[data-flip-key]'
    )) {
      const rect = visibleRect(el)
      if (rect) snapshot.set(el.dataset.flipKey!, rect)
    }
  }

  /** Animate current DOM from the captured snapshot. Resolves when done. */
  async function play(): Promise<void> {
    if (!root.value) return
    const before = snapshot
    snapshot = new Map()
    if (reducedMotion.value) return

    const animations: Animation[] = []
    const newcomers: HTMLElement[] = []
    let moverIndex = 0

    for (const el of root.value.querySelectorAll<HTMLElement>(
      '[data-flip-key]'
    )) {
      const to = visibleRect(el)
      if (!to) continue
      const from = before.get(el.dataset.flipKey!)
      if (!from) {
        // no predecessor — entering the scene, fades in with the decorations
        newcomers.push(el)
        continue
      }
      const dx = from.left - to.left
      const dy = from.top - to.top
      const sx = to.width > 0 ? from.width / to.width : 1
      const sy = to.height > 0 ? from.height / to.height : 1
      if (
        Math.abs(dx) < 1 &&
        Math.abs(dy) < 1 &&
        Math.abs(sx - 1) < 0.01 &&
        Math.abs(sy - 1) < 0.01
      )
        continue

      animations.push(
        el.animate(
          [
            {
              transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`,
              transformOrigin: 'top left',
            },
            { transform: 'none', transformOrigin: 'top left' },
          ],
          {
            duration: MORPH.duration,
            delay: moverIndex++ * MORPH.stagger,
            easing: MORPH.easing,
            fill: 'backwards',
          }
        )
      )
    }

    for (const el of [
      ...newcomers,
      ...root.value.querySelectorAll<HTMLElement>('[data-flip-enter]'),
    ]) {
      animations.push(
        el.animate(
          [
            { opacity: 0, transform: 'translateY(6px)' },
            { opacity: 1, transform: 'none' },
          ],
          {
            duration: MORPH.enterDuration,
            delay: MORPH.enterDelay,
            easing: 'ease-out',
            fill: 'backwards',
          }
        )
      )
    }

    await Promise.allSettled(animations.map(a => a.finished))
  }

  return { capture, play, reducedMotion }
}
