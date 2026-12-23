<script setup lang="ts">
const { t } = useI18n()

const resumes = computed(() => [
  { label: t('hero.cvFrench'), fileName: 'CV_Komla_Etonam_Georges_EKLOU_FR.pdf' },
  { label: t('hero.cvEnglish'), fileName: 'CV_Komla_Etonam_Georges_EKLOU_EN.pdf' }
])

const menu = ref<HTMLDetailsElement | null>(null)

function close() {
  if (menu.value) menu.value.open = false
}

function leave() {
  if (!menu.value?.open) return
  close()
  menu.value.querySelector('summary')?.focus()
}

function closeWhenLeft(event: FocusEvent) {
  if (!menu.value?.contains(event.relatedTarget as Node | null)) close()
}
</script>

<template>
  <details ref="menu" class="cv-menu" @keydown.esc="leave" @focusout="closeWhenLeft">
    <summary class="button button-outline">
      {{ t('hero.ctaCv') }}
      <UIcon name="i-lucide-chevron-down" class="cv-menu-chevron size-5" />
    </summary>
    <div class="cv-menu-list">
      <a v-for="resume in resumes" :key="resume.fileName" :href="`/cv/${resume.fileName}`" :download="resume.fileName">
        {{ resume.label }}
        <UIcon name="i-lucide-download" class="size-5" />
      </a>
    </div>
  </details>
</template>

<style scoped>
.cv-menu {
  position: relative;
}

.cv-menu summary {
  list-style: none;
}

.cv-menu summary::-webkit-details-marker {
  display: none;
}

.cv-menu-chevron {
  transition: transform 160ms ease;
}

.cv-menu[open] .cv-menu-chevron {
  transform: rotate(180deg);
}

.cv-menu-list {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 1.25rem;
  left: 0;
  margin-top: 0.375rem;
  min-width: 100%;
  overflow: hidden;
  position: absolute;
  top: 100%;
  z-index: 10;
}

.cv-menu-list a {
  align-items: center;
  display: flex;
  font-weight: 550;
  gap: 1.5rem;
  justify-content: space-between;
  min-height: 3rem;
  padding: 0 1.125rem;
  white-space: nowrap;
}

.cv-menu-list a:hover {
  background: var(--surface-raised);
}
</style>
