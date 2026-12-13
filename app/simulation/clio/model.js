import { wiring } from './wiring.js'
import { V, group, bake } from '../core/metal.js'
import { palette, front, rear } from './surfaces.js'
import { body } from './body.js'
import { ends } from './ends.js'
import { chassis, runningGear } from './chassis.js'
import { cabin } from './cabin.js'
import { powertrain, pistonAt } from './engine.js'
import { animateHead } from './valvetrain.js'
import * as T from 'three'

// Millimetres. The front is at -X, the driver's side at +Z, the road at Y=0.
export function makeClio() {
  const root = new T.Group()
  const pieces = {},
    offsets = {},
    hinges = {},
    fixed = []
  const linked = {}
  const rig = { wheels: [], pistons: [], spin: [], valves: [], chambers: [], plugs: [] }
  const m = palette()
  function part(key, offset, pivot = [0, 0, 0], local = false) {
    const base = group(root, ...pivot)
    base.name = key
    pieces[key] = base
    hinges[key] = V(...pivot)
    offsets[key] = V(...offset)
    if (!local) {
      const shape = group(base, ...pivot.map((v) => -v))
      fixed.push(shape)
      return shape
    }
    return base
  }
  part.attach = (key, offset, parent) => {
    linked[key] = parent
    return part(key, offset, hinges[parent].toArray())
  }
  body(part, m)
  ends(part, m)
  runningGear(part, m, rig)
  chassis(part, m)
  cabin(part, m, rig)
  powertrain(part, m, rig)
  wiring(part, m)
  // Preserve exterior normals when baking mirrored groups into a single draw call.
  root.updateMatrixWorld()
  root.traverse((o) => {
    if (o.isMesh && o.matrixWorld.determinant() < 0) {
      const normal = o.geometry.attributes.normal
      for (let i = 0; i < normal.count; i++)
        normal.setXYZ(i, -normal.getX(i), -normal.getY(i), -normal.getZ(i))
    }
  })
  for (const g of fixed) bake(g)
  for (const [g] of rig.spin) bake(g)
  for (const { slider } of rig.valves) bake(slider)
  for (const { rod, piston } of rig.pistons) {
    bake(rod)
    bake(piston)
  }
  for (const g of rig.plugs) bake(g)
  bake(rig.crank)
  for (const w of rig.wheels) {
    bake(w.turning)
    bake(w.rotor)
  }
  for (const [key, g] of Object.entries(pieces)) {
    g.traverse((o) => {
      if (!o.isMesh) return
      o.userData = { key, original: o.material }
      o.geometry.computeBoundingBox()
      if (o.material.transparent) o.castShadow = false
    })
  }
  const centers = {}
  root.updateMatrixWorld()
  for (const [key, g] of Object.entries(pieces))
    centers[key] = g.worldToLocal(new T.Box3().setFromObject(g).getCenter(V()))
  // Door pivots stay at the A pillars. Wheel roll is local to the steered knuckles.
  function position({
    gap = 0,
    hood = 0,
    doors = 0,
    hatch = 0,
    steer = 0,
    angle = 0,
    roll = 0,
    mode,
    power,
    solo,
    fanAngle = 0,
    cylinder,
  } = {}) {
    for (const [key, o] of Object.entries(pieces))
      o.position.copy(hinges[key]).addScaledVector(offsets[key], gap)
    pieces.hood.rotation.z = -hood * 1.03
    pieces.doorL.rotation.y = -doors * 1.03
    pieces.doorR.rotation.y = doors * 1.03
    pieces.hatch.rotation.z = hatch * 1.44
    for (const [k, p] of Object.entries(linked)) pieces[k].quaternion.copy(pieces[p].quaternion)
    rig.steering.rotation.x = steer * 6.4
    for (const { wheel, brake, rotor, turning, f, s } of rig.wheels) {
      const turn = f
        ? Math.atan2(
            Math.sin(steer) * (rear - front),
            Math.cos(steer) * (rear - front) - s * 705 * Math.sin(steer),
          )
        : 0
      wheel.rotation.y = brake.rotation.y = turn
      rotor.rotation.z = turning.rotation.z = roll
    }
    rig.crank.rotation.z = -angle
    rig.pistons.forEach(({ rod, piston, dir }, i) => {
      const { pinX, pinY, height, tilt } = pistonAt(angle + (dir < 0 ? Math.PI : 0))
      rod.position.set(pinX, pinY, 0)
      rod.rotation.z = tilt
      piston.position.y += height
      rig.pistons[i].height = height
    })
    rig.fan.rotation.x = fanAngle
    animateHead(rig, angle, mode === 'cut' && !solo, power, cylinder)
    root.updateMatrixWorld(true)
  }
  position()
  return { root, pieces, centers, position }
}
