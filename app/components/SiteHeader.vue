<script setup lang="ts">
const { t } = useI18n()

const links = computed(() => [
  { label: t('navigation.work'), href: '#projects' },
  { label: t('navigation.about'), href: '#about' },
  { label: t('navigation.experience'), href: '#experience' },
  { label: t('navigation.contact'), href: '#contact' }
])

const header = ref<HTMLElement | null>(null)
const isScrolled = ref(false)

useScrollFrame(() => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight
  header.value?.style.setProperty('--read', (window.scrollY / Math.max(scrollable, 1)).toFixed(4))
  isScrolled.value = window.scrollY > 24
})

const navigation = ref<HTMLElement | null>(null)
const menuButton = ref<HTMLButtonElement | null>(null)
const isMenuOpen = ref(false)
const closeMenu = () => { isMenuOpen.value = false }

// The menu comes before its button in the page: the focus is moved to it, then
// given back, so that the keyboard follows what the eye sees.
async function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
  if (!isMenuOpen.value) return
  await nextTick()
  navigation.value?.querySelector('a')?.focus()
}

function leaveMenu() {
  if (!isMenuOpen.value) return
  closeMenu()
  menuButton.value?.focus()
}
</script>

<template>
  <header ref="header" class="site-header" :class="{ 'is-solid': isScrolled || isMenuOpen }" @keydown.esc="leaveMenu">
    <div class="page-width site-header-row">
      <a href="#home" class="site-name">Komla Eklou</a>

      <nav
        id="site-navigation"
        ref="navigation"
        class="site-navigation"
        :class="{ 'is-open': isMenuOpen }"
        :aria-label="t('navigation.label')"
      >
        <a v-for="link in links" :key="link.href" :href="link.href" @click="closeMenu">{{ link.label }}</a>
      </nav>

      <div class="site-tools">
        <LanguageSwitcher />
        <ColorModeToggle />
        <button
          ref="menuButton"
          type="button"
          class="menu-button"
          aria-controls="site-navigation"
          :aria-expanded="isMenuOpen"
          :aria-label="t('navigation.menu')"
          @click="toggleMenu"
        >
          <UIcon :name="isMenuOpen ? 'i-lucide-x' : 'i-lucide-menu'" class="size-6" />
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  inset: 0 0 auto;
  position: fixed;
  transition: background 400ms ease;
  z-index: 50;
}

.site-header.is-solid {
  backdrop-filter: blur(18px);
  background: color-mix(in srgb, var(--page) 78%, transparent);
}

/* How much of the page has been read. */
.site-header::after {
  background: linear-gradient(90deg, var(--aqua), var(--azure), var(--sun));
  content: '';
  height: 2px;
  inset: auto 0 0;
  position: absolute;
  transform: scaleX(var(--read, 0));
  transform-origin: left;
}

.site-header-row {
  align-items: center;
  display: flex;
  gap: 2rem;
  height: var(--header-height);
}

.site-name {
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: -0.035em;
}

.site-navigation {
  display: flex;
  gap: 1.75rem;
  margin-left: auto;
}

.site-navigation a {
  align-items: center;
  background: linear-gradient(var(--accent), var(--accent)) right calc(50% + 0.8em) / 0% 2px no-repeat;
  display: inline-flex;
  font-weight: 500;
  min-height: 2.75rem;
  transition: background-size 450ms var(--ease-out);
}

.site-navigation a:hover {
  background-position-x: left;
  background-size: 100% 2px;
}

.site-tools {
  align-items: center;
  display: flex;
  gap: 0.25rem;
}

.menu-button {
  align-items: center;
  display: none;
  height: 2.75rem;
  justify-content: center;
  width: 2.75rem;
}

@media (max-width: 56rem) {
  .site-tools {
    margin-left: auto;
  }

  .menu-button {
    display: flex;
  }

  .site-navigation {
    background: var(--page);
    border-bottom: 1px solid var(--line);
    display: none;
    flex-direction: column;
    gap: 0;
    inset: var(--header-height) 0 auto;
    padding: 0.5rem var(--page-gutter) 1.25rem;
    position: absolute;
  }

  .site-navigation.is-open {
    display: flex;
  }

  .site-navigation a {
    align-self: start;
    font-family: var(--font-display);
    font-size: 1.25rem;
    min-height: 3.25rem;
  }
}
</style>
