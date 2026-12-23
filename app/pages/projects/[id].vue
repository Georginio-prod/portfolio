<script setup lang="ts">
const route = useRoute()
const { t } = useI18n()
const { projects } = useProjects()
const { hasFailed, markFailed } = useFailedImages()

const index = computed(() => projects.value.findIndex(({ id }) => id === route.params.id))

// A missing id is a real 404, not an empty page.
if (index.value === -1) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

const project = computed(() => projects.value[index.value]!)

/** The project `step` places further in the list, wrapping around at both ends. */
function neighbour(step: number) {
  const count = projects.value.length
  return projects.value[(index.value + step + count) % count]!
}
const previous = computed(() => neighbour(-1))
const next = computed(() => neighbour(1))

const previews = computed(() => project.value.previews.filter(({ source }) => !hasFailed(source)))

const cover = ref<HTMLElement | null>(null)
useScrollProgress(cover, { start: 1, end: 0.9 })

const pageTitle = computed(() => `${project.value.title} — Komla Etonam Georges EKLOU`)

useHead(() => ({
  title: pageTitle.value,
  meta: [
    { name: 'description', content: project.value.description },
    { property: 'og:title', content: pageTitle.value },
    { property: 'og:description', content: project.value.description },
    { property: 'og:type', content: 'website' }
  ],
  link: [{ rel: 'canonical', href: `https://georginio.w3frame.com/projects/${project.value.id}` }]
}))
</script>

<template>
  <article class="case" :style="{ '--glow': `var(--${project.accent})` }">
    <div class="case-glow" aria-hidden="true" />

    <div class="page-width">
      <header class="case-header">
        <NuxtLink to="/#projects" class="text-link">
          <UIcon name="i-lucide-arrow-left" class="size-4" />
          {{ t('projects.backToProjects') }}
        </NuxtLink>
        <h1><KineticText :text="project.title" immediate /></h1>
        <div class="case-intro">
          <p class="enter">{{ project.description }}</p>
          <a
            v-if="project.url"
            :href="project.url"
            target="_blank"
            rel="noopener noreferrer"
            class="button button-primary enter"
          >
            {{ t('projects.visit', { host: project.host }) }}
            <UIcon name="i-lucide-external-link" class="size-4" />
          </a>
        </div>
      </header>

      <div ref="cover" class="case-cover">
        <ProjectCover :project="project" class="case-cover-image" />
      </div>

      <div class="case-body">
        <dl v-reveal class="case-facts">
          <div v-if="project.status">
            <dt>{{ t('projects.statusLabel') }}</dt>
            <dd>{{ project.status }}</dd>
          </div>
          <div>
            <dt>{{ t('projects.stackLabel') }}</dt>
            <dd>{{ project.stack.join(', ') }}</dd>
          </div>
        </dl>

        <section class="case-context">
          <h2 class="subsection-title"><KineticText :text="t('projects.background')" /></h2>
          <ScrubbedText :text="project.background" class="case-story" />
          <p v-if="project.note" v-reveal class="case-note">{{ project.note }}</p>
        </section>
      </div>

      <section v-if="previews.length" class="case-previews">
        <h2 class="subsection-title"><KineticText :text="t('projects.previews')" /></h2>
        <div class="case-preview-grid">
          <div
            v-for="(preview, position) in previews"
            :key="preview.source"
            v-reveal:curtain="position % 2"
            class="case-preview"
            :class="{ 'is-mobile': preview.isMobile }"
          >
            <img
              :src="preview.source"
              :alt="t('projects.previewAlt', { title: project.title, number: position + 1 })"
              loading="lazy"
              decoding="async"
              @error="markFailed(preview.source)"
            >
          </div>
        </div>
      </section>

      <nav class="case-pagination" :aria-label="t('projects.projectNavigation')">
        <NuxtLink :to="`/projects/${previous.id}`" :style="{ '--glow': `var(--${previous.accent})` }">
          <span>{{ t('projects.prev') }}</span>
          <strong>{{ previous.title }}</strong>
        </NuxtLink>
        <NuxtLink :to="`/projects/${next.id}`" :style="{ '--glow': `var(--${next.accent})` }">
          <span>{{ t('projects.next') }}</span>
          <strong>{{ next.title }}</strong>
        </NuxtLink>
      </nav>

      <div class="case-contact">
        <p><KineticText :text="t('projects.ctaHeading')" /></p>
        <NuxtLink to="/#contact" class="button button-outline">{{ t('projects.ctaButton') }}</NuxtLink>
      </div>
    </div>
  </article>
</template>

<style scoped>
.case {
  isolation: isolate;
  overflow: clip;
  position: relative;
}

.case-glow {
  animation: breathe 9s ease-in-out infinite alternate;
  background: radial-gradient(circle, color-mix(in srgb, var(--glow) 48%, transparent), transparent 65%);
  height: 70rem;
  position: absolute;
  right: -20rem;
  top: -22rem;
  width: 70rem;
  z-index: -1;
}

