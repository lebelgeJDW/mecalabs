import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Box3, Scene, Vector3 } from 'three'
import { buildEngine } from '../app/simulation/core/engine.js'
import model from '../app/simulation/mercedes-gts/model.js'
import {
  mm,
  bore,
  stroke,
  compression,
  bankAngle,
  sign,
  centerX,
} from '../app/simulation/mercedes-gts/catalog.js'

const { catalog: c, routing, dimensions: d } = model
const engine = buildEngine(new Scene(), model)
const cut = { mode: 'cut', face: 'intake', isolated: null, showExhaust: true, removed: new Set() }
const pivot = (key) => engine.bodies.get(key).pivot
const point = (key) => pivot(key).getWorldPosition(new Vector3())
const bounds = (key) => new Box3().setFromObject(pivot(key), true)
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, a + ' ≠ ' + b)

test('M178 · V8 de 3 982 cm³ à longue course, rapport volumétrique de 10,5', () => {
  close(bore / mm, 83)
  close(stroke / mm, 92)
  close(bankAngle(1) - bankAngle(5), Math.PI / 2)
  close(compression, 10.5)
  const height = (a) => d.ceiling - d.crown - c.mechanism(a).pinY
  close(height(180) / height(0), compression)
  assert.equal(engine.bodies.size, 180)
  assert.equal(c.order.length, 68)
})

test('M178 · ordre d’allumage et manetons communs du vilebrequin en croix', () => {
  engine.show(cut)
  assert.deepEqual(c.firingOrder, [1, 5, 4, 2, 6, 3, 7, 8])
  const axis = new Vector3(1, 0, 0)
  for (let theta = 0; theta <= 720; theta += 15) {
    engine.run(theta)
    for (let n = 1; n <= 8; n++) {
      const journal = new Vector3(centerX(n), c.radius, 0).applyAxisAngle(
        axis,
        bankAngle(n) + (c.phaseOffset(n) * Math.PI) / 180,
      )
      close(
        pivot('crank')
          .localToWorld(journal)
          .distanceTo(point('rod' + n)),
        0,
      )
      if (n > 4) continue
      close(
        point('rod' + n)
          .setX(0)
          .distanceTo(point('rod' + (n + 4)).setX(0)),
        0,
      )
    }
    const crankpins = [1, 2, 3, 4].map((n) =>
      point('rod' + n)
        .setX(0)
        .normalize(),
    )
    close(crankpins[0].dot(crankpins[1]), 0)
    close(crankpins[0].dot(crankpins[3]), -1)
    close(crankpins[1].dot(crankpins[2]), -1)
  }
})

test('M178 · les 16 soupapes d’échappement alimentent le côté intérieur du V', () => {
  engine.show(cut)
  for (let n = 1; n <= 8; n++) {
    const s = sign(n)
    const line = routing.branch(n > 4)
    engine.run(c.phaseOffset(n))
    for (const side of [-1, 1]) {
      const suffix = side < 0 ? '' : 'B'
      const inlet = point('inlet' + suffix + n),
        outlet = point('outlet' + suffix + n)
      assert.ok(inlet.z * s > outlet.z * s)
      const passage = line.passage(n, side)
      close(outlet.distanceTo(new Vector3(...passage[0])), 0)
      assert.deepEqual(passage.at(-1), routing.exhaustPoints(n)[0])
      assert.deepEqual(routing.exhaustPoints(n).at(-1), line.junction)
      assert.ok(Math.abs(line.junction[2]) < Math.abs(outlet.z))
    }
  }
})

test('M178 · entraînement avant, chaîne primaire puis une chaîne par culasse', () => {
  engine.show({ ...cut, face: 'chains' })
  function sample(a) {
    engine.run(a)
    const rows = []
    for (const id of ['chain', 'upper']) {
      const planes = pivot(id).children.filter((child) => child.children.some((o) => o.isInstancedMesh))
      if (id === 'upper') assert.equal(planes.length, 2)
      for (const frame of id === 'upper' ? planes : [pivot(id)]) {
        const links = frame.children.find((o) => o.isInstancedMesh)
        assert.ok(links.count > 20)
        assert.ok(links.instanceMatrix.array[12] > 5.5)
        rows.push(Array.from(links.instanceMatrix.array))
      }
    }
    return rows
  }
  const start = sample(0),
    step = sample(47)
  assert.equal(start.length, 3)
  for (let i = 0; i < 3; i++) assert.notDeepEqual(start[i], step[i])
  for (const key of ['camL', 'camR', 'camLB', 'camRB'])
    close(pivot(key).rotation.x, pivot('crank').rotation.x / 2)
  assert.deepEqual(sample(720), start)
  assert.equal(pivot('pulley').visible, false)
  engine.show(cut)
  assert.equal(pivot('pulley').visible, true)
})

test('M178 · chaque turbine reçoit les gaz de son propre banc', () => {
  engine.show(cut)
  engine.run(123)
  for (const key of ['rotor', 'rotorB'])
    assert.ok(Math.abs(pivot(key).getObjectByName('turbo-shaft').rotation.x) > 1)
  for (const index of [0, 1]) {
    for (const key of c.banks[index]) {
      engine.show({ ...cut, removed: new Set([key]) })
      engine.run(614)
      assert.equal(engine.banks[index].smoke.visible, false)
      assert.equal(engine.banks[1 - index].smoke.visible, true)
    }
  }
})

test('M178 · fond plat, pompes et réservoir séparés et démontables', () => {
  engine.show({ ...cut, mode: 'full' })
  engine.run(0)
  const tray = bounds('sump')
  assert.ok(tray.max.y < 0 && tray.max.y - tray.min.y < 1.1)
  assert.equal(tray.intersectsBox(bounds('oilTank')), false)
  for (const key of ['oilTank', 'oilPump', 'sump']) {
    engine.show({ ...cut, isolated: key })
    assert.equal(engine.bodies.get(key).base.visible, true)
    assert.ok(pivot(key).children[0].visible)
  }
})
