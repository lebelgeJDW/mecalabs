import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene, Vector3 } from 'three'
import { buildEngine } from '../app/simulation/core/engine.js'
import { transmissions } from '../app/simulation/core/transmissions.js'
import model from '../app/simulation/ferrari-365/model.js'
import { mm, bankAngle, sign, stagger, world } from '../app/simulation/ferrari-365/catalog.js'
import { sprockets } from '../app/simulation/ferrari-365/dimensions.js'

const { catalog: c, dimensions: d, moving, routing } = model
const engine = buildEngine(new Scene(), model)
const cut = { mode: 'cut', face: 'chains', removed: new Set(), isolated: null, showExhaust: true }
const pivot = (key) => engine.bodies.get(key).pivot
const point = (key) => pivot(key).getWorldPosition(new Vector3())
const close = (actual, expected) => assert(Math.abs(actual - expected) < 1e-8, actual + ' ≠ ' + expected)

test('Daytona · filtre amovible, six doubles corps, deux soupapes par cylindre', () => {
  assert.equal(engine.bodies.size, 175)
  assert.equal(c.count, 12)
  assert(c.parts.carburetors[0].includes('40 DCN'))
  assert(!c.parts.injector && !c.parts.inletB && !c.parts.outletB && !c.parts.rockers)
  engine.show({ ...cut, mode: 'full', removed: new Set(['intake']) })
  engine.run(428)
  assert(!engine.bodies.get('intake').base.visible)
  for (const key of ['filters', 'carburetors', 'throttle', 'runners']) {
    let count = 0
    engine.bodies.get(key).base.traverseVisible((o) => {
      if (o.isMesh) count++
    })
    assert(count > 0, key)
  }
  engine.root.traverse((o) => {
    if (o.isMesh) assert(o.material?.isMaterial)
  })
})

test('Daytona · 4 390 cm³ et six manetons partagés sur deux tours', () => {
  close(c.bore, 81)
  close(c.stroke, 71)
  close((c.mechanism(0).pinY - c.mechanism(180).pinY) / mm, c.stroke)
  assert.equal(((c.count * Math.PI * c.bore ** 2 * c.stroke) / 4000).toFixed(2), '4390.35')
  const volume = (angle) => d.ceiling - d.crown - c.mechanism(angle).pinY
  close(volume(180) / volume(0), 8.8)
  assert.deepEqual(c.firingOrder, [1, 7, 5, 11, 3, 9, 6, 12, 2, 8, 4, 10])
  const axis = new Vector3(1, 0, 0)
  engine.show(cut)
  for (let angle = 0; angle <= 720; angle += 5) {
    engine.run(angle)
    for (let n = 1; n <= 6; n++) {
      const journal = new Vector3(c.centerX(n), c.radius, 0)
      journal.applyAxisAngle(axis, bankAngle(n) + (c.phaseOffset(n) * Math.PI) / 180)
      const rod = point('rod' + n)
      close(pivot('crank').localToWorld(journal).distanceTo(rod), 0)
      close(rod.distanceTo(point('rod' + (n + 6))), 2 * stagger)
    }
  }
})

test('Daytona · le renvoi inverse la rotation et la chaîne entraîne les quatre arbres', () => {
  engine.show(cut)
  assert.equal(moving.cams.length, 4)
  const { path } = d.chainPath()
  const route = path.getPoints()
  for (const { id } of moving.cams) {
    const { y, z } = point(id)
    const wheel = sprockets.find(([u, v]) => Math.hypot(u - z, v - y) < 1e-8)
    assert(wheel, id)
    close(Math.min(...route.map((p) => Math.hypot(p.x - z, p.y - y))), wheel[2])
  }
  for (const angle of [0, 90, 360, 540, 720]) {
    engine.run(angle)
    for (const { id } of moving.cams) close(pivot(id).rotation.x, -pivot('crank').rotation.x / 2)
  }
  for (let n = 1; n <= 12; n++) {
    for (const [key, angle, dir, lift] of [
      ['inlet', 90, -1, 8.8],
      ['outlet', 630, 1, 8.1],
    ]) {
      engine.run(c.phaseOffset(n) + angle)
      const seat = new Vector3(...world(n, c.centerX(n), moving.seatY, sign(n) * dir * moving.seatZ))
      close(seat.distanceTo(point(key + n)) / mm, lift)
      const cam = pivot((dir < 0 ? 'camL' : 'camR') + (n <= 6 ? '' : 'B'))
      const axis = cam.localToWorld(new Vector3(c.centerX(n), 0, 0))
      close(axis.distanceTo(point(key + n)), d.camDistance + lift * mm)
    }
  }
})

test('Daytona · chaque soupape d’échappement rejoint son collecteur', () => {
  engine.show(cut)
  for (let n = 1; n <= 12; n++) {
    const branch = routing.branch(n > 6 ? 1 : 0)
    const passage = branch.passage(n)
    engine.run(c.phaseOffset(n))
    close(new Vector3(...passage[0]).distanceTo(point('outlet' + n)), 0)
    assert.deepEqual(passage.at(-1), routing.exhaustPoints(n)[0])
  }
  engine.show({ ...cut, removed: new Set(['exhaustB']) })
  engine.run(642)
  assert(engine.banks[0].smoke.visible && !engine.banks[1].smoke.visible)
  const box = transmissions[c.id]
  assert.equal(box.layout, 'transaxle')
  assert.deepEqual(box.ratios, [3.08, 2.12, 1.57, 1.25, 0.96])
  close(box.final, 3.3)
})
