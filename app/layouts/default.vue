<script setup lang="ts">
const { t } = useI18n()
const route = useRoute()

// Project pages are long-form case studies. Their own back link and project
// pagination provide the useful navigation, so the global header is
// deliberately removed while the visitor reads.
const isProjectDetail = computed(() => route.path.startsWith('/projects/'))
</script>

<template>
  <div class="site">
    <a class="skip-link button button-primary" href="#main-content">{{ t('navigation.skip') }}</a>
    <SiteHeader v-if="!isProjectDetail" />

    <main id="main-content" class="site-main" tabindex="-1">
      <slot />
    </main>

    <footer class="site-footer">
      <p class="page-width">© {{ new Date().getFullYear() }} Komla Etonam Georges Eklou, {{ t('footer.role') }}</p>
    </footer>

    <MotionToggle />
  </div>
</template>

<style scoped>
.site {
  display: flex;
  flex-direction: column;
  min-height: 100svh;
}

.site-main {
  flex: 1;
  outline: none;
}

.skip-link {
  left: 1rem;
  position: fixed;
  top: -5rem;
  z-index: 100;
}

.skip-link:focus {
  top: 1rem;
}

.site-footer {
  border-top: 1px solid var(--line);
}

.site-footer p {
  color: var(--text-muted);
  padding-block: 1.5rem;
}
</style>
