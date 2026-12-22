// Single source of truth for the project list.
//
// The home page and the /projects/:id detail pages both read from here, so a
// project only ever has to be declared once. Links / icons / stack are
// language-agnostic (proper names don't translate); the prose (title,
// description, status, note, background) comes from the locale files and is
// merged in by id. The order is the one of the locale files.

/** Where the project appears on the home page. */
export type ProjectGroup = 'featured' | 'product' | 'learning'

const PROJECT_ACCENTS = ['aqua', 'azure', 'sun'] as const
export type ProjectAccent = typeof PROJECT_ACCENTS[number]

interface ProjectMeta {
  url: string
  icon: string
  group: ProjectGroup
  /** Local picture; a generated screenshot of the live site replaces it if it fails. */
  cover?: string
  stack: string[]
  /** Explicit preview images; falls back to generated screenshots. */
  gallery?: string[]
}

interface ProjectPreview {
  source: string
  isMobile: boolean
}

export interface Project {
  id: string
  title: string
  description: string
  status: string
  note: string
  background: string
  url: string
  host: string
  icon: string
  group: ProjectGroup
  /** Colour of the glow around the project. */
  accent: ProjectAccent
  stack: string[]
  /** Candidate cover pictures, best one first. */
  coverSources: string[]
  previews: ProjectPreview[]
}

const projectMeta: Record<string, ProjectMeta> = {
  cnc: {
    url: 'https://app.cncportal.io/login',
    icon: 'i-lucide-building-2',
    group: 'featured',
    cover: '/projects/cnc/cover.webp',
    stack: ['Vue.js', 'TypeScript', 'Solidity', 'Web3', 'Tailwind CSS', 'Node.js', 'Git'],
    gallery: [
      '/projects/cnc/preview-desktop.png',
      '/projects/cnc/preview-mobile.png',
      '/projects/cnc/preview-treasury.png',
      '/projects/cnc/preview-payroll.png',
      '/projects/cnc/preview-contract-management.png'
    ]
  },
  'trader-gnc': {
    url: 'https://trader.globeandcitizen.com/',
    icon: 'i-lucide-chart-candlestick',
    group: 'featured',
    cover: '/projects/trader-gnc/cover.webp',
    stack: ['Vue.js', 'TypeScript', 'Nuxt UI', 'Node.js', 'Viem', 'Polymarket API'],
    gallery: [
      '/projects/trader-gnc/preview-scores.webp',
      '/projects/trader-gnc/preview-mobile.webp',
      '/projects/trader-gnc/preview-market.webp'
    ]
  },
  gnc: {
    url: 'https://globeandcitizen.com/',
    icon: 'i-lucide-newspaper',
    group: 'featured',
    cover: '/projects/gnc/cover.webp',
    stack: ['Vue.js', 'TypeScript', 'Tailwind CSS', 'Go', 'PostgreSQL', 'Redis', 'Web3'],
    gallery: [
      '/projects/gnc/preview-predictions.webp',
      '/projects/gnc/preview-mobile.webp',
      '/projects/gnc/preview-article.webp'
    ]
  },
  nova: {
    url: 'https://novagraphikvisu.com/',
    icon: 'i-lucide-palette',
    group: 'featured',
    cover: '/projects/nova/cover.webp',
    stack: ['Nuxt.js', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'SEO'],
    gallery: [
      '/projects/nova/preview-desktop.png',
      '/projects/nova/preview-mobile.png',
      '/projects/nova/preview-portfolio.png'
    ]
  },
  designer: {
    url: 'https://my-portfolio-production-e928.up.railway.app/',
    icon: 'i-lucide-pen-tool',
    group: 'featured',
    cover: '/projects/designer/cover.webp',
    stack: ['Nuxt.js', 'Vue.js', 'Tailwind CSS', 'Railway'],
    gallery: [
      '/projects/designer/preview-desktop.png',
      '/projects/designer/preview-mobile.png'
    ]
  },
  orga: {
    url: 'https://www.orga-africa.com/',
    icon: 'i-lucide-store',
    group: 'featured',
    cover: '/projects/orga/cover.webp',
    stack: ['Nuxt.js', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    gallery: [
      '/projects/orga/preview-desktop.png',
      '/projects/orga/preview-mobile.png',
      '/projects/orga/preview-value-proposition.png'
    ]
  },
  pulse: {
    url: 'https://pulse-score-two.vercel.app/',
    icon: 'i-lucide-activity',
    group: 'product',
    cover: '/projects/pulse-cover.webp',
    stack: ['Vue.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    gallery: [
      '/projects/pulse-desktop.png',
      '/projects/pulse-mobile.png'
    ]
  },
  worktogo: {
    url: 'https://alodowoto-production.up.railway.app/',
    icon: 'i-lucide-handshake',
    group: 'product',
    cover: '/projects/worktogo.webp',
    stack: ['Nuxt.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Mobile Money', 'Escrow'],
    gallery: ['/projects/worktogo-preview-login.png']
  },
  microread: {
    url: 'https://micro-read-app.vercel.app/',
    icon: 'i-lucide-book-open',
    group: 'product',
    cover: '/projects/microread/cover.webp',
    stack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'WhatsApp API', 'Project Gutenberg'],
    gallery: [
      '/projects/microread/preview-desktop.png',
      '/projects/microread/preview-mobile.png',
      '/projects/microread/preview-reader.png'
    ]
  },
  meet: {
    url: 'https://meet-landing-page-kohl.vercel.app/',
    icon: 'i-lucide-video',
    group: 'learning',
    cover: '/projects/meet-cover.webp',
    stack: ['Vue.js', 'HTML', 'CSS', 'Responsive design'],
    gallery: [
      '/projects/meet-desktop.png',
      '/projects/meet-mobile.png'
    ]
  },
  pomodoro: {
    url: 'https://promodoro-app-iota.vercel.app/',
    icon: 'i-lucide-timer',
    group: 'learning',
    cover: '/projects/pomodoro/cover.webp',
    stack: ['Vue.js', 'JavaScript', 'CSS', 'LocalStorage'],
    gallery: [
      '/projects/pomodoro/preview-mobile.png'
    ]
  },
  audiophile: {
    url: 'https://audiophile-ecommerce-psi-ecru.vercel.app/',
    icon: 'i-lucide-headphones',
    group: 'learning',
    cover: '/projects/audiophile/cover.webp',
    stack: ['Vue.js', 'JavaScript', 'CSS', 'E-commerce'],
    gallery: [
      '/projects/audiophile/preview-desktop.png'
    ]
  },
  fem: {
    url: 'https://www.frontendmentor.io/profile/Georginio-prod?tab=solutions',
    icon: 'i-lucide-code-2',
    group: 'learning',
    cover: '/projects/fem-cover.webp',
    stack: ['HTML', 'CSS', 'JavaScript', 'Vue.js', 'React'],
    gallery: [
      '/projects/fem-desktop.png',
      '/projects/fem-mobile.png'
    ]
  }
}

