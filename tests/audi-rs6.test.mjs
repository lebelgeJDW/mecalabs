import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene, Vector3 } from 'three'
import { buildEngine } from '../app/simulation/core/engine.js'
import model from '../app/simulation/audi-rs6/model.js'
import { mm, bore, stroke, bankAngle, centerX, sign } from '../app/simulation/audi-rs6/catalog.js'

const { catalog: c, routing, dimensions } = model
const engine = buildEngine(new Scene(), model)
const cut = { mode: 'cut', face: 'intake', isolated: null, showExhaust: true, removed: new Set() }
const pivot = (key) => engine.bodies.get(key).pivot
const point = (key) => pivot(key).getWorldPosition(new Vector3())
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, a + ' ≠ ' + b)

test('DJPB · V8 carré à 90° et rapport volumétrique', () => {
  close(bore / mm, 86)
  close(stroke / mm, 86)
  close(bankAngle(1) - bankAngle(5), Math.PI / 2)
  const space = (a) => dimensions.ceiling - dimensions.crown - c.mechanism(a).pinY
  close(space(180) / space(0), 9.7)
  assert.deepEqual(c.firingOrder, [1, 3, 7, 2, 6, 5, 4, 8])
  assert.equal(engine.bodies.size, 177)
})

test('DJPB · vilebrequin en croix et paires de bielles sur quatre manetons', () => {
  engine.show(cut)
  engine.run(0)
  const throws = [1, 2, 3, 4].map((n) =>
    point('rod' + n)
      .setX(0)
      .normalize(),
  )
  close(throws[0].dot(throws[1]), 0)
  close(throws[1].dot(throws[2]), -1)
  close(throws[0].dot(throws[3]), -1)
  for (let a = 0; a <= 720; a += 15) {
    engine.run(a)
    for (let n = 1; n <= 8; n++) {
      const journal = new Vector3(centerX(n), c.radius, 0).applyAxisAngle(
        new Vector3(1, 0, 0),
        bankAngle(n) + (c.phaseOffset(n) * Math.PI) / 180,
      )
      close(
        pivot('crank')
          .localToWorld(journal)
          .distanceTo(point('rod' + n)),
        0,
      )
      if (n <= 4) {
        close(point('rod' + n).y, point('rod' + (n + 4)).y)
        close(point('rod' + n).z, point('rod' + (n + 4)).z)
      }
    }
  }
})

test('DJPB · admission extérieure et sorties vers le centre du V', () => {
  engine.show(cut)
  for (let n = 1; n <= 8; n++) {
    const s = sign(n)
    const b = s === 1 ? 0 : 1
    engine.run(c.phaseOffset(n))
    for (const [suffix, side] of [
      ['', -1],
      ['B', 1],
    ]) {
      const inlet = point('inlet' + suffix + n)
      const exhaust = point('outlet' + suffix + n)
      assert.ok(inlet.z * s > exhaust.z * s)
      const passage = routing.branch(b).passage(n, side)
      close(exhaust.distanceTo(new Vector3(...passage[0])), 0)
      assert.deepEqual(passage.at(-1), routing.exhaustPoints(n)[0])
      assert.ok(Math.abs(passage.at(-1)[2]) < Math.abs(passage[0][2]))
    }
  }
})

test('DJPB · deux chaînes arrière et sens opposé du renvoi', () => {
  engine.show({ ...cut, face: 'chains' })
  function snapshot(a) {
    engine.run(a)
    return ['chain', 'upper'].map((key) => {
      let links
      pivot(key).traverse((o) => {
        if (o.isInstancedMesh) links = Array.from(o.instanceMatrix.array)
      })
      assert.ok(links?.length > 500)
      for (let i = 12; i < links.length; i += 16) assert.ok(links[i] < -6)
      return links
    })
  }
  const start = snapshot(0),
    step = snapshot(57)
  for (let i = 0; i < 2; i++) assert.notDeepEqual(start[i], step[i])
  for (const cam of ['camL', 'camR', 'camLB', 'camRB'])
    close(pivot(cam).rotation.x, -pivot('crank').rotation.x / 2)
  assert.deepEqual(snapshot(720), start)
  assert.equal(pivot('fly').visible, false)
})

test('DJPB · rotors contrarotatifs et deux circuits d’échappement indépendants', () => {
  engine.show(cut)
  engine.run(117)
  const shafts = ['rotor', 'rotorB'].map((key) => pivot(key).getObjectByName('turbo-shaft'))
  assert.ok(Math.abs(shafts[0].rotation.x) > 1)
  close(shafts[0].rotation.x, -shafts[1].rotation.x)
  for (const b of [0, 1]) {
    for (const key of c.banks[b]) {
      engine.show({ ...cut, removed: new Set([key]) })
      engine.run(180)
      assert.equal(engine.banks[b].smoke.visible, false)
      assert.equal(engine.banks[1 - b].smoke.visible, true)
    }
  }
})
