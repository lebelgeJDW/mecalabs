import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene, Vector3 } from 'three'
import { buildEngine } from '../app/simulation/core/engine.js'
import { transmissions } from '../app/simulation/core/transmissions.js'
import model from '../app/simulation/mercedes-300sl/model.js'
import { mm, bore, stroke, compression } from '../app/simulation/mercedes-300sl/catalog.js'

const { catalog: c, dimensions: d, moving } = model
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-7, a + ' ≠ ' + b)
const state = { mode: 'cut', face: 'cut', removed: new Set(), isolated: null, showExhaust: true }
function setup() {
  const view = buildEngine(new Scene(), model)
  view.show(state)
  const pivot = (key) => view.bodies.get(key).pivot
  const world = (key) => pivot(key).getWorldPosition(new Vector3())
  return { view, pivot, world }
}
test('300 SL · cylindrée, volume résiduel et rapports du coupé W 198 I', () => {
  assert.equal(c.code, 'M 198 I')
  assert.deepEqual(c.firingOrder, [1, 5, 3, 6, 2, 4])
  close(bore / mm, 85)
  close(stroke / mm, 88)
  assert.equal(Math.round((Math.PI * (bore / mm) ** 2 * (stroke / mm) * c.count) / 4000), 2996)
  close(1 + stroke / (d.ceiling - c.mechanism(360).pinY - d.crown), compression)
  close(compression, 8.55)
  assert.deepEqual(transmissions[c.id].ratios, [3.34, 1.97, 1.39, 1])
})
test('300 SL · six équipages mobiles à 45° et allumage tous les 120°', () => {
  const { view, world, pivot } = setup()
  const axis = new Vector3(1, 0, 0)
  const direction = new Vector3(0, Math.SQRT1_2, -Math.SQRT1_2)
  assert.equal(view.bodies.size, 108)
  for (const [i, n] of c.firingOrder.entries()) {
    const phase = i * 120
    close(c.phaseOffset(n), phase)
    const journal = new Vector3(c.centerX(n), c.radius, 0).applyAxisAngle(axis, (phase * Math.PI) / 180)
    for (let angle = 0; angle <= 720; angle += 15) {
      view.run(angle)
      const rod = world('rod' + n)
      close(rod.distanceTo(world('pin' + n)), c.length)
      close(rod.distanceTo(pivot('crank').localToWorld(journal.clone())), 0)
      const slide = world('piston' + n).sub(new Vector3(c.centerX(n), 0, 0))
      close(slide.dot(direction), c.mechanism(c.localAngle(angle, n)).pinY)
      close(slide.normalize().distanceTo(direction), 0)
    }
  }
})
test('300 SL · chaîne double, douze culbuteurs et injecteurs latéraux', () => {
  const { view, pivot } = setup()
  assert.equal(view.bodies.has('camR'), false)
  assert.equal(pivot('chain').children.length, 2)
  const arms = pivot('rockers').children.filter((o) => o.isGroup)
  assert.equal(arms.length, 12)
  for (let n = 1; n <= 6; n++) {
    assert.equal(view.bodies.has('inletB' + n), false)
    assert.equal(view.bodies.has('outletB' + n), false)
    const injector = pivot('injector' + n).position
    assert.ok(injector.y < d.ceiling && injector.y > d.ceiling - stroke / (compression - 1))
    assert.ok(Math.abs(injector.z + bore / 2) < 0.05)
    for (const angle of [90, 270, 450, 630]) {
      view.run(c.phaseOffset(n) + angle)
      close(pivot('camL').rotation.x, pivot('crank').rotation.x / 2)
      for (const [i, id] of ['inlet', 'outlet'].entries()) {
        const lift = angle === [90, 630][i] ? c.maxLift[i] : 0
        close(moving.seatY - pivot(id + n).position.y, lift)
        close(1.01 * Math.sin(arms[2 * (n - 1) + i].rotation.x), lift)
      }
    }
  }
})
test('300 SL · la fumée et le flux suivent l’assemblage des deux collecteurs', () => {
  const { view } = setup()
  view.run(628)
  assert.ok(view.flow.root.visible && view.smoke.visible)
  for (const key of ['exhaust', 'pipe']) {
    view.show({ ...state, removed: new Set([key]) })
    view.run(628)
    assert.ok(!view.flow.root.visible && !view.smoke.visible)
  }
  view.show({ ...state, mode: 'full' })
  view.run(628)
  assert.ok(!view.flow.root.visible && view.smoke.visible)
  view.explode(1)
  view.run(628)
  assert.ok(!view.smoke.visible)
})
