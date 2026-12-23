<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <div class="marquee">
    <!-- The list is doubled so the loop has no visible end. -->
    <ul
      v-for="copy in 2"
      :key="copy"
      class="marquee-track"
      :aria-label="t('tools.label')"
      :aria-hidden="copy > 1"
    >
      <li v-for="tool in tools" :key="tool.name" class="tool">
        <img :src="tool.logo" alt="" width="48" height="48" :class="{ 'is-monochrome': tool.isMonochrome }">
        <span>{{ tool.name }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.marquee {
  border-block: 1px solid var(--line);
  display: flex;
  mask-image: linear-gradient(90deg, transparent, black 8%, black 92%, transparent);
  overflow: hidden;
}

.marquee-track {
  animation: slide 50s linear infinite;
  display: flex;
  flex: none;
  justify-content: space-around;
  min-width: 100%;
}

/* The band stops under the pointer, to leave time to read the name. */
.marquee:hover .marquee-track {
  animation-play-state: paused;
}

.tool {
  display: grid;
  justify-items: center;
  padding: 2.5rem clamp(1.25rem, 2.2vw, 2rem);
  position: relative;
}

/* Logos are grey until the pointer brings out their own colours. */
.tool img {
  --own-colors: grayscale(0) brightness(1);

  filter: grayscale(1) brightness(var(--grey-brightness, 0.75));
  height: 3rem;
  object-fit: contain;
  opacity: 0.7;
  transition: transform 500ms var(--ease-out), filter 350ms ease, opacity 350ms ease;
  width: 3rem;
}

/* Dark blues would sink into the dark page once grey. */
html.dark .tool img {
  --grey-brightness: 1.5;
}

html.dark .tool .is-monochrome {
  --own-colors: invert(1);

  filter: invert(1);
}

.tool span {
  bottom: 0.75rem;
  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1.2;
  opacity: 0;
  position: absolute;
  transform: translateY(0.5rem);
  transition: opacity 250ms ease, transform 500ms var(--ease-out);
  white-space: nowrap;
}

.tool:hover img {
  filter: var(--own-colors);
  opacity: 1;
  transform: translateY(-0.625rem) scale(1.15);
}

.tool:hover span {
  opacity: 1;
  transform: none;
}

@keyframes slide {
  to { transform: translateX(-100%); }
}

/* Without a pointer nothing can be hovered: names and colours are always shown. */
@media (hover: none) {
  .tool {
    gap: 0.75rem;
    padding-block: 1.75rem;
  }

  .tool img,
  html.dark .tool img {
    filter: var(--own-colors);
    height: 2.5rem;
    opacity: 1;
    width: 2.5rem;
  }

  .tool span {
    font-size: 0.8125rem;
    opacity: 1;
    position: static;
    transform: none;
  }
}

/* A band that doesn't move shows every logo at once, on several lines, with its name. */
html.is-paused .marquee {
  mask-image: none;
}

html.is-paused .marquee-track {
  flex: 1;
  flex-wrap: wrap;
  justify-content: center;
}

html.is-paused .marquee-track + .marquee-track {
  display: none;
}

html.is-paused .tool span {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .marquee {
    mask-image: none;
  }

  .marquee-track {
    flex: 1;
    flex-wrap: wrap;
    justify-content: center;
  }

  .marquee-track + .marquee-track {
    display: none;
  }

  .tool span {
    opacity: 1;
    transform: none;
  }
}
</style>
