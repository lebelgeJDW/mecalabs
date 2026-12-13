import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene, Vector3 } from 'three'
import { buildEngine } from '../app/simulation/core/engine.js'
import model from '../app/simulation/mercedes-600/model.js'
import {
  bore,
  mm,
  cycle,
  stroke,
  bankAngle,
  journalX,
  stagger,
} from '../app/simulation/mercedes-600/catalog.js'
import { transmissions } from '../app/simulation/core/transmissions.js'

const { localAngle, phaseOffset, mechanism } = cycle
const engine = buildEngine(new Scene(), model)
const pivot = (key) => engine.bodies.get(key).pivot
const point = (key) => pivot(key).getWorldPosition(new Vector3())
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, a + ' ≠ ' + b)
const state = { mode: 'cut', face: 'intake', removed: new Set(), isolated: null, showExhaust: true }

test('M120 · cylindrée, course et volume résiduel au point mort haut', () => {
  close(bore / mm, 89)
  close(stroke / mm, 80.2)
  close((mechanism(0).pinY - mechanism(180).pinY) / mm, 80.2)
  const cc = (Math.PI * (bore / mm) ** 2 * (stroke / mm) * 12) / 4000
  assert.equal(Math.round(cc), 5987)
  const { ceiling, crown } = model.dimensions
  const gap = (a) => ceiling - crown - mechanism(a).pinY
  close(gap(180) / gap(0), 10)
})
test('M120 · les douze allumages alternent les bancs tous les 60°', () => {
  const events = []
  for (let a = 0; a < 720; a++) {
    for (let n = 1; n <= 12; n++) {
      if (localAngle(a + 360, n) === 360) events.push([n, a])
      close(localAngle(a + 720, n), localAngle(a, n))
    }
  }
  assert.deepEqual(
    events,
    [1, 12, 5, 8, 3, 10, 6, 7, 2, 11, 4, 9].map((n, i) => [n, i * 60]),
  )
})
test('M120 · six manetons partagés et douze articulations au pied de bielle', () => {
  engine.show(state)
  for (let a = 0; a <= 720; a += 5) {
    engine.run(a)
    for (let i = 1; i <= 6; i++) {
      const journal = pivot('crank').localToWorld(
        new Vector3(journalX(i), cycle.radius, 0).applyAxisAngle(
          new Vector3(1, 0, 0),
          bankAngle(i) + (phaseOffset(i) * Math.PI) / 180,
        ),
      )
      for (const n of [i, i + 6]) {
        const rod = point('rod' + n)
        close(rod.x - journal.x, n === i ? stagger : -stagger)
        close(rod.y, journal.y)
        close(rod.z, journal.z)
        close(
          pivot('rod' + n)
            .localToWorld(new Vector3(0, cycle.length, 0))
            .distanceTo(point('pin' + n)),
          0,
        )
      }
    }
  }
})
test('M120 · chaîne double à l’avant et quatre arbres à demi-vitesse', () => {
  engine.show({ ...state, face: 'chains' })
  let visibleCover = false
  pivot('timingCover').traverseVisible((o) => {
    if (o.isMesh) visibleCover = true
  })
  assert.equal(visibleCover, false)
  const links = (a) => {
    engine.run(a)
    for (const key of ['camL', 'camR', 'camLB', 'camRB'])
      close(pivot(key).rotation.x, pivot('crank').rotation.x / 2)
    const tracks = new Map()
    pivot('chain').traverse((o) => {
      if (o.isInstancedMesh) {
        const x = +o.instanceMatrix.array[12].toFixed(3)
        assert.ok(x > 0)
        tracks.set(x, Array.from(o.instanceMatrix.array))
      }
    })
    return tracks
  }
  const start = links(22)
  assert.equal(start.size, 2)
  const [first, second] = start.values()
  assert.equal(first.length, second.length)
  for (let i = 0; i < first.length; i++) {
    if (i % 16 !== 12) close(first[i], second[i])
  }
  const later = links(163)
  for (const [x, matrices] of start) assert.notDeepEqual(later.get(x), matrices)
  assert.deepEqual(links(22), start)
})
test('M120 · admission côté intérieur et échappements indépendants sur les deux bancs', () => {
  engine.show(state)
  for (const [b, { flow, smoke }] of engine.banks.entries()) {
    const paths = flow.root.children.filter((o) => o.isMesh)
    assert.equal(paths.length, 19)
    for (let i = 0; i < 6; i++) {
      const n = b * 6 + i + 1
      engine.run(phaseOffset(n))
      assert.ok(Math.abs(point('inlet' + n).z) < Math.abs(point('outlet' + n).z))
      assert.ok(Math.abs(point('injector' + n).z) < Math.abs(point('outlet' + n).z))
      for (const [j, key] of ['outlet', 'outletB'].entries()) {
        const port = paths[3 * i + j].geometry.parameters.path.getPoint(0)
        close(port.distanceTo(point(key + n)), 0)
      }
      close(paths[3 * i + 2].material.uniforms.offset.value, phaseOffset(n) + 540)
    }
    close(paths.at(-1).geometry.parameters.path.getPoint(1).distanceTo(smoke.position), 0)
  }
  engine.show({ ...state, removed: new Set(['catB']) })
  engine.run(360)
  assert.deepEqual(
    engine.banks.map((b) => b.smoke.visible),
    [true, false],
  )
})

test('600 SEL · 238 pièces et boîte automatique à quatre rapports de 1991', () => {
  assert.equal(engine.bodies.size, 238)
  const box = transmissions[model.catalog.id]
  assert.equal(box.layout, 'automatic')
  assert.deepEqual(box.ratios, [3.87, 2.25, 1.44, 1])
  assert.equal(box.noLockup, true)
  for (const key of ['distributor', 'airDuct', 'coil12', 'harness', 'throttle', 'converter'])
    assert.ok(engine.bodies.has(key), key)
})
