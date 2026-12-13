import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene, Vector3 } from 'three'
import { buildEngine } from '../app/simulation/core/engine.js'
import { transmissions } from '../app/simulation/core/transmissions.js'
import model from '../app/simulation/mercedes-c63/model.js'
import { bore, mm, stroke, bankAngle, centerX, sign } from '../app/simulation/mercedes-c63/catalog.js'

const { catalog: c, routing, dimensions, moving } = model
const view = buildEngine(new Scene(), model)
const cut = { mode: 'cut', face: 'intake', isolated: null, showExhaust: true, removed: new Set() }
const pivot = (key) => view.bodies.get(key).pivot
const point = (key) => pivot(key).getWorldPosition(new Vector3())
function close(a, b) {
  assert.ok(Math.abs(a - b) < 1e-8, a + ' ≠ ' + b)
}

test('M 156.985 · cylindrée réelle, compression et transmission de la version 2008', () => {
  close(bore / mm, 102.2)
  close(stroke / mm, 94.6)
  close(bankAngle(1) - bankAngle(5), Math.PI / 2)
  assert.equal(Math.round((c.count * Math.PI * (bore / mm) ** 2 * (stroke / mm)) / 4000), 6208)
  const space = (a) => dimensions.ceiling - dimensions.crown - c.mechanism(a).pinY
  close(space(180) / space(0), 11.3)
  assert.deepEqual(c.firingOrder, [1, 5, 4, 2, 6, 3, 7, 8])
  assert.equal(c.localAngle(428, 5), 338)
  assert.equal(view.bodies.size, 170)
  const transmission = transmissions[c.id]
  assert.equal(transmission.layout, 'automatic')
  assert.equal(transmission.ratios.length, 7)
  assert.ok(c.transmission.converter)
})
test('M 156.985 · les deux bielles de chaque maneton suivent le vilebrequin en croix', () => {
  view.show(cut)
  for (let angle = 0; angle <= 720; angle += 15) {
    view.run(angle)
    for (let n = 1; n <= 4; n++) {
      const left = point('rod' + n),
        right = point('rod' + (n + 4))
      close(left.y, right.y)
      close(left.z, right.z)
      assert.ok(left.x > right.x)
      const bearing = new Vector3(centerX(n), c.radius, 0).applyAxisAngle(
        new Vector3(1, 0, 0),
        bankAngle(n) + (c.phaseOffset(n) * Math.PI) / 180,
      )
      close(pivot('crank').localToWorld(bearing).distanceTo(left), 0)
    }
  }
})
test('M 156.985 · injection indirecte, quatre soupapes et deux passages par cylindre', () => {
  view.show(cut)
  for (let n = 1; n <= 8; n++) {
    view.run(c.phaseOffset(n))
    const branch = routing.branch(n > 4)
    for (const side of [-1, 1]) {
      const passage = branch.passage(n, side)
      const outlet = point((side < 0 ? 'outlet' : 'outletB') + n)
      close(outlet.distanceTo(new Vector3(...passage[0])), 0)
      assert.deepEqual(passage.at(-1), routing.exhaustPoints(n)[0])
    }
    assert.ok(sign(n) * pivot('injector' + n).position.z < -bore / 2)
    for (const phase of [90, 360, 630]) {
      view.run(c.phaseOffset(n) + phase)
      for (const suffix of ['', 'B']) {
        for (const [id, index, peak] of [
          ['inlet', 0, 90],
          ['outlet', 1, 630],
        ]) {
          const displacement = moving.seatY - pivot(id + suffix + n).position.y
          close(displacement, (phase === peak ? c.maxLift[index] : 0) * Math.cos(moving.tilt))
        }
      }
    }
  }
})
test('M 156.985 · les deux renvois sur chaîne duplex inversent les quatre arbres à cames', () => {
  view.show({ ...cut, face: 'chains' })
  const rows = pivot('chain').children
  assert.equal(rows.length, 2)
  const gears = pivot('intermediate').children
  assert.equal(gears.length, 2)
  assert.equal(moving.cams.length, 4)
  const frame = (angle) => {
    view.run(angle)
    const [a, b] = rows.map((r) => r.children.find((o) => o.isInstancedMesh))
    assert.deepEqual(a.instanceMatrix.array, b.instanceMatrix.array)
    for (const gear of gears) close(gear.rotation.x, pivot('crank').rotation.x / 2)
    for (const cam of moving.cams) close(pivot(cam.id).rotation.x, -gears[0].rotation.x)
    return Array.from(a.instanceMatrix.array)
  }
  const start = frame(0)
  assert.notDeepEqual(frame(98), start)
  assert.deepEqual(frame(720), start)
})
test('M 156.985 · papillons et volets restent accessibles après dépose du collecteur', () => {
  view.show({ ...cut, mode: 'full', removed: new Set(['intake']) })
  assert.equal(pivot('intake').parent.visible, false)
  for (const id of ['throttle', 'flaps', 'runners', 'cover', 'airDuct']) {
    assert.equal(pivot(id).parent.visible, true)
    let visible = false
    pivot(id).traverseVisible((part) => {
      if (part.isMesh) visible = true
    })
    assert.equal(visible, true)
  }
})
