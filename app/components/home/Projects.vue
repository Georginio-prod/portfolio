<script setup lang="ts">
const { t } = useI18n()
const { projects } = useProjects()

const featured = computed(() => projects.value.filter(project => project.group === 'featured'))
const tileGroups = computed(() => [
  { heading: t('projects.productsHeading'), projects: projects.value.filter(project => project.group === 'product') },
  { heading: t('projects.learningHeading'), projects: projects.value.filter(project => project.group === 'learning') }
])

// The cards pin one over the other; each one steps back while the next covers it.
const slots = useTemplateRef<HTMLElement[]>('slots')

useScrollFrame(() => {
  const boxes = (slots.value ?? []).map(slot => ({ slot, box: slot.getBoundingClientRect() }))
  boxes.forEach(({ slot, box }, index) => {
    const next = boxes[index + 1]
    const covered = next && isMotionAllowed() ? clamp(1 - (next.box.top - box.top) / box.height) : 0
    slot.style.setProperty('--covered', covered.toFixed(4))
  })
})

// The keyboard can reach a card hidden under the next ones: go back to where that card shows.
function uncover(event: FocusEvent, index: number) {
  const slot = slots.value?.[index]
  if (!slot || !(event.target as HTMLElement).matches(':focus-visible') || !isCovered(index)) return

  const stackTop = slot.parentElement!.getBoundingClientRect().top + window.scrollY
  const previousHeights = slots.value!
    .slice(0, index)
    .reduce((total, previous) => total + previous.offsetHeight + cardGap(), 0)
  window.scrollTo({ top: stackTop + previousHeights - parseFloat(getComputedStyle(slot).top) })
}

function isCovered(index: number) {
  const slot = slots.value?.[index]
  const next = slots.value?.[index + 1]
  return Boolean(slot && next && next.getBoundingClientRect().top < slot.getBoundingClientRect().bottom)
}

const cardGap = () => parseFloat(getComputedStyle(slots.value![1]!).marginTop)
</script>

<template>
  <section id="projects" class="projects">
    <div class="page-width">
      <h2 class="section-title"><KineticText :text="t('projects.heading')" /></h2>
      <p v-reveal="2" class="projects-subtitle">{{ t('projects.subtitle') }}</p>

      <ul class="project-stack">
        <li
          v-for="(project, index) in featured"
          :key="project.id"
          ref="slots"
          class="project-slot"
          :style="{ '--slot': index }"
          @focusin="uncover($event, index)"
        >
          <ProjectCard :project="project" class="project-slot-card" />
        </li>
      </ul>

      <div v-for="group in tileGroups" :key="group.heading" class="project-group">
        <h3 class="subsection-title"><KineticText :text="group.heading" /></h3>
        <ul class="project-tiles">
          <li v-for="(project, index) in group.projects" :key="project.id" v-reveal="index">
            <ProjectTile :project="project" />
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects {
  padding-block: clamp(5rem, 10vw, 9rem);
}

.projects-subtitle {
  color: var(--text-muted);
  font-size: 1.125rem;
  margin-top: 1.25rem;
  max-width: 36rem;
}

.project-stack {
  margin-top: clamp(2.5rem, 5vw, 4.5rem);
}

.project-slot {
  display: grid;
  min-height: clamp(30rem, 74svh, 42rem);
  position: sticky;
  top: calc(var(--header-height) + var(--slot) * 0.75rem);
}

.project-slot + .project-slot {
  margin-top: 5rem;
}

.project-slot-card {
  filter: brightness(calc(1 - var(--covered, 0) * 0.45));
  transform: scale(calc(1 - var(--covered, 0) * 0.07));
  transform-origin: 50% 0;
}

.project-group {
  margin-top: clamp(4.5rem, 8vw, 7rem);
}

.project-tiles {
  display: grid;
  gap: 2.5rem clamp(1.25rem, 2.5vw, 2rem);
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16.5rem), 1fr));
  margin-top: 1.75rem;
}

/* On small or short windows a pinned card could be taller than the window. */
@media (max-width: 56rem), (max-height: 38rem) {
  .project-slot {
    min-height: 0;
    position: static;
  }

  .project-slot + .project-slot {
    margin-top: 1.5rem;
  }

  .project-slot-card {
    filter: none;
    transform: none;
  }
}
</style>
