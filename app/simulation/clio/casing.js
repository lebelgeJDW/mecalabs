import { Shape, Path } from 'three'
import { TAU, group, box, cylinder, disc, ring, bolt, path, extrusion } from '../core/metal.js'
import { axis, offset, cylinderZ, yCrank } from './cycle.js'
import { bar, range, decal } from './surfaces.js'

// A through-bored deck and separate gasket keep the piston path clear.
function deck(g, m, y, w, h, r) {
  const shape = new Shape()
  shape.moveTo(-w, -213)
  for (const p of [
    [w, -213],
    [w, 213],
    [-w, 213],
    [-w, -213],
  ])
    shape.lineTo(...p)
  for (let i = 0; i < 4; i++) {
    const hole = new Path()
    hole.absarc(0, offset - cylinderZ(i), r, 0, TAU)
    shape.holes.push(hole)
  }
  for (const s of [-1, 1])
    for (const dz of range(4, -190, 190)) {
      const hole = new Path()
      hole.absarc(s * 61, dz, 6, 0, TAU)
      shape.holes.push(hole)
    }
  const slab = group(g, axis, y, offset)
  slab.rotation.x = -Math.PI / 2
  extrusion(slab, m, shape, h, 0, 0, 0, 0)
}
export function casing(part, m, rig) {
  const block = part('block', [-440, 85, -90])
  const sump = part('sump', [-525, -502, 0])
  box(sump, m.iron, axis, 186, offset, 225, 26, 433, 12)
  for (const s of [-1, 1]) {
    box(sump, m.iron, axis + s * 105, 225, offset, 15, 84, 420, 7)
    box(sump, m.iron, axis, 225, offset + s * 207, 215, 84, 18, 8)
    for (const z of range(9, offset - 174, offset + 174))
      box(sump, m.iron, axis + s * 113, 227, z, 8, 66, 8, 3)
  }
  for (const s of [-1, 1]) {
    box(sump, m.cast, axis + s * 114, 267, offset, 36, 16, 463, 7)
    box(sump, m.cast, axis, 267, offset + s * 212, 226, 16, 39, 7)
  }
  for (let i = -4; i <= 4; i++) box(sump, m.cast, axis + 20 * i, 175, offset, 7, 9, 364, 4)
  cylinder(sump, m.steel, axis, 168, offset + 160, 13, 16, 'y', 6)
  const oil = part('oilPump', [-180, -357, -120])
  disc(oil, m.iron, axis, 207, offset + 57, 48, 15, 'y', 2)
  disc(oil, m.steel, axis, 217, offset + 57, 42, 10, 'y', 3)
  path(
    oil,
    m.steel,
    [
      [axis, 218, offset + 57],
      [axis, 245, offset + 45],
      [axis, 254, offset - 141],
      [axis, 282, offset - 160],
    ],
    12,
  )
  box(oil, m.cast, axis, 286, offset - 160, 90, 42, 65, 8)
  const filter = part('oilFilter', [-762, -231, 73])
  disc(filter, m.trim, axis - 144, 386, 5, 39, 99, 'x', 6)
  disc(filter, m.chrome, axis - 100, 386, 5, 40, 7, 'x', 1)
  ring(filter, m.vinyl, axis - 185, 386, 5, 40, 37, 8, 'x')
  for (const s of [-1, 1]) {
    box(block, m.iron, axis + s * 106, 339, offset, 24, 139, 434, 8)
    for (const z of range(4, offset - 190, offset + 190)) {
      bar(block, m.iron, [axis + s * 104, 286, z], [axis + s * 75, 582, z], 12)
      bolt(sump, axis + s * 120, 275, z, 7, 'y')
    }
  }
  for (const s of [-1, 1]) ring(block, m.iron, axis, 366, offset + s * 208, 95, 24, 13, 'z', 2)
  for (let i = 0; i < 4; i++) ring(block, m.cast, axis, 501, cylinderZ(i), 47, 41.35, 174, 'y', 0.3)
  deck(block, m.iron, 500, 78, 174, 46)
  deck(block, m.iron, 582, 96, 12, 46)
  for (const y of [418, 473, 555]) deck(block, m.iron, y, 91, 9, 46)
  const mains = part('mains', [0, -300, 70])
  for (const z of range(4, offset - 190, offset + 190)) {
    ring(mains, m.steel, axis, yCrank, z, 37, 23.1, 17, 'z', 1)
    for (const s of [-1, 1]) {
      box(mains, m.iron, axis + s * 49, 364, z, 41, 38, 16, 4)
      cylinder(mains, m.chrome, axis + s * 49, 341, z, 7, 17, 'y', 6)
    }
  }
  deck(part('gasket', [0, 193, -215]), m.gold, 589, 93, 2, 41.8)
  const head = part('head', [-401, 520, -118])
  deck(head, m.cast, 607, 129, 34, 41.35)
  deck(head, m.cast, 637, 118, 26, 40)
  for (const s of [-1, 1]) {
    box(head, m.cast, axis + 101 * s, 661, offset, 43, 76, 430, 8)
    for (let i = 0; i < 4; i++) {
      const z = cylinderZ(i)
      ring(head, m.iron, axis + 132 * s, 620, z, 27, 19, 25, 'x', 2)
      box(head, m.cast, axis + 108 * s, 629, z + 37, 47, 50, 12, 5)
    }
  }
  for (const s of [-1, 1]) {
    const z = offset + s * 210
    box(head, m.cast, axis, 664, z, 229, 50, 13, 5)
    box(head, m.iron, axis, 689, z, 238, 6, 16, 2)
    for (const k of [-1, 1]) {
      disc(head, m.iron, axis + k * 53, 657, z + s * 8, 15, 7, 'z', 1)
      disc(head, m.steel, axis + k * 53, 657, z + s * 11, 12, 5, 'z', 1)
    }
    for (const x of [-103, -23, 23, 103]) cylinder(head, m.steel, axis + x, 639, z + s * 11, 7, 12, 'z', 6)
  }
  const cover = part('cover', [0, 928, 0])
  for (const s of [-1, 1]) {
    box(cover, m.iron, axis, 705, offset + s * 211, 239, 37, 13, 5)
    for (const k of [-1, 1]) {
      const x = axis + k * 53
      ring(cover, m.cast, x, 704, offset + s * 216, 24, 11, 14, 'z', 2)
      disc(cover, m.steel, x, 704, offset + s * 219, 10, 14, 'z', 2)
    }
    box(cover, m.iron, axis + s * 118, 699, offset, 17, 60, 438, 6)
    box(cover, m.cast, axis + s * 60, 730, offset, 124, 20, 437, 9)
    box(cover, m.cast, axis + s * 60, 724, offset, 93, 35, 426, 17)
    for (const k of [-1, 0, 1]) box(cover, m.chrome, axis + 63 * s + 18 * k, 743, offset, 7, 6, 383, 3)
    for (const z of range(5, -305, 100)) bolt(cover, axis + s * 111, 739, z, 7, 'y')
  }
  box(cover, m.trim, axis, 741, offset, 59, 12, 403, 5)
  const badge = decal(cover, 'RENAULT    16V', axis - 64, 747, offset, 315, 38, 0, '#1b2435', 'bold')
  if (badge) badge.rotation.set(-Math.PI / 2, 0, -Math.PI / 2)
  const cap = part('oilCap', [-166, 1080, 128])
  disc(cap, m.trim, axis + 73, 750, 54, 33, 19, 'y', 3)
  box(cap, m.vinyl, axis + 73, 761, 54, 49, 10, 14, 4)
  const fly = part('flywheel', [0, -130, 259], [axis, yCrank, 139], true)
  disc(fly, m.iron, 0, 0, 0, 129, 28, 'z', 3)
  ring(fly, m.steel, 0, 0, 0, 135, 118, 18, 'z', 1)
  for (const a of range(104, 0, TAU).slice(1)) {
    const hub = group(fly)
    hub.rotation.z = a
    box(hub, m.steel, 0, 136, 0, 4, 6, 14)
  }
  const clutch = part('clutch', [0, -145, 428], [axis, yCrank, 176], true)
  ring(clutch, m.steel, 0, 0, -13, 110, 54, 10, 'z', 2)
  ring(clutch, m.cast, 0, 0, 7, 105, 82, 35, 'z', 4)
  ring(clutch, m.iron, 0, 0, 22, 94, 77, 6, 'z', 1)
  ring(clutch, m.cast, 0, 0, -13, 121, 104, 8, 'z', 1)
  ring(clutch, m.iron, 0, 0, -6, 57, 13, 24, 'z', 2)
  ring(clutch, m.gold, 0, 0, 7, 24, 12, 12, 'z', 1)
  for (const a of range(8, 0, TAU).slice(1)) {
    const tab = group(clutch)
    tab.rotation.z = a
    bolt(tab, 0, 113, -8, 6)
    box(tab, m.steel, 0, 99, 15, 21, 15, 21, 3)
    cylinder(tab, m.iron, 0, 98, 26, 4, 4, 'z', 6)
    box(tab, m.black, 0, 90, 25, 24, 10, 3, 1).rotation.z = 0.09
  }
  ring(clutch, m.black, 0, 0, -20, 107, 70, 6, 'z')
  for (const a of range(16, 0, TAU).slice(1)) {
    const spring = group(clutch)
    spring.rotation.z = a
    box(spring, m.steel, 0, 52, 29, 9, 65, 5, 1).rotation.x = -0.19
  }
  rig.spin.push([fly, -1], [clutch, -1])
}
