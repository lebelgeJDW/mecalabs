import { test, after, before } from 'node:test'
import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { preview } from 'vite'

let server, browser
before(async () => {
  server = await preview({ configFile: false, preview: { host: '127.0.0.1', port: 0 } })
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
    args:
      process.platform === 'darwin'
        ? ['--use-angle=metal', '--enable-gpu']
        : ['--enable-unsafe-swiftshader'],
  })
})
after(async () => {
  await browser?.close()
  await server?.close()
})
async function open(t, path = '', width = 1440) {
  const page = await browser.newPage({ viewport: { width, height: 900 } })
  const errors = []
  page.setDefaultTimeout(15000)
  page.on('pageerror', (err) => errors.push(err.message))
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(response.status() + ' ' + response.url())
  })
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text().slice(0, 200))
  })
  t.after(async () => {
    await page.close()
    assert.deepEqual(errors, [])
  })
  const { port } = server.httpServer.address()
  await page.goto('http://127.0.0.1:' + port + '/' + path)
  return page
}
async function ready(page, name) {
  await page.locator('h1', { hasText: name }).waitFor()
  await page.locator('#viewer canvas').waitFor()
  await page.locator('#load').waitFor({ state: 'hidden' })
  assert.equal(await page.locator('canvas').count(), 1)
}
async function choose(page, name) {
  await page.click('.switch-trigger')
  await page.fill('#engine-list input', name)
  await page.locator('.engine-item', { hasText: name }).click()
  await ready(page, name)
}
test('Le partage de l’accueil présente MécaLab même sans JavaScript', async (t) => {
  const page = await browser.newPage({ javaScriptEnabled: false })
  t.after(() => page.close())
  await page.goto('http://127.0.0.1:' + server.httpServer.address().port + '/')
  const meta = (key) => page.locator(`meta[property="${key}"], meta[name="${key}"]`).getAttribute('content')
  const title = 'MécaLab · Moteurs en 3D'
  assert.equal(await page.title(), title)
  assert.equal(await meta('og:title'), title)
  assert.equal(await meta('twitter:title'), title)
  assert.equal(await meta('og:url'), 'https://mecalabs.vercel.app/')
  const image = await meta('og:image')
  assert.equal(image, 'https://mecalabs.vercel.app/mecalab-partage.png')
  assert.equal(await meta('twitter:image'), image)
  const response = await page.request.get(new URL(new URL(image).pathname, page.url()).href)
  assert.equal(response.status(), 200)
  assert.equal(response.headers()['content-type'], 'image/png')
  const png = await response.body()
  assert.equal(png.readUInt32BE(16), Number(await meta('og:image:width')))
  assert.equal(png.readUInt32BE(20), Number(await meta('og:image:height')))
})

test('Le titre du moteur ne remplace le titre du site que sur un lien de modèle', async (t) => {
  const p = await open(t)
  await ready(p, 'BMW 330i')
  assert.equal(await p.title(), 'MécaLab · Moteurs en 3D')
  await choose(p, 'Toyota')
  assert.match(await p.title(), /Toyota/)
  await p.goBack()
  await ready(p, 'BMW 330i')
  assert.equal(await p.title(), 'MécaLab · Moteurs en 3D')
})

