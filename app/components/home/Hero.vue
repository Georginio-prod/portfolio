<script setup lang="ts">
const { t } = useI18n()

const hero = ref<HTMLElement | null>(null)
usePointerPosition(hero)
useScrollProgress(hero, { start: 0, end: 0 })
</script>

<template>
  <section id="home" ref="hero" class="hero">
    <div class="hero-glow" aria-hidden="true" />
    <WaveField class="hero-waves" />

    <div class="page-width hero-content">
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
    </div>

    <div class="hero-portrait">
      <img src="/profile-cutout.webp" :alt="t('hero.name')" width="1080" height="1160" fetchpriority="high">
    </div>
  </section>
</template>

<style scoped>
.hero {
  --scrolled: var(--progress, 0);
  --side-space: max(0rem, (100vw - 90rem) / 2);

  display: flex;
  isolation: isolate;
  min-height: max(40rem, 100svh);
  overflow: hidden;
  position: relative;
}

/* The waves fade behind the text, so that no line crosses the words. */
.hero-waves {
  height: 70%;
  inset: auto 0 0;
  mask-image: radial-gradient(ellipse 40rem 17rem at calc(var(--side-space) + var(--page-gutter) + 15rem) 66%, rgb(0 0 0 / 0.1) 55%, black);
  position: absolute;
  z-index: -2;
}

.hero-glow {
  animation: drift 14s ease-in-out infinite alternate;
  background:
    radial-gradient(circle at 62% 42%, color-mix(in srgb, var(--sun) 62%, transparent), transparent 38%),
    radial-gradient(circle at 36% 58%, color-mix(in srgb, var(--aqua) 55%, transparent), transparent 45%),
    radial-gradient(circle at 60% 76%, color-mix(in srgb, var(--azure) 70%, transparent), transparent 50%);
  filter: blur(60px);
  height: 52vw;
  max-height: 58rem;
  opacity: 0.55;
  position: absolute;
  right: -6vw;
  top: 12%;
  width: 56vw;
  z-index: -3;
}

.hero-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-block: calc(var(--header-height) + 1rem) 3rem;
  width: 100%;
}

/* The name stays behind the portrait and drifts slower than the page. */
.hero-name {
  font-size: min(13.6vw, 25svh, 15rem);
  font-weight: 600;
  letter-spacing: -0.055em;
  line-height: 0.98;
  margin-left: -0.05em;
  transform: translate(calc(var(--pointer-x, 0) * -12px), calc(var(--scrolled) * 9rem + var(--pointer-y, 0) * -8px));
  transition: transform 700ms var(--ease-out);
}

.hero-name > * {
  display: block;
}

.hero-last-name {
  --kinetic-delay: 180ms;
}

.hero-copy {
  margin-top: clamp(1.5rem, 4svh, 2.75rem);
  max-width: 34rem;
  position: relative;
  z-index: 2;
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
  font-size: clamp(1.25rem, 1.7vw, 1.5rem);
  font-weight: 600;
  line-height: 1.3;
  text-wrap: balance;
}

.hero-statement {
  color: var(--text-muted);
  font-size: 1.0625rem;
  margin-top: 0.625rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.75rem;
  position: relative;
  z-index: 1;
}

.hero-availability {
  color: var(--text-muted);
  margin-top: 1.125rem;
}

.hero-portrait {
  bottom: 0;
  height: min(84svh, 56vw);
  pointer-events: none;
  position: absolute;
  right: calc(var(--side-space) / 4 - 1vw);
  transform: translate(calc(var(--pointer-x, 0) * 14px), calc(var(--scrolled) * -2.5rem + var(--pointer-y, 0) * 6px));
  transition: transform 700ms var(--ease-out);
}

/* The photo is cut at the shoulders: the mask lets them melt into the waves. */
.hero-portrait img {
  animation: surface 1500ms 250ms var(--ease-out) both;
  height: 100%;
  mask-image:
    linear-gradient(to bottom, black 62%, transparent 98%),
    linear-gradient(to right, transparent 1%, black 26%, black 78%, transparent 99%);
  mask-composite: intersect;
  max-width: none;
  width: auto;
}

@keyframes surface {
  from { opacity: 0; transform: translateY(18%) scale(1.08); }
}

@keyframes drift {
  to { transform: translate(-8%, 6%) scale(1.15) rotate(12deg); }
}

@media (max-width: 56rem) {
  .hero {
    flex-direction: column;
    min-height: 0;
  }

  .hero-waves {
    height: 115vw;
    mask-image: linear-gradient(transparent, black 30%);
  }

  .hero-content {
    padding-block: calc(var(--header-height) + 1.5rem) 0;
  }

  .hero-name {
    font-size: 19.5vw;
  }

  .hero-portrait {
    align-self: center;
    height: 108vw;
    margin-top: 1rem;
    position: relative;
    right: auto;
  }

  .hero-glow {
    height: 100vw;
    inset: auto -10vw 0 auto;
    top: auto;
    width: 110vw;
  }
}
</style>
