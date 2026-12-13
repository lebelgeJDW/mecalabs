import { transmissions } from '../app/simulation/core/transmissions.js'
import { describe, test } from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { statSync } from 'node:fs'
import { repeated } from '../app/simulation/core/cycle.js'
import { buildEngine } from '../app/simulation/core/engine.js'
import m4 from '../app/simulation/m4/model.js'
import { mm as s58mm, bore as s58Bore } from '../app/simulation/m4/catalog.js'
import bmw from '../app/simulation/bmw/model.js'
import toyota from '../app/simulation/toyota/model.js'
import lamborghini from '../app/simulation/lamborghini/model.js'
import { mm as v12mm, bore as v12bore } from '../app/simulation/lamborghini/catalog.js'
import renault from '../app/simulation/renault/model.js'
import dacia from '../app/simulation/dacia/model.js'
import {
  bore as h5hBore,
  mm as h5hMM,
  stroke as h5hStroke,
  compression as h5hCompression,
} from '../app/simulation/dacia/catalog.js'
import { main, secondary } from '../app/simulation/dacia/dimensions.js'
import { mm, bore, compression } from '../app/simulation/renault/catalog.js'
import { timing } from '../app/simulation/renault/dimensions.js'

for (const [model, expectedCount, order] of [
  [m4, 152, [1, 5, 3, 6, 2, 4]],
  [bmw, 155, [1, 5, 3, 6, 2, 4]],
  [toyota, 108, [1, 3, 4, 2]],
  [lamborghini, 234, [1, 7, 4, 10, 2, 8, 6, 12, 3, 9, 5, 11]],
  [renault, 119, [1, 3, 4, 2]],
  [dacia, 120, [1, 3, 4, 2]],
]) {
  const { id, code, parts, localAngle, phaseOffset, centerX, mechanism, length, radius, banks } =
    model.catalog
  describe(code, () => {
    const engine = buildEngine(new T.Scene(), model)
    const part = (key) => engine.bodies.get(key).pivot
    const c = Array.from({ length: order.length }, (_, i) => i + 1)
    function close(a, b, tol = 1e-8) {
      assert(Math.abs(a - b) < tol, `${a} ≠ ${b}`)
    }
    test('Les éléments ont une géométrie, une fiche et une miniature', () => {
      assert.equal(engine.bodies.size, expectedCount)
      for (const [id, [name, text]] of Object.entries(parts)) {
        assert(name && text.length > 45)
        assert(
          statSync(new URL('../public/images/' + model.catalog.id + '/' + id + '.webp', import.meta.url))
            .size > 100,
        )
        for (const n of repeated.has(id) ? c : ['']) {
          const p = part(id + n)
          assert(!new T.Box3().setFromObject(p, true).isEmpty())
        }
      }
    })
    test('Sur 720°, les cylindres se répartissent les 4 temps et s’allument dans l’ordre prévu', () => {
      const firings = []
      for (let a = 0; a < 720; a++) {
        const angles = c.map((n) => localAngle(a + 360, n))
        assert.deepEqual([...new Set(angles.map((t) => Math.floor(t / 180)))].sort(), [0, 1, 2, 3])
        if (angles.includes(360)) firings.push(angles.indexOf(360) + 1)
        const pos = angles.map((t) => mechanism(t))
        pos.forEach((p, i) =>
          close(p.pinY, pos[id === 'lamborghini' ? (i < 6 ? 5 : 17) - i : c.length - 1 - i].pinY),
        )
        close(
          pos.reduce((sum, o) => sum + o.y, 0),
          0,
        )
        for (let i = 0; i < c.length; i++) {
          const { x, y, pinY, lifts } = pos[i],
            t = angles[i]
          close(Math.hypot(x, pinY - y), length)
          assert.equal(lifts[0] > 0, t > 0 && t < 180)
          assert.equal(lifts[1] > 0, t > 540 && t < 720)
        }
      }
      assert.deepEqual(firings, order)
    })
    test('Les pivots de la bielle coïncident avec le piston et le maneton dans la scène 3D', () => {
      engine.explode(0)
      for (let a = 0; a <= 720; a += 3) {
        engine.run(a)
        for (const n of c) {
          const pin = part('pin' + n).getWorldPosition(new T.Vector3())
          const rod = part('rod' + n)
          close(rod.localToWorld(new T.Vector3(0, length, 0)).distanceTo(pin), 0)
          const journal = part('crank').localToWorld(
            new T.Vector3(centerX(n), radius, 0).applyAxisAngle(
              new T.Vector3(1, 0, 0),
              (phaseOffset(n) * Math.PI) / 180 + (model.dimensions.bankAngle?.(n) ?? 0),
            ),
          )
          close(rod.getWorldPosition(new T.Vector3()).distanceTo(journal), 0)
        }
        close(part('camL').rotation.x, part('crank').rotation.x / 2)
        close(part('camR').rotation.x, part('crank').rotation.x / 2)
      }
    })
    test('Chaque pièce peut être retirée, isolée et replacée sans modifier les autres', () => {
      const view = { mode: 'full', isolated: null, removed: new Set() }
      for (const [key] of engine.bodies) {
        engine.show({ ...view, removed: new Set([key]) })
        for (const b of engine.bodies.values()) assert.equal(b.base.visible, b.key !== key)
        engine.show({ ...view, isolated: key })
        for (const b of engine.bodies.values()) assert.equal(b.base.visible, b.key === key)
        engine.show(view)
        for (const b of engine.bodies.values()) assert(b.base.visible)
      }
      engine.explode(1)
      engine.explode(0)
      for (const b of engine.bodies.values()) assert(b.base.position.equals(b.orig))
    })
    test('Double admission, double échappement et bobines individuelles', () => {
      engine.show({ mode: 'cut', isolated: null, removed: new Set() })
      for (let a = 0; a < 720; a += 12) {
        engine.run(a)
        for (const n of c) {
          assert(part('coil' + n))
          for (const id of ['inlet', 'outlet', 'springL', 'springR']) {
            const A = part(id + n),
              B = part(id + 'B' + n)
            close(A.position.y, B.position.y)
            close(A.position.z, B.position.z)
            close(A.scale.y, B.scale.y)
            assert(A.position.x < B.position.x)
          }
        }
      }
    })
    const fitted = { isolated: null, removed: new Set() }
    const exhaustIds = banks.flat()
    function draw(settings, angle = 627) {
      engine.show({ ...fitted, ...settings })
      engine.run(angle)
    }
    test('La transmission se démonte en vue complète, en coupe et en éclaté', () => {
      const parts = engine.drivetrain.parts
      const visible = (id) => {
        let found = false
        engine.bodies.get(id).base.traverseVisible((o) => {
          if (o.isMesh) found = true
        })
        return found
      }
      draw({ mode: 'full' })
      assert(!visible('gearbox'))
      for (const mode of ['full', 'cut', 'exploded']) {
        draw({ mode, transmission: true })
        assert.equal(visible('bell'), mode !== 'cut')
        assert.equal(visible('gearbox'), mode !== 'cut')
        assert(visible('clutch') && visible('primary') && visible('secondary') && visible('output'))
        draw({ mode, transmission: true, removed: new Set(['clutch']) })
        assert(!visible('clutch') && visible('primary'))
        for (const key of Object.keys(parts)) {
          draw({ mode, transmission: true, isolated: key })
          assert(visible(key) && !visible('fly'))
        }
      }
      engine.explode(1)
      for (const key of Object.keys(parts)) assert(engine.bodies.get(key).base.position.length() > 1)
      engine.explode(0)
      draw({ mode: 'full' })
    })
    test('Les rapports, le point mort et les embrayages commandent la rotation des sorties', () => {
      const { ratios, layout, final } = transmissions[id]
      const { clutch, output, evenClutch, release } = engine.drivetrain.parts
      const out = () => (output.getObjectByName('differential') ?? output).rotation.x
      const delta = (model.catalog.rotation * Math.PI) / 2
      let angle = 0
      for (let gear = 1; gear <= ratios.length; gear++) {
        const state = { mode: 'cut', transmission: true, gear }
        draw(state, angle)
        const start = out(),
          odd = clutch.rotation.x,
          even = evenClutch?.rotation.x
        draw(state, (angle += 90))
        close(out() - start, (delta / ratios[gear - 1] / (final ?? 1)) * (layout === 'dual' ? -1 : 1))
        if (layout === 'dual') {
          close(clutch.rotation.x - odd, gear % 2 ? delta : 0)
          close(evenClutch.rotation.x - even, gear % 2 ? 0 : delta)
        }
        const stopped = out()
        draw({ ...state, gear: 0 }, (angle += 90))
        close(out(), stopped)
        if (layout !== 'dual') {
          const previous = clutch.rotation.x
          draw({ ...state, disengaged: true }, (angle += 90))
          if (layout === 'automatic') {
            close(clutch.rotation.x - previous, 0.82 * delta)
            close(out() - stopped, (0.82 * delta) / ratios[gear - 1])
          } else {
            close(clutch.rotation.x, previous)
            close(out(), stopped)
            assert(release.position.x > 0)
          }
        }
      }
      draw({ mode: 'full' })
    })
    test('Les alésages du bloc restent ouverts sur toute la hauteur des cylindres', () => {
      draw({ mode: 'full' })
      engine.explode(0)
      engine.root.updateWorldMatrix(true, true)
      for (const n of c) {
        const frame = part('liner' + n).parent
        const down = new T.Vector3(0, -1, 0).transformDirection(frame.matrixWorld)
        for (const z of [-0.65, 0.23, 0.71]) {
          const origin = frame.localToWorld(new T.Vector3(0.13, 8, z))
          const ray = new T.Raycaster(origin, down, 0, 5.65)
          assert.equal(
            ray.intersectObject(part('barrel'), true).length,
            0,
            `Alésage obstrué, cylindre ${n}`,
          )
        }
      }
    })
    test('Les paliers entourent un tunnel libre sur toute la longueur du vilebrequin', () => {
      draw({ mode: 'full' })
      engine.explode(0)
      engine.root.updateWorldMatrix(true, true)
      const bearingHits = (y) => {
        const origin = engine.root.localToWorld(new T.Vector3(13, y, 0.127))
        const axis = new T.Vector3(-1, 0, 0).transformDirection(engine.root.matrixWorld)
        return new T.Raycaster(origin, axis, 0, 26).intersectObject(part('casing'), true)
      }
      assert.equal(bearingHits(0.119).length, 0)
      const supports = bearingHits(0.511)
      // One main bearing at each end and one between each pair of throws.
      const count = model.dimensions.bankAngle ? c.length / 2 : c.length
      for (let i = 0; i <= count; i++) {
        const x = (i - count / 2) * model.catalog.pitch
        assert(
          supports.some((hit) => Math.abs(hit.point.x - x) < 0.4),
          `Palier manquant à x = ${x}`,
        )
      }
    })
    test('Le flanc du bloc change de profil entre les chemises et le bas moteur', () => {
      draw({ mode: 'full' })
      engine.explode(0)
      engine.root.updateWorldMatrix(true, true)
      const frame = part('liner2').parent
      const inward = new T.Vector3(0, 0, -1).transformDirection(frame.matrixWorld)
      const depths = [2.45, 3.37, 4.14, 4.91].map((y) => {
        const origin = frame.localToWorld(new T.Vector3(0.29, y, 3))
        const ray = new T.Raycaster(origin, inward, 0, 3)
        const surface = ray.intersectObject(part('barrel'), true)[0]
        assert(surface)
        return surface.distance
      })
      assert(Math.max(...depths) - Math.min(...depths) > 0.06, `Flanc plat sur le ${code}`)
    })
    test('En vue complète, les deux parois du bloc couvrent chaque cylindre jusqu’au bas de la chemise', () => {
      draw({ mode: 'full' })
      engine.explode(0)
      engine.root.updateWorldMatrix(true, true)
      const block = part('barrel')
      const ray = new T.Raycaster()
      for (const n of c) {
        const liner = part('liner' + n)
        const rotation = liner.parent.getWorldQuaternion(new T.Quaternion())
        // Trace inward toward the bore in its own frame, including tilted cylinders and both V12 banks.
        for (const side of [-1, 1]) {
          const dir = new T.Vector3(0, 0, side).applyQuaternion(rotation)
          for (const y of [2.41, 2.88, 3.54, 4.73, 5.02]) {
            const p = liner.parent.localToWorld(new T.Vector3(0.29, y, 0))
            ray.set(p.clone().addScaledVector(dir, 2.65), dir.clone().negate())
            ray.far = 2.65
            for (const mesh of [block, liner]) {
              const hits = ray.intersectObject(mesh, true)
              assert(
                hits.some((hit) => !hit.object.material.transparent),
                `${code} cylindre ${n}, côté ${side}, hauteur ${y}`,
              )
            }
          }
        }
      }
    })
    test('Le même collecteur et le même tube restent montés et passent en transparence en coupe', () => {
      draw({ mode: 'full' })
      const shells = exhaustIds.map((id) =>
        part(id).children[0].children.find((mesh) => mesh.material && mesh.material.metalness < 0.85),
      )
      const materials = shells.map((o) => o.material)
      const position = shells.map((o) => o.getWorldPosition(new T.Vector3()))
      draw({ mode: 'cut' })
      for (const [index, shell] of shells.entries()) {
        const id = exhaustIds[index]
        const visible = []
        engine.bodies.get(id).base.traverseVisible((o) => visible.push(o))
        assert(visible.includes(shell))
        assert(shell.material.transparent)
        assert(shell.material.opacity < 0.75)
        assert(shell.getWorldPosition(new T.Vector3()).equals(position[index]))
      }
      draw({ mode: 'full' })
      for (const [index, shell] of shells.entries()) assert.equal(shell.material, materials[index])
    })
    test('Panache en coupe et en vue complète, avec lecture réversible et pause', () => {
      for (const mode of ['cut', 'full']) {
        for (const angle of [0, 90, 540, 627, 627, 320, 720, 810]) {
          draw({ mode }, angle)
          assert(engine.smoke.visible)
          assert.equal(engine.flow.root.visible, mode === 'cut')
          close(engine.smoke.material.uniforms.cycle.value, angle / 720)
          close(engine.flow.angle.value, angle % 720)
        }
        for (const key of exhaustIds) {
          draw({ mode, removed: new Set([key]) })
          for (const bank of engine.banks) {
            const intact = !bank.keys.includes(key)
            assert.equal(bank.smoke.visible, intact)
            assert.equal(bank.flow.root.visible, mode === 'cut' && intact)
          }
          draw({ mode })
          assert(engine.smoke.visible)
          draw({ mode, isolated: key })
          assert(!engine.smoke.visible && !engine.flow.root.visible)
          part(key).traverseVisible((obj) => {
            if (obj.isMesh) assert(!obj.material.transparent)
          })
        }
      }
    })
    test('Masquer la ligne respecte le montage et ne change pas la vue complète', () => {
      draw({ mode: 'cut', showExhaust: false })
      assert(!engine.smoke.visible && !engine.flow.root.visible)
      for (const id of exhaustIds) {
        assert(engine.bodies.get(id).base.visible)
        assert(!part(id).visible)
      }
      draw({ mode: 'full', showExhaust: false })
      assert(engine.smoke.visible)
      draw({ mode: 'cut', showExhaust: true })
      assert(engine.smoke.visible && engine.flow.root.visible)
      for (const id of exhaustIds) assert(part(id).visible)
      draw({ mode: 'exploded' })
      assert(!engine.smoke.visible && !engine.flow.root.visible)
      engine.explode(0.5)
      draw({ mode: 'cut' })
      assert(!engine.smoke.visible && !engine.flow.root.visible)
      engine.explode(0)
      engine.run(627)
      assert(engine.flow.root.visible)
    })
    if (id === 'lamborghini') {
      test('V à 60°, 6 498,5 cm³ et douze bielles montées par paires', () => {
        close((mechanism(0).pinY - mechanism(180).pinY) / v12mm, 76.4)
        close(v12bore / v12mm, 95)
        close((Math.PI * 3 * (v12bore / v12mm) ** 2 * 76.4) / 1000, 6498.5, 0.03)
        const { ceiling, crown } = model.dimensions
        close((ceiling - crown - mechanism(180).pinY) / (ceiling - crown - mechanism(0).pinY), 12.6)
        for (let angle = 0; angle <= 720; angle += 5) {
          draw({ mode: 'cut' }, angle)
          for (const n of c.slice(0, 6)) {
            const a = part('rod' + n),
              b = part('rod' + (n + 6))
            close(a.parent.rotation.x - b.parent.rotation.x, Math.PI / 3)
            const p = a.getWorldPosition(new T.Vector3()),
              q = b.getWorldPosition(new T.Vector3())
            close(p.y, q.y)
            close(p.z, q.z)
            assert(p.x - q.x > 0.55)
            assert.equal(phaseOffset(n + 6) - phaseOffset(n), 60)
          }
          for (const cam of ['camL', 'camR', 'camLB', 'camRB'])
            close(part(cam).rotation.x, part('crank').rotation.x / 2)
        }
      })
      test('Les deux distributions sont réversibles et les flux partent des soupapes de chaque banc', () => {
        const pose = (a) => {
          draw({ mode: 'cut' }, a)
          const frames = []
          for (const id of ['chain', 'upper'])
            part(id).traverse((o) => {
              if (o.isInstancedMesh) frames.push(...o.instanceMatrix.array)
            })
          return frames
        }
        const start = pose(22)
        assert(start.length > 0)
        assert.notDeepEqual(pose(163), start)
        // 135° advances the 16-tooth drive by six teeth, three whole pairs of links.
        assert.deepEqual(pose(157), start)
        assert.deepEqual(pose(22), start)
        for (const [b, bank] of engine.banks.entries()) {
          const flows = bank.flow.root.children.filter((o) => o.isMesh)
          assert.equal(flows.length, 19)
          for (let i = 0; i < 6; i++) {
            const n = b * 6 + i + 1
            engine.run(phaseOffset(n))
            for (const [side, key] of ['outlet', 'outletB'].entries()) {
              const p = flows[i * 3 + side].geometry.parameters.path.getPoint(0)
              close(p.distanceTo(part(key + n).getWorldPosition(new T.Vector3())), 0)
            }
            close(flows[i * 3 + 2].material.uniforms.offset.value, phaseOffset(n) + 540)
          }
          close(flows.at(-1).geometry.parameters.path.getPoint(1).distanceTo(bank.smoke.position), 0)
        }
      })
    } else if (id === 'bmw' || id === 'm4') {
      test('Deux échappements synchronisés avec leurs trois cylindres et leurs panaches', () => {
        draw({ mode: 'cut' })
        engine.banks.forEach(({ flow, smoke }, b) => {
          const paths = flow.root.children.filter((o) => o.isMesh)
          const main = paths.at(-1),
            u = main.material.uniforms
          const curve = main.geometry.parameters.path
          assert.equal(paths.length, 10)
          assert.equal(u.period.value, 240)
          for (let i = 0; i < 3; i++) {
            const n = 1 + b * 3 + i
            const arm = paths[3 * i + 2]
            const p = arm.geometry.parameters.path
            close(p.getPoint(0).x, centerX(n))
            close(p.getPoint(1).distanceTo(curve.getPoint(0)), 0)
            close(arm.material.uniforms.offset.value, phaseOffset(n) + 540)
            close((arm.material.uniforms.offset.value - u.offset.value) % 240, 0)
            close(arm.material.uniforms.finish.value, u.begin.value)
          }
          close(curve.getPoint(1).distanceTo(smoke.position), 0)
          close(smoke.material.uniforms.delay.value * 720, u.finish.value + u.offset.value)
          assert(smoke.material.uniforms.direction.value.x < -0.99)
          for (let j = 0; j <= 300; j++) {
            const p = curve.getPointAt(j / 300)
            if (p.x < -8.1) assert(Math.hypot(p.y, p.z) > 5.65)
          }
        })
      })
      if (id === 'm4') {
        test('S58, cylindrée, course, bielles, rapport volumétrique et levées', () => {
          const stroke = mechanism(0).pinY - mechanism(180).pinY
          close(stroke / s58mm, 90)
          close(length / s58mm, 151.1)
          close(s58Bore / s58mm, 84)
          assert.equal(Math.round((6 * Math.PI * (s58Bore / s58mm / 2) ** 2 * 90) / 1000), 2993)
          const clearance = model.dimensions.ceiling - mechanism(0).pinY - model.dimensions.crown
          close(1 + stroke / clearance, 9.3)
          close(mechanism(90).lifts[0] / s58mm, 9.9)
          close(mechanism(630).lifts[1] / s58mm, 9.7)
        })
        test('Distribution arrière et double suralimentation du S58', () => {
          draw({ mode: 'cut', face: 'chains', showExhaust: false })
          assert(!part('fly').visible)
          for (const [id, count] of [
            ['chain', 154],
            ['upper', 58],
          ]) {
            const links = part(id).children.find((o) => o.isInstancedMesh)
            assert.equal(links.count * 2, count)
            const matrix = new T.Matrix4()
            links.getMatrixAt(0, matrix)
            assert(matrix.elements[12] < centerX(6))
          }
          for (const key of ['turbo', 'turboB', 'compressor', 'compressorB', 'rotor', 'rotorB'])
            assert(!part(key).visible)
          draw({ mode: 'cut', face: 'out', showExhaust: true })
          assert(part('fly').visible)
          for (const key of ['rotor', 'rotorB']) {
            assert(part(key).visible)
            const axle = part(key).getObjectByName('turbo-shaft')
            engine.run(0)
            const a = axle.rotation.x
            engine.run(39)
            assert.notEqual(axle.rotation.x, a)
            engine.run(0)
            close(axle.rotation.x, a)
          }
        })
      } else
        test('Course de 89,6 mm et cylindrée nominale de 2 979 cm³', () => {
          const stroke = (mechanism(0).pinY - mechanism(180).pinY) * 32
          close(stroke, 89.6)
          assert.equal(Math.floor((6 * Math.PI * 42 ** 2 * stroke) / 1000), 2979)
        })
    } else if (id === 'dacia') {
      test('H5H 470 du Dokker, course, cylindrée et volume de chambre', () => {
        close(h5hBore / h5hMM, 72.2)
        close(h5hStroke / h5hMM, 81.4)
        close(mechanism(0).pinY - mechanism(180).pinY, h5hStroke)
        assert.equal(Math.round((Math.PI * (h5hBore / h5hMM) ** 2 * h5hStroke) / h5hMM / 1000), 1333)
        const { ceiling, crown } = model.dimensions
        const clearance = (a) => ceiling - crown - mechanism(a).pinY
        close(clearance(180) / clearance(0), h5hCompression)
      })
      test('Les deux chaînes sont synchronisées, visibles en distribution et réversibles', () => {
        draw({ mode: 'cut', face: 'chains' })
        for (const key of ['sump', 'pulley']) assert(!part(key).visible)
        const chains = [
          ['chain', main, 154],
          ['upper', secondary, 52],
        ].map(([key, drive, count]) => {
          const links = part(key).children.find((o) => o.isInstancedMesh)
          assert.equal(links.count * 2, count)
          close((drive.path.getLength() / count) * 16, 2 * Math.PI * drive.radius, 0.00001)
          return links
        })
        const snapshot = (a) => {
          engine.run(a)
          close(part('camL').rotation.x, part('crank').rotation.x / 2)
          close(part('camR').rotation.x, part('camL').rotation.x)
          close(part('oilPump').children[0].rotation.x, (part('crank').rotation.x * 2) / 3)
          return chains.map((link) => Array.from(link.instanceMatrix.array))
        }
        const before = snapshot(73),
          after = snapshot(191)
        for (const [i, m] of before.entries()) assert.notDeepEqual(m, after[i])
        assert.deepEqual(snapshot(73), before)
        draw({ mode: 'full' })
        for (const key of ['sump', 'pulley']) assert(part(key).visible)
      })
      test('Du collecteur intégré au filtre à particules, la dépose coupe le panache', () => {
        draw({ mode: 'cut', showExhaust: true })
        const streams = engine.flow.root.children.filter((o) => o.isMesh)
        const common = streams.at(-1).geometry.parameters.path
        for (const n of c) {
          const runner = streams[n * 3 - 1].geometry.parameters.path
          close(runner.getPoint(0).x, centerX(n))
          close(runner.getPoint(1).distanceTo(common.getPoint(0)), 0)
        }
        close(common.getPoint(1).distanceTo(engine.smoke.position), 0)
        draw({ mode: 'full', removed: new Set(['gpf']) })
        assert(!engine.smoke.visible)
        draw({ mode: 'full' })
        assert(engine.smoke.visible)
      })
    } else if (id === 'renault') {
      test('Géométrie F4R 874, inclinaison et numérotation depuis le volant', () => {
        const stroke = (mechanism(0).pinY - mechanism(180).pinY) / mm
        close(stroke, 93)
        close(length / mm, 144)
        close(bore / mm, 82.7)
        close(engine.root.parent.rotation.x, (8 * Math.PI) / 180)
        assert(centerX(1) < centerX(2) && centerX(2) < centerX(3) && centerX(3) < centerX(4))
        assert.equal(Math.round((Math.PI * (bore / mm) ** 2 * stroke) / 1000), 1998)
        const { ceiling, crown } = model.dimensions
        const volume = (angle) => ceiling - crown - mechanism(angle).pinY
        close(volume(180) / volume(0), compression)
        for (const [id, d] of [
          ['inlet', 32.3],
          ['outlet', 29],
        ]) {
          const box = new T.Box3().setFromObject(part(id + '1'), true)
          close((box.max.x - box.min.x) / mm, d, 0.02)
        }
      })
      test('Courroie crantée, déphaseur et rotor pendant la lecture et le retour arrière', () => {
        draw({ mode: 'cut' })
        const teeth = part('chain').children.find((o) => o.isInstancedMesh)
        assert.equal(teeth.count, 126)
        close(timing.circumference / mm, 126 * 9.525, 0.2)
        const frame = (angle) => {
          engine.run(angle)
          close(part('phaser').children[0].rotation.x, part('camL').rotation.x)
          return [part('rotor').children[0].rotation.x, ...teeth.instanceMatrix.array]
        }
        const start = frame(29)
        const end = frame(308)
        assert.notEqual(start[0], end[0])
        assert.notDeepEqual(start.slice(1), end.slice(1))
        assert.deepEqual(frame(29), start)
      })
      test('Deux entrées distinctes jusqu’à la turbine puis une seule sortie après le catalyseur', () => {
        draw({ mode: 'cut' })
        const streams = engine.flow.root.children.filter((o) => o.isMesh)
        const outlet = streams.at(-1).geometry.parameters.path
        const entries = c.map((n) => {
          const runner = streams[n * 3 - 1]
          const route = runner.geometry.parameters.path
          close(runner.material.uniforms.offset.value, phaseOffset(n) + 540)
          close(route.getPoint(0).x, centerX(n))
          close(route.getPoint(1).distanceTo(outlet.getPoint(0)), 0)
          return route.points.at(-2).x
        })
        close(entries[0], entries[3])
        close(entries[1], entries[2])
        assert(Math.abs(entries[1] - entries[0]) > 0.4)
        close(outlet.getPoint(1).distanceTo(engine.smoke.position), 0)
        draw({ mode: 'cut', showExhaust: false })
        for (const key of ['rotor', 'compressor', 'turbo', 'cat']) assert(!part(key).visible)
      })
    } else {
      test('Les branches et le tube suivent l’ordre des quatre échappements et rejoignent le panache', () => {
        const flows = engine.flow.root.children.filter((o) => o.isMesh)
        assert.equal(flows.length, 13)
        for (const n of c) {
          const paths = flows.slice((n - 1) * 3, n * 3)
          const [left, right, runner] = paths.map((o) => o.geometry.parameters.path)
          for (const path of [left, right]) close(path.getPoint(1).distanceTo(runner.getPoint(0)), 0)
          for (const path of paths) {
            const params = path.material.uniforms
            close(localAngle(params.offset.value, n), 540)
            assert.equal(params.period.value, 720)
          }
          const common = flows.at(-1)
          close(runner.getPoint(1).distanceTo(common.geometry.parameters.path.getPoint(0)), 0)
          close(paths[2].material.uniforms.finish.value, common.material.uniforms.begin.value)
          close(common.geometry.parameters.path.getPoint(1).distanceTo(engine.smoke.position), 0)
          close(common.material.uniforms.finish.value, engine.smoke.material.uniforms.delay.value * 720)
        }
      })

      test('Le tube et les gaz suivent la descente vers l’arrière, loin de l’axe de boîte', () => {
        draw({ mode: 'full' })
        const pipe = new T.Box3().setFromObject(part('pipe'), true)
        assert(pipe.min.z > 4 && pipe.min.x > -3)
        assert(pipe.min.y < 0 && pipe.max.y > 0)
        const flow = engine.flow.root.children.filter((o) => o.isMesh).at(-1).geometry.parameters.path
        for (let i = 1; i <= 200; i++) {
          const p = flow.getPointAt(i / 200),
            q = flow.getPointAt((i - 1) / 200)
          assert(p.z > q.z)
          assert(Math.abs(p.x) < 2)
        }
        assert(flow.getTangentAt(1).z > 0.99)
        assert(engine.smoke.position.z > 10)
      })
    }
    test('Le volant peut faire un tour complet sans rencontrer les ensembles voisins', () => {
      engine.explode(0)
      draw({ mode: 'full' }, 0)
      engine.root.updateWorldMatrix(true, true)
      // Conservative cylinder around all teeth, fasteners and dowels over 360°.
      const swept = new T.Box3(),
        v = new T.Vector3()
      let radius = 0
      part('fly').traverse((o) => {
        if (!o.isMesh) return
        const pos = o.geometry.attributes.position
        for (let i = 0; i < pos.count; i++) {
          v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld)
          radius = Math.max(radius, Math.hypot(v.y, v.z))
          swept.expandByPoint(v)
        }
      })
      assert(radius > 3)
      const a = new T.Vector3(),
        b = new T.Vector3(),
        c = new T.Vector3(),
        bounds = new T.Box3()
      const margin = 0.02
      for (const [key, body] of engine.bodies) {
        if (['fly', 'crank'].includes(key)) continue
        body.pivot.traverse((o) => {
          if (!o.isMesh) return
          if (new T.Box3().setFromObject(o, true).min.x > swept.max.x + margin) return
          const {
            attributes: { position },
            index,
          } = o.geometry
          const read = (target, i) =>
            target.fromBufferAttribute(position, index ? index.getX(i) : i).applyMatrix4(o.matrixWorld)
          for (let i = 0; i < (index?.count ?? position.count); i += 3) {
            read(a, i)
            read(b, i + 1)
            read(c, i + 2)
            bounds.makeEmpty().expandByPoint(a).expandByPoint(b).expandByPoint(c)
            if (bounds.min.x > swept.max.x + margin || bounds.max.x < swept.min.x - margin) continue
            const y = Math.max(0, bounds.min.y, -bounds.max.y),
              z = Math.max(0, bounds.min.z, -bounds.max.z)
            assert(Math.hypot(y, z) > radius + margin, key + ' empiète sur le volume du volant')
          }
        })
      }
    })
    test('Déposer le volant dévoile la bride du vilebrequin', () => {
      draw({ mode: 'full', removed: new Set(['fly']) })
      assert(part('crank').visible)
      assert(!engine.bodies.get('fly').base.visible)
      draw({ mode: 'full' })
      assert(engine.bodies.get('fly').base.visible)
    })
  })
}