test('Le changement conserve le montage, la coupe, le cylindre et la position du cycle', async (t) => {
  const p = await open(t)
  await ready(p, 'BMW 330i')
  await p.click('[data-cyl="6"]')
  await p.fill('#find', 'piston')
  await p.click('[data-id="piston"] .selectpart')
  await p.click('[data-phase="1"]')
  await p.click('#isolate')
  await p.click('#back')
  await p.click('#remove')
  assert.equal(await p.textContent('#count'), '154 / 155')
  await choose(p, 'Toyota')
  assert.equal(await p.locator('[data-cyl]').count(), 4)
  assert.equal(await p.textContent('#count'), '108 / 108')
  assert.match(p.url(), /moteur=toyota/)
  await p.click('#all')
  await p.click('#hideCyl')
  await p.click('#play')
  await p.waitForFunction(() => document.querySelector('output').innerText !== '428°')
  await choose(p, 'BMW 330i')
  assert.equal(await p.textContent('output'), '296°')
  assert.equal(await p.textContent('#cycleName'), 'Cylindre 6')
  assert.equal(await p.inputValue('#find'), 'piston')
  assert.equal(await p.textContent('#count'), '154 / 155')
  assert.equal(await p.getAttribute('[data-mode=cut]', 'aria-pressed'), 'true')
  await p.click('#remove')
  await p.click('#turn')
  assert.equal(await p.getAttribute('#turn', 'aria-pressed'), 'false')
  await p.click('#driveSide')
  assert.match(await p.textContent('#partName'), /chaîne/i)
  await p.click('[data-mode="exploded"]')
  await p.click('#reset')
  assert.equal(await p.textContent('#count'), '155 / 155')
  await p.goBack()
  await ready(p, 'Toyota')
  assert.equal(await p.textContent('#count'), '92 / 108')
  assert.equal(await p.getAttribute('#play', 'aria-label'), 'Lire le cycle')
  await p.goForward()
  await ready(p, 'BMW 330i')
})
test('La R.S. 250 se démonte, affiche son turbo et conserve son cycle en changeant de moteur', async (t) => {
  const p = await open(t, '?moteur=renault')
  await ready(p, 'Renault Mégane III R.S. 250')
  assert.equal(await p.textContent('#count'), '119 / 119')
  await p.click('[data-id=cover] .eye')
  await p.click('[data-mode=cut]')
  assert.equal(await p.getAttribute('#turn', 'aria-pressed'), 'false')
  await p.click('#driveSide')
  assert.match(await p.textContent('#partName'), /Courroie de distribution/)
  await p.click('[data-cyl="3"]')
  await p.click('[data-phase="2"]')
  await p.fill('#find', 'twin scroll')
  await p.click('[data-id=turbo] .selectpart')
  assert.equal(await p.getAttribute('#turn', 'aria-pressed'), 'true')
  await p.click('#isolate')
  await ready(p, 'Turbine twin-scroll')
  await p.click('#back')
  await choose(p, 'Toyota')
  await choose(p, 'Renault')
  assert.equal(await p.textContent('#count'), '118 / 119')
  assert.equal(await p.textContent('output'), '428°')
  assert.equal(await p.textContent('#cycleName'), 'Cylindre 3')
  await p.click('#reset')
  assert.equal(await p.textContent('#count'), '119 / 119')
})
test('Le V12 change de banc en coupe, isole le piston 12 et conserve son état', async (t) => {
  const p = await open(t, '?moteur=lamborghini')
  await ready(p, 'Lamborghini Revuelto')
  assert.equal(await p.textContent('#count'), '234 / 234')
  assert.equal(await p.locator('[data-cyl]').count(), 12)
  assert.match(await p.textContent('.caption'), /V12 à 60°/)
  await p.click('[data-mode=cut]')
  const first = await p.locator('#axis').innerHTML()
  await p.click('[data-cyl="12"]')
  await p.click('[data-phase="2"]')
  await p.waitForFunction((a) => document.querySelector('#axis').innerHTML !== a, first)
  assert.equal(await p.textContent('#cycleName'), 'Cylindre 12')
  await p.click('#isolate')
  await ready(p, 'Piston')
  await p.click('#back')
  await p.click('#remove')
  assert.equal(await p.textContent('#count'), '233 / 234')
  await p.click('[data-cyl="1"]')
  await p.click('#driveSide')
  assert.match(await p.textContent('#partName'), /Chaîne/)
  await choose(p, 'BMW 330i')
  await choose(p, 'Lamborghini')
  assert.equal(await p.textContent('#count'), '233 / 234')
  await p.click('#reset')
  assert.equal(await p.textContent('#count'), '234 / 234')
})
test('La M4 présente ses deux turbos et son injection directe', async (t) => {
  const p = await open(t, '?moteur=m4')
  await ready(p, 'M4 Competition')
  assert.equal(await p.textContent('#count'), '152 / 152')
  await p.click('[data-phase="0"]')
  assert.match(await p.textContent('#phaseText'), /directement/)
  await p.fill('#find', 'rotor')
  for (const id of ['rotor', 'rotorB']) {
    await p.click('[data-id="' + id + '"] .selectpart')
    await p.click('#isolate')
    await p.click('#back')
  }
  await p.fill('#find', '')
  await p.click('[data-id=chain] .selectpart')
  await p.click('[data-mode=full]')
  await choose(p, 'BMW 330i')
  assert.equal(await p.textContent('#count'), '155 / 155')
})
test('Le Dokker expose les deux chaînes, les injecteurs directs et le filtre à particules', async (t) => {
  const p = await open(t, '?moteur=dacia')
  await ready(p, 'Dacia Dokker 1.3 TCe')
  assert.equal(await p.textContent('#count'), '120 / 120')
  await p.click('[data-id=charge] .eye')
  await p.click('[data-mode=cut]')
  await p.click('[data-phase="0"]')
  assert.match(await p.textContent('#phaseText'), /directement/)
  await p.click('#driveSide')
  assert.match(await p.textContent('#partName'), /Chaîne de distribution/)
  await p.fill('#find', 'chaîne')
  await p.click('[data-id=upper] .selectpart')
  await p.click('#isolate')
  await ready(p, 'Chaîne de pompe à huile')
  await p.click('#back')
  await p.fill('#find', 'fap')
  await p.click('[data-id=gpf] .selectpart')
  await p.click('[data-id=gpf] .eye')
  await choose(p, 'Renault')
  await choose(p, 'Dokker')
  assert.equal(await p.textContent('#count'), '118 / 120')
  assert.equal(await p.inputValue('#find'), 'fap')
  await p.click('#reset')
  assert.equal(await p.textContent('#count'), '120 / 120')
})
test('Chaque fiche illustrée et chaque vidéo appartiennent au bon moteur', async (t) => {
  const p = await open(t, '?moteur=toyota')
  await ready(p, 'Toyota')
  for (const [id, n] of [
    ['toyota', 33],
    ['bmw', 24],
    ['renault', 40],
    ['lamborghini', 28],
    ['m4', 25],
    ['dacia', 26],
  ]) {
    if (id === 'dacia') await choose(p, 'Dokker')
    if (id === 'm4') await choose(p, 'M4 Competition')
    if (id === 'bmw') await choose(p, 'BMW 330i')
    if (id === 'renault') await choose(p, 'Renault')
    if (id === 'lamborghini') await choose(p, 'Lamborghini')
    await p.click('#sources')
    await p.locator('dialog section').first().waitFor()
    assert.equal(await p.locator('dialog a').count(), n)
    assert.equal(
      await p.locator('dialog section').count(),
      id === 'dacia' ? 13 : ['renault', 'lamborghini', 'm4'].includes(id) ? 11 : 9,
    )
    assert.equal(await p.locator('.plate img').first().getAttribute('src'), '/images/' + id + '/1000.jpg')
    const plate = p.locator('dialog section img[src="/images/' + id + '/1010.jpg"]')
    await plate.scrollIntoViewIfNeeded()
    await plate.evaluate((img) => img.decode())
    await p.click('dialog nav button:first-child')
    for (const name of ['demo', 'moteur']) {
      if (name === 'moteur') await p.click('.clips button:last-child')
      await p.waitForFunction(() => document.querySelector('video')?.readyState >= 1)
      const video = p.locator('video')
      assert.equal(await video.getAttribute('src'), '/media/' + id + '-' + name + '.mp4')
      assert(Math.abs((await video.evaluate((v) => v.duration)) - 30) < 0.25)
    }
    await p.keyboard.press('Escape')
    await p.locator('dialog').waitFor({ state: 'detached' })
  }
})
test('Les commandes restent accessibles sur téléphone, tablette et ordinateur', async (t) => {
  const p = await open(t, '?moteur=inconnu', 390)
  await ready(p, 'BMW 330i')
  assert.deepEqual(await p.locator('header .identity button').allTextContents(), ['Moteurs'])
  await choose(p, 'Toyota')
  for (const name of ['Toyota', 'Renault', 'Lamborghini', 'M4 Competition', 'Dokker']) {
    if (name !== 'Toyota') await choose(p, name)
    for (const mode of ['full', 'cut']) {
      await p.click('[data-mode=' + mode + ']')
      for (const width of [320, 375, 390, 412, 540, 768, 860, 1024, 1180, 1440]) {
        await p.setViewportSize({ width, height: 844 })
        const problems = await p.evaluate(() => {
          const rect = (selector) => document.querySelector(selector).getBoundingClientRect()
          const overlap = (a, b) =>
            a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top
          const problems = []
          if (document.documentElement.scrollWidth > innerWidth) problems.push('overflow')
          if (overlap(rect('#viewOptions'), rect('.tools'))) problems.push('tools')
          if (overlap(rect('.identity'), rect('.actions'))) problems.push('menu')
          if (overlap(rect('.identity'), rect('.tabs'))) problems.push('tabs')
          if (rect('.actions').right > innerWidth) problems.push('header')
          if (rect('[data-cyl]:last-child').right > rect('aside').right) problems.push('cylindres')
          if (rect('#all').right > innerWidth) problems.push('list')
          return problems
        })
        assert.deepEqual(problems, [], 'largeur ' + width + ' ' + mode + ' ' + problems.join(', '))
      }
    }
  }
})

