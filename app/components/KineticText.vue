<script setup lang="ts">
// Text whose words, or letters, rise one after the other: when it is scrolled
// to, or right away with `immediate`, for titles on screen from the start.
const props = withDefaults(
  defineProps<{
    text: string
    by?: 'word' | 'letter'
    immediate?: boolean
  }>(),
  { by: 'word', immediate: false }
)

const pieces = computed(() => props.by === 'letter' ? [...props.text] : props.text.split(' '))
const separator = computed(() => props.by === 'letter' ? '' : ' ')
</script>

<template>
  <span v-reveal:pieces :class="{ 'is-immediate': immediate }">
    <template v-for="(piece, index) in pieces" :key="index">
      <span class="kinetic-mask"><span class="kinetic-piece" :style="{ '--piece': index }">{{ piece }}</span></span>{{ separator }}
    </template>
  </span>
</template>

<style scoped>
/* The padding keeps accents, descenders and tightly set letters inside the mask. */
.kinetic-mask {
  display: inline-block;
  margin: -0.2em -0.12em;
  overflow: hidden;
  padding: 0.2em 0.12em;
  vertical-align: top;
}

.kinetic-piece {
  --piece-delay: calc(var(--kinetic-delay, 0ms) + var(--piece) * 55ms);

  display: inline-block;
  transform-origin: 0 100%;
}

.is-immediate .kinetic-piece {
  animation: piece-rise 1100ms var(--piece-delay) var(--ease-out) both;
}

[data-reveal='waiting']:not(.is-immediate) .kinetic-piece {
  transform: translateY(130%) rotate(8deg);
}

[data-reveal='done']:not(.is-immediate) .kinetic-piece {
  transition: transform 1100ms var(--piece-delay) var(--ease-out);
}

@keyframes piece-rise {
  from { transform: translateY(130%) rotate(8deg); }
}
</style>
