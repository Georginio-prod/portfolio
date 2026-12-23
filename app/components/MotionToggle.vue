<script setup lang="ts">
const { t } = useI18n()
const { isPaused, toggle } = useMotionPause()

const label = computed(() => isPaused.value ? t('motion.resume') : t('motion.pause'))
</script>

<template>
  <button type="button" class="motion-toggle" :aria-label="label" :title="label" @click="toggle">
    <UIcon :name="isPaused ? 'i-lucide-play' : 'i-lucide-pause'" class="size-5" />
  </button>
</template>

<style scoped>
.motion-toggle {
  align-items: center;
  background: var(--surface);
  border: 1px solid var(--text-muted);
  border-radius: 50%;
  bottom: 1rem;
  cursor: pointer;
  display: flex;
  height: 2.75rem;
  justify-content: center;
  left: 1rem;
  position: fixed;
  width: 2.75rem;
  z-index: 40;
}

.motion-toggle:hover {
  background: var(--surface-raised);
}

/* Nothing moves for these visitors: there is nothing to pause. */
@media (prefers-reduced-motion: reduce) {
  .motion-toggle {
    display: none;
  }
}
</style>
