import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene, Vector3 } from 'three'
import { buildEngine } from '../app/simulation/core/engine.js'
import { transmissions } from '../app/simulation/core/transmissions.js'
import model from '../app/simulation/mercedes-e55/model.js'
import { mm, bore, stroke, bankAngle, centerX, sign } from '../app/simulation/mercedes-e55/catalog.js'

const { catalog: c, routing, dimensions, moving } = model
const view = buildEngine(new Scene(), model)
const cut = { mode: 'cut', face: 'intake', isolated: null, showExhaust: true, removed: new Set() }
const pivot = (key) => view.bodies.get(key).pivot
const point = (key) => pivot(key).getWorldPosition(new Vector3())
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, a + ' ≠ ' + b)

test('M 113.990 · cylindrée, compression et ordre d’allumage de la version Kompressor', () => {
  close(bore / mm, 97)
  close(stroke / mm, 92)
  close(c.pitch / mm, 106)
  close(bankAngle(1) - bankAngle(5), Math.PI / 2)
  assert.equal(Math.round((c.count * Math.PI * (bore / mm) ** 2 * (stroke / mm)) / 4000), 5439)
  const space = (a) => dimensions.ceiling - dimensions.crown - c.mechanism(a).pinY
  close(space(180) / space(0), 9)
  assert.deepEqual(c.firingOrder, [1, 5, 4, 2, 6, 3, 7, 8])
  assert.equal(view.bodies.size, 162)
})

test('M 113.990 · chaque paire de bielles suit le même maneton sur deux tours', () => {
  view.show(cut)
  for (let angle = 0; angle <= 720; angle += 15) {
    view.run(angle)
    for (let n = 1; n <= 4; n++) {
      const left = point('rod' + n),
        right = point('rod' + (n + 4))
      close(left.y, right.y)
      close(left.z, right.z)
      assert.ok(left.x > right.x)
      const journal = new Vector3(centerX(n), c.radius, 0).applyAxisAngle(
        new Vector3(1, 0, 0),
        bankAngle(n) + (c.phaseOffset(n) * Math.PI) / 180,
      )
      close(pivot('crank').localToWorld(journal).distanceTo(left), 0)
    }
  }
})

test('M 113.990 · deux admissions et une soupape d’échappement entre deux bougies par chambre', () => {
  view.show(cut)
  for (let n = 1; n <= 8; n++) {
    view.run(c.phaseOffset(n))
    const left = point('plug' + n),
      right = point('plugB' + n),
      outlet = point('outlet' + n)
    assert.ok(left.x < outlet.x && outlet.x < right.x)
    close(right.x - left.x, 2 * dimensions.plugSpacing)
    close(left.y, right.y)
    close(left.z, right.z)
    close(left.x + right.x, 2 * centerX(n))
    for (const id of ['inlet', 'inletB']) assert.ok(sign(n) * (point(id + n).z - outlet.z) < 0)
    assert.equal(view.bodies.has('outletB' + n), false)
    assert.equal(view.bodies.has('springRB' + n), false)
    const passage = routing.branch(n > 4).passage(n, 0)
    close(outlet.distanceTo(new Vector3(...passage[0])), 0)
    assert.deepEqual(passage.at(-1), routing.exhaustPoints(n)[0])
    const [intakeA, exhaust, intakeB] = pivot('rockers').children[n - 1].children
    for (const phase of [90, 360, 630]) {
      view.run(c.phaseOffset(n) + phase)
      const open = (id) => pivot(id + n).position.y < moving.seatY - 0.01
      assert.equal(open('inlet'), phase === 90)
      assert.equal(open('inletB'), phase === 90)
      assert.equal(open('outlet'), phase === 630)
      close(intakeA.rotation.x, intakeB.rotation.x)
      assert.equal(Math.abs(intakeA.rotation.x) > 0.01, phase === 90)
      assert.equal(Math.abs(exhaust.rotation.x) > 0.01, phase === 630)
    }
  }
})

test('M 113.990 · chaîne duplex synchrone et un arbre à cames par banc', () => {
  view.show({ ...cut, face: 'chains' })
  assert.equal(moving.cams.length, 2)
  const rows = pivot('chain').children
  assert.equal(rows.length, 2)
  assert.ok(rows[0].position.x < rows[1].position.x)
  const frame = (angle) => {
    view.run(angle)
    const [a, b] = rows.map((o) => o.children.find((k) => k.isInstancedMesh))
    assert.ok(a.count > 10)
    assert.deepEqual(a.instanceMatrix.array, b.instanceMatrix.array)
    return Array.from(a.instanceMatrix.array)
  }
  const start = frame(0)
  assert.notDeepEqual(frame(72), start)
  for (const cam of ['camL', 'camR']) close(pivot(cam).rotation.x, pivot('crank').rotation.x / 2)
  assert.deepEqual(frame(720), start)
})

test('M 113.990 · compresseur à vis synchronisé et indépendant du pontage de la boîte', () => {
  const [five, three] = pivot('screws').children
  const clutch = pivot('superClutch')
  assert.notEqual(clutch, pivot('clutch'))
  assert.ok(!('superClutch' in c.transmission))
  assert.equal(transmissions[c.id].ratios.length, 5)
  view.show({ ...cut, mode: 'full', transmission: false })
  assert.equal(clutch.parent.visible, true)
  const wheel = clutch.children[1]
  for (const angle of [0, 98, 453, 720, 135]) {
    view.run(angle)
    close(five.rotation.x, wheel.rotation.x)
    close(5 * five.rotation.x, -3 * three.rotation.x)
    if (angle) assert.ok(five.rotation.x * three.rotation.x < 0)
  }
  view.show({ ...cut, mode: 'full', transmission: true, gear: 3, removed: new Set(['superClutch']) })
  assert.equal(clutch.parent.visible, false)
  assert.equal(pivot('clutch').parent.visible, true)
})