const fallbackMeta: ProjectMeta = { url: '', icon: 'i-lucide-folder', group: 'product', stack: [] }

/**
 * Live thumbnail of a site through microlink's image embed. It is a plain <img>
 * URL, so the browser lazy-loads it and nothing blocks rendering.
 */
function screenshotUrl(url: string, width: number, height: number) {
  return `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&embed=screenshot.url&meta=false&viewport.width=${width}&viewport.height=${height}`
}

function coverSourcesOf({ url, cover }: ProjectMeta): string[] {
  return [
    ...(cover ? [cover] : []),
    ...(url ? [screenshotUrl(url, 1440, 900)] : [])
  ]
}

function previewsOf({ url, gallery }: ProjectMeta): ProjectPreview[] {
  if (gallery?.length) {
    return gallery.map(source => ({ source, isMobile: source.includes('mobile') }))
  }
  if (!url) return []
  return [
    { source: screenshotUrl(url, 1280, 1600), isMobile: false },
    { source: screenshotUrl(url, 480, 900), isMobile: true }
  ]
}

const hostOf = (url: string) => url ? new URL(url).host.replace(/^www\./, '') : ''

export function useProjects() {
  const { tm, rt } = useI18n()

  const projects = computed<Project[]>(() =>
    (tm('projects.items') as any[]).map((item, index) => {
      const id = rt(item.id)
      const meta = projectMeta[id] ?? fallbackMeta
      return {
        id,
        title: rt(item.title),
        description: rt(item.description),
        status: rt(item.status),
        note: item.note ? rt(item.note) : '',
        background: item.background ? rt(item.background) : '',
        url: meta.url,
        host: hostOf(meta.url),
        icon: meta.icon,
        group: meta.group,
        accent: PROJECT_ACCENTS[index % PROJECT_ACCENTS.length]!,
        stack: meta.stack,
        coverSources: coverSourcesOf(meta),
        previews: previewsOf(meta)
      }
    })
  )

  return { projects }
}
