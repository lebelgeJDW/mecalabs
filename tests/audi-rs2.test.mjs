import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene, Vector3, Box3, Matrix4 } from 'three'
import { buildEngine } from '../app/simulation/core/engine.js'
import { mm, bore, stroke, compression } from '../app/simulation/audi-rs2/catalog.js'
import { teeth, deckY } from '../app/simulation/audi-rs2/dimensions.js'
import model from '../app/simulation/audi-rs2/model.js'

const { catalog: c, moving, dimensions: d } = model
const engine = buildEngine(new Scene(), model)
const cut = { mode: 'cut', face: 'intake', removed: new Set(), isolated: null, showExhaust: true }
const pivot = (key) => engine.bodies.get(key).pivot
const point = (key) => pivot(key).getWorldPosition(new Vector3())
const close = (a, b, tol = 1e-8) => assert(Math.abs(a - b) < tol, a + ' ≠ ' + b)

test('ADU · cylindrée, course, hauteur du bloc et taux de compression', () => {
  close(bore / mm, 81)
  close(stroke / mm, 86.4)
  close((c.count * Math.PI * (bore / mm) ** 2 * (stroke / mm)) / 4000, 2226, 0.5)
  close(c.length / mm, 144)
  close(deckY / mm, 220)
  close(c.mechanism(0).pinY + d.crown, deckY)
  const clearance = (a) => d.ceiling - c.mechanism(a).pinY - d.crown
  close(clearance(180) / clearance(0), compression)
  close(compression, 9.3)
})
test('ADU · quatre soupapes par cylindre, cinq étincelles espacées de 144°', () => {
  engine.show(cut)
  assert.deepEqual(c.firingOrder, [1, 2, 4, 5, 3])
  for (const [i, n] of c.firingOrder.entries()) {
    const phase = i * 144
    close(c.phaseOffset(n), phase)
    engine.run(phase + 360)
    close(point('piston' + n).y, deckY - d.crown)
    for (const [key, angle, stroke] of [
      ['inlet', 90, 8.3],
      ['outlet', 630, 9.5],
    ]) {
      engine.run(phase + angle)
      const a = point(key + n),
        b = point(key + 'B' + n)
      close((a.x + b.x) / 2, c.centerX(n))
      close(a.y, b.y)
      close((moving.seatY - a.y) / mm, Math.cos(moving.tilt) * stroke)
      close(moving.seatY - point((key === 'inlet' ? 'outlet' : 'inlet') + n).y, 0)
    }
  }
})
test('ADU · courroie et chaîne courte tournent ensemble et reviennent en arrière', () => {
  engine.show({ ...cut, face: 'chains' })
  const wheel = pivot('water').children.at(-1)
  const links = (id) => {
    let mesh
    pivot(id).traverse((o) => {
      if (o.isInstancedMesh) mesh = o
    })
    return mesh
  }
  const belt = links('chain'),
    chain = links('upper')
  assert.equal(belt.count, 150)
  assert.equal(teeth.crank, 26)
  assert.equal(teeth.exhaust, 52)
  assert.equal(teeth.water, 26)
  assert.equal(teeth.cam, 25)
  const frame = (angle) => {
    engine.run(angle)
    const r = (-angle * Math.PI) / 180
    close(pivot('camR').rotation.x, r / 2)
    close(pivot('camL').rotation.x, r / 2)
    close(wheel.rotation.x, r)
    return [belt, chain].map((o) => {
      const mat = new Matrix4()
      o.getMatrixAt(0, mat)
      return new Vector3().setFromMatrixPosition(mat)
    })
  }
  const first = frame(0),
    next = frame(5),
    reverse = frame(0)
  for (const i of [0, 1]) {
    assert(first[i].distanceTo(next[i]) > 0.01)
    close(first[i].distanceTo(reverse[i]), 0)
  }
  const bounds = (id) => new Box3().setFromObject(pivot(id), true)
  assert(bounds('chain').min.x > 6.8)
  assert(bounds('upper').max.x < -6.5)
  assert(model.cameraProfile.directions.upper[0] < 0)
  assert(model.cameraProfile.directions.chains[0] > 0)
})
test('ADU · injection indirecte, admission et échappement sur les côtés opposés', () => {
  engine.show({ ...cut, mode: 'full' })
  engine.run(428)
  assert.equal(engine.bodies.size, 124)
  for (let n = 1; n <= 5; n++) {
    const nozzle = point('injector' + n)
    close(nozzle.x, c.centerX(n))
    assert(nozzle.z < -bore / 2)
    assert(model.routing.exhaustPoints(n)[0][2] > bore / 2)
  }
  for (const key of ['turbo', 'cat', 'exhaust', 'pipe']) {
    engine.show({ ...cut, removed: new Set([key]) })
    engine.run(613)
    assert.equal(engine.banks[0].smoke.visible, false)
  }
  engine.show(cut)
  engine.run(613)
  assert.equal(engine.banks[0].smoke.visible, true)
})
