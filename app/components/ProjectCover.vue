<script setup lang="ts">
import type { Project } from '~/composables/useProjects'

const props = defineProps<{ project: Project }>()

const { t } = useI18n()
const { hasFailed, markFailed } = useFailedImages()

const source = computed(() => props.project.coverSources.find(candidate => !hasFailed(candidate)))
</script>

<template>
  <div class="project-cover" :style="{ viewTransitionName: `cover-${project.id}` }">
    <img
      v-if="source"
      :key="source"
      :src="source"
      :alt="t('projects.coverAlt', { title: project.title })"
      loading="lazy"
      decoding="async"
      @error="markFailed(source)"
    >
    <UIcon v-else :name="project.icon" class="size-12" />
  </div>
</template>

<style scoped>
.project-cover {
  align-items: center;
  background: var(--surface-raised);
  color: var(--accent);
  display: flex;
  justify-content: center;
  overflow: hidden;
}

.project-cover img {
  height: 100%;
  object-fit: cover;
  object-position: left top;
  width: 100%;
}
</style>
