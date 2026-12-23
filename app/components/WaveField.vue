<script setup lang="ts">
// A sea of lines: they roll on their own and swell under the pointer.
const LINE_COUNT = 30
const POINT_GAP = 14
const MAX_PIXEL_RATIO = 1.5
const INTRO_SECONDS = 2.2
const POINTER_RADIUS = 170
const POINTER_SWELL = 80
const POINTER_EASING = 0.07

const canvas = ref<HTMLCanvasElement | null>(null)
const colorMode = useColorMode()
const { isPaused } = useMotionPause()

const pointer = { x: 0, y: 0, strength: 0 }
const pointerGoal = { x: 0, y: 0, strength: 0 }
let context: CanvasRenderingContext2D | null = null
let strokeStyle: CanvasGradient | string = ''
let width = 0
let height = 0
let frame = 0
let startTime = 0

function resize() {
  if (!canvas.value || !context) return
  const ratio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO)
  width = canvas.value.clientWidth
  height = canvas.value.clientHeight
  canvas.value.width = width * ratio
  canvas.value.height = height * ratio
  context.setTransform(ratio, 0, 0, ratio, 0, 0)
  strokeStyle = createStroke(context, canvas.value)
}

function createStroke(target: CanvasRenderingContext2D, element: HTMLCanvasElement) {
  const styles = getComputedStyle(element)
  const gradient = target.createLinearGradient(0, 0, width, 0)
  const colors = ['--aqua', '--azure', '--sun']
  colors.forEach((name, index) =>
    gradient.addColorStop(index / (colors.length - 1), styles.getPropertyValue(name).trim())
  )
  return gradient
}

/** Height of a line at `x`. `depth` goes from 0 at the horizon to 1 at the bottom. */
function waterLevel(x: number, line: number, depth: number, seconds: number, intro: number) {
  const base = height * (0.12 + 0.88 * depth ** 1.5)
  const amplitude = (5 + 36 * depth) * intro
  const swell = Math.sin(x * 0.0042 * (1.7 - depth) + seconds * 0.55 + line * 0.34) * 0.65
  const ripple = Math.sin(x * 0.0115 - seconds * 0.85 + line * 0.6) * 0.3
  const distance = (x - pointer.x) ** 2 + (base - pointer.y) ** 2
  const lift = Math.exp(-distance / (2 * POINTER_RADIUS ** 2)) * POINTER_SWELL * pointer.strength
  return base + (swell + ripple) * amplitude - lift
}

function draw(seconds: number, intro: number) {
  if (!context) return
  context.clearRect(0, 0, width, height)
  context.strokeStyle = strokeStyle

  for (let line = 0; line < LINE_COUNT; line++) {
    const depth = line / (LINE_COUNT - 1)
    context.globalAlpha = (0.12 + 0.5 * depth) * intro
    context.lineWidth = 0.8 + depth
    context.beginPath()
    for (let x = -POINT_GAP; x <= width + POINT_GAP; x += POINT_GAP) {
      context.lineTo(x, waterLevel(x, line, depth, seconds, intro))
    }
    context.stroke()
  }
}

function easePointer() {
  pointer.x += (pointerGoal.x - pointer.x) * POINTER_EASING
  pointer.y += (pointerGoal.y - pointer.y) * POINTER_EASING
  pointer.strength += (pointerGoal.strength - pointer.strength) * POINTER_EASING
}

function animate(now: number) {
  startTime ||= now
  const seconds = (now - startTime) / 1000
  easePointer()
  draw(seconds, 1 - (1 - clamp(seconds / INTRO_SECONDS)) ** 3)
  frame = requestAnimationFrame(animate)
}

function play() {
  if (!frame) frame = requestAnimationFrame(animate)
}

function pause() {
  cancelAnimationFrame(frame)
  frame = 0
}

function followPointer(event: PointerEvent) {
  if (!canvas.value) return
  const { left, top } = canvas.value.getBoundingClientRect()
  Object.assign(pointerGoal, { x: event.clientX - left, y: event.clientY - top, strength: 1 })
}

function drawStill() {
  resize()
  draw(0, 1)
}

let stopWatching = () => {}

function start() {
  if (isMotionAllowed()) startMoving()
  else stayStill()
}

function stop() {
  pause()
  stopWatching()
}

function stayStill() {
  drawStill()
  window.addEventListener('resize', drawStill)
  stopWatching = () => window.removeEventListener('resize', drawStill)
}

function startMoving() {
  if (!canvas.value) return
  resize()
  // The waves only run while they can be seen.
  const visibility = new IntersectionObserver(([entry]) => entry?.isIntersecting ? play() : pause())
  visibility.observe(canvas.value)
  window.addEventListener('resize', resize)
  window.addEventListener('pointermove', followPointer, { passive: true })
  stopWatching = () => {
    visibility.disconnect()
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointermove', followPointer)
  }
}

onMounted(() => {
  context = canvas.value?.getContext('2d') ?? null
  start()
})

watch(isPaused, () => {
  stop()
  start()
})

// The palette changes with the theme, once its class is on the page.
watch(() => colorMode.value, async () => {
  await nextTick()
  if (isMotionAllowed()) resize()
  else drawStill()
})

onBeforeUnmount(stop)
</script>

<template>
  <canvas ref="canvas" class="wave-field" aria-hidden="true" />
</template>

<style scoped>
.wave-field {
  display: block;
  pointer-events: none;
  width: 100%;
}
</style>
