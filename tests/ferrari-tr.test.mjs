import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Box3, Vector3, Scene } from 'three'
import { buildEngine } from '../app/simulation/core/engine.js'
import { repeated } from '../app/simulation/core/cycle.js'
import model from '../app/simulation/ferrari-tr/model.js'
import { bankAngle, bore, centerX, compression, mm, stroke } from '../app/simulation/ferrari-tr/catalog.js'
import { timing } from '../app/simulation/ferrari-tr/dimensions.js'

const { catalog: c, dimensions: d, moving, routing } = model
const engine = buildEngine(new Scene(), model)
const pivot = (key) => engine.bodies.get(key).pivot
const point = (key) => pivot(key).getWorldPosition(new Vector3())
const close = (a, b) => assert(Math.abs(a - b) < 1e-8, a + ' ≠ ' + b)
const cut = { mode: 'cut', face: 'intake', isolated: null, removed: new Set(), showExhaust: true }

test('F113 A · les 238 pièces ont une géométrie, une matière et une fiche', () => {
  const keys = c.order.flatMap((id) =>
    repeated.has(id) ? Array.from({ length: 12 }, (_, i) => id + (i + 1)) : [id],
  )
  assert.equal(keys.length, 238)
  assert.deepEqual(new Set(keys), new Set(engine.bodies.keys()))
  for (const { base, id } of engine.bodies.values()) {
    const bounds = new Box3().setFromObject(base, true)
    assert(!bounds.isEmpty() && Number.isFinite(bounds.getSize(new Vector3()).length()), id)
    assert(c.parts[id][1].length > 45, id)
    base.traverse((o) => {
      if (o.isMesh) assert(o.material?.isMaterial, id)
    })
  }
})
test('F113 A · les bielles opposées suivent le même maneton sur 720°', () => {
  close(bore / mm, 82)
  close(stroke / mm, 78)
  close(
    (d.ceiling - d.crown - c.mechanism(180).pinY) / (d.ceiling - d.crown - c.mechanism(0).pinY),
    compression,
  )
  assert.deepEqual(c.firingOrder, [1, 9, 5, 12, 3, 8, 6, 10, 2, 7, 4, 11])
  engine.show(cut)
  for (let a = 0; a <= 720; a += 5) {
    engine.run(a)
    for (let n = 1; n <= 12; n++) {
      const crankPin = new Vector3(centerX(n), c.radius, 0).applyAxisAngle(
        new Vector3(1, 0, 0),
        bankAngle(n) + (c.phaseOffset(n) * Math.PI) / 180,
      )
      close(
        pivot('crank')
          .localToWorld(crankPin)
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
        const left = point('rod' + n),
          right = point('rod' + (n + 6))
        close(left.y, right.y)
        close(left.z, right.z)
        close(left.x - right.x, 21 * mm)
      }
    }
  }
})
test('F113 A · courroies réversibles, quatre arbres et quarante-huit soupapes', () => {
  close((moving.tilt * 360) / Math.PI, 41)
  close(timing.total, (116 * 2 * Math.PI * timing.r) / 16)
  engine.show({ ...cut, face: 'chains' })
  function snapshot(a) {
    engine.run(a)
    for (const key of ['camL', 'camR', 'camLB', 'camRB'])
      close(pivot(key).rotation.x, pivot('crank').rotation.x / 2)
    return ['chain', 'upper'].map((key) => {
      let ribs
      pivot(key).traverse((o) => {
        if (o.isInstancedMesh) ribs = o
      })
      assert.equal(ribs.count, 116)
      return Array.from(ribs.instanceMatrix.array)
    })
  }
  const start = snapshot(26)
  assert.notDeepEqual(snapshot(78), start)
  assert.deepEqual(snapshot(26), start)
  for (let n = 1; n <= 12; n++) {
    engine.run(90 + c.phaseOffset(n))
    for (const suffix of ['', 'B']) {
      assert(pivot('inlet' + suffix + n).position.y < moving.seatY)
      close(pivot('outlet' + suffix + n).position.y, moving.seatY)
    }
  }
})
test('F113 A · chaque sortie reçoit trois cylindres et se démonte indépendamment', () => {
  for (let b = 0; b < 4; b++) {
    const route = routing.branch(b)
    for (let n = b * 3 + 1; n <= b * 3 + 3; n++) {
      assert.deepEqual(route.passage(n, 1).at(-1), routing.exhaustPoints(n)[0])
      assert.equal(((c.phaseOffset(n) + 540 - route.offset) % 240) + 0, 0)
    }
    for (const key of c.banks[b]) {
      engine.show({ ...cut, removed: new Set([key]) })
      engine.run(641)
      assert.deepEqual(
        engine.banks.map((bank) => bank.smoke.visible),
        [0, 1, 2, 3].map((i) => i !== b),
      )
    }
  }
})