test('Un clic identifie la pièce sur le modèle. Une rotation conserve la sélection.', async (t) => {
  const page = await open(t)
  await ready(page, 'BMW 330i')
  const canvas = await page.locator('#viewer canvas').boundingBox()
  const x = canvas.x + canvas.width * 0.5,
    y = canvas.y + canvas.height * 0.49
  await page.fill('#find', 'vanos')
  await page.mouse.move(x, y)
  const name = await page.locator('#tip').innerText()
  await page.mouse.click(x, y)
  assert.equal(await page.inputValue('#find'), '')
  assert.equal(await page.locator('#partName').textContent(), name)
  const axis = page.locator('#axis').first()
  const original = await axis.innerHTML()
  await page.mouse.down()
  await page.mouse.move(x + canvas.width * 0.22, y, { steps: 10 })
  await page.mouse.up()
  assert.notEqual(await axis.innerHTML(), original)
  assert.equal(await page.locator('#partName').textContent(), name)
  await page.click('#fit')
  await page.click('#all')
  await page.click('#hideAll')
  assert.equal(await page.textContent('#count'), '0 / 155')
  await page.click('#empty .restore')
  assert.equal(await page.textContent('#count'), '155 / 155')
})

test('Les six transmissions se pilotent en coupe et restent accessibles sur mobile', async (t) => {
  const p = await open(t, '?moteur=dacia&transmission=1', 390)
  await ready(p, 'Dokker')
  for (const [name, n] of [
    ['Dokker', 6],
    ['BMW 330i', 5],
    ['Lamborghini', 8],
    ['Renault', 6],
    ['Toyota', 5],
    ['M4 Competition', 8],
  ]) {
    if (name !== 'Dokker') await choose(p, name)
    assert.equal(await p.getAttribute('#transmission', 'aria-pressed'), 'true')
    assert.equal(await p.locator('[data-gear]').count(), n + 1)
    await p.click('[data-gear="2"]')
    assert.equal(await p.getAttribute('[data-mode=cut]', 'aria-pressed'), 'true')
    assert.equal(await p.getAttribute('[data-gear="2"]', 'aria-pressed'), 'true')
    if (name === 'Lamborghini') assert.equal((await p.textContent('#clutch')).trim(), 'Pairs')
    await p.click('#clutch')
    assert.match(await p.textContent('#partName'), /embrayage/i)
    await p.click('[data-gear="0"]')
    assert.equal(await p.textContent('#gearControls output'), 'Point mort')
    for (const width of [320, 390, 870, 1440]) {
      await p.setViewportSize({ width, height: 844 })
      const fits = await p.evaluate(() => {
        const rect = (sel) => document.querySelector(sel).getBoundingClientRect()
        const bar = rect('#gearControls'),
          tools = rect('.tools'),
          switcher = rect('#transmission'),
          tags = rect('#marks')
        return (
          bar.left >= 0 &&
          bar.right <= innerWidth &&
          (bar.top >= tools.bottom || bar.right <= tools.left) &&
          (switcher.top >= tags.bottom || switcher.right <= tags.left)
        )
      })
      assert(fits, name + ' ' + width)
    }
  }
  await p.click('#transmission')
  await p.locator('#viewOptions').waitFor()
  await p.fill('#find', 'embrayage')
  await p.click('[data-id="clutch"] .selectpart')
  assert.equal(await p.getAttribute('#transmission', 'aria-pressed'), 'true')
  await p.click('#isolate')
  await p.locator('#back').waitFor()
  assert.equal(await p.locator('#gearControls').count(), 0)
  await p.click('#back')
  await p.click('[data-mode=exploded]')
  await p.click('[data-gear="3"]')
  assert.equal(await p.getAttribute('[data-mode=exploded]', 'aria-pressed'), 'true')
})

