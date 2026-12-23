const STORAGE_KEY = 'animations-paused'

/**
 * Lets the visitor pause everything that moves on its own (WCAG 2.2.2). The
 * choice is kept for the next visits: a script in nuxt.config.ts restores the
 * class before the first paint.
 */
export function useMotionPause() {
  const isPaused = useState('motion-paused', () => false)

  onMounted(() => {
    isPaused.value = document.documentElement.classList.contains(PAUSED_CLASS)
  })

  function toggle() {
    const willPause = !isPaused.value
    document.documentElement.classList.toggle(PAUSED_CLASS, willPause)
    if (willPause) localStorage.setItem(STORAGE_KEY, 'true')
    else localStorage.removeItem(STORAGE_KEY)
    isPaused.value = willPause
  }

  return { isPaused: readonly(isPaused), toggle }
}
