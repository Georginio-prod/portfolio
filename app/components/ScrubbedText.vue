<script setup lang="ts">
// A paragraph whose words light up as the reader scrolls through it.
const props = defineProps<{ text: string }>()

const words = computed(() => props.text.split(' '))

const paragraph = ref<HTMLElement | null>(null)
useScrollProgress(paragraph, { start: 0.85, end: 0.6 })
</script>

<template>
  <p ref="paragraph" class="scrubbed-text" :style="{ '--word-count': words.length }">
    <template v-for="(word, index) in words" :key="index"><span :style="{ '--word': index }">{{ word }}</span>{{ ' ' }}</template>
  </p>
</template>

<style scoped>
.scrubbed-text span {
  opacity: clamp(0.18, var(--progress, 1) * var(--word-count) - var(--word), 1);
}
</style>