test('Le SHA s’ouvre en éclaté, se démonte et conserve son état entre deux visites', async (t) => {
  const p = await open(t, '?carburateur=sha-15-15')
  await ready(p, 'SHA 15/15 C')
  assert.match(p.url(), /carburateur=sha-15-15/)
  assert.equal(await p.getAttribute('[data-mode=exploded]', 'aria-pressed'), 'true')
  assert.equal(await p.textContent('#count'), '38 / 38')
  assert.equal(await p.locator('#viewer canvas').count(), 1)
  await p.click('[data-key=slide]')
  assert.equal(await p.textContent('#partName'), 'Boisseau plat')
  await p.fill('#find', '1486.68')
  await p.click('[data-id=jet] .selectpart')
  await p.click('#isolate')
  await ready(p, 'Gicleur principal')
  await p.click('#back')
  await p.click('#remove')
  await p.selectOption('#dock select', 'bowl')
  assert.equal(await p.locator('.row').count(), 8)
  await p.click('#play')
  await p.waitForFunction(() => Number(document.querySelector('#travel').value) < 95)
  await choose(p, 'Toyota')
  await p.goBack()
  await ready(p, 'SHA 15/15 C')
  assert.equal(await p.textContent('#count'), '37 / 38')
  assert.equal(await p.inputValue('#dock select'), 'bowl')
  assert.equal(await p.getAttribute('#play', 'aria-label'), 'Animer')
  await p.click('#reset')
  await p.click('[data-mode=cut]')
  await p.click('#dock [aria-pressed]')
  assert.equal(await p.getAttribute('#dock [aria-pressed]', 'aria-pressed'), 'true')
  await p.click('#sources')
  await p.locator('dialog .sheet').waitFor()
  assert.equal(await p.locator('dialog .links a').count(), 20)
  await p.keyboard.press('Escape')
  await p.click('[data-mode=exploded]')
  for (const width of [320, 375, 390, 540, 860, 1024, 1180, 1440]) {
    await p.setViewportSize({ width, height: 844 })
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth), false)
  }
})

