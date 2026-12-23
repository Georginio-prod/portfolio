import messages from '~~/i18n/locales/en.json'

/** Every public page, for search engines: the home page and one page per project. */
const paths = ['/', ...messages.projects.items.map(({ id }) => `/projects/${id}`)]

export default defineEventHandler((event) => {
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  const urls = paths.map(path => `  <url><loc>${SITE_URL}${path}</loc></url>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
})
