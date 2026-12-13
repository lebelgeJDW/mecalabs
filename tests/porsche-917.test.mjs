import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Box3, Scene, Vector3 } from 'three'
import { buildEngine } from '../app/simulation/core/engine.js'
import { repeated } from '../app/simulation/core/cycle.js'
import { mm, bore, stroke, bankAngle, centerX } from '../app/simulation/porsche-917/catalog.js'
import model from '../app/simulation/porsche-917/model.js'

const { catalog, routing } = model
const scene = new Scene()
const engine = buildEngine(scene, model)
const view = { mode: 'cut', face: 'intake', isolated: null, removed: new Set(), showExhaust: true }
const pivot = (key) => engine.bodies.get(key).pivot
const point = (key) => pivot(key).getWorldPosition(new Vector3())
const close = (actual, wanted) => assert(Math.abs(actual - wanted) < 1e-8, actual + ' ≠ ' + wanted)

test('917 K · chaque fiche correspond à une géométrie démontable', () => {
  const keys = catalog.order.flatMap((id) =>
    repeated.has(id) ? Array.from({ length: 12 }, (_, i) => id + (i + 1)) : [id],
  )
  assert.deepEqual(new Set(engine.bodies.keys()), new Set(keys))
  assert.equal(keys.length, 181)
  for (const key of keys) {
    const bounds = new Box3().setFromObject(pivot(key), true)
    assert(!bounds.isEmpty() && Number.isFinite(bounds.getSize(new Vector3()).length()), key)
    const { id } = engine.bodies.get(key)
    assert(catalog.parts[id][1].length > 45, id)
  }
})

test('917 K · chaque paire de bielles suit le même maneton sur 720°', () => {
  assert.equal(Math.round((12 * Math.PI * (bore / mm) ** 2 * (stroke / mm)) / 4000), 4494)
  assert.equal(new Set(catalog.firingOrder).size, 12)
  engine.show(view)
  for (let a = 0; a <= 720; a += 5) {
    engine.run(a)
    for (let n = 1; n <= 12; n++) {
      const journal = new Vector3(centerX(n), catalog.radius, 0).applyAxisAngle(
        new Vector3(1, 0, 0),
        bankAngle(n) + (catalog.phaseOffset(n) * Math.PI) / 180,
      )
      close(
        pivot('crank')
          .localToWorld(journal)
          .distanceTo(point('rod' + n)),
        0,
      )
      close(
        pivot('rod' + n)
          .localToWorld(new Vector3(0, catalog.length, 0))
          .distanceTo(point('pin' + n)),
        0,
      )
      if (n <= 6) {
        const opposite = point('rod' + (n + 6))
        const rod = point('rod' + n)
        close(opposite.y, rod.y)
        close(opposite.z, rod.z)
        close(Math.abs(opposite.x - rod.x), 22 * mm)
      }
    }
    for (const id of ['camL', 'camR', 'camLB', 'camRB'])
      close(pivot(id).rotation.x, pivot('crank').rotation.x / 2)
  }
})
test('917 K · deux soupapes par cylindre, deux bougies et douze conduits alignés', () => {
  engine.show(view)
  engine.run(0)
  for (let n = 1; n <= 12; n++) {
    assert(!engine.bodies.has('inletB' + n))
    assert(!engine.bodies.has('outletB' + n))
    assert(new Box3().setFromObject(pivot('plug' + n), true).getSize(new Vector3()).x > 1.3)
    const branch = routing.branch(n <= 6 ? 0 : 1)
    const passage = branch.passage(n)
    const seat = pivot('outlet' + n).parent.localToWorld(
      new Vector3(0, model.moving.seatY, n <= 6 ? model.moving.seatZ : -model.moving.seatZ),
    )
    close(new Vector3(...passage[0]).distanceTo(seat), 0)
    assert.deepEqual(passage.at(-1), routing.exhaustPoints(n)[0])
  }
})
test('917 K · turbine, cascade centrale et retour à la coupe', () => {
  engine.show({ ...view, mode: 'full' })
  engine.run(90)
  close(pivot('fan').children[0].rotation.y, Math.PI / 2)
  engine.show({ ...view, face: 'chains' })
  engine.run(180)
  assert(!engine.bodies.get('piston3').base.visible)
  assert(engine.bodies.get('piston4').base.visible)
  assert(pivot('chain').visible)
  assert.equal(pivot('chain').children.length, 7)
  close(pivot('chain').children[0].rotation.x, -Math.PI)
  engine.show(view)
  assert(engine.bodies.get('piston3').base.visible)
  engine.explode(1)
  assert(point('piston1').z > 0 && point('piston7').z < 0)
  engine.explode(0)
})
