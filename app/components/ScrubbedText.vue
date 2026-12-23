<script setup lang="ts">
// A paragraph whose words light up as the reader scrolls through it. The words
// still to come use a colour that stays readable, never transparency.
const props = defineProps<{ text: string }>()

const words = computed(() => props.text.split(' '))

const paragraph = ref<HTMLElement | null>(null)
useScrollProgress(paragraph, { start: 0.85, end: 0.6 })
</script>

<template>
  <p ref="paragraph" :style="{ '--word-count': words.length }">
    <template v-for="(word, index) in words" :key="index"><span :style="{ '--word': index }">{{ word }}</span>{{ ' ' }}</template>
  </p>
</template>

<style scoped>
span {
  --light: clamp(0, var(--progress, 1) * var(--word-count) - var(--word), 1);

  color: color-mix(in srgb, var(--text) calc(var(--light) * 100%), var(--text-dim));
}
</style>
