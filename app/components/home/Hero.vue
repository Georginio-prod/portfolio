<script setup lang="ts">
const { t } = useI18n()

const hero = ref<HTMLElement | null>(null)
usePointerPosition(hero)
useScrollProgress(hero, { start: 0, end: 0 })
</script>

<template>
  <section id="home" ref="hero" class="hero">
    <div class="hero-backdrop" aria-hidden="true">
      <div class="hero-glow" />
    </div>

    <h1 class="hero-name" :aria-label="t('hero.name')">
      <KineticText text="Komla" by="letter" immediate />
      <KineticText text="Eklou" by="letter" immediate class="hero-last-name" />
    </h1>

    <div class="hero-copy">
      <p class="hero-role enter">{{ t('hero.role') }}</p>
      <p class="hero-statement enter">{{ t('hero.statement') }}</p>
      <div class="hero-actions enter">
        <a href="#projects" class="button button-primary">{{ t('hero.ctaProjects') }}</a>
        <CvDownloadMenu />
      </div>
      <p class="hero-availability enter">{{ t('hero.availability') }}</p>
    </div>

    <div class="hero-stage">
      <CodeWindow :snippets="editorSnippets" has-line-numbers class="hero-editor" />
      <CodeWindow :snippets="terminalSnippets" class="hero-terminal" />
    </div>
  </section>
</template>

<style scoped>
.hero {
  --scrolled: var(--progress, 0);

  align-items: center;
  display: flex;
  flex-direction: column;
  isolation: isolate;
  justify-content: center;
  min-height: 100svh;
  padding: calc(var(--header-height) + 1.5rem) var(--page-gutter) 3rem;
  position: relative;
  text-align: center;
  z-index: 1;
}

.hero-backdrop {
  background:
    linear-gradient(var(--line) 1px, transparent 1px) 50% 0 / 4rem 4rem,
    linear-gradient(90deg, var(--line) 1px, transparent 1px) 50% 0 / 4rem 4rem;
  inset: 0;
  mask-image: radial-gradient(ellipse 60% 62% at 50% 55%, black, transparent);
  overflow: hidden;
  position: absolute;
  z-index: -1;
}

.hero-glow {
  animation: drift 14s ease-in-out infinite alternate;
  background:
    radial-gradient(circle at 66% 44%, color-mix(in srgb, var(--sun) 62%, transparent), transparent 40%),
    radial-gradient(circle at 34% 50%, color-mix(in srgb, var(--aqua) 60%, transparent), transparent 45%),
    radial-gradient(circle at 52% 72%, color-mix(in srgb, var(--azure) 75%, transparent), transparent 50%);
  filter: blur(60px);
  inset: 30% 18% 2%;
  opacity: 0.6;
  position: absolute;
}

.hero-name {
  font-size: min(10.4vw, 18svh, 10.5rem);
  font-weight: 600;
  letter-spacing: -0.055em;
  line-height: 1;
  transform: translateY(calc(var(--scrolled) * 5rem));
  white-space: nowrap;
}

.hero-name > * + * {
  margin-left: 0.24em;
}

.hero-last-name {
  --kinetic-delay: 220ms;
}

/* Above the windows, for the menu of the CV button. */
.hero-copy {
  margin-top: clamp(0.75rem, 2.4svh, 1.5rem);
  position: relative;
  z-index: 1;
}

/* The lines come in after the name. */
.hero-copy > * {
  --enter-order: 5;
}

.hero-copy > :nth-child(2) {
  --enter-order: 6;
}

.hero-copy > :nth-child(3) {
  --enter-order: 7;
}

.hero-copy > :nth-child(4) {
  --enter-order: 8;
}

.hero-role {
  font-size: clamp(1.1875rem, 1.7vw, 1.5rem);
  font-weight: 600;
  line-height: 1.3;
  text-wrap: balance;
}

.hero-statement {
  color: var(--text-muted);
  font-size: 1.0625rem;
  margin: 0.5rem auto 0;
  max-width: 50rem;
  text-wrap: balance;
}

/* Above the line that follows, for the menu of the CV button. */
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  justify-content: center;
  margin-top: 1.5rem;
  position: relative;
  z-index: 1;
}

.hero-availability {
  color: var(--text-muted);
  margin-top: 1rem;
  text-wrap: balance;
}

/*
 * The work comes first: an editor, and a terminal over its corner. They lean
 * back like a screen on a desk, straighten up on scroll and follow the pointer.
 */
.hero-stage {
  --lean: calc(12deg - var(--scrolled) * 30deg);

  display: grid;
  grid-template-columns: repeat(12, 1fr);
  margin-top: clamp(1.75rem, 5svh, 3rem);
  max-width: 62rem;
  transform: perspective(80rem) rotateX(max(0deg, var(--lean))) rotateY(calc(var(--pointer-x, 0) * 4deg));
  transform-origin: 50% 100%;
  transition: transform 700ms var(--ease-out);
  width: 100%;
}

.hero-editor,
.hero-terminal {
  animation: slide-in 1300ms 650ms var(--ease-out) both;
  grid-row: 1;
}

.hero-editor {
  --code-size: 0.9375rem;

  grid-column: 1 / span 8;
}

.hero-terminal {
  align-self: end;
  animation-delay: 900ms;
  grid-column: 8 / -1;
  margin-bottom: -1.75rem;
}

@keyframes slide-in {
  from { opacity: 0; transform: translateY(6rem); }
}

@keyframes drift {
  to { transform: translate(5%, 6%) scale(1.15) rotate(14deg); }
}

@media (max-width: 56rem) {
  .hero-name {
    font-size: min(11.6vw, 7rem);
  }

  .hero-stage {
    display: block;
  }

  .hero-editor {
    --code-size: clamp(0.6875rem, 3.1vw, 0.875rem);
  }

  .hero-terminal {
    margin: -1rem 0 0 auto;
    position: relative;
    width: min(100%, 17rem);
  }
}
</style>