test('Audi RS 2 · la vue de distribution suit la courroie avant et la chaîne arrière', async (t) => {
  const p = await open(t, '?moteur=audi-rs2')
  await ready(p, 'Audi RS 2 Avant')
  await p.click('[data-id=chain] .selectpart')
  await p.locator('[data-mode=cut][aria-pressed=true]').waitFor()
  // The projected Z axis points left when looking at the belt and right from the flywheel.
  const checkEnd = (side) =>
    p.waitForFunction((side) => {
      const z = [...document.querySelectorAll('#axis text')].find((t) => t.textContent.trim() === 'Z')
      return z && (Number(z.getAttribute('x')) - 45) * side > 30
    }, side)
  await checkEnd(-1)
  await p.click('[data-id=upper] .selectpart')
  await checkEnd(1)
  assert.match(await p.textContent('#partName'), /chaîne/i)
  await p.click('[data-id=chain] .selectpart')
  await checkEnd(-1)
})

test('Audi TT RS · démonter le cache et distinguer les deux circuits d’injection', async (t) => {
  const p = await open(t, '?moteur=audi-tt')
  await ready(p, 'Audi TT RS')
  await p.click('[data-id=cover] .selectpart')
  await p.click('#remove')
  assert.equal(await p.textContent('#count'), '129 / 130')
  await p.fill('#find', 'injection indirecte')
  await p.click('[data-id=mpi] .selectpart')
  await p.click('#isolate')
  assert.match(await p.textContent('h1'), /MPI/)
  await p.click('#back')
  await p.fill('#find', 'FSI')
  await p.click('[data-id=injector] .selectpart')
  await p.click('[data-cyl="5"]')
  await p.click('#isolate')
  assert.match(await p.textContent('h1'), /Injecteur direct FSI/)
  await p.click('#back')
  await p.fill('#find', 'intermédiaire')
  await p.click('[data-id=intermediate] .selectpart')
  assert.equal(await p.getAttribute('[data-mode=cut]', 'aria-pressed'), 'true')
  const before = await p.textContent('output')
  await p.click('#play')
  await p.waitForFunction((angle) => document.querySelector('output').textContent !== angle, before)
  await p.click('#reset')
  assert.equal(await p.textContent('#count'), '130 / 130')
})

