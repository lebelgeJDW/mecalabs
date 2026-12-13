// Generate local previews from the same GLB, materials and camera as the viewer.
import { sheet } from './sha-sheet.mjs'
import { createServer } from 'vite'
import { chromium } from 'playwright'
import { writeFile } from 'node:fs/promises'
const server = await createServer({
  configFile: false,
  server: { host: '127.0.0.1', port: 0 },
  plugins: [
    {
      name: 'preview-page',
      configureServer(dev) {
        dev.middlewares.use('/preview.html', (_, res) => {
          res.setHeader('content-type', 'text/html')
          res.end('<!doctype html><body style="margin:0"><main></main></body>')
        })
      },
    },
  ],
})
await server.listen()
let browser
try {
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
    args:
      process.platform === 'darwin'
        ? ['--use-angle=metal', '--enable-gpu']
        : ['--enable-unsafe-swiftshader'],
  })
  const ctx = await browser.newContext()
  const page = await ctx.newPage()
  page.on('console', (m) => {
    if (m.type() === 'error') console.warn(m.text())
  })
  await page.goto(server.resolvedUrls.local[0] + 'preview.html')
  const ids = await page.evaluate(async () => {
    const { viewport, loadCarburetor } = await import('/app/simulation/sha/viewport.js')
    const model = await loadCarburetor()
    const host = document.querySelector('main')
    Object.assign(host.style, { width: '144px', height: '144px' })
    let projected
    const view = viewport(
      host,
      model,
      (points) => {
        projected = points
      },
      true,
    )
    window.plate = async () => {
      const { parts, groups } = await import('/app/simulation/sha/catalog.ts')
      Object.assign(host.style, { width: '3420px', height: '2790px' })
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      view.show({
        mode: 'exploded',
        solo: null,
        gap: 1,
        opening: 0,
        choke: false,
        visible: keys,
        recenter: 2,
      })
      const points = Object.fromEntries(
        Object.entries(projected).map(([key, { x, y }]) => [key, { x: x / 3, y: y / 3 }]),
      )
      return { points, parts, groups, image: view.el.toDataURL('image/png') }
    }
    const keys = Object.keys(model.pieces)
    window.draw = async (id) => {
      const all = id === 'assembled' || id === 'plate'
      if (all) {
        Object.assign(host.style, { width: '1200px', height: '850px' })
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      }
      view.show({
        mode: id === 'plate' ? 'exploded' : 'full',
        solo: all ? null : id,
        gap: id === 'plate' ? 1 : 0,
        opening: 0,
        choke: false,
        visible: all ? keys : [id],
      })
      return view.el.toDataURL('image/webp', 0.94).split(',')[1]
    }
    return [...keys, 'assembled', 'plate']
  })
  for (const id of ids) {
    const data = await page.evaluate((id) => window.draw(id), id)
    await writeFile('public/images/sha/' + id + '.webp', Buffer.from(data, 'base64'))
  }
  await sheet(page)
} finally {
  await browser?.close()
  await server.close()
}
