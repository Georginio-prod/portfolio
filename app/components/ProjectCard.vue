<script setup lang="ts">
import type { Project } from '~/composables/useProjects'

defineProps<{ project: Project }>()

const { t } = useI18n()

const card = ref<HTMLElement | null>(null)
usePointerPosition(card)
</script>

<template>
  <article ref="card" class="project-card" :style="{ '--glow': `var(--${project.accent})` }">
    <div class="project-card-copy">
      <h3><KineticText :text="project.title" /></h3>
      <p v-reveal="1">{{ project.description }}</p>
      <p v-reveal="2" class="project-card-stack">{{ project.stack.join(', ') }}</p>
      <div v-reveal="3" class="project-card-actions">
        <NuxtLink
          :to="`/projects/${project.id}`"
          class="button button-primary"
          :aria-label="`${t('projects.viewProject')} : ${project.title}`"
        >
          {{ t('projects.viewProject') }}
        </NuxtLink>
        <ProjectSiteLink :project="project" class="text-link" />
      </div>
    </div>

    <NuxtLink :to="`/projects/${project.id}`" class="project-card-visual" tabindex="-1" aria-hidden="true">
      <ProjectCover :project="project" class="project-card-cover" />
    </NuxtLink>
  </article>
</template>

<style scoped>
.project-card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 2rem;
  display: grid;
  gap: clamp(1.5rem, 3vw, 3rem);
  grid-template-columns: 0.8fr 1fr;
  height: 100%;
  isolation: isolate;
  overflow: hidden;
  padding: clamp(1.5rem, 3.2vw, 3.25rem);
  position: relative;
}

/* A light in the project's colour that follows the pointer. */
.project-card::before {
  background: radial-gradient(circle, color-mix(in srgb, var(--glow) 42%, transparent), transparent 65%);
  content: '';
  height: 46rem;
  left: calc(72% + var(--pointer-x, 0) * 34%);
  opacity: 0.75;
  position: absolute;
  top: calc(50% + var(--pointer-y, 0) * 40%);
  transform: translate(-50%, -50%);
  transition: left 900ms var(--ease-out), top 900ms var(--ease-out);
  width: 46rem;
  z-index: -1;
}

.project-card-copy {
  align-self: center;
}

.project-card h3 {
  font-size: clamp(1.75rem, 3.1vw, 2.875rem);
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1.1;
}

.project-card p {
  font-size: 1.0625rem;
  margin-top: 1.125rem;
}

.project-card .project-card-stack {
  color: var(--text-muted);
  font-size: 0.9375rem;
}

.project-card-actions {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.5rem;
  margin-top: 1.75rem;
}

.project-card-visual {
  align-self: center;
  display: block;
  perspective: 70rem;
}

.project-card-cover {
  aspect-ratio: 16 / 10.5;
  border-radius: 1rem;
  box-shadow: 0 2.5rem 5rem -2rem rgb(2 12 18 / 0.7);
  transform: rotateX(calc(var(--pointer-y, 0) * -6deg)) rotateY(calc(var(--pointer-x, 0) * 9deg - 4deg)) scale(var(--zoom, 0.97));
  transition: transform 800ms var(--ease-out);
}

.project-card:hover .project-card-cover {
  --zoom: 1.02;
}

@media (max-width: 56rem) {
  .project-card {
    border-radius: 1.5rem;
    grid-template-columns: 1fr;
    padding: 1.25rem;
  }

  .project-card-visual {
    order: -1;
  }

  .project-card-cover {
    transform: none;
  }
}
</style>
