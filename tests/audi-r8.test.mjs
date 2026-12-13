import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene, Vector3 } from 'three'
import { buildEngine } from '../app/simulation/core/engine.js'
import model from '../app/simulation/audi-r8/model.js'
import { bore, mm, cycle, stroke, bankAngle, journalX, stagger } from '../app/simulation/audi-r8/catalog.js'
import { station } from '../app/simulation/audi-r8/dimensions.js'

const { localAngle, phaseOffset, mechanism } = cycle
const engine = buildEngine(new Scene(), model)
const pivot = (key) => engine.bodies.get(key).pivot
const point = (key) => pivot(key).getWorldPosition(new Vector3())
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, a + ' ≠ ' + b)
const state = { mode: 'cut', face: 'intake', removed: new Set(), isolated: null, showExhaust: true }

test('BUJ · cylindrée, course et volume résiduel au point mort haut', () => {
  close(bore / mm, 84.5)
  close(stroke / mm, 92.8)
  close((mechanism(0).pinY - mechanism(180).pinY) / mm, 92.8)
  const cc = (Math.PI * (bore / mm) ** 2 * (stroke / mm) * 10) / 4000
  assert.equal(Math.round(cc), 5204)
  const { ceiling, crown } = model.dimensions
  const gap = (a) => ceiling - crown - mechanism(a).pinY
  close(gap(180) / gap(0), 12.5)
})
test('BUJ · alternance de 90° et 54° pendant les dix combustions', () => {
  const events = []
  for (let a = 0; a < 720; a++) {
    for (let n = 1; n <= 10; n++) {
      if (localAngle(a + 360, n) === 360) events.push([n, a])
      close(localAngle(a + 720, n), localAngle(a, n))
    }
  }
  assert.deepEqual(events, [
    [1, 0],
    [6, 90],
    [5, 144],
    [10, 234],
    [2, 288],
    [7, 378],
    [3, 432],
    [8, 522],
    [4, 576],
    [9, 666],
  ])
})
test('BUJ · cinq manetons partagés et dix articulations au pied de bielle', () => {
  engine.show(state)
  for (let a = 0; a <= 720; a += 5) {
    engine.run(a)
    for (let i = 1; i <= 5; i++) {
      const journal = pivot('crank').localToWorld(
        new Vector3(journalX(i), cycle.radius, 0).applyAxisAngle(
          new Vector3(1, 0, 0),
          bankAngle(i) + (phaseOffset(i) * Math.PI) / 180,
        ),
      )
      for (const n of [i, i + 5]) {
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
test('BUJ · distribution arrière à trois chaînes réversible et quatre arbres à demi-vitesse', () => {
  engine.show({ ...state, face: 'chains' })
  assert.equal(pivot('fly').visible, false)
  const links = (a) => {
    engine.run(a)
    for (const key of ['camL', 'camR', 'camLB', 'camRB'])
      close(pivot(key).rotation.x, pivot('crank').rotation.x / 2)
    const tracks = new Map()
    for (const id of ['chain', 'upper'])
      pivot(id).traverse((o) => {
        if (o.isInstancedMesh) {
          const x = +o.instanceMatrix.array[12].toFixed(3)
          assert.ok(x < 0)
          tracks.set(x, Array.from(o.instanceMatrix.array))
        }
      })
    return tracks
  }
  const start = links(22)
  assert.equal(start.size, 3)
  assert.ok(start.has(station(1)) && start.has(station(-1)))
  const later = links(163)
  for (const [x, matrices] of start) assert.notDeepEqual(later.get(x), matrices)
  assert.deepEqual(links(22), start)
})
test('BUJ · admission côté intérieur et échappements indépendants sur les deux bancs', () => {
  engine.show(state)
  for (const [b, { flow, smoke }] of engine.banks.entries()) {
    const paths = flow.root.children.filter((o) => o.isMesh)
    assert.equal(paths.length, 16)
    for (let i = 0; i < 5; i++) {
      const n = b * 5 + i + 1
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
