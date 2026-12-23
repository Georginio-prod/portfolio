import type { Ref } from 'vue'

interface ScrollRange {
  /** Height in the window (0 top, 1 bottom) where the element's top starts the progress. */
  start: number
  /** Height in the window where the element's bottom completes it. */
  end: number
}

/**
 * Writes how far an element has been scrolled through, from 0 to 1, in its
 * `--progress` CSS variable. Styles read it as `var(--progress, 1)`, so the
 * finished state shows when nothing drives it: on the server, and without motion.
 */
export function useScrollProgress(target: Ref<HTMLElement | null>, { start, end }: ScrollRange) {
  useScrollFrame(() => {
    const element = target.value
    if (!element) return
    if (!isMotionAllowed()) {
      element.style.removeProperty('--progress')
      return
    }

    const { top, height } = element.getBoundingClientRect()
    const distance = height + (start - end) * window.innerHeight
    const progress = clamp((start * window.innerHeight - top) / distance)
    element.style.setProperty('--progress', progress.toFixed(4))
  })
}
