<script setup lang="ts">
const { t, locale } = useI18n()

// Title, description and language follow the active locale. Pages may override them.
useHead({
  title: () => t('seo.title'),
  htmlAttrs: { lang: locale },
  meta: [
    { name: 'description', content: () => t('seo.description') },
    { property: 'og:title', content: () => t('seo.title') },
    { property: 'og:description', content: () => t('seo.description') }
  ]
})
</script>

<template>
  <UApp>
    <!-- Tells screen readers that the page has changed. -->
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
