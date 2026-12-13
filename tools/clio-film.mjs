import { build } from 'esbuild'
import { chromium } from 'playwright'
import { readFile, writeFile } from 'node:fs/promises'
import { encode, fps } from './encode.mjs'
const code = await build({
  stdin: { contents: "import {init} from './tools/clio-film.js';init()", resolveDir: process.cwd() },
  bundle: true,
  format: 'iife',
  target: 'es2022',
  write: false,
})
const font = await readFile(
  'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  'base64',
)
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
  args:
    process.platform === 'darwin' ? ['--use-angle=metal', '--enable-gpu'] : ['--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } })
  await page.setContent(
    '<style>body{margin:0}main{width:100%;height:100vh}@font-face{font-family:Inter;font-weight:100 900;src:url(data:font/woff2;base64,' +
      font +
      ')}</style><main></main>',
  )
  await page.evaluate(() => document.fonts.load('600 30px Inter'))
  await page.addScriptTag({ content: code.outputFiles[0].text })
  const frame = async (n) => Buffer.from(await page.evaluate((t) => window.draw(t), n / fps), 'base64')
  if (process.argv[2] === 'preview') {
    for (const n of [1, 4, 9, 13, 16, 20, 23, 26, 29])
      await writeFile('../work/clio/shot' + n + '.jpg', await frame(n * fps))
  } else await encode('clio-williams', frame)
} finally {
  await browser.close()
}
