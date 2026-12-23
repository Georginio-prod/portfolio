/** Set on <html> when the visitor pauses the animations. See useMotionPause.ts. */
export const PAUSED_CLASS = 'is-paused'

/** False on the server, and for visitors who reduce motion or paused the animations. */
export function isMotionAllowed() {
  return import.meta.client
    && !document.documentElement.classList.contains(PAUSED_CLASS)
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value))
}
