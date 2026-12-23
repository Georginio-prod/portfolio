<script setup lang="ts">
const { t, tm, rt } = useI18n()

const jobs = computed(() =>
  (tm('experience.items') as any[]).map(item => ({
    period: rt(item.period),
    title: rt(item.role),
    place: `${rt(item.company)}, ${rt(item.place)}`,
    points: (item.points as any[]).map(point => rt(point))
  }))
)
const studies = computed(() =>
  (tm('education.items') as any[]).map(item => ({
    period: rt(item.period),
    title: rt(item.title),
    place: rt(item.school),
    points: [rt(item.detail)]
  }))
)
const chapters = computed(() => [
  { id: 'jobs', heading: t('experience.heading'), entries: jobs.value },
  { id: 'studies', heading: t('education.heading'), entries: studies.value }
])

const timeline = ref<HTMLElement | null>(null)
useScrollProgress(timeline, { start: 0.7, end: 0.7 })
</script>

<template>
  <section id="experience" class="experience">
    <div ref="timeline" class="page-width timeline">
      <div v-for="chapter in chapters" :key="chapter.id" class="chapter">
        <h2 class="section-title"><KineticText :text="chapter.heading" /></h2>
        <ol>
          <li v-for="entry in chapter.entries" :key="entry.title + entry.period" v-reveal class="timeline-entry">
            <p class="timeline-period">{{ entry.period }}</p>
            <h3 class="subsection-title">{{ entry.title }}</h3>
            <p class="timeline-place">{{ entry.place }}</p>
            <ul>
              <li v-for="point in entry.points" :key="point">{{ point }}</li>
            </ul>
          </li>
        </ol>
      </div>
      <div class="timeline-line" aria-hidden="true" />
    </div>
  </section>
</template>

<style scoped>
.experience {
  padding-block: clamp(5rem, 10vw, 9rem);
}

.timeline {
  position: relative;
}

.chapter {
  display: grid;
  gap: 2.5rem clamp(4rem, 9vw, 9rem);
  grid-template-columns: 0.8fr 1fr;
}

.chapter + .chapter {
  margin-top: 6rem;
}

.chapter h2 {
  align-self: start;
  font-size: clamp(1.75rem, 3.2vw, 2.875rem);
  position: sticky;
  top: calc(var(--header-height) + 2rem);
}

.timeline-entry + .timeline-entry {
  margin-top: 3.25rem;
}

.timeline-period {
  color: var(--accent);
  font-weight: 600;
}

.timeline-entry h3 {
  margin-top: 0.25rem;
}

.timeline-place {
  color: var(--text-muted);
}

.timeline-entry ul {
  margin-top: 0.75rem;
}

/* The line between the headings and the entries grows as the visitor scrolls. */
.timeline-line {
  background: var(--line);
  inset-block: 0.5rem;
  left: calc(var(--page-gutter) + (100% - 2 * var(--page-gutter) - clamp(4rem, 9vw, 9rem)) * 0.444 + clamp(2rem, 4.5vw, 4.5rem));
  position: absolute;
  width: 2px;
}

.timeline-line::before {
  background: linear-gradient(var(--sun), var(--azure), var(--aqua));
  content: '';
  inset: 0;
  position: absolute;
  transform: scaleY(var(--progress, 1));
  transform-origin: top;
}

.timeline-line::after {
  background: var(--aqua);
  border-radius: 50%;
  box-shadow: 0 0 0 0.375rem color-mix(in srgb, var(--aqua) 25%, transparent), 0 0 2rem var(--aqua);
  content: '';
  height: 0.875rem;
  left: 50%;
  position: absolute;
  top: calc(var(--progress, 1) * 100%);
  transform: translate(-50%, -50%);
  width: 0.875rem;
}

@media (max-width: 56rem) {
  .chapter {
    grid-template-columns: 1fr;
    padding-left: 1.75rem;
  }

  .chapter h2 {
    position: static;
  }

  .timeline-line {
    left: calc(var(--page-gutter) + 0.25rem);
  }
}
</style>
