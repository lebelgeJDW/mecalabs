import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { Box3, Scene, Vector3 } from 'three'
import { buildEngine } from '../app/simulation/core/engine.js'
import { repeated } from '../app/simulation/core/cycle.js'
import { transmissions } from '../app/simulation/core/transmissions.js'

const models = [
  ['mercedes-300sl', 6, 2, 2996, 4],
  ['mercedes-190', 4, 4, 2463, 5],
  ['mercedes-600', 12, 4, 5987, 4],
  ['mercedes-e55', 8, 3, 5439, 5],
  ['mercedes-c63', 8, 4, 6208, 7],
  ['mercedes-gts', 8, 4, 3982, 7],
  ['audi-quattro', 5, 2, 2144, 5],
  ['audi-rs2', 5, 4, 2226, 6],
  ['audi-rs4', 8, 4, 4163, 6],
  ['audi-r8', 10, 4, 5204, 6],
  ['audi-tt', 5, 4, 2480, 7],
  ['audi-rs6', 8, 4, 3996, 8],
  ['ferrari-250', 12, 2, 2953, 5],
  ['ferrari-365', 12, 2, 4390, 5],
  ['ferrari-tr', 12, 4, 4943, 5],
  ['ferrari-f40', 8, 4, 2936, 5],
  ['ferrari-458', 8, 4, 4497, 7],
  ['ferrari-laf', 12, 4, 6262, 7],
  ['porsche-356', 4, 2, 1582, 4],
  ['porsche-917', 12, 2, 4494, 4],
  ['porsche-rs', 6, 2, 2687, 5],
  ['porsche-930', 6, 2, 3299, 4],
  ['porsche-gt', 10, 4, 5733, 6],
  ['porsche-gt3', 6, 4, 3996, 7],
]
const close = (a, b, tol = 1e-7) => assert.ok(Math.abs(a - b) < tol, a + ' ≠ ' + b)
const asset = (path) => statSync(new URL('../public/' + path, import.meta.url)).size
for (const [id, count, valves, cc, gears] of models) {
  test(id + ' · catalogue, ressources et intégrité des pièces', async () => {
    const spec = (await import('../app/simulation/' + id + '/model.js')).default
    const c = spec.catalog
    // The viewer uses the Z direction to choose the intake or exhaust controls.
    assert.ok(spec.cameraProfile.directions.intake[2] < 0)
    assert.ok(spec.cameraProfile.directions.out[2] > 0)
    assert.equal(c.id, id)
    assert.equal(c.count, count)
    assert.deepEqual(
      [...c.firingOrder].sort((a, b) => a - b),
      Array.from({ length: count }, (_, i) => i + 1),
    )
    assert.equal(!!c.parts.inletB, valves >= 3)
    assert.equal(!!c.parts.outletB, valves === 4)
    assert.equal(!!c.parts.plugB, id === 'mercedes-e55')
    const dims = await import('../app/simulation/' + id + '/catalog.js')
    const bore = c.bore ?? dims.bore / dims.mm
    const stroke = c.stroke ?? dims.stroke / dims.mm
    close((count * Math.PI * bore ** 2 * stroke) / 4000, cc, 2)
    const view = buildEngine(new Scene(), spec)
    const state = { mode: 'cut', face: 'intake', removed: new Set(), isolated: null, showExhaust: true }
    view.show(state)
    view.run(372)
    const keys = c.order.flatMap((key) =>
      repeated.has(key) ? Array.from({ length: count }, (_, i) => key + (i + 1)) : [key],
    )
    assert.equal(view.bodies.size, keys.length)
    for (const key of keys) {
      const body = view.bodies.get(key)
      assert.ok(body, key)
      const bounds = new Box3().setFromObject(body.base, true)
      assert.ok(!bounds.isEmpty() && Number.isFinite(bounds.getSize(new Vector3()).length()), key)
      body.base.traverse((o) => {
        if (o.isMesh) assert.ok(o.material?.isMaterial, key + ' doit avoir un matériau Three.js')
      })
      view.highlight(key)
      view.highlight(null)
      view.show({ ...state, isolated: key })
      let visible = false
      body.base.traverseVisible((o) => {
        if (o.isMesh) visible = true
      })
      assert.ok(visible, key)
    }
    for (const key of c.order) assert.ok(asset('images/' + id + '/' + key + '.webp') > 100, key)
    const book = JSON.parse(
      readFileSync(new URL('../app/simulation/' + id + '/references.json', import.meta.url)),
    )
    assert.deepEqual(
      book.sections.map((s) => s.plate),
      [1000, 1001, 1002],
    )
    for (const n of [1000, 1001, 1002, 1005]) assert.ok(asset('images/' + id + '/' + n + '.jpg') > 1500)
    for (const type of ['demo', 'moteur']) assert.ok(asset('media/' + id + '-' + type + '.mp4') > 100000)
    view.show(state)
    view.explode(1)
    view.explode(0)
    for (const body of view.bodies.values()) assert.ok(body.base.position.equals(body.orig))
    for (let b = 0; b < c.banks.length; b++) {
      for (const key of c.banks[b]) {
        view.show({ ...state, removed: new Set([key]) })
        view.run(645)
        assert.equal(view.banks[b].smoke.visible, false)
      }
    }
    const tx = transmissions[id]
    assert.equal(tx.ratios.length, gears)
    const { output, clutch, evenClutch } = view.drivetrain.parts
    const shaft = output.getObjectByName('differential') ?? output
    for (let gear = 0; gear <= gears; gear++) {
      view.show({ ...state, gear, transmission: true })
      const start = shaft.rotation.x,
        odd = clutch.rotation.x,
        even = evenClutch?.rotation.x
      view.run(372 + 90 * (gear + 1))
      const step = (c.rotation * Math.PI) / 2
      const final = id === 'audi-tt' ? ([1, 4, 5].includes(gear) ? 4.059 : 3.45) : (tx.final ?? 1)
      close(shaft.rotation.x - start, gear ? step / tx.ratios[gear - 1] / final : 0)
      if (evenClutch) {
        close(clutch.rotation.x - odd, gear % 2 ? step : 0)
        close(evenClutch.rotation.x - even, gear && gear % 2 === 0 ? step : 0)
      }
    }
    view.show(state)
    const point = (key) => view.bodies.get(key).pivot.getWorldPosition(new Vector3())
    for (let a = 0; a <= 720; a += 10) {
      view.run(a)
      for (let n = 1; n <= count; n++) {
        const rod = view.bodies.get('rod' + n).pivot
        close(rod.localToWorld(new Vector3(0, c.length, 0)).distanceTo(point('pin' + n)), 0)
        if (c.pushrod !== undefined) {
          const journal = new Vector3(c.centerX(n), c.radius, 0).applyAxisAngle(
            new Vector3(1, 0, 0),
            spec.dimensions.bankAngle(n) + (c.phaseOffset(n) * Math.PI) / 180,
          )
          close(
            view.bodies
              .get('crank')
              .pivot.localToWorld(journal)
              .distanceTo(point('rod' + n)),
            0,
          )
          if (n <= count / 2) close(point('pin' + n).z, -point('pin' + (n + count / 2)).z)
        }
      }
    }
  })
}
