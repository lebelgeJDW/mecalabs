import { fileURLToPath } from 'node:url'

const siteUrl = 'https://mecalabs.vercel.app/'
const title = 'MécaLab · Moteurs en 3D'
const description =
  'Démontez et animez 30 moteurs en 3D. Observez le cycle à quatre temps en coupe et explorez les transmissions pièce par pièce.'
const shareImage = new URL('mecalab-partage.png', siteUrl).href
const shareImageAlt = 'MécaLab, logo avec un piston orange sur fond sombre'

export default defineNuxtConfig({
  compatibilityDate: '2026-07-01',
  devtools: { enabled: false },
  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      title,
      meta: [
        { name: 'description', content: description },
        { name: 'theme-color', content: '#101216' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'MécaLab' },
        { property: 'og:locale', content: 'fr_FR' },
        { property: 'og:url', content: siteUrl },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:image', content: shareImage },
        { property: 'og:image:type', content: 'image/png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: shareImageAlt },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: description },
        { name: 'twitter:image', content: shareImage },
        { name: 'twitter:image:alt', content: shareImageAlt },
      ],
    },
  },
  css: ['@fontsource-variable/inter/index.css', '~/assets/dashboard.css'],
  typescript: { strict: true },
  // Resolve unctx consistently during pre-rendering with Vite 8.
  vite: { ssr: { noExternal: ['unctx'] } },
  // Keep the same static output on Vercel and locally, separate from the dev server.
  $production: {
    nitro: {
      preset: 'static',
      output: { publicDir: fileURLToPath(new URL('./dist', import.meta.url)) },
    },
  },
})
