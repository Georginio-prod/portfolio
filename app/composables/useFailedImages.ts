/** Remembers which image sources failed to load, so the view can skip them. */
export function useFailedImages() {
  const failedSources = ref<ReadonlySet<string>>(new Set())

  const hasFailed = (source: string) => failedSources.value.has(source)

  function markFailed(source: string) {
    failedSources.value = new Set([...failedSources.value, source])
  }

  return { hasFailed, markFailed }
}
