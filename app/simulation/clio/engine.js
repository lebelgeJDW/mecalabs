import { group, box, cylinder, disc, ring, bolt, path } from '../core/metal.js'
import { range } from './surfaces.js'
import { axis, offset, cylinderZ, yCrank as crankHeight } from './cycle.js'
import { valvetrain } from './valvetrain.js'
import { casing } from './casing.js'
import { equipment } from './equipment.js'
const stroke = 93,
  arm = stroke / 2,
  rodLength = 145
export function pistonAt(angle) {
  const u = Math.sin(angle) * arm,
    v = Math.cos(angle) * arm
  return {
    pinX: u,
    pinY: v,
    height: v + Math.sqrt(rodLength ** 2 - u ** 2),
    tilt: Math.asin(u / rodLength),
  }
}

export function powertrain(part, m, rig) {
  casing(part, m, rig)
  valvetrain(part, m, rig)
  equipment(part, m, rig)
  const induction = part('intake', [-990, 370, -76])
  const hot = part('manifold', [160, 350, -178])
  for (const z of [-298, -205, -105, -14, 91]) {
    box(induction, m.cast, -1475, 566, z, 110, 152, 9, 4)
    for (const y of [513, 619]) cylinder(induction, m.iron, -1535, y, z, 6, 11, 'x', 6)
  }
  box(induction, m.cast, -1475, 566, offset, 102, 146, 446, 42)
  for (const y of range(6, 525, 607)) box(induction, m.chrome, -1526, y, offset, 7, 4, 383)
  const crank = part('crank', [-323, -198, 0], [axis, crankHeight, offset], true)
  rig.crank = crank
  // Five journals, separated at each throw so that no shaft crosses the moving rod.
  for (const z of [-209, -95, 0, 95, 209])
    cylinder(crank, m.steel, 0, 0, z, 23, Math.abs(z) > 150 ? 96 : 43, 'z')
  for (let i = 0; i < 4; i++) {
    const z = cylinderZ(i),
      dz = z - offset
    const dir = i === 0 || i === 3 ? 1 : -1
    for (const side of [-1, 1]) {
      box(crank, m.iron, 0, -dir * 6, dz + side * 26, 61, 125, 22, 11)
      disc(crank, m.iron, 0, -dir * 27, dz + side * 26, 39, 22, 'z')
    }
    cylinder(crank, m.chrome, 0, arm * dir, dz, 19, 45, 'z')
    const rod = group(part('rods' + i, [-674, 80, dz * 1.6], [axis, crankHeight, z], true))
    box(rod, m.cast, 0, rodLength / 2, 0, 24, rodLength, 19, 6)
    ring(rod, m.cast, 0, 0, 0, 29, 19, 25, 'z', 2)
    for (const s of [-1, 1]) {
      box(rod, m.steel, 22 * s, -3, 0, 14, 24, 24, 2)
      cylinder(rod, m.chrome, 22 * s, -19, 0, 6, 9, 'y', 6)
      box(rod, m.steel, s * 10, 74, 0, 5, 96, 23, 2)
    }
    ring(rod, m.cast, 0, rodLength, 0, 20, 12, 25, 'z', 2)
    const piston = part('piston' + i, [-690, 336, dz * 1.6], [axis, crankHeight, z], true)
    cylinder(piston, m.chrome, 0, 0, 0, 12, 75, 'z')
    ring(piston, m.cast, 0, -10, 0, 40.9, 33, 31, 'y', 1)
    disc(piston, m.cast, 0, 17, 0, 40.9, 25, 'y', 1)
    for (const sign of [-1, 1]) {
      ring(piston, m.iron, 0, -2, sign * 39, 11, 7, 5, 'z', 1, 24)
      disc(piston, m.steel, 0, -2, sign * 41, 7, 3, 'z', 1)
      for (const d of [-1, 1]) disc(piston, m.steel, sign * 16, 29.5, d * 16, 12, 1, 'y', 0.3, 25)
    }
    ring(piston, m.chrome, 0, 28.5, 0, 40, 36, 2, 'y', 0.45)
    for (const y of [10, 17, 24]) ring(piston, m.iron, 0, y, 0, 41.25, 39, 3)
    rig.pistons.push({ rod, piston, dir })
    path(
      induction,
      m.cast,
      [
        [-1477, 602, z],
        [-1441, 686, z],
        [-1409, 682, z],
        [-1353, 620, z],
      ],
      24,
    )
    path(
      hot,
      m.steel,
      [
        [-1120, 606, z],
        [-1033, 589, z],
        [-995, 501, z],
        [-978, 395, z * 0.5],
        [-1012, 350, 120],
      ],
      21,
    )
  }
  const box5 = part('gearbox', [-416, 42, 486])
  ring(box5, m.cast, axis, crankHeight, 162, 149, 140, 105, 'z', 3)
  box(box5, m.cast, -1176, 351, 318, 304, 258, 245, 49)
  for (let j = 0; j < 7; j++) box(box5, m.steel, -1176, 351, 219 + j * 29, 317, 267, 9, 4)
  box(box5, m.iron, -1176, 351, 455, 242, 196, 45, 21)
  const shafts = part('shafts', [-83, -423, 0])
  for (const [a, b] of [
    [-661, 144],
    [338, 660],
  ]) {
    cylinder(shafts, m.steel, -1170, 292, (a + b) / 2, 18, b - a, 'z')
    for (const end of [a + 45, b - 45])
      for (let n = -2; n <= 2; n++)
        disc(shafts, m.trim, -1170, 292, end + n * 14, 39 - Math.abs(n) * 3, 14, 'z', 3, 20)
  }
  const cooler = part('radiator', [-1042, -64, 85])
  box(cooler, m.iron, -1593, 428, -22, 62, 381, 765, 11)
  for (const z of range(49, -364, 323)) box(cooler, m.cast, -1626, 428, z, 7, 351, 6)
  path(
    cooler,
    m.trim,
    [
      [-1590, 597, 322],
      [-1531, 645, 330],
      [-1396, 654, 302],
      [-1339, 568, 99],
    ],
    20,
  )
  const air = part('airbox', [-779, 312, 482])
  box(air, m.trim, -1430, 539, 325, 205, 186, 188, 28)
  for (const x of range(6, -1508, -1366)) box(air, m.vinyl, x, 631, 325, 7, 13, 140, 4)
  cylinder(air, m.trim, -1472, 558, 203, 49, 82, 'z')
  for (const z of range(7, 169, 222)) ring(air, m.vinyl, -1472, 558, z, 54, 49, 6, 'z')
  const battery = part('battery', [-112, 511, 445])
  box(battery, m.trim, -1163, 595, 355, 253, 174, 157, 9)
  box(battery, m.vinyl, -1163, 688, 355, 258, 20, 161, 7)
  for (const s of [-1, 1]) box(battery, s < 0 ? m.red : m.black, -1163 + 92 * s, 707, 393, 40, 28, 41, 7)
  for (const z of [303, 406]) {
    box(battery, m.black, -1163, 699, z, 118, 4, 8, 2)
  }
  for (const x of range(5, -1248, -1078)) disc(battery, m.iron, x, 700, 329, 10, 6, 'y', 1)
  for (const z of [-289, -198, 0, 92]) bolt(induction, -1454, 634, z, 8, 'y')
  const tank = part('coolant', [-230, 387, -488])
  disc(tank, m.white, -974, 606, -395, 73, 170, 'y', 14)
  disc(tank, m.trim, -974, 703, -395, 38, 33, 'y', 5)
  path(
    tank,
    m.trim,
    [
      [-974, 606, -395],
      [-996, 585, -254],
      [-1062, 513, -182],
      [-1147, 470, -174],
    ],
    13,
  )
}
