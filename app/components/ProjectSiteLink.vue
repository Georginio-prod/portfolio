<script setup lang="ts">
import type { Project } from '~/composables/useProjects'

defineProps<{ project: Project }>()

const { t } = useI18n()
</script>

<template>
  <ExternalLink v-if="project.url" :href="project.url">
    {{ t('projects.visit', { host: project.host }) }}
    <UIcon name="i-lucide-external-link" class="size-4" />
  </ExternalLink>
</template>
