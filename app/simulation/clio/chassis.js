import { Shape, Path } from 'three'
import { PI, TAU, group, box, cylinder, disc, lathe, ring, bolt, extrusion, path } from '../core/metal.js'
import { front, rear, radius, range, bar, spring, decal } from './surfaces.js'

function speedline(g, m) {
  const tire = [
    [190, -85],
    [199, -88],
    [222, -93],
    [247, -94],
    [264, -92],
    [279, -87],
    [288, -77],
    [292.25, -65],
  ]
  const tread = []
  for (const z of [-50, -18, 18, 50])
    tread.push([radius, z - 4], [288, z - 3], [288, z + 3], [radius, z + 4])
  lathe(
    g,
    m.rubber,
    0,
    0,
    0,
    [
      ...tire,
      ...tread,
      ...tire
        .slice()
        .reverse()
        .map(([r, z]) => [r, -z]),
      [190, -85],
    ],
    'z',
    88,
  )
  for (const r of [209, 216, 253, 269])
    ring(g, m.trim, 0, 0, 92 - (r === 269 ? 1 : 0), r, r - 2, 3, 'z', 0.6, 80)
  for (const t of range(76, 0, TAU).slice(1)) {
    for (const s of [-1, 1]) {
      const groove = group(g)
      groove.rotation.z = t
      box(groove, m.trim, 0, 288, s * 68, 4, 3, 28).rotation.x = -s * 0.27
    }
  }
  ring(g, m.iron, 0, 0, 0, 191, 184, 167, 'z', 1.5, 72)
  ring(g, m.chrome, 0, 0, 86, 203, 186, 12, 'z', 3, 96)
  ring(g, m.gold, 0, 0, 80, 189, 172, 18, 'z', 3, 96)
  for (const [text, angle] of [
    ['MICHELIN', 0.17],
    ['185/55 R15', 3.31],
  ]) {
    const gText = group(g)
    gText.rotation.z = angle
    ;[...text].forEach((letter, i) => {
      const h = group(gText)
      h.rotation.z = (text.length * 0.5 - i - 0.5) * 0.084
      decal(h, letter, 0, 241, 94.6, 17, 23, 0, '#44444a', 'italic bold')
    })
  }
  const face = new Shape()
  face.absarc(0, 0, 179, 0, TAU)
  // Eight windows with flared roots and a rounded edge leave eight broad spokes.
  for (let i = 0; i < 8; i++) {
    const a = (TAU * (i + 0.5)) / 8
    const hole = new Path()
    const point = (x, y) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]
    hole.moveTo(...point(-17, 97))
    hole.quadraticCurveTo(...point(0, 82), ...point(17, 97))
    hole.lineTo(...point(46, 156))
    hole.quadraticCurveTo(...point(51, 169), ...point(36, 172))
    hole.quadraticCurveTo(...point(0, 181), ...point(-36, 172))
    hole.quadraticCurveTo(...point(-51, 169), ...point(-46, 156))
    hole.closePath()
    face.holes.push(hole)
  }
  for (let i = 0; i < 4; i++) {
    const a = (PI * i) / 2
    const hole = new Path()
    hole.absarc(50 * Math.cos(a), 50 * Math.sin(a), 20, 0, TAU)
    face.holes.push(hole)
  }
  const geo = extrusion(g, m.gold, face, 19, 0, 0, 72, 3.2, 3).geometry
  const p = geo.attributes.position
  for (let i = 0; i < p.count; i++) {
    const r = Math.hypot(p.getX(i), p.getY(i))
    p.setZ(i, p.getZ(i) - 10 * Math.exp(-((r / 94) ** 2)))
  }
  geo.computeVertexNormals()
  for (let i = 0; i < 4; i++) {
    const x = 50 * Math.cos((i * PI) / 2),
      y = 50 * Math.sin((i * PI) / 2)
    disc(g, m.iron, x, y, 61, 17, 7, 'z', 2, 18)
    bolt(g, x, y, 65, 12)
  }
  disc(g, m.gold, 0, 0, 77, 29, 17, 'z', 4)
  ring(g, m.chrome, 0, 0, 86, 26, 24, 3, 'z')
  disc(g, m.gold, 0, 0, 87, 22, 6, 'z', 2)
  decal(g, 'S', 0, 0, 91, 21, 24, 0, '#3d3843', 'italic bold')
}

