import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene, Vector3 } from 'three'
import { buildEngine } from '../app/simulation/core/engine.js'
import model from '../app/simulation/audi-rs4/model.js'
import { mm, bore, stroke, bankAngle, centerX, sign } from '../app/simulation/audi-rs4/catalog.js'
import { teeth } from '../app/simulation/audi-rs4/dimensions.js'

const { catalog: c, routing, dimensions } = model
const view = buildEngine(new Scene(), model)
const cut = { mode: 'cut', face: 'intake', isolated: null, showExhaust: true, removed: new Set() }
const pivot = (key) => view.bodies.get(key).pivot
const point = (key) => pivot(key).getWorldPosition(new Vector3())
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, a + ' ≠ ' + b)

test('BNS · cotes, décalage entre les bancs et compression', () => {
  close(bore / mm, 84.5)
  close(stroke / mm, 92.8)
  close(c.pitch / mm, 90)
  close(c.length / mm, 154)
  close((centerX(1) - centerX(5)) / mm, 18.5)
  close(bankAngle(1) - bankAngle(5), Math.PI / 2)
  const space = (a) => dimensions.ceiling - dimensions.crown - c.mechanism(a).pinY
  close(space(180) / space(0), 12.5)
  assert.deepEqual(c.firingOrder, [1, 5, 4, 8, 6, 3, 7, 2])
  assert.equal(view.bodies.size, 171)
})

test('BNS · quatre manetons en croix, chacun commun à deux cylindres', () => {
  view.show(cut)
  view.run(0)
  const pins = [1, 2, 3, 4].map((n) =>
    point('rod' + n)
      .setX(0)
      .normalize(),
  )
  close(pins[0].dot(pins[1]), 0)
  close(pins[1].dot(pins[2]), -1)
  close(pins[0].dot(pins[3]), -1)
  for (let a = 0; a <= 720; a += 15) {
    view.run(a)
    for (let n = 1; n <= 4; n++) {
      const left = point('rod' + n),
        right = point('rod' + (n + 4))
      close(left.y, right.y)
      close(left.z, right.z)
      close((left.x - right.x) / mm, 18.5)
      const j = new Vector3(centerX(n), c.radius, 0).applyAxisAngle(
        new Vector3(1, 0, 0),
        bankAngle(n) + (c.phaseOffset(n) * Math.PI) / 180,
      )
      close(pivot('crank').localToWorld(j).distanceTo(left), 0)
    }
  }
})

test('BNS · admission au centre et deux conduits d’échappement vers l’extérieur du V', () => {
  view.show(cut)
  for (let n = 1; n <= 8; n++) {
    view.run(c.phaseOffset(n))
    const s = sign(n)
    for (const [suffix, side] of [
      ['', -1],
      ['B', 1],
    ]) {
      const inlet = point('inlet' + suffix + n),
        exhaust = point('outlet' + suffix + n)
      assert.ok(inlet.z * s < exhaust.z * s)
      const passage = routing.branch(n > 4).passage(n, side)
      close(exhaust.distanceTo(new Vector3(...passage[0])), 0)
      assert.deepEqual(passage.at(-1), routing.exhaustPoints(n)[0])
      assert.ok(Math.abs(passage.at(-1)[2]) > Math.abs(passage[0][2]))
    }
  }
})

test('BNS · quatre chaînes sur deux plans et démultiplication à 1/2', () => {
  view.show({ ...cut, face: 'chains' })
  close(((teeth.crank / teeth.idler) * teeth.transfer) / teeth.cam, 0.5)
  assert.deepEqual([teeth.idler, teeth.transfer, teeth.cam], [38, 19, 25])
  const groups = ['chain', 'upper', 'ancillary'].flatMap((id) =>
    pivot(id).children.filter((o) => o.isGroup && o.children.some((k) => k.isInstancedMesh)),
  )
  // A and D attach directly to their pivots. B and C each have a separate bank frame.
  assert.equal(groups.length, 2)
  const tracks = [pivot('chain'), ...groups, pivot('ancillary')]
  function snapshot(degrees) {
    view.run(degrees)
    return tracks.map((node) => {
      const links = node.children.find((o) => o.isInstancedMesh)
      assert.ok(links?.count > 10)
      const data = Array.from(links.instanceMatrix.array)
      for (let j = 12; j < data.length; j += 16) assert.ok(data[j] < -5.5)
      return data
    })
  }
  const start = snapshot(0),
    later = snapshot(73)
  for (let i = 0; i < 4; i++) assert.notDeepEqual(start[i], later[i])
  for (const cam of ['camL', 'camR', 'camLB', 'camRB'])
    close(pivot(cam).rotation.x, pivot('crank').rotation.x / 2)
  assert.deepEqual(snapshot(0), start)
  assert.equal(pivot('fly').visible, false)
})

test('BNS · deux lignes d’échappement séparées après les collecteurs quatre en un', () => {
  for (const bank of [0, 1]) {
    assert.deepEqual(
      c.banks[bank],
      ['exhaust', 'cat', 'pipe'].map((key) => key + (bank ? 'B' : '')),
    )
    for (const key of c.banks[bank]) {
      view.show({ ...cut, removed: new Set([key]) })
      view.run(180)
      assert.equal(view.banks[bank].smoke.visible, false)
      assert.equal(view.banks[1 - bank].smoke.visible, true)
    }
  }
})
