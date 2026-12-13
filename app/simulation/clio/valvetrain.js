import { Shape, DataTexture, RepeatWrapping, LinearFilter } from 'three'
import { PI, TAU, group, box, cylinder, disc, ring, bolt, path, extrusion } from '../core/metal.js'
import { beltTrack } from '../core/hardware.js'
import { patch, range, material } from './surfaces.js'
import { axis, offset, cylinderZ, yCrank, firingOrder, phaseAt, liftAt } from './cycle.js'

const inclination = 0.31,
  headY = 594,
  camY = 704,
  camX = 17 + (camY - headY) * Math.tan(inclination)
const valveLength = (camY - headY) / Math.cos(inclination) - 15
function pulley(g, m, r, teeth, depth) {
  ring(g, m.steel, 0, 0, 0, r - 1, r - 10, depth, 'z', 1)
  disc(g, m.iron, 0, 0, 0, 16, depth + 3, 'z', 1)
  for (const a of range(teeth, 0, TAU).slice(1)) {
    const tooth = group(g)
    tooth.rotation.z = a
    box(tooth, m.steel, 0, r - 1, 0, 4, 3, depth)
  }
  for (const a of range(6, 0, TAU).slice(1)) {
    const spoke = group(g)
    spoke.rotation.z = a
    box(spoke, m.iron, 0, r / 2, 0, 13, r - 14, depth * 0.53, 3)
  }
  cylinder(g, m.chrome, 0, 0, -depth / 2 - 5, 10, 8, 'z', 6)
  box(g, m.gold, 0, r - 6, -depth / 2 - 1, 4, 8, 2)
}
export function beltLoop(g, m, wheels, z, w) {
  const points = beltTrack(
    wheels,
    wheels.map((_, i) => i),
  )
  points.push(points[0])
  // Match the texture coordinate to distance, including the straight runs.
  const pixels = new Uint8Array(16 * 4)
  for (let i = 0; i < 16; i++) {
    const c = i < 2 ? 13 : i < 9 ? 26 : i < 11 ? 46 : 17
    pixels.set([c, c + 1, c + 3, 255], i * 4)
  }
  const map = new DataTexture(pixels, 16, 1)
  map.wrapS = RepeatWrapping
  map.magFilter = LinearFilter
  map.needsUpdate = true
  const belt = patch(
    g,
    material(0x838388, 0.09, 0.62, { map }),
    points,
    [
      [-3, -w],
      [3, -w],
      [3, w],
      [-3, w],
      [-3, -w],
    ],
    ([x, y, nx, ny], [d, b]) => [x + d * nx, y + d * ny, z + b],
  )
  let length = 0
  for (let i = 0; i < points.length; i++) {
    if (i > 0) length += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1])
    for (let j = 0; j < 5; j++) belt.geometry.attributes.uv.setX(i + j * points.length, length)
  }
  map.repeat.x = Math.round((length * 18) / (24 * TAU)) / length
  for (const b of [-w, w])
    patch(g, m.vinyl, points, [1, 2], ([x, y, nx, ny], d) => [x + d * nx, y + d * ny, z + b * 1.01])
  return map
}
function drive(part, m, rig) {
  const belt = part('timing', [-132, 140, -784])
  const axes = [
    [axis, yCrank, 24],
    [axis + 107, 510, 29],
    [axis + camX, camY, 48],
    [axis - camX, camY, 48],
    [axis - 103, 497, 32],
  ]
  // Pulley radii match the 2:1 speed ratio. Idlers guide the outer tangents.
  rig.beltMap = beltLoop(belt, m, axes, -359, 13)
  const idlers = part('idlers', [60, -70, -638])
  for (const i of [1, 4]) {
    const [x, y, r] = axes[i]
    disc(idlers, m.iron, x, y, -359, r - 3, 26, 'z', 3)
    disc(idlers, m.chrome, x, y, -373, r - 10, 4, 'z', 1)
    cylinder(idlers, m.steel, x, y, -379, 9, 10, 'z', 6)
  }
  for (const [id, index] of [
    ['pinion', 0],
    ['pulleyOut', 2],
    ['pulleyIn', 3],
  ]) {
    const [x, y, r] = axes[index]
    const g = part(id, [(x - axis) * 2, 80, -548], [x, y, -359], true)
    pulley(g, m, r - 2, index ? 36 : 18, 23)
    rig.spin.push([g, index ? -0.5 : -1])
  }
}
// The bucket and valve move together. The top winding moves with the retainer,
// while the lower winding stays on the spring seat.
function valve(part, m, rig, i, s, j) {
  const x = axis + s * 17,
    z = cylinderZ(i) + j * 18
  const key = 'valve' + (s < 0 ? 'In' : 'Out') + i + (j === -1 ? 'A' : 'B')
  const stem = part(key, [s * 268, 272, (z - offset) * 1.6], [x, headY, z], true)
  stem.rotation.z = -s * inclination
  const slider = group(stem)
  disc(slider, m.chrome, 0, 1, 0, s < 0 ? 15.6 : 13.6, 3, 'y', 1, 32)
  cylinder(slider, m.steel, 0, 4, 0, 12, 6, 'y', 22, 4)
  cylinder(slider, m.chrome, 0, 48, 0, 3.5, 88, 'y', 18)
  disc(slider, m.cast, 0, 80, 0, 14, 4, 'y', 0.5, 24)
  disc(slider, m.steel, 0, valveLength - 8, 0, 14.4, 16, 'y', 1, 26)
  disc(stem, m.iron, 0, 40, 0, 14, 3, 'y', 1, 26)
  const spring = group(stem, 0, 41, 0)
  path(
    spring,
    m.chrome,
    range(72).map((t) => [10.5 * Math.cos(t * TAU * 6), 37 * t, 10.5 * Math.sin(t * TAU * 6)]),
    1.85,
    85,
    6,
  )
  rig.valves.push({ slider, spring, i, intake: s < 0 })
}
function cam(part, m, rig, s) {
  const g = part(s < 0 ? 'camIn' : 'camOut', [s * 174, 518, 0], [axis + s * camX, camY, offset], true)
  cylinder(g, m.steel, 0, 0, -16, 10, 458, 'z')
  for (const dz of range(4, -190, 190)) disc(g, m.chrome, 0, 0, dz, 14, 23, 'z', 1)
  for (let i = 0; i < 4; i++) {
    const center = (firingOrder.indexOf(i + 1) + (s < 0 ? 2.5 : 1.5)) * PI
    for (const j of [-1, 1]) {
      const lobe = group(g, 0, 0, cylinderZ(i) - offset + j * 18)
      lobe.rotation.z = center / 2 - s * inclination
      const points = range(48, 0, TAU).map((a) => {
        const radius = 15 + 9 * Math.max(0, Math.cos(a)) ** 6
        return [radius * Math.sin(a), -radius * Math.cos(a)]
      })
      const shape = new Shape()
      shape.moveTo(...points[0])
      for (const p of points.slice(1)) shape.lineTo(...p)
      extrusion(lobe, m.steel, shape, 15, 0, 0, 0, 0.7)
      valve(part, m, rig, i, s, j)
    }
  }
  rig.spin.push([g, -0.5])
}
export function valvetrain(part, m, rig) {
  drive(part, m, rig)
  cam(part, m, rig, -1)
  cam(part, m, rig, 1)
  const seats = part('bearings', [67, 644, 0])
  for (const s of [-1, 1])
    for (const z of range(4, offset - 190, offset + 190)) {
      ring(seats, m.cast, axis + s * camX, camY, z, 21, 14.2, 18, 'z', 1, 26)
      for (const d of [-1, 1]) {
        box(seats, m.cast, axis + s * camX + d * 23, camY - 12, z, 14, 39, 17, 3)
        bolt(seats, axis + s * camX + d * 23, camY + 8, z, 6, 'y')
      }
    }
  for (let i = 0; i < 4; i++) {
    const z = cylinderZ(i)
    const plug = part('plug' + i, [33, 760, (z - offset) * 2], [0, 0, 0], true)
    const core = group(plug)
    cylinder(core, m.chrome, axis, 612, z, 7, 30, 'y', 18)
    for (let n = 0; n < 9; n++) ring(core, m.steel, axis, 601 + n * 2, z, 7.8, 6, 1, 'y', 0, 20)
    cylinder(core, m.steel, axis, 628, z, 10, 12, 'y', 6)
    disc(core, m.white, axis, 648, z, 7.4, 32, 'y', 1)
    for (let j = 0; j < 5; j++) disc(core, m.white, axis, 645 + 4 * j, z, 8.4, 3, 'y', 1, 24)
    cylinder(core, m.chrome, axis, 668, z, 4, 10)
    cylinder(core, m.white, axis, 595, z, 3, 6)
    rig.plugs.push(core)
    const flash = material(0xffcc66, 0, 0.32, { emissive: 0xffae33 })
    const spark = disc(plug, flash, axis, 592, z, 2, 3)
    const gas = material(0xffffff, 0, 1, { transparent: true, opacity: 0.32, depthWrite: false })
    const chamber = cylinder(plug, gas, axis, 590, z, 40, 1)
    rig.chambers.push({ spark, chamber, i })
  }
}
export function animateHead(rig, angle, cut, power, focus) {
  rig.beltMap.offset.x = (18 * angle) / TAU
  rig.accessoryMap.offset.x = (44 * angle) / TAU
  for (const [g, speed] of rig.spin) g.rotation.z = angle * speed
  for (const { slider, spring, i, intake } of rig.valves) {
    const lift = liftAt(phaseAt(angle, i), intake)
    slider.position.y = -lift
    spring.scale.y = 1 - lift / 37
  }
  for (const { spark, chamber, i } of rig.chambers) {
    const phase = phaseAt(angle, i)
    const fired = power == null || power.includes('plug' + i)
    const h = Math.max(1, 590 - yCrank - rig.pistons[i].height - 29.5)
    chamber.visible = cut
    chamber.material.opacity = focus === i ? 0.61 : 0.32
    chamber.scale.y = h
    chamber.position.y = 590 - h / 2
    chamber.material.color.setHex(
      [fired ? 0xff822c : 0x9ca6ad, 0x939ba6, 0x4ab7ff, 0xd4a5ff][Math.floor(phase / PI)],
    )
    spark.scale.setScalar(fired && phase < 0.28 ? 4 : 1)
    spark.material.emissiveIntensity = fired && phase < 0.28 ? 3 : 0
  }
}
