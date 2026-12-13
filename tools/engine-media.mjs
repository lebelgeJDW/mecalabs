// Run from app/ with CHROMIUM_PATH and FFMPEG if the executables are not on PATH.
// node tools/engine-media.mjs plates porsche-356 ferrari-250
import { chromium } from 'playwright'
import { build } from 'esbuild'
import { preview } from 'vite'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { encode, fps } from './encode.mjs'

const [mode, ...models] = process.argv.slice(2)
if (
  !['plates', 'film', 'demo'].includes(mode) ||
  !models.length ||
  !models.every((m) => /^(porsche|ferrari|audi|mercedes)-[a-z0-9]+$/.test(m))
)
  throw new Error('Choisir plates, film ou demo puis les identifiants des moteurs.')
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
  args:
    process.platform === 'darwin'
      ? ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist']
      : ['--enable-unsafe-swiftshader'],
})
const server =
  mode === 'demo' ? await preview({ configFile: false, preview: { host: '127.0.0.1', port: 0 } }) : null
const font = readFileSync(
  'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
).toString('base64')
try {
  for (const id of models) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: mode === 'plates' ? 960 : 810 },
      reducedMotion: 'reduce',
    })
    page.on('pageerror', (err) => console.error(err))
    page.on('console', (m) => {
      if (m.type() === 'error') console.error(m.text().slice(0, 400))
    })
    if (server) {
      await page.goto('http://127.0.0.1:' + server.httpServer.address().port + '/?moteur=' + id)
      const { catalog } = await import('../app/simulation/' + id + '/catalog.js')
      await page.locator('h1', { hasText: catalog.name }).waitFor()
      await page.locator('#viewer canvas').waitFor()
      await page.locator('#load').waitFor({ state: 'hidden' })
      await page.evaluate(() => document.fonts.ready)
      await encode(id + '-demo', (f) => demoFrame(page, f))
    } else {
      const code = await build({
        stdin: {
          contents:
            "import spec from './app/simulation/" +
            id +
            "/model.js'; import {init} from './tools/engine-render.js'; init(spec);",
          resolveDir: process.cwd(),
        },
        bundle: true,
        format: 'iife',
        target: 'es2022',
        write: false,
      })
      await page.setContent(
        '<style>body{margin:0}main{width:100%;height:100vh}@font-face{font-family:Inter;font-weight:100 900;src:url(data:font/woff2;base64,' +
          font +
          ')}</style><main></main>',
      )
      await page.evaluate(() => document.fonts.load('600 40px Inter'))
      await page.addScriptTag({ content: code.outputFiles[0].text })
      const render = async (type, n) =>
        Buffer.from(
          (await page.evaluate(([type, n]) => window.draw(type, n), [type, n])).split(',')[1],
          'base64',
        )
      if (mode === 'plates') {
        const folder = 'public/images/' + id + '/'
        mkdirSync(folder, { recursive: true })
        for (const n of [0, 1, 2]) writeFileSync(folder + (1000 + n) + '.jpg', await render('plate', n))
        await page.setViewportSize({ width: 372, height: 240 })
        await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))))
        writeFileSync(folder + '1005.jpg', await render('plate', 0))
        await page.setViewportSize({ width: 300, height: 232 })
        await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))))
        const keys = await page.evaluate(() => window.ids)
        for (const key of keys) writeFileSync(folder + key + '.webp', await render('thumb', key))
        console.log(id, keys.length, 'miniatures')
      } else await encode(id + '-moteur', (f) => render('film', f / fps))
    }
    await page.close()
  }
} finally {
  await browser.close()
  await server?.close()
}

async function demoFrame(page, n) {
  if (n === 0) {
    await page.clock.install({ time: new Date('2026-01-01T10:00:00Z') })
    await page.clock.pauseAt(new Date('2026-01-01T10:00:01Z'))
    await page.evaluate(() => {
      const cursor = document.createElement('div')
      cursor.id = 'cursor'
      cursor.style.cssText =
        'position:fixed;z-index:50000;pointer-events:none;width:34px;height:34px;transform:translate(-50%,-50%);border-radius:100%;border:2px solid #ff7b32;box-shadow:0 1px 5px #0005'
      document.body.append(cursor)
    })
  }
  await page.evaluate((n) => {
    const route = [
      [50, '#turn'],
      [96, '#turn'],
      [145, '[data-mode=cut]'],
      [195, '[data-cyl]:last-child'],
      [240, '[data-phase="0"]'],
      [277, '#play'],
      [369, '#driveSide'],
      [436, '#driveSide'],
      [480, '#turn'],
      [537, '#play'],
      [575, '#isolate'],
      [609, '#back'],
      [644, '[data-mode=exploded]'],
      [707, '#reset'],
    ]
    const c = document.getElementById('cursor')
    const step = route.find(([f]) => n <= f)
    if (!step || n < 25) {
      c.style.opacity = 0
      return
    }
    const [frame, target] = step
    if (n === frame - 22) {
      const r = document.querySelector(target).getBoundingClientRect()
      c.from = c.last ?? [innerWidth * 0.68, innerHeight * 0.54]
      c.to = [r.left + r.width / 2, r.top + r.height / 2]
    }
    if (!c.to) return
    const u = Math.min(1, Math.max(0, 1 - (frame - n) / 22))
    const [x, y] = c.to.map((v, i) => c.from[i] + (v - c.from[i]) * u * u * (3 - 2 * u))
    c.style.left = x + 'px'
    c.style.top = y + 'px'
    c.style.opacity = 1
    if (n === frame) {
      c.last = c.to
      c.hit = n
      document.querySelector(target).click()
    }
    c.style.background = n - c.hit < 6 ? '#ff8b49ad' : '#ff8b4926'
  }, n)
  await page.clock.runFor(40)
  return page.screenshot({ type: 'jpeg', quality: 94 })
}
