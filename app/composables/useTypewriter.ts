const START_DELAY = 1200
const CHARACTER_DELAY = 34
const LINE_DELAY = 170
const COMMAND_DELAY = 650
const READING_PAUSE = 4500

/** Indentation, and what a command prints: they appear at once instead of being typed. */
const INSTANT_TEXT = /^(?: +|✓[^\n]*)/u

/**
 * Types texts one after the other, in a loop. The first one shows in full on the
 * server and for visitors who ask for reduced motion.
 */
export function useTypewriter(texts: string[]) {
  const textIndex = ref(0)
  const typedLength = ref(texts[0]?.length ?? 0)
  let timer: ReturnType<typeof setTimeout> | undefined

  function typeNext() {
    const text = texts[textIndex.value]!
    const remaining = text.slice(typedLength.value)

    if (!remaining) {
      timer = setTimeout(startNextText, READING_PAUSE)
      return
    }

    const typed = remaining.match(INSTANT_TEXT)?.[0] ?? remaining[0]!
    typedLength.value += typed.length
    timer = setTimeout(typeNext, delayAfter(typed, remaining.slice(typed.length)))
  }

  function startNextText() {
    textIndex.value = (textIndex.value + 1) % texts.length
    typedLength.value = 0
    typeNext()
  }

  onMounted(() => {
    if (!isMotionAllowed()) return
    typedLength.value = 0
    timer = setTimeout(typeNext, START_DELAY)
  })

  onBeforeUnmount(() => clearTimeout(timer))

  return { textIndex, typedLength }
}

function delayAfter(typed: string, next: string) {
  if (typed !== '\n') return CHARACTER_DELAY
  return next.startsWith('✓') ? COMMAND_DELAY : LINE_DELAY
}
