import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Box3, Scene, Vector3 } from 'three'
import { buildEngine } from '../app/simulation/core/engine.js'
import { repeated } from '../app/simulation/core/cycle.js'
import { transmissions } from '../app/simulation/core/transmissions.js'
import model from '../app/simulation/ferrari-250/model.js'
import {
  mm,
  bore,
  stroke,
  compression,
  bankAngle,
  sign,
  journalX,
  stagger,
  world,
} from '../app/simulation/ferrari-250/catalog.js'

const { catalog: c, dimensions: d, moving, routing } = model
const engine = buildEngine(new Scene(), model)
const cut = { mode: 'cut', face: 'intake', removed: new Set(), isolated: null, showExhaust: true }
const pivot = (key) => engine.bodies.get(key).pivot
const point = (key) => pivot(key).getWorldPosition(new Vector3())
const close = (actual, expected) => assert(Math.abs(actual - expected) < 1e-8, actual + ' ≠ ' + expected)
test('250 GTO · six doubles corps, deux soupapes par cylindre et 173 pièces finies', () => {
  const keys = c.order.flatMap((id) =>
    repeated.has(id) ? Array.from({ length: c.count }, (_, i) => id + (i + 1)) : [id],
  )
  assert.equal(keys.length, 173)
  assert.deepEqual(new Set(engine.bodies.keys()), new Set(keys))
  assert(!c.parts.injector && !c.parts.inletB && !c.parts.outletB)
  assert(c.parts.carburetors[0].includes('38 DCN'))
  engine.show(cut)
  engine.run(428)
  for (const [key, { base, id }] of engine.bodies) {
    const bounds = new Box3().setFromObject(base, true)
    assert(!bounds.isEmpty() && Number.isFinite(bounds.getSize(new Vector3()).length()), key)
    assert(c.parts[id][1].length > 45, id)
    base.traverse((o) => {
      if (o.isMesh) assert(o.material?.isMaterial, key)
    })
    engine.show({ ...cut, isolated: key })
    assert.equal([...engine.bodies.values()].filter((b) => b.base.visible).length, 1, key)
    assert(base.visible, key)
  }
})
test('250 GTO · le V12 de 2 953 cm³ partage six manetons sur 720°', () => {
  close(bore / mm, 73)
  close(stroke / mm, 58.8)
  close((c.mechanism(0).pinY - c.mechanism(180).pinY) / mm, 58.8)
  assert.equal(((c.count * Math.PI * (bore / mm) ** 2 * (stroke / mm)) / 4000).toFixed(2), '2953.21')
  const volume = (angle) => d.ceiling - d.crown - c.mechanism(angle).pinY
  close(volume(180) / volume(0), compression)
  assert.deepEqual(c.firingOrder, [1, 7, 5, 11, 3, 9, 6, 12, 2, 8, 4, 10])
  engine.show(cut)
  const axis = new Vector3(1, 0, 0)
  for (let angle = 0; angle <= 720; angle += 5) {
    engine.run(angle)
    for (let n = 1; n <= 12; n++) {
      const journal = new Vector3(journalX(n) + sign(n) * stagger, c.radius, 0)
      journal.applyAxisAngle(axis, bankAngle(n) + (c.phaseOffset(n) * Math.PI) / 180)
      close(
        pivot('crank')
          .localToWorld(journal)
          .distanceTo(point('rod' + n)),
        0,
      )
      close(
        pivot('rod' + n)
          .localToWorld(new Vector3(0, c.length, 0))
          .distanceTo(point('pin' + n)),
        0,
      )
      if (n <= 6) {
        const a = point('rod' + n),
          b = point('rod' + (n + 6))
        close(a.x - b.x, 2 * stagger)
        close(a.y, b.y)
        close(a.z, b.z)
      }
    }
    for (const key of ['camL', 'camLB']) close(pivot(key).rotation.x, pivot('crank').rotation.x / 2)
  }
})
test('250 GTO · les culbuteurs suivent la levée, les gaz rejoignent les deux collecteurs', () => {
  engine.show(cut)
  engine.run(0)
  const rocker = pivot('rockers').children[0].children[0]
  close(rocker.rotation.x, 0)
  engine.run(90)
  close(Math.abs(Math.sin(rocker.rotation.x)) * 0.53, c.maxLift[0])
  engine.run(0)
  close(rocker.rotation.x, 0)
  for (let n = 1; n <= 12; n++) {
    const branch = routing.branch(n > 6 ? 1 : 0)
    const passage = branch.passage(n)
    assert.deepEqual(passage[0], world(n, c.centerX(n), moving.seatY, sign(n) * moving.seatZ))
    assert.deepEqual(passage.at(-1), routing.exhaustPoints(n)[0])
    engine.run(c.phaseOffset(n))
    close(new Vector3(...passage[0]).distanceTo(point('outlet' + n)), 0)
  }
  engine.show({ ...cut, removed: new Set(['pipeB']) })
  engine.run(0)
  assert(engine.banks[0].smoke.visible && !engine.banks[1].smoke.visible)
})
test('250 GTO · boîte longitudinale avec cinquième en prise directe', () => {
  const box = transmissions[c.id]
  assert.equal(box.layout, 'longitudinal')
  assert.deepEqual(box.ratios, [2.22, 1.56, 1.25, 1.11, 1])
  engine.show({ ...cut, transmission: true, gear: 5 })
  const out = engine.drivetrain.parts.output
  engine.run(0)
  const start = out.rotation.x
  engine.run(180)
  close(out.rotation.x - start, -Math.PI)
})
