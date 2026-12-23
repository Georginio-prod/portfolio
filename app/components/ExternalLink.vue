<script setup lang="ts">
defineProps<{ href: string }>()

const { t } = useI18n()
</script>

<template>
  <a :href="href" target="_blank" rel="noopener noreferrer">
    <slot />
    <span class="sr-only">({{ t('links.newTab') }})</span>
  </a>
</template>
