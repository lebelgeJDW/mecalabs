import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene, Vector3 } from 'three'
import { buildEngine } from '../app/simulation/core/engine.js'
import model from '../app/simulation/ferrari-458/model.js'
import { bore, stroke, mm, world, sign } from '../app/simulation/ferrari-458/catalog.js'

const { catalog: c, dimensions, routing, moving } = model
const engine = buildEngine(new Scene(), model)
const cut = { mode: 'cut', face: 'chains', isolated: null, removed: new Set(), showExhaust: true }
const pivot = (key) => engine.bodies.get(key).pivot
const point = (key) => pivot(key).getWorldPosition(new Vector3())
const close = (a, b) => assert(Math.abs(a - b) < 1e-8, a + ' ≠ ' + b)

test('F136 FB · course, compression et alternance des bancs', () => {
  close(bore / mm, 94)
  close(stroke / mm, 81)
  close((((2 * stroke) / mm) * 9000) / 60000, 24.3)
  const chamber = (a) => dimensions.ceiling - dimensions.crown - c.mechanism(a).pinY
  close(chamber(180) / chamber(0), 12.5)
  assert.deepEqual(c.firingOrder, [1, 5, 3, 7, 4, 8, 2, 6])
  for (let i = 0; i < 8; i++) {
    const n = c.firingOrder[i]
    close(c.localAngle(360 + 90 * i, n), 360)
    assert.equal(sign(n), i % 2 === 0 ? 1 : -1)
  }
})

test('F136 FB · huit buses dans les chambres et jumelage des soupapes sur chaque banc', () => {
  engine.show(cut)
  for (let n = 1; n <= 8; n++) {
    const nozzle = pivot('injector' + n).localToWorld(new Vector3(0, -0.086, 0))
    pivot('injector' + n).parent.worldToLocal(nozzle)
    assert(Math.abs(nozzle.z) < bore / 2 && Math.sign(nozzle.z) === -sign(n))
    assert(nozzle.y < dimensions.ceiling)
    assert(nozzle.y > c.mechanism(360).pinY + dimensions.crown)
    for (const [index, id] of ['inlet', 'outlet'].entries()) {
      engine.run(c.phaseOffset(n) + (index ? 630 : 90))
      const [a, b] = ['', 'B'].map((suffix) => point(id + suffix + n))
      close(a.y, b.y)
      close(a.z, b.z)
      close(b.x - a.x, 0.992)
      const direction = sign(n) * (index ? 1 : -1)
      const y = moving.seatY - Math.cos(moving.tilt) * c.maxLift[index]
      const z = direction * (moving.seatZ - Math.sin(moving.tilt) * c.maxLift[index])
      const expected = world(n, c.centerX(n) - 0.496, y, z)
      close(a.distanceTo(new Vector3(...expected)), 0)
    }
  }
})

test('F136 FB · deux chaînes réversibles synchronisées à quatre arbres et quatre manetons', () => {
  engine.show(cut)
  function snapshot(degrees) {
    engine.run(degrees)
    return ['chain', 'upper'].map((key) => {
      let links
      pivot(key).traverse((o) => {
        if (o.isInstancedMesh) links = Array.from(o.instanceMatrix.array)
      })
      assert(links?.length > 500)
      return links
    })
  }
  const start = snapshot(0),
    advanced = snapshot(23)
  for (const i of [0, 1]) assert.notDeepEqual(advanced[i], start[i])
  for (let a = 0; a <= 720; a += 10) {
    engine.run(a)
    for (let n = 1; n <= 4; n++) {
      const left = point('rod' + n),
        right = point('rod' + (n + 4))
      close(left.y, right.y)
      close(left.z, right.z)
      const pin = new Vector3(c.centerX(n), c.radius, 0).applyAxisAngle(
        new Vector3(1, 0, 0),
        dimensions.bankAngle(n) + (c.phaseOffset(n) * Math.PI) / 180,
      )
      close(pivot('crank').localToWorld(pin).distanceTo(left), 0)
    }
    for (const key of ['camL', 'camR', 'camLB', 'camRB'])
      close(pivot(key).rotation.x, pivot('crank').rotation.x / 2)
  }
  assert.deepEqual(snapshot(720), start)
  assert.deepEqual(snapshot(23), advanced)
})

test('F136 FB · seize passages aux soupapes, deux sorties directes et un silencieux amovible', () => {
  engine.show(cut)
  for (const b of [0, 1]) {
    const route = routing.branch(b)
    for (let n = b * 4 + 1; n <= b * 4 + 4; n++) {
      engine.run(c.phaseOffset(n))
      for (const d of [-1, 1]) {
        const pts = route.passage(n, d)
        close(point((d === 1 ? 'outletB' : 'outlet') + n).distanceTo(new Vector3(...pts[0])), 0)
        assert.deepEqual(pts.at(-1), routing.exhaustPoints(n)[0])
      }
    }
    assert.equal(Math.sign(route.tail.z), b ? -1 : 1)
    engine.show({ ...cut, removed: new Set([c.banks[b][1]]) })
    engine.run(600)
    assert.equal(engine.banks[b].flow.root.visible, false)
    assert.equal(engine.banks[1 - b].flow.root.visible, true)
  }
  engine.show({ ...cut, showExhaust: false })
  assert.equal(pivot('silencer').visible, false)
  engine.show({ ...cut, isolated: 'silencer', showExhaust: false })
  assert.equal(pivot('silencer').visible, true)
})
