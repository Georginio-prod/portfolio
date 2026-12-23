<script setup lang="ts">
const { locale, setLocale, t } = useI18n()

// The choice is stored in this cookie and restored before render by the
// `restore-locale` plugin (SSR + client), avoiding any hydration mismatch.
const localeCookie = useCookie<string>('locale', {
  maxAge: 60 * 60 * 24 * 365,
  sameSite: 'lax',
  path: '/'
})

const options = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' }
] as const

type LocaleCode = typeof options[number]['code']

function choose(code: LocaleCode) {
  if (locale.value === code) return
  setLocale(code)
  localeCookie.value = code
}
</script>

<template>
  <div class="language-switcher" role="group" :aria-label="t('switcher.label')">
    <button
      v-for="option in options"
      :key="option.code"
      type="button"
      :aria-pressed="locale === option.code"
      :aria-label="`${t('switcher.label')}: ${option.label}`"
      @click="choose(option.code)"
    >
      {{ option.label }}
    </button>
  </div>
</template>

<style scoped>
.language-switcher {
  display: flex;
}

.language-switcher button {
  color: var(--text-muted);
  cursor: pointer;
  font-weight: 600;
  min-height: 2rem;
  min-width: 2.25rem;
}

.language-switcher button:hover,
.language-switcher button[aria-pressed='true'] {
  color: var(--text);
}

.language-switcher button[aria-pressed='true'] {
  box-shadow: inset 0 -2px var(--accent);
}
</style>
