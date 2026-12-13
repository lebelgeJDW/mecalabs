import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene, Vector3, Box3 } from 'three'
import { buildEngine } from '../app/simulation/core/engine.js'
import { mm, bore, stroke } from '../app/simulation/audi-tt/catalog.js'
import model from '../app/simulation/audi-tt/model.js'

const { catalog: c, dimensions: d, moving } = model
const engine = buildEngine(new Scene(), model)
const cut = { mode: 'cut', face: 'chains', removed: new Set(), isolated: null, showExhaust: true }
const pivot = (key) => engine.bodies.get(key).pivot
const point = (key) => pivot(key).getWorldPosition(new Vector3())
const close = (a, b, tol = 1e-8) => assert(Math.abs(a - b) < tol, a + ' ≠ ' + b)

test('DAZA · cinq combustions, course et volume résiduel', () => {
  close(bore / mm, 82.5)
  close(stroke / mm, 92.8)
  close(c.pitch / mm, 88)
  close((((Math.PI * (bore / mm) ** 2 * stroke) / mm) * 5) / 4000, 2480, 0.5)
  const gap = (angle) => d.ceiling - c.mechanism(angle).pinY - d.crown
  close(gap(180) / gap(0), 10)
  assert.deepEqual(c.firingOrder, [1, 2, 4, 5, 3])
  for (const [i, n] of c.firingOrder.entries()) {
    close(c.phaseOffset(n), 144 * i)
    close(c.localAngle(360 + 144 * i, n), 360)
    close(c.mechanism(c.localAngle(360 + 144 * i, n)).pinY, c.radius + c.length)
  }
})
test('DAZA · les cinq pieds de bielle restent centrés et chaque tête suit son maneton', () => {
  engine.show(cut)
  for (let angle = 0; angle <= 720; angle += 8) {
    engine.run(angle)
    for (let n = 1; n <= 5; n++) {
      const crankpin = new Vector3(c.centerX(n), c.radius, 0).applyAxisAngle(
        new Vector3(1, 0, 0),
        (c.phaseOffset(n) * Math.PI) / 180,
      )
      close(
        pivot('crank')
          .localToWorld(crankpin)
          .distanceTo(point('rod' + n)),
        0,
      )
      close(
        pivot('rod' + n)
          .localToWorld(new Vector3(0, c.length, 0))
          .distanceTo(point('pin' + n)),
        0,
      )
    }
  }
})
test('DAZA · les roues des deux étages entraînent les arbres à cames et la pompe à huile', () => {
  engine.show(cut)
  assert.equal(pivot('fly').visible, false)
  const transfer = pivot('intermediate').getObjectByName('intermediate-shaft')
  const pump = pivot('oilPump').getObjectByName('oil-pump-shaft')
  for (const angle of [0, 90, 144, 360, 720, 859]) {
    engine.run(angle)
    const r = (-angle * Math.PI) / 180
    close(transfer.rotation.x, (r * 25) / 40)
    close(pump.rotation.x, (r * 25) / 24)
    for (const cam of ['camL', 'camR']) close(pivot(cam).rotation.x, (transfer.rotation.x * 24) / 30)
  }
  for (const [id, angle, max] of [
    ['inlet', 90, 10.7],
    ['outlet', 630, 10],
  ]) {
    engine.run(angle)
    for (const suffix of ['1', 'B1']) {
      const y = pivot(id + suffix).position.y
      close((moving.seatY - y) / mm, max * Math.cos(moving.tilt))
    }
  }
})
test('DAZA · les cinq injecteurs de culasse restent en place sans la rampe MPI', () => {
  engine.show({ ...cut, mode: 'full', face: 'intake', removed: new Set(['mpi']) })
  engine.run(428)
  assert.equal(pivot('mpi').parent.visible, false)
  for (let n = 1; n <= 5; n++) {
    const key = 'injector' + n
    assert.equal(pivot(key).parent.visible, true)
    const nozzle = point(key)
    close(nozzle.x, c.centerX(n))
    assert.ok(Math.abs(nozzle.z) < bore / 2)
    close(nozzle.y, d.ceiling, 0.05)
  }
  const extent = new Box3().setFromObject(pivot('mpi'), true)
  assert.ok(extent.min.x < c.centerX(5) && extent.max.x > c.centerX(1))
  assert.ok(extent.max.z < -bore / 2)
})
test('DAZA · chaque rapport de S tronic utilise la réduction finale de son arbre', () => {
  const output = engine.drivetrain.parts.output.getObjectByName('differential')
  const ratios = [3.563, 2.526, 1.679, 1.022, 0.788, 0.761, 0.635]
  engine.run(0)
  for (const [i, ratio] of ratios.entries()) {
    const gear = i + 1
    const final = [1, 4, 5].includes(gear) ? 4.059 : 3.45
    engine.show({ ...cut, transmission: true, gear })
    const previous = output.rotation.x
    engine.run(gear * 90)
    close(output.rotation.x - previous, -Math.PI / 2 / ratio / final)
  }
})
