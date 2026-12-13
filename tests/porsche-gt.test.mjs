import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Box3, Scene, Vector3 } from 'three'
import { buildEngine } from '../app/simulation/core/engine.js'
import model from '../app/simulation/porsche-gt/model.js'
import { bore, mm, cycle, stroke } from '../app/simulation/porsche-gt/catalog.js'

const { localAngle, phaseOffset, mechanism } = cycle
const engine = buildEngine(new Scene(), model)
const pivot = (id) => engine.bodies.get(id).pivot
const close = (a, b) => assert(Math.abs(a - b) < 1e-8, `${a} ≠ ${b}`)
const point = (o) => o.getWorldPosition(new Vector3())

test('M80.01 · alésage, course, volume, levées et allumage irrégulier', () => {
  close(bore / mm, 98)
  close(stroke / mm, 76)
  close((mechanism(0).pinY - mechanism(180).pinY) / mm, 76)
  assert.equal(Math.round((Math.PI * (bore / mm) ** 2 * (stroke / mm) * cycle.count) / 4000), 5733)
  const { ceiling, crown } = model.dimensions
  const gap = (a) => ceiling - crown - mechanism(a).pinY
  close(gap(180) / gap(0), 12)
  close(mechanism(90).lifts[0] / mm, 11.8)
  close(mechanism(630).lifts[1] / mm, 10.5)
  const firings = []
  for (let a = 0; a < 720; a++)
    for (let n = 1; n <= 10; n++) if (localAngle(a + 360, n) === 360) firings.push([n, a])
  assert.deepEqual(
    firings.map(([n]) => n),
    [1, 6, 3, 8, 5, 10, 4, 9, 2, 7],
  )
  assert.deepEqual(
    firings.map(([, a]) => a),
    [0, 68, 144, 212, 288, 356, 432, 500, 576, 644],
  )
})

test('M80.01 · les dix bielles suivent les cinq manetons partagés sur deux tours', () => {
  engine.show({ mode: 'cut', removed: new Set() })
  for (let a = 0; a <= 720; a += 5) {
    engine.run(a)
    for (let n = 1; n <= 5; n++) {
      const first = pivot('rod' + n),
        second = pivot('rod' + (n + 5))
      close(first.parent.rotation.x - second.parent.rotation.x, (68 * Math.PI) / 180)
      const p = point(first),
        q = point(second)
      close(p.y, q.y)
      close(p.z, q.z)
      close((p.x - q.x) / mm, 24)
      for (const i of [n, n + 5]) {
        const rod = pivot('rod' + i)
        const wrist = rod.localToWorld(new Vector3(0, cycle.length, 0))
        close(wrist.distanceTo(point(pivot('pin' + i))), 0)
        const journal = pivot('crank').localToWorld(
          new Vector3(cycle.centerX(i), cycle.radius, 0).applyAxisAngle(
            new Vector3(1, 0, 0),
            (phaseOffset(i) * Math.PI) / 180 + rod.parent.rotation.x,
          ),
        )
        close(journal.distanceTo(point(rod)), 0)
      }
    }
    for (const id of ['camL', 'camR', 'camLB', 'camRB'])
      close(pivot(id).rotation.x, pivot('crank').rotation.x / 2)
  }
})

test('M80.01 · la distribution est réversible et les gaz suivent les soupapes des deux bancs', () => {
  function frames(angle) {
    engine.run(angle)
    return ['chain', 'upper'].map((id) => {
      const values = []
      pivot(id).traverse((o) => {
        if (o.isInstancedMesh) values.push(...o.instanceMatrix.array)
      })
      assert(values.length > 0)
      return values
    })
  }
  const start = frames(22)
  assert.notDeepEqual(frames(163), start)
  assert.deepEqual(frames(22), start)
  for (const [b, { flow, smoke }] of engine.banks.entries()) {
    const paths = flow.root.children.filter((o) => o.isMesh)
    assert.equal(paths.length, 16)
    for (let i = 0; i < 5; i++) {
      const n = b * 5 + i + 1
      engine.run(phaseOffset(n))
      for (const [j, key] of ['outlet', 'outletB'].entries()) {
        const port = paths[3 * i + j].geometry.parameters.path.getPoint(0)
        close(port.distanceTo(point(pivot(key + n))), 0)
      }
      close(paths[3 * i + 2].material.uniforms.offset.value, phaseOffset(n) + 540)
    }
    close(paths.at(-1).geometry.parameters.path.getPoint(1).distanceTo(smoke.position), 0)
  }
})

test('M80.01 · 209 éléments démontables, identifiés et de dimensions finies', () => {
  engine.show({ mode: 'full', removed: new Set(), transmission: true })
  engine.run(0)
  assert.equal(engine.bodies.size, 209)
  for (const { key, id, base } of engine.bodies.values()) {
    const box = new Box3().setFromObject(base, true)
    assert(!box.isEmpty() && Number.isFinite(box.getSize(new Vector3()).length()), key)
    assert(model.catalog.parts[id][1].length > 45, key)
  }
})
