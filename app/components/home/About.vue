<script setup lang="ts">
const { t, tm, rt } = useI18n()

const story = computed(() => [
  t('about.p1', { degree: t('about.p1Degree') }),
  t('about.p2', { devops: t('about.p2Devops') })
].join(' '))

const qualities = computed(() => (tm('about.softSkills') as any[]).map(skill => rt(skill)))
const interests = computed(() => (tm('interests.items') as any[]).map(item => rt(item)))

const facts = computed(() => [
  { label: t('about.locationLabel'), value: t('about.location') },
  { label: t('about.languagesLabel'), value: t('about.languages') },
  { label: t('about.softSkillsLabel'), value: qualities.value.join(', ') },
  { label: t('interests.title'), value: interests.value.join(', ') }
])
</script>

<template>
  <section id="about" class="about">
    <div class="page-width">
      <h2 class="section-title"><KineticText :text="t('about.heading')" /></h2>
      <ScrubbedText :text="story" class="about-story" />

      <dl class="about-facts">
        <div v-for="(fact, index) in facts" :key="fact.label" v-reveal="index">
          <dt>{{ fact.label }}</dt>
          <dd>{{ fact.value }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.about {
  background: var(--surface);
  border-radius: 2.5rem;
  padding-block: clamp(5rem, 9vw, 8rem);
}

.about-story {
  font-size: clamp(1.375rem, 2.9vw, 2.5rem);
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.35;
  margin-top: 2rem;
  max-width: 64rem;
}

.about-facts {
  display: grid;
  gap: 2rem clamp(1.5rem, 3vw, 3rem);
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
  margin-top: clamp(3rem, 6vw, 5rem);
}

.about-facts dt {
  color: var(--text-muted);
}

.about-facts dd {
  font-weight: 550;
}
</style>