const collections = {
  Mercedes: [
    'mercedes-300sl',
    'mercedes-190',
    'mercedes-600',
    'mercedes-e55',
    'mercedes-c63',
    'mercedes-gts',
  ],
  Audi: ['audi-quattro', 'audi-rs2', 'audi-rs4', 'audi-r8', 'audi-tt', 'audi-rs6'],
  Ferrari: ['ferrari-250', 'ferrari-365', 'ferrari-tr', 'ferrari-f40', 'ferrari-458', 'ferrari-laf'],
  Porsche: ['porsche-356', 'porsche-917', 'porsche-rs', 'porsche-930', 'porsche-gt', 'porsche-gt3'],
}

test('Le menu reste lisible et accessible au clavier et sur mobile', async (t) => {
  const p = await open(t)
  await ready(p, 'BMW')
  const menu = p.locator('#engine-list')
  for (const [width, height] of [
    [1440, 900],
    [980, 700],
    [812, 375],
    [390, 844],
    [320, 568],
  ]) {
    await p.setViewportSize({ width, height })
    await p.click('.switch-trigger')
    const top = (await menu.boundingBox()).y
    const items = menu.locator('.engine-item')
    assert.equal(await items.count(), 30)
    assert.ok(
      await items.evaluateAll((list) =>
        list.every((item) => item.scrollHeight <= item.clientHeight + 1 && item.clientHeight >= 72),
      ),
      'Le menu complet doit conserver la hauteur des vignettes',
    )
    for (const brand of Object.keys(collections)) {
      if (await menu.locator('select').isVisible()) await menu.locator('select').selectOption(brand)
      else await menu.locator('.brand-filters button', { hasText: brand }).click()
      assert.equal(await items.count(), 6)
      assert.ok(
        await items.evaluateAll(
          (list, name) =>
            list.every(
              (item) =>
                item.textContent.includes(name) &&
                item.scrollHeight <= item.clientHeight + 1 &&
                item.scrollWidth <= item.clientWidth + 1 &&
                item.querySelector('strong').getBoundingClientRect().height > 12,
            ),
          brand,
        ),
      )
      await items.last().click({ trial: true })
      assert.equal((await menu.boundingBox()).y, top)
      await menu.locator('.engine-item').first().click({ trial: true })
    }
    await p.keyboard.press('Escape')
    await menu.waitFor({ state: 'detached' })
    assert.ok(await p.locator('.switch-trigger').evaluate((el) => el === document.activeElement))
  }
  await p.click('.switch-trigger')
  await menu.locator('input').fill('m113')
  await p.keyboard.press('ArrowDown')
  await p.keyboard.press('Enter')
  await ready(p, 'Mercedes E 55 AMG')
})

