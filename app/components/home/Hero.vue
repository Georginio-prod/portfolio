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

    <div class="hero-stage">
      <div class="hero-window hero-editor">
        <CodeWindow :snippets="editorSnippets" has-line-numbers />
      </div>
      <div class="hero-portrait">
        <img src="/profile-cutout.webp" :alt="t('hero.name')" width="1080" height="1160" fetchpriority="high">
      </div>
      <div class="hero-window hero-terminal">
        <CodeWindow :snippets="terminalSnippets" />
      </div>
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
  padding: calc(var(--header-height) + 0.5rem) var(--page-gutter) 2.5rem;
  position: relative;
  text-align: center;
  z-index: 1;
}

.hero-backdrop {
  background:
    linear-gradient(var(--line) 1px, transparent 1px) 50% 0 / 4rem 4rem,
    linear-gradient(90deg, var(--line) 1px, transparent 1px) 50% 0 / 4rem 4rem;
  inset: 0;
  mask-image: radial-gradient(ellipse 60% 62% at 50% 42%, black, transparent);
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
  inset: 4% 18% 22%;
  opacity: 0.6;
  position: absolute;
}

/* The portrait in the middle, an editor on its left and a terminal on its right. */
.hero-stage {
  align-items: center;
  display: grid;
  gap: clamp(0rem, 1vw, 1rem);
  grid-template-columns: 1fr auto 1fr;
  max-width: 84rem;
  width: 100%;
}

.hero-portrait {
  height: clamp(15rem, 50svh, 36rem);
  transform: translate(calc(var(--pointer-x, 0) * 10px), calc(var(--scrolled) * 3rem + var(--pointer-y, 0) * 5px));
  transition: transform 700ms var(--ease-out);
}

/* The photo is cut at the shoulders: the mask lets them melt into the page. */
.hero-portrait img {
  animation: surface 1400ms 150ms var(--ease-out) both;
  height: 100%;
  mask-image:
    linear-gradient(to bottom, black 55%, transparent 94%),
    linear-gradient(to right, transparent 1%, black 24%, black 78%, transparent 99%);
  mask-composite: intersect;
  max-width: none;
  width: auto;
}

/* Both windows face the portrait, and follow the pointer a little. */
.hero-window {
  --tilt: 16deg;

  min-width: 0;
  transform: perspective(70rem) translate(calc(var(--pointer-x, 0) * -14px), calc(var(--scrolled) * -5rem + var(--pointer-y, 0) * -10px)) rotateY(calc(var(--tilt) + var(--pointer-x, 0) * 5deg));
  transition: transform 700ms var(--ease-out);
}

.hero-editor > * {
  animation: slide-in 1300ms 500ms var(--ease-out) both;
  margin-left: auto;
  max-width: 24rem;
}

.hero-terminal {
  --tilt: -16deg;
}

.hero-terminal > * {
  animation: slide-in 1300ms 700ms var(--ease-out) both;
  max-width: 19rem;
}

.hero-name {
  font-size: min(10.4vw, 19svh, 10.5rem);
  font-weight: 600;
  letter-spacing: -0.055em;
  line-height: 1;
  margin-top: -0.42em;
  position: relative;
  transform: translateY(calc(var(--scrolled) * 5rem));
  white-space: nowrap;
}

.hero-name > * + * {
  margin-left: 0.24em;
}

.hero-last-name {
  --kinetic-delay: 220ms;
}

.hero-copy {
  margin-top: clamp(0.75rem, 2.4svh, 1.5rem);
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
  max-width: 34rem;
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

@keyframes surface {
  from { opacity: 0; transform: translateY(14%) scale(1.06); }
}

@keyframes slide-in {
  from { opacity: 0; transform: translateY(5rem); }
}

@keyframes drift {
  to { transform: translate(5%, 6%) scale(1.15) rotate(14deg); }
}

/* On a short laptop screen, the buttons must still show without scrolling. */
@media (min-width: 64.01rem) and (max-height: 46rem) {
  .hero-portrait {
    height: 38svh;
  }

  .hero-window {
    --code-size: 0.6875rem;
  }
}

/* No room on the sides: the editor goes under the text and the terminal leaves. */
@media (max-width: 64rem) {
  .hero-stage {
    display: contents;
  }

  .hero-portrait {
    height: min(88vw, 48svh);
  }

  .hero-name {
    font-size: min(11.6vw, 7rem);
  }

  .hero-window {
    margin-top: 2.5rem;
    max-width: 24rem;
    order: 1;
    transform: none;
    width: 100%;
  }

  .hero-terminal {
    display: none;
  }
}

@media (max-width: 24rem) {
  .hero-window {
    --code-size: 0.6875rem;
  }
}
</style>
