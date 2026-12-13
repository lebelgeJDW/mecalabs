import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Group, Scene, Vector3 } from 'three'
import { buildEngine } from '../app/simulation/core/engine.js'
import { transmissions } from '../app/simulation/core/transmissions.js'
import model from '../app/simulation/mercedes-190/model.js'
import { bore, stroke, mm, compression } from '../app/simulation/mercedes-190/catalog.js'
import { crank } from '../app/simulation/mercedes-190/dimensions.js'

const { catalog: c, dimensions: d, moving } = model
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-7, a + ' ≠ ' + b)
const state = { mode: 'cut', face: 'intake', removed: new Set(), isolated: null, showExhaust: true }
function setup() {
  const view = buildEngine(new Scene(), model)
  view.show(state)
  const pivot = (key) => view.bodies.get(key).pivot
  const world = (key) => pivot(key).getWorldPosition(new Vector3())
  return { view, pivot, world }
}
test('190 E Evo II · identité, alésage, course et volume résiduel du M 102.992', () => {
  assert.equal(c.code, 'M 102.992')
  close(bore / mm, 97.3)
  close(stroke / mm, 82.8)
  close((c.mechanism(360).pinY - c.mechanism(180).pinY) / mm, 82.8)
  assert.equal(Math.round((Math.PI * (bore / mm) ** 2 * (stroke / mm) * c.count) / 4000), 2463)
  close(compression, 10.5)
  close(1 + stroke / (d.ceiling - c.mechanism(360).pinY - d.crown), compression)
  assert.deepEqual(transmissions[c.id].ratios, [4.08, 2.52, 1.77, 1.26, 1])
})
test('190 E Evo II · un seul contrepoids par maneton, quatre cylindres inclinés à 15°', () => {
  const g = new Group()
  crank(g)
  const throws = g.children.filter((node) => node.getObjectByName('counterweight'))
  assert.equal(throws.length, 4)
  assert.deepEqual(
    throws.map((j) => j.position.x),
    [1, 2, 3, 4].map(c.centerX),
  )
  const { view, pivot, world } = setup()
  assert.equal(view.bodies.size, 103)
  assert.deepEqual(c.firingOrder, [1, 3, 4, 2])
  const axis = new Vector3(1, 0, 0)
  const unit = new Vector3(0, Math.cos(Math.PI / 12), Math.sin(Math.PI / 12))
  for (let angle = 0; angle <= 720; angle += 15) {
    view.run(angle)
    for (const [index, n] of c.firingOrder.entries()) {
      close(c.phaseOffset(n), 180 * index)
      const pin = new Vector3(c.centerX(n), c.radius, 0).applyAxisAngle(axis, Math.PI * index)
      close(
        pivot('crank')
          .localToWorld(pin)
          .distanceTo(world('rod' + n)),
        0,
      )
      const slide = world('piston' + n).sub(new Vector3(c.centerX(n), 0, 0))
      close(slide.dot(unit), c.mechanism(c.localAngle(angle, n)).pinY)
      close(slide.normalize().distanceTo(unit), 0)
    }
  }
})
test('190 E Evo II · entraînement à demi-vitesse et levée des seize soupapes par paires', () => {
  const { view, pivot } = setup()
  for (let n = 1; n <= 4; n++) {
    assert.ok(pivot('injector' + n).position.z < -2)
    for (const phase of [0, 90, 270, 450, 630]) {
      view.run(c.phaseOffset(n) + phase)
      for (const cmp of ['camL', 'camR']) close(pivot(cmp).rotation.x, pivot('crank').rotation.x / 2)
      for (const [idx, id] of ['inlet', 'outlet'].entries()) {
        const a = pivot(id + n),
          b = pivot(id + 'B' + n)
        const lift = phase === [90, 630][idx] ? c.maxLift[idx] : 0
        close((moving.seatY - a.position.y) / Math.cos(d.valveTilt), lift)
        close(a.position.y, b.position.y)
        close(a.position.x, -b.position.x)
        close(a.position.z, b.position.z)
      }
    }
  }
})
test('190 E Evo II · les deux catalyseurs sont nécessaires au trajet des gaz', () => {
  const { view } = setup()
  view.run(628)
  assert.ok(view.flow.root.visible && view.smoke.visible)
  view.show({ ...state, removed: new Set(['cat']) })
  view.run(628)
  assert.ok(!view.flow.root.visible && !view.smoke.visible)
  view.show(state)
  view.run(628)
  assert.ok(view.flow.root.visible && view.smoke.visible)
})
