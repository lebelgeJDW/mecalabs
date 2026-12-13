import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene, Vector3 } from 'three'
import { buildEngine } from '../app/simulation/core/engine.js'
import model from '../app/simulation/ferrari-laf/model.js'
import { bore, mm, cycle, stroke } from '../app/simulation/ferrari-laf/catalog.js'

const { localAngle, phaseOffset, mechanism } = cycle
const engine = buildEngine(new Scene(), model)
const pivot = (id) => engine.bodies.get(id).pivot
const point = (id) => pivot(id).getWorldPosition(new Vector3())
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, a + ' ≠ ' + b)

test('F140 FE · cylindrée, rapport volumétrique et intervalles de la simulation', () => {
  close(bore / mm, 94)
  close(stroke / mm, 75.2)
  assert.equal(Math.round((12 * Math.PI * (bore / mm) ** 2 * (stroke / mm)) / 4000), 6262)
  const { ceiling, crown } = model.dimensions
  const gap = (a) => ceiling - crown - mechanism(a).pinY
  close(gap(180) / gap(0), 13.5)
  close((gap(180) - gap(0)) / mm, 75.2)
  const sequence = []
  for (let a = 0; a < 720; a++)
    for (let n = 1; n <= 12; n++) if (localAngle(a + 360, n) === 360) sequence.push([n, a])
  assert.deepEqual(sequence, [
    [1, 0],
    [7, 65],
    [5, 120],
    [11, 185],
    [3, 240],
    [9, 305],
    [6, 360],
    [12, 425],
    [2, 480],
    [8, 545],
    [4, 600],
    [10, 665],
  ])
})

test('F140 FE · les deux rangées suivent les six manetons communs', () => {
  engine.show({ mode: 'cut', removed: new Set() })
  for (let a = 0; a <= 720; a += 5) {
    engine.run(a)
    for (let n = 1; n <= 6; n++) {
      const p = point('rod' + n),
        q = point('rod' + (n + 6))
      close((p.x - q.x) / mm, 24)
      close(p.y, q.y)
      close(p.z, q.z)
      const crankPin = pivot('crank').localToWorld(
        new Vector3(cycle.centerX(n), cycle.radius, 0).applyAxisAngle(
          new Vector3(1, 0, 0),
          ((phaseOffset(n) + 32.5) * Math.PI) / 180,
        ),
      )
      close(crankPin.distanceTo(p), 0)
    }
    for (const id of ['camL', 'camR', 'camLB', 'camRB'])
      close(pivot(id).rotation.x, pivot('crank').rotation.x / 2)
  }
})

test('F140 FE · deux soupapes par conduit et par cylindre, sur les deux bancs', () => {
  for (const [bank, { flow, smoke }] of engine.banks.entries()) {
    const paths = flow.root.children.filter((o) => o.isMesh)
    assert.equal(paths.length, 19)
    for (let i = 0; i < 6; i++) {
      const n = bank * 6 + i + 1
      engine.run(phaseOffset(n))
      const seats = ['inlet', 'inletB', 'outlet', 'outletB'].map((key) => point(key + n))
      for (const side of [0, 1]) {
        const port = paths[3 * i + side].geometry.parameters.path.getPoint(0)
        close(port.distanceTo(seats[2 + side]), 0)
        close(paths[3 * i + side].material.uniforms.offset.value, phaseOffset(n) + 540)
      }
      for (const [a, ids] of [
        [90, ['inlet', 'inletB']],
        [630, ['outlet', 'outletB']],
      ]) {
        engine.run(phaseOffset(n) + a)
        for (const [side, key] of ids.entries()) {
          const j = a === 90 ? 0 : 1
          close(point(key + n).distanceTo(seats[2 * j + side]), mechanism(a).lifts[j])
        }
      }
    }
    close(paths.at(-1).geometry.parameters.path.getPoint(1).distanceTo(smoke.position), 0)
  }
})
