import { fileURLToPath } from 'node:url'

export default defineNuxtConfig({
  compatibilityDate: '2026-07-01',
  devtools: { enabled: false },
  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      title: 'MécaLab · Moteurs en 3D',
      meta: [
        {
          name: 'description',
          content:
            'Démontez et animez 30 moteurs en 3D. Observez le cycle à quatre temps en coupe et explorez les transmissions pièce par pièce.',
        },
        { name: 'theme-color', content: '#101216' },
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
