import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene, Box3, Vector3 } from 'three'
import { buildEngine } from '../app/simulation/core/engine.js'
import { repeated } from '../app/simulation/core/cycle.js'
import model from '../app/simulation/ferrari-f40/model.js'
import { mm, bore, stroke, bankAngle, centerX } from '../app/simulation/ferrari-f40/catalog.js'

const { catalog: c, routing, dimensions } = model
const engine = buildEngine(new Scene(), model)
const view = { mode: 'cut', face: 'intake', isolated: null, showExhaust: true, removed: new Set() }
const pivot = (key) => engine.bodies.get(key).pivot
const point = (key) => pivot(key).getWorldPosition(new Vector3())
const close = (a, b) => assert(Math.abs(a - b) < 1e-8, a + ' ≠ ' + b)

test('F120 A · cotes, levées et ordre alterné', () => {
  close(stroke / mm, 69.5)
  close(bore / mm, 82)
  close(c.length / mm, 137)
  close(c.mechanism(90).lifts[0] / mm, 8.78)
  close(c.mechanism(630).lifts[1] / mm, 7.81)
  const space = (a) => dimensions.ceiling - dimensions.crown - c.mechanism(a).pinY
  close(space(180) / space(0), 7.7)
  assert.deepEqual(c.firingOrder, [1, 5, 3, 7, 4, 8, 2, 6])
})
test('F120 A · 181 éléments démontables avec matériaux Three.js et étendues finies', () => {
  const keys = c.order.flatMap((key) =>
    repeated.has(key) ? Array.from({ length: 8 }, (_, i) => key + (i + 1)) : [key],
  )
  assert.equal(keys.length, 181)
  assert.deepEqual(new Set(engine.bodies.keys()), new Set(keys))
  engine.show(view)
  engine.run(428)
  for (const [key, body] of engine.bodies) {
    const box = new Box3().setFromObject(body.base, true)
    assert(!box.isEmpty() && Number.isFinite(box.getSize(new Vector3()).length()), key)
    body.base.traverse((o) => {
      if (o.isMesh) assert(o.material?.isMaterial, key)
    })
    assert(c.parts[body.id][1].length > 45, key)
    engine.highlight(key)
  }
  engine.highlight(null)
})
test('F120 A · bielles sur quatre manetons, calage et courroies réversibles sur 720°', () => {
  engine.show({ ...view, face: 'chains' })
  function snapshot(a) {
    engine.run(a)
    return ['chain', 'upper'].map((key) => {
      let teeth
      pivot(key).traverse((o) => {
        if (o.isInstancedMesh) teeth = Array.from(o.instanceMatrix.array)
      })
      assert(teeth?.length > 500)
      return teeth
    })
  }
  const start = snapshot(0)
  assert.notDeepEqual(snapshot(53), start)
  for (let a = 0; a <= 720; a += 10) {
    engine.run(a)
    for (let n = 1; n <= 8; n++) {
      const pin = new Vector3(centerX(n), c.radius, 0).applyAxisAngle(
        new Vector3(1, 0, 0),
        bankAngle(n) + (c.phaseOffset(n) * Math.PI) / 180,
      )
      close(
        pivot('crank')
          .localToWorld(pin)
          .distanceTo(point('rod' + n)),
        0,
      )
      close(
        pivot('rod' + n)
          .localToWorld(new Vector3(0, c.length, 0))
          .distanceTo(point('pin' + n)),
        0,
      )
      if (n <= 4) {
        close(point('rod' + n).z, point('rod' + (n + 4)).z)
        close(point('rod' + n).y, point('rod' + (n + 4)).y)
      }
    }
    for (const cam of ['camL', 'camR', 'camLB', 'camRB'])
      close(pivot(cam).rotation.x, pivot('crank').rotation.x / 2)
  }
  assert.deepEqual(snapshot(720), start)
})
test('F120 A · rotors indépendants et coupure du flux sur le seul banc démonté', () => {
  for (const b of [0, 1]) {
    const suffix = b ? 'B' : ''
    const rotor = pivot('rotor' + suffix).getObjectByName('turbo-shaft')
    engine.show(view)
    engine.run(0)
    close(rotor.rotation.x, 0)
    engine.run(97)
    assert.notEqual(rotor.rotation.x, 0)
    for (let n = 1 + 4 * b; n <= 4 + 4 * b; n++)
      for (const side of [-1, 1]) {
        assert.deepEqual(routing.branch(b).passage(n, side).at(-1), routing.exhaustPoints(n)[0])
      }
    for (const part of c.banks[b]) {
      engine.show({ ...view, removed: new Set([part]) })
      engine.run(180)
      assert.equal(engine.banks[b].smoke.visible, false)
      assert.equal(engine.banks[1 - b].smoke.visible, true)
    }
    engine.show({ ...view, isolated: 'rotor' + suffix })
    assert.equal(pivot('rotor' + suffix).parent.visible, true)
  }
})
