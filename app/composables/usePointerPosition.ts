import type { Ref } from 'vue'

/**
 * Writes the pointer position over an element in its `--pointer-x` and
 * `--pointer-y` CSS variables, from -1 (left, top) to 1 (right, bottom).
 * Both go back to 0, the centre, when the pointer leaves.
 */
export function usePointerPosition(target: Ref<HTMLElement | null>) {
  function place(x: number, y: number) {
    target.value?.style.setProperty('--pointer-x', x.toFixed(3))
    target.value?.style.setProperty('--pointer-y', y.toFixed(3))
  }

  function follow(event: PointerEvent) {
    if (event.pointerType === 'touch' || !target.value) return
    const { left, top, width, height } = target.value.getBoundingClientRect()
    place((event.clientX - left) / width * 2 - 1, (event.clientY - top) / height * 2 - 1)
  }

  const center = () => place(0, 0)

  onMounted(() => {
    if (!isMotionAllowed()) return
    target.value?.addEventListener('pointermove', follow)
    target.value?.addEventListener('pointerleave', center)
  })
}
