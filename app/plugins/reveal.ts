type RevealEffect = 'rise' | 'curtain' | 'pieces'

/**
 * `v-reveal` plays an effect once, when the element enters the window:
 * `v-reveal`, `v-reveal:curtain`, and `v-reveal="2"` to wait for two others.
 *
 * It only sets data attributes, the effects are plain CSS (see main.css):
 * `waiting` hides the element, `done` brings it in. Server-rendered content has
 * neither, so it stays readable until the app has started, or without it.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const observer = import.meta.client && isMotionAllowed() ? createRevealObserver() : undefined

  nuxtApp.vueApp.directive<HTMLElement, number | undefined, string, RevealEffect>('reveal', {
    getSSRProps: () => ({}),
    created(element, { arg = 'rise', value = 0 }) {
      if (!observer) return
      element.dataset.effect = arg
      element.style.setProperty('--reveal-order', String(value))
      if (!nuxtApp.isHydrating) element.dataset.reveal = 'waiting'
    },
    mounted: element => observer?.observe(element),
    beforeUnmount: element => observer?.unobserve(element)
  })
})

function createRevealObserver() {
  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, boundingClientRect, target } of entries) {
      const element = target as HTMLElement
      const isAlreadyRead = !element.dataset.reveal && isOnScreen(boundingClientRect)

      if (isIntersecting || isAlreadyRead) {
        element.dataset.reveal = 'done'
        observer.unobserve(element)
      } else {
        element.dataset.reveal = 'waiting'
      }
    }
  }, { rootMargin: '0px 0px -10% 0px' })

  return observer
}

function isOnScreen({ top, bottom }: DOMRectReadOnly) {
  return bottom > 0 && top < window.innerHeight
}
