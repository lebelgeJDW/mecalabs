import { createServer } from 'vite'
import { chromium } from 'playwright'
import { writeFile } from 'node:fs/promises'
const server = await createServer({
  configFile: false,
  server: { host: '127.0.0.1', port: 0 },
  plugins: [
    {
      name: 'clio-plates',
      configureServer(dev) {
        dev.middlewares.use('/render.html', (_, res) => {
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
  const page = await browser.newPage()
  page.on('console', (m) => {
    if (m.type() === 'error') console.warn(m.text())
  })
  await page.goto(server.resolvedUrls.local[0] + 'render.html')
  const ids = await page.evaluate(async () => {
    const { viewport } = await import('/app/simulation/clio/viewport.js')
    const { motorParts, motorCut } = await import('/app/simulation/clio/catalog.ts')
    const { silhouette, evaluateCircuit } = await import('/app/simulation/clio/circuits.ts')
    const host = document.querySelector('main')
    const v = viewport(host, () => {}, true)
    const presets = [
      'front',
      'side',
      'nose',
      'rear',
      'engine',
      'open',
      'exploded',
      'cabin',
      'under',
      'wires',
      'f7r',
      'distribution',
      'night',
    ]
    window.draw = (id) => {
      const all = presets.includes(id)
      Object.assign(host.style, { width: all ? '1320px' : '156px', height: all ? '780px' : '156px' })
      v.resize()
      const mode = id === 'exploded' ? id : id === 'f7r' ? 'cut' : 'full'
      const lighting = evaluateCircuit('lights', true, new Set())
      v.show({
        mode,
        solo: all ? null : id,
        gap: id === 'exploded' ? 1 : 0,
        hood: ['engine', 'open'].includes(id) ? 1 : 0,
        doors: ['open', 'cabin'].includes(id) ? 1 : 0,
        hatch: id === 'open' ? 1 : 0,
        visible:
          id === 'wires'
            ? lighting.route
            : ['f7r', 'distribution'].includes(id)
              ? mode === 'cut'
                ? motorCut
                : motorParts
              : all
                ? v.keys
                : [id],
        power: ['night', 'wires'].includes(id) ? lighting.live : undefined,
        context: id === 'wires' ? silhouette : [],
        assembly: ['f7r', 'distribution', 'wires'].includes(id) ? 'lab' : '',
        angle: 0.84,
        recenter: id,
        view:
          id === 'wires'
            ? 'harness'
            : id === 'distribution'
              ? 'cams'
              : id === 'f7r'
                ? 'engine'
                : id === 'night'
                  ? 'front'
                  : all && !['open', 'exploded'].includes(id)
                    ? id
                    : 'front',
      })
      return v.el.toDataURL('image/webp', 0.95).split(',')[1]
    }
    return [...v.keys, ...presets]
  })
  for (const id of process.argv.length > 2 ? process.argv.slice(2) : ids) {
    const b64 = await page.evaluate((id) => window.draw(id), id)
    await writeFile('public/images/clio/' + id + '.webp', Buffer.from(b64, 'base64'))
  }
} finally {
  await browser?.close()
  await server.close()
}
