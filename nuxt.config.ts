// https://nuxt.com/docs/api/configuration/nuxt-config
import { SITE_URL } from './shared/utils/site'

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
    baseUrl: SITE_URL,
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
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: `${SITE_URL}/` },
        { property: 'og:image', content: `${SITE_URL}/profile.jpg` }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'canonical', href: `${SITE_URL}/` }
      ],
      script: [
        {
          // Restores a pause of the animations before the first paint. See useMotionPause.ts.
          innerHTML: "try{if(localStorage.getItem('animations-paused'))document.documentElement.classList.add('is-paused')}catch{}"
        }
      ]
    }
  }
})
