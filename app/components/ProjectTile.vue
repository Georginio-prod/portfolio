<script setup lang="ts">
import type { Project } from '~/composables/useProjects'

defineProps<{ project: Project }>()
</script>

<template>
  <NuxtLink :to="`/projects/${project.id}`" class="project-tile" :style="{ '--glow': `var(--${project.accent})` }">
    <span class="project-tile-frame">
      <ProjectCover :project="project" class="project-tile-cover" />
    </span>
    <strong>{{ project.title }}</strong>
    <span class="project-tile-description">{{ project.description }}</span>
  </NuxtLink>
</template>

<style scoped>
.project-tile {
  display: block;
}

.project-tile-frame {
  border-radius: 1rem;
  box-shadow: 0 0 0 1px var(--line);
  display: block;
  overflow: hidden;
  transition: box-shadow 500ms ease, transform 700ms var(--ease-out);
}

.project-tile-cover {
  aspect-ratio: 16 / 10;
  transition: transform 1000ms var(--ease-out);
}

.project-tile:hover .project-tile-frame {
  box-shadow: 0 0 0 2px var(--glow), 0 1.5rem 3.5rem -1rem color-mix(in srgb, var(--glow) 55%, transparent);
  transform: translateY(-0.5rem);
}

.project-tile:hover .project-tile-cover {
  transform: scale(1.07);
}

.project-tile strong {
  display: block;
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.35;
  margin-top: 1.125rem;
}

.project-tile-description {
  color: var(--text-muted);
  display: block;
  font-size: 0.9375rem;
  margin-top: 0.375rem;
}
</style>