@keyframes breathe {
  to { transform: translate(-14rem, 8rem) scale(1.2); }
}

.case-header {
  padding-top: 1.5rem;
}

.case-header h1 {
  font-size: clamp(2.25rem, 7.4vw, 6.75rem);
  font-weight: 600;
  letter-spacing: -0.055em;
  line-height: 1.02;
  margin-top: clamp(2.5rem, 7vw, 6rem);
}

.case-intro {
  --enter-order: 3;

  align-items: end;
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem 3rem;
  justify-content: space-between;
  margin-top: 1.75rem;
}

.case-intro p {
  font-size: clamp(1.0625rem, 1.5vw, 1.25rem);
  max-width: 42rem;
}

/* The cover opens up to its full width as it scrolls into view. */
.case-cover {
  margin-top: clamp(2.5rem, 5vw, 4.5rem);
}

.case-cover-image {
  aspect-ratio: 16 / 10;
  border-radius: 1.5rem;
  box-shadow: 0 4rem 8rem -3rem color-mix(in srgb, var(--glow) 55%, transparent);
  transform: scale(calc(0.9 + var(--progress, 1) * 0.1));
}

.case-body {
  display: grid;
  gap: 2.5rem clamp(2.5rem, 6vw, 6rem);
  grid-template-columns: minmax(12rem, 0.4fr) 1fr;
  padding-block: clamp(4rem, 8vw, 7rem);
}

.case-facts {
  align-self: start;
}

.case-facts > div + div {
  margin-top: 1.5rem;
}

.case-facts dt {
  color: var(--text-muted);
}

.case-facts dd {
  font-weight: 550;
}

.case-story {
  font-size: clamp(1.1875rem, 1.9vw, 1.625rem);
  letter-spacing: -0.01em;
  line-height: 1.5;
  margin-top: 1.25rem;
  max-width: 50rem;
}

.case-note {
  color: var(--text-muted);
  margin-top: 1.25rem;
}

.case-previews {
  padding-bottom: clamp(4rem, 8vw, 7rem);
}

.case-preview-grid {
  align-items: start;
  display: grid;
  gap: clamp(1rem, 2.5vw, 2rem);
  grid-auto-flow: dense;
  grid-template-columns: repeat(3, 1fr);
  margin-top: 1.75rem;
}

.case-preview {
  aspect-ratio: 16 / 10;
  background: var(--surface-raised);
  border-radius: 1.5rem;
  grid-column: span 2;
  overflow: hidden;
}

.case-preview.is-mobile {
  aspect-ratio: 8 / 15;
  grid-column: span 1;
  grid-row: span 2;
}

.case-preview img {
  height: 100%;
  object-fit: cover;
  object-position: left top;
  transition: transform 1200ms var(--ease-out);
  width: 100%;
}

.case-preview:hover img {
  transform: scale(1.05);
}

.case-pagination {
  display: grid;
  gap: 1.25rem;
  grid-template-columns: 1fr 1fr;
}

.case-pagination a {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 1.5rem;
  overflow: hidden;
  padding: clamp(1.5rem, 3.5vw, 3rem);
  position: relative;
  transition: border-color 400ms ease;
}

.case-pagination a::before {
  background: radial-gradient(circle at 50% 120%, color-mix(in srgb, var(--glow) 65%, transparent), transparent 65%);
  content: '';
  inset: 0;
  opacity: 0;
  position: absolute;
  transform: translateY(30%);
  transition: opacity 500ms ease, transform 800ms var(--ease-out);
}

.case-pagination a:hover {
  border-color: var(--glow);
}

.case-pagination a:hover::before {
  opacity: 1;
  transform: none;
}

.case-pagination a:last-child {
  text-align: right;
}

.case-pagination span {
  color: var(--text-muted);
  display: block;
  position: relative;
}

.case-pagination strong {
  display: inline-block;
  font-family: var(--font-display);
  font-size: clamp(1.0625rem, 2.4vw, 2rem);
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.2;
  margin-top: 0.375rem;
  position: relative;
  transition: transform 600ms var(--ease-out);
}

.case-pagination a:first-child:hover strong {
  transform: translateX(-0.75rem);
}

.case-pagination a:last-child:hover strong {
  transform: translateX(0.75rem);
}

.case-contact {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem 3rem;
  justify-content: space-between;
  padding-block: clamp(4rem, 8vw, 7rem);
}

.case-contact p {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 3.4vw, 2.875rem);
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1.15;
}

@media (max-width: 56rem) {
  .case-body {
    grid-template-columns: 1fr;
  }

  .case-preview-grid {
    grid-template-columns: 1fr 1fr;
  }

  .case-preview.is-mobile {
    grid-row: auto;
  }
}
</style>
