// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-01',
  devtools: { enabled: true },

  modules: ['@nuxt/ui', '@nuxtjs/i18n'],

  css: ['~/assets/css/main.css'],

  experimental: {
    viewTransition: true
  },

  i18n: {
    strategy: 'no_prefix',
    defaultLocale: 'en',
    baseUrl: 'https://georginio.w3frame.com',
    langDir: 'locales',
    // English is always the first-visit default (browser-language auto-detection
    // is off on purpose). The visitor's manual choice is restored from a cookie
    // by the `restore-locale` plugin, before render, on both server and client.
    detectBrowserLanguage: false,
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
      { code: 'fr', language: 'fr-FR', name: 'Français', file: 'fr.json' }
    ]
  },

  colorMode: {
    preference: 'dark',
    fallback: 'dark'
  },

  // Self-hosted by @nuxt/fonts (bundled with Nuxt UI).
  fonts: {
    families: [
      { name: 'Unbounded', provider: 'google', weights: ['200 900'], styles: ['normal'] },
      { name: 'Onest', provider: 'google', weights: ['100 900'], styles: ['normal'] },
      { name: 'JetBrains Mono', provider: 'google', weights: ['400'], styles: ['normal'] }
    ]
  },

  ui: {
    theme: {
      colors: ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral']
    }
  },

  app: {
    head: {
      title: 'Komla Etonam Georges EKLOU — Portfolio',
      htmlAttrs: { lang: 'en' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Portfolio of Komla Etonam Georges EKLOU — Full Stack Web & Web3 developer. Projects, skills, experience and CV.'
        },
        { property: 'og:title', content: 'Komla Etonam Georges EKLOU — Portfolio' },
        { property: 'og:description', content: 'Full Stack Web & Web3 developer. Explore selected work, skills and experience.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://georginio.w3frame.com/' },
        { property: 'og:image', content: 'https://georginio.w3frame.com/profile.jpg' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'canonical', href: 'https://georginio.w3frame.com/' }
      ]
    }
  }
})
