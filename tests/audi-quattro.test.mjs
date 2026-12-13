import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene, Vector3 } from 'three'
import { buildEngine } from '../app/simulation/core/engine.js'
import model from '../app/simulation/audi-quattro/model.js'
import { mm, bore, stroke, compression } from '../app/simulation/audi-quattro/catalog.js'
import { transmissions } from '../app/simulation/core/transmissions.js'

const { catalog: c, dimensions: d, moving } = model
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-7, a + ' ≠ ' + b)
const state = { mode: 'cut', face: 'intake', removed: new Set(), isolated: null, showExhaust: true }
function setup() {
  const view = buildEngine(new Scene(), model)
  view.show(state)
  const pivot = (key) => view.bodies.get(key).pivot
  const point = (key) => pivot(key).getWorldPosition(new Vector3())
  return { view, pivot, point }
}

test('quattro WR · moteur européen et rapports de la boîte 016 de lancement', () => {
  assert.equal(c.code, 'WR')
  assert.deepEqual(c.firingOrder, [1, 2, 4, 5, 3])
  close(bore / mm, 79.5)
  close(stroke / mm, 86.4)
  assert.equal(Math.round((Math.PI * (bore / mm) ** 2 * (stroke / mm) * 5) / 4000), 2144)
  const clearance = d.ceiling - c.mechanism(360).pinY - d.crown
  close(1 + stroke / clearance, compression)
  assert.equal(compression, 7)
  const box = transmissions[c.id]
  assert.deepEqual(box.ratios, [3.6, 2.13, 1.36, 0.97, 0.78])
  close(box.final, 3.89)
})
test('quattro WR · les cinq manetons suivent les bielles pendant les deux tours', () => {
  const { view, pivot, point } = setup()
  const axis = new Vector3(1, 0, 0)
  for (const [i, n] of [1, 2, 4, 5, 3].entries()) {
    const phi = 144 * i
    assert.equal(c.phaseOffset(n), phi)
    close(c.localAngle(360 + phi, n), 360)
    const journal = new Vector3(c.centerX(n), c.radius, 0).applyAxisAngle(axis, (phi * Math.PI) / 180)
    for (let a = 0; a <= 720; a += 12) {
      view.run(a)
      const rod = point('rod' + n)
      close(pivot('crank').localToWorld(journal.clone()).distanceTo(rod), 0)
      close(rod.distanceTo(point('pin' + n)), c.length)
      close(point('piston' + n).x, c.centerX(n))
    }
  }
})
test('quattro WR · un arbre pour les dix soupapes alignées et le cycle de 720°', () => {
  const { view, pivot, point } = setup()
  assert.equal(view.bodies.size, 101)
  assert.equal(view.bodies.has('camR'), false)
  for (let n = 1; n <= 5; n++) {
    assert.equal(view.bodies.has('inletB' + n), false)
    for (const angle of [90, 270, 450, 630]) {
      view.run(c.phaseOffset(n) + angle)
      close(pivot('camL').rotation.x, pivot('crank').rotation.x / 2)
      const inlet = point('inlet' + n),
        outlet = point('outlet' + n)
      close(inlet.z, 0)
      close(outlet.z, 0)
      close(inlet.x, c.centerX(n) - d.inlineValveOffset)
      close(outlet.x, c.centerX(n) + d.inlineValveOffset)
      close(point('springL' + n).x, inlet.x)
      close(point('springR' + n).x, outlet.x)
      close(moving.seatY - inlet.y, angle === 90 ? c.maxLift[0] : 0)
      close(moving.seatY - outlet.y, angle === 630 ? c.maxLift[1] : 0)
    }
  }
})
test('quattro WR · K26, roue commune et continuité de la descente', () => {
  const { view, pivot } = setup()
  const axle = pivot('rotor').getObjectByName('turbo-shaft')
  assert.ok(axle)
  view.run(0)
  const rest = axle.rotation.x
  view.run(42)
  assert.notEqual(axle.rotation.x, rest)
  assert.ok(view.flow.root.visible)
  assert.ok(view.smoke.visible)
  for (const key of ['exhaust', 'turbo', 'pipe']) {
    view.show({ ...state, removed: new Set([key]) })
    view.run(42)
    assert.equal(view.flow.root.visible, false)
    assert.equal(view.smoke.visible, false)
  }
  view.show({ ...state, showExhaust: false })
  assert.equal(pivot('rotor').visible, false)
  view.show({ ...state, isolated: 'rotor', showExhaust: false })
  assert.ok(pivot('rotor').visible)
})
