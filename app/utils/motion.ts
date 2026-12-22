/** False on the server and for visitors who ask for reduced motion. */
export function isMotionAllowed() {
  return import.meta.client && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value))
}
