<script setup lang="ts">
import { ExternalLink } from '#components'

const EMAIL = 'etonameklou19@gmail.com'

const { t } = useI18n()

const links = computed(() => [
  { label: t('contact.phoneLabel'), value: '+228 98 93 85 55', href: 'tel:+22898938555', isExternal: false },
  { label: 'GitHub', value: 'Georginio-prod', href: 'https://github.com/Georginio-prod', isExternal: true },
  { label: 'LinkedIn', value: 'Komla Etonam Georges Eklou', href: 'https://www.linkedin.com/in/komla-etonam-georges-eklou-68518b23b/', isExternal: true },
  { label: 'Frontend Mentor', value: 'Georginio-prod', href: 'https://www.frontendmentor.io/profile/Georginio-prod?tab=solutions', isExternal: true }
])
</script>

<template>
  <section id="contact" class="contact">
    <WaveField class="contact-waves" />

    <div class="page-width">
      <h2 class="section-title"><KineticText :text="t('contact.heading')" /></h2>
      <p v-reveal="2" class="contact-subtitle">{{ t('contact.subtitle') }}</p>
      <a :href="`mailto:${EMAIL}`" class="contact-email" :aria-label="EMAIL">
        <KineticText :text="EMAIL" by="letter" />
      </a>

      <ul class="contact-links">
        <li v-for="(link, index) in links" :key="link.label" v-reveal="index">
          <span :id="`contact-${index}`">{{ link.label }}</span>
          <component
            :is="link.isExternal ? ExternalLink : 'a'"
            :id="`contact-link-${index}`"
            :href="link.href"
            :aria-labelledby="`contact-${index} contact-link-${index}`"
            class="text-link"
          >{{ link.value }}</component>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.contact {
  isolation: isolate;
  overflow: hidden;
  padding-block: clamp(5rem, 9vw, 8rem) clamp(13rem, 20vw, 19rem);
  position: relative;
}

.contact-waves {
  height: clamp(15rem, 26vw, 25rem);
  inset: auto 0 0;
  mask-image: linear-gradient(transparent, black 45%);
  position: absolute;
  z-index: -1;
}

.contact-subtitle {
  color: var(--text-muted);
  font-size: 1.125rem;
  margin-top: 1.25rem;
  max-width: 36rem;
}

.contact-email {
  background: linear-gradient(90deg, var(--aqua), var(--azure), var(--sun), var(--aqua)) 0 100% / 300% 0.09em no-repeat;
  display: inline-block;
  font-family: var(--font-display);
  font-size: clamp(1.0625rem, 4.6vw, 4.375rem);
  font-weight: 600;
  letter-spacing: -0.045em;
  line-height: 1.3;
  margin-top: clamp(2.5rem, 5vw, 4rem);
  transition: background-position 1200ms var(--ease-out), color 300ms ease;
}

.contact-email:hover {
  background-position: 100% 100%;
  color: var(--accent);
}

.contact-links {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem clamp(2rem, 5vw, 4.5rem);
  margin-top: clamp(2.5rem, 5vw, 4rem);
}

.contact-links li > span {
  color: var(--text-muted);
  display: block;
}
</style>
