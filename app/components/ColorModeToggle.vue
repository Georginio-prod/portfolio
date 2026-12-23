<script setup lang="ts">
const { t } = useI18n()
const colorMode = useColorMode()

function toggle() {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <!-- The server doesn't know the visitor's mode: both icons are rendered and CSS shows the right one. -->
  <button type="button" class="color-mode-toggle" :aria-label="t('theme.toggle')" :title="t('theme.toggle')" @click="toggle">
    <UIcon name="i-lucide-moon" class="size-5 dark:hidden" />
    <UIcon name="i-lucide-sun" class="hidden size-5 dark:inline-block" />
  </button>
</template>

<style scoped>
.color-mode-toggle {
  align-items: center;
  cursor: pointer;
  display: flex;
  height: 2.75rem;
  justify-content: center;
  transition: transform 700ms var(--ease-out);
  width: 2.75rem;
}

.color-mode-toggle:hover {
  transform: rotate(-35deg);
}
</style>