for (const [brand, ids] of Object.entries(collections)) {
  test(brand + ' · vues, changement de banc, transmission, dossiers et films', async (t) => {
    const p = await open(t, '?moteur=' + ids[0], 390)
    await ready(p, brand)
    for (const [index, id] of ids.entries()) {
      const { catalog: c } = await import('../app/simulation/' + id + '/catalog.js')
      if (index) await choose(p, c.name)
      assert.equal(new URL(p.url()).searchParams.get('moteur'), id)
      assert.equal(await p.locator('[data-cyl]').count(), c.count)
      const first = await p.locator('[data-cyl="1"]').boundingBox()
      if (c.count === 5 || id === 'mercedes-300sl' || id === 'mercedes-190') {
        assert.equal(await p.locator('.banks').count(), 0)
        const last = await p.locator('[data-cyl="' + c.count + '"]').boundingBox()
        assert.ok(last.x > first.x && Math.abs(first.y - last.y) < 1)
      } else {
        assert.equal(await p.locator('.banks span').count(), 2)
        const second = await p.locator('[data-cyl="' + (1 + c.count / 2) + '"]').boundingBox()
        assert.ok(Math.abs(first.x - second.x) < 1 && first.y < second.y)
      }
      await p.click('[data-mode=cut]')
      await p.click('[data-cyl]:last-child')
      await p.click('[data-phase="2"]')
      assert.equal(await p.textContent('#cycleName'), 'Cylindre ' + c.count)
      assert.equal(await p.textContent('output'), '428°')
      await p.click('#driveSide')
      await p.click('#transmission')
      if (id === 'mercedes-600') {
        assert.equal((await p.textContent('#clutch')).trim(), 'Disques')
        await p.click('#clutch')
        assert.match(await p.textContent('#partName'), /multidisque/)
      }
      if (id === 'audi-tt') {
        assert.match(await p.textContent('.caption'), /S tronic DQ500/)
        assert.equal(await p.locator('[data-gear]').count(), 8)
        await p.click('[data-gear="5"]')
        assert.match(await p.textContent('#gearControls output'), /Pont 4,059/)
        assert.equal(await p.textContent('#clutch'), 'Impairs')
        await p.click('[data-gear="6"]')
        assert.match(await p.textContent('#gearControls output'), /Pont 3,450/)
        assert.equal(await p.textContent('#clutch'), 'Pairs')
      }
      await p.locator('[data-gear]').last().click()
      await p.click('#transmission')
      await p.click('[data-mode=exploded]')
      await p.click('#reset')
      await p.click('#sources')
      await p.locator('dialog section img').first().waitFor()
      assert.equal(await p.locator('dialog section').count(), 3)
      await p.locator('dialog img').evaluateAll((imgs) => Promise.all(imgs.map((img) => img.decode())))
      await p.click('dialog nav button:first-child')
      for (const type of ['demo', 'moteur']) {
        if (type === 'moteur') await p.click('.clips button:last-child')
        await p.waitForFunction(() => document.querySelector('video')?.readyState >= 1)
        const video = p.locator('video')
        assert.equal(await video.getAttribute('src'), '/media/' + id + '-' + type + '.mp4')
        assert.ok(Math.abs((await video.evaluate((v) => v.duration)) - 30) < 0.1)
      }
      await p.keyboard.press('Escape')
      await p.locator('dialog').waitFor({ state: 'detached' })
      await p.setViewportSize({ width: [320, 768, 1024, 1180, 1440, 390][index], height: 844 })
    }
    await choose(p, 'BMW 330i')
  })
}

