<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const { t, locale } = useI18n()

const isMissing = computed(() => props.error.statusCode === 404)
const title = computed(() => isMissing.value ? t('error.missingTitle') : t('error.failureTitle'))

useHead({ title, htmlAttrs: { lang: locale } })

const goHome = () => clearError({ redirect: '/' })
</script>

<template>
  <main class="page-width error-page">
    <h1 class="section-title">{{ title }}</h1>
    <p>{{ isMissing ? t('error.missingText') : t('error.failureText') }}</p>
    <button type="button" class="button button-primary" @click="goHome">{{ t('error.home') }}</button>
  </main>
</template>

<style scoped>
.error-page {
  align-content: center;
  display: grid;
  gap: 1.25rem;
  justify-items: start;
  min-height: 100svh;
}
</style>