export function runningGear(part, m, rig) {
  for (const [axle, x, track] of [
    ['F', front, 705],
    ['B', rear, 675],
  ]) {
    const f = axle === 'F',
      r = f ? 129.5 : 119
    for (const [side, s] of [
      ['L', 1],
      ['R', -1],
    ]) {
      const suffix = axle + side,
        hub = [x, radius, s * track]
      const wheel = part('wheel' + suffix, [0, -97, s * 1110], hub, true)
      const brake = part('brake' + suffix, [0, -97, s * 681], hub, true)
      const strut = part('suspension' + suffix, [0, 182, s * 396])
      const turning = group(wheel)
      const rim = group(turning)
      rim.rotation.y = s < 0 ? PI : 0
      speedline(rim, m)
      const rotor = group(brake)
      const discBody = group(rotor)
      discBody.scale.z = s
      disc(discBody, m.steel, 0, 0, 6, r, f ? 21 : 9, 'z', 2, 64)
      if (f) ring(discBody, m.iron, 0, 0, 6, r + 0.2, r - 9, 6, 'z', 1)
      disc(discBody, m.iron, 0, 0, 29, 66, 34, 'z', 3)
      for (let i = 0; i < 4; i++)
        bolt(discBody, 50 * Math.cos((i * PI) / 2), 50 * Math.sin((i * PI) / 2), 48, 9)
      box(brake, m.iron, f ? 109 : -98, 8, s * 4, 63, 131, 79, 18)
      box(brake, m.cast, f ? 111 : -99, 7, s * 43, 46, 99, 16, 6)
      const carrier = group(strut)
      carrier.scale.z = s
      if (f) {
        cylinder(carrier, m.iron, x, 448, 556, 31, 297)
        cylinder(carrier, m.chrome, x, 631, 556, 16, 136)
        disc(carrier, m.iron, x, 503, 556, 74, 16)
        spring(carrier, m.rubber, x, 517, 570, 53, 164, 5)
        disc(carrier, m.iron, x, 696, 556, 76, 24)
        for (const a of [-241, 220]) bar(carrier, m.iron, [x + a, 192, 323], [x, 212, 623], 24)
        bar(carrier, m.cast, [x, 205, 623], [x, 397, 553], 24)
      } else {
        bar(carrier, m.iron, [x - 317, 245, 511], [x, radius, 642], 39)
        bar(carrier, m.trim, [x - 242, 506, 499], [x, 306, 558], 25)
        bar(carrier, m.chrome, [x - 84, 376, 536], [x, 306, 558], 18)
      }
      rig.wheels.push({ wheel, brake, rotor, turning, f, s })
    }
  }
}

export function chassis(part, m) {
  const frame = part('subframe', [-476, -609, 0])
  for (const x of [-1490, -938]) {
    box(frame, m.iron, x, 171, 0, 81, 69, 809, 20)
    for (const z of [-343, 343]) bolt(frame, x, 210, z, 17, 'y')
  }
  const floor = part('floor', [0, -457, 0])
  box(floor, m.iron, 129, 202, 0, 1860, 62, 1434, 23)
  box(floor, m.carpet, 130, 236, 0, 1816, 25, 1410, 12)
  box(floor, m.iron, 1325, 367, 0, 813, 74, 1090, 19)
  box(floor, m.carpet, 1325, 412, 0, 804, 19, 1080, 8)
  box(floor, m.iron, -790, 521, 0, 54, 599, 1440, 24).rotation.z = 0.095
  for (const s of [-1, 1]) {
    box(frame, m.iron, -1214, 186, s * 372, 613, 81, 79, 18)
    const wheelhouse = part(s === 1 ? 'archL' : 'archR', [-194, 76, s * 577])
    box(wheelhouse, m.paint, -1224, 261, s * 374, 958, 96, 98, 19)
    disc(wheelhouse, m.paint, front, 653, 556 * s, 98, 109, 'y', 12)
    box(wheelhouse, m.paint, front, 601, 601 * s, 285, 98, 152, 34)
    for (const t of [0, 2.1, 4.2])
      bolt(wheelhouse, front + 85 * Math.cos(t), 708, s * 556 + 85 * Math.sin(t), 9, 'y')
    bolt(wheelhouse, front, 710, 556 * s, 17, 'y')
    for (const x of [-1486, -959]) box(wheelhouse, m.iron, x, 250, s * 464, 69, 77, 162, 9)
    box(floor, m.paint, 404, 220, s * 542, 1310, 50, 59, 15)
    for (const x of [front, rear]) {
      const pts = range(42, 0, PI)
      const arch = pts.map((t) => [x + 357 * Math.cos(t), 290 + 357 * Math.sin(t), s * 524])
      const well = x === front ? wheelhouse : floor
      path(well, m.trim, arch, 32, 38, 10)
      const shield = new Shape()
      shield.absarc(0, 0, 359, 0, PI)
      shield.lineTo(-359, -53)
      shield.lineTo(359, -53)
      extrusion(well, x === front ? m.paint : m.cloth, shield, 18, x, 290, s * 526, 3)
    }
  }
  for (const z of [-616, -517, -421, -327, 196, 293, 426, 542, 631])
    box(floor, m.iron, 112, 171, z, 1712, 19, 31, 9)
  for (const x of [-548, 5, 378]) box(floor, m.iron, x, 157, 0, 55, 26, 1382, 9)
  const beam = part('beam', [197, -614, 0])
  for (const x of [940, 1022]) cylinder(beam, m.iron, x, 244, 0, 32, 1090, 'z')
  const tank = part('tank', [396, -480, 0])
  box(tank, m.trim, 696, 170, 96, 406, 126, 954, 41)
  for (const s of [-1, 1]) box(tank, m.steel, 695, 107, 96 + s * 318, 365, 7, 34)
  const pipe = part('exhaust', [0, -831, 0])
  path(
    pipe,
    m.steel,
    [
      [-1012, 350, 120],
      [-937, 157, 92],
      [-711, 121, 22],
      [173, 121, 23],
      [442, 107, -305],
      [840, 115, -432],
      [1179, 164, -415],
      [1625, 197, 380],
      [1852, 200, 395],
    ],
    26,
    72,
  )
  disc(pipe, m.cast, -391, 121, 22, 68, 335, 'x', 9)
  box(pipe, m.steel, 1565, 208, 248, 356, 165, 307, 64)
  ring(pipe, m.chrome, 1772, 199, 395, 41, 36, 199, 'x', 2)
  disc(pipe, m.black, 1836, 199, 395, 36, 2, 'x')
  const spare = part('spare', [629, -569, 0])
  ring(spare, m.rubber, 1424, 249, -96, 285, 182, 155, 'y', 34)
  disc(spare, m.iron, 1424, 249, -96, 186, 122, 'y', 14)
  for (const z of [-275, 78]) bar(spare, m.trim, [1110, 163, z], [1723, 163, z], 7)
}