test('Clio Williams · vues, repères, boîte, démontage et navigation', async (t) => {
  const p = await open(t, '?voiture=clio-williams')
  await ready(p, 'Clio Williams')
  const capture = async (name) => {
    if (process.env.CLIO_QA)
      await p.screenshot({ path: process.env.CLIO_QA + '/' + name + '.jpg', quality: 94 })
  }
  assert.equal(await p.textContent('#count'), '172 / 172')
  await p.waitForFunction(() =>
    Array.from(document.querySelectorAll('aside img')).every((img) => img.naturalWidth),
  )
  await capture('full')
  const canvas = p.locator('#viewer canvas')
  const rect = await canvas.boundingBox()
  await canvas.click({ position: { x: rect.width * 0.65, y: rect.height * 0.5 } })
  assert.equal(await p.textContent('#partName'), 'Porte conducteur')
  await p.mouse.move(0, 0)
  await p.click('#marks')
  await p.click('[data-key=wheelFL]')
  assert.equal(await p.textContent('#partName'), 'Roue avant gauche')
  await p.click('#remove')
  await p.click('#marks')
  await p.click('[data-panel=hood]')
  await p.click('[data-panel=doors]')
  await p.click('[data-gear="5"]')
  await p.click('#play')
  await p.locator('#viewer canvas').focus()
  await p.keyboard.press('ArrowRight')
  assert.equal(await p.inputValue('#travel'), '5')
  assert.equal(await p.getAttribute('#play', 'aria-label'), 'Suspendre')
  await choose(p, 'Toyota')
  await p.goBack()
  await ready(p, 'Clio Williams')
  assert.equal(await p.textContent('#count'), '171 / 172')
  assert.equal(await p.getAttribute('[data-panel=hood]', 'aria-pressed'), 'true')
  assert.equal(await p.getAttribute('[data-gear="5"]', 'aria-pressed'), 'true')
  assert.equal(await p.getAttribute('#play', 'aria-label'), 'Animer la mécanique')
  await p.click('#reset')
  await p.click('[data-mode=cut]')
  await p.click('#play')
  await capture('cut')
  await p.selectOption('[aria-label="Angle de vue"]', 'engine')
  await capture('motor')
  await p.click('[data-lab=motor]')
  await p.locator('#phase').fill('450')
  assert.equal(await p.textContent('.stroke-name'), 'Admission')
  await capture('cycle')
  await p.click('[data-lab=electric]')
  await p.click('#supply')
  assert.match(await p.textContent('.reading'), /Sous tension/)
  await capture('electric')
  await p.click('[data-id=fuseBox] .eye')
  assert.match(await p.textContent('.reading'), /Circuit ouvert/)
  await p.click('.reading button')
  assert.match(await p.textContent('.reading'), /Sous tension/)
  await p.selectOption('[aria-label="Branche électrique"]', 'cooling')
  await p.click('#supply')
  await capture('cooling')
  for (const [width, branch] of [
    [320, 'engine'],
    [390, 'start'],
    [860, 'charge'],
    [1440, 'lights'],
  ]) {
    await p.setViewportSize({ width, height: 900 })
    await p.selectOption('[aria-label="Branche électrique"]', branch)
    await p.locator('.route button').first().click()
    await p.waitForTimeout(210)
    const fits = await p.evaluate(
      () =>
        document.querySelector('.route').getBoundingClientRect().right <=
          document.querySelector('#dock').getBoundingClientRect().right &&
        document.querySelector('#dock').scrollWidth <= document.querySelector('#dock').clientWidth + 1,
    )
    assert.ok(fits, 'Branche ' + branch + ' à ' + width + ' px')
    await capture('route' + width)
  }
  await p.click('[data-lab=car]')
  assert.equal(await p.getAttribute('[data-panel=lights]', 'aria-pressed'), 'true')
  await p.click('[data-mode=exploded]')
  await p.selectOption('[aria-label="Ensemble à examiner"]', 'engine')
  await p.click('#play')
  await p.waitForFunction(() => Number(document.querySelector('#travel').value) > 85)
  await p.click('#play')
  await p.fill('#find', 'bielle')
  assert.equal(await p.locator('.row').count(), 4)
  await p.click('[data-id=rods1] .selectpart')
  await p.click('#isolate')
  await ready(p, 'Bielle 2')
  await p.click('#back')
  await p.click('#videos')
  await p.waitForFunction(() => document.querySelector('dialog video')?.duration === 30)
  await p.keyboard.press('Escape')
  await p.click('#sources')
  await p.locator('dialog .plates').first().waitFor()
  await p.keyboard.press('Escape')
  await p.click('#reset')
  for (const width of [320, 375, 390, 412, 540, 768, 860, 975, 1024, 1180, 1261, 1440]) {
    await p.setViewportSize({ width, height: 844 })
    const errors = await p.evaluate(() => {
      const r = (sel) => document.querySelector(sel).getBoundingClientRect()
      const problems = []
      if (document.documentElement.scrollWidth > innerWidth) problems.push('page')
      if (r('.identity').right > r('.actions').left || r('.actions').right > innerWidth)
        problems.push('header')
      if (innerWidth > 850 && r('.identity').right > r('.tabs').left) problems.push('tabs')
      if (r('.slider').right > r('#dock').right) problems.push('dock')
      return problems
    })
    if (width === 390 || width === 860) await capture('app' + width)
    assert.deepEqual(errors, [], 'largeur ' + width + ' ' + errors.join(', '))
  }
  await choose(p, 'BMW 330i')
  await p.goBack()
  await ready(p, 'Clio Williams')
})
