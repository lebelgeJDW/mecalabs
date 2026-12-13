import { M, PI, TAU, group, disc, ring, cylinder, box, path, bolt } from '../core/metal.js'
import {
  alloy,
  lightAlloy,
  belt as driveBelt,
  accessory as buildAccessory,
  heated,
} from '../core/hardware.js'
import { flange, endPlate } from '../core/casting.js'
import { lettering } from '../core/lettering.js'
import { centerX, cycle } from './catalog.js'
import { dimensions, moving } from './dimensions.js'
import { branch, collector, exhaustPoints, downpipe, tail } from './routing.js'
const cylinders = [1, 2, 3, 4, 5, 6]
export const wheels = { pulley: [0, 0, 1.255], water: [2.75, 3.98, 1.12], generator: [-3.74, 0.87, 0.81] }
export const belt = (g) =>
  driveBelt(g, wheels, ['pulley', 'water', 'generator'], dimensions.pulleyX, 0.276, 0.058)
export function accessory(g, id) {
  const [z, y] = wheels[id]
  const rotor = buildAccessory(g, id, wheels, { station: dimensions.pulleyX, fan: true, depth: 1.75 })
  if (id === 'water') {
    disc(g, alloy, 8.48, y, z, 1.06, 1.63, 'x')
    box(g, alloy, 8.3, y, 1.95, 1.47, 1.48, 1.7, 0.23)
    disc(rotor, M.plate, 0.84, 0, 0, 0.79, 0.22, 'x')
    for (let i = 0; i < 6; i++) {
      const blade = group(rotor, 0.87)
      blade.rotation.x = (i * TAU) / 6
      box(blade, lightAlloy, 0, 2.1, 0, 0.117, 3.08, 0.9, 0.057).rotation.y = 0.46
      bolt(blade, 0.12, 0.65, 0, 0.093, 'x')
    }
  } else {
    disc(g, M.enamel, 6.83, y, z, 1.12, 4.35, 'x')
    for (const x of [4.67, 5.45, 8.14, 8.97]) disc(g, M.rim, x, y, z, 1.15, 0.18, 'x')
    box(g, M.iron, 6.75, y, -2.62, 3.02, 0.73, 1.38, 0.15)
    cylinder(g, M.steel, 9.23, y, z, 0.41, 0.52, 'x')
    for (let i = 0; i < 16; i++) {
      const a = group(g, 8.57, y, z)
      a.rotation.x = (i * TAU) / 16
      box(a, M.oil, 0, 1.11, 0, 0.38, 0.064, 0.206, 0.029)
    }
  }
  return rotor
}
export const rearPlate = (g) =>
  flange(
    g,
    M.iron,
    -8.079,
    0.768,
    [
      [-3.63, 0.37],
      [-2.64, 2.25],
      [-1.85, 3.01],
      [1.82, 3.01],
      [3.16, 2.24],
      [3.93, 0.89],
      [3.56, -1.69],
      [-3.172, -1.69],
    ],
    null,
    [
      [2.711, 1.99],
      [-1.71, 2.71],
      [-3.11, 0.65],
      [3.39, 0.12],
    ],
  )

export function timingCover(g) {
  const outline = [
    [-2.22, -1.84],
    [-2.22, 1.14],
    [-1.59, 2.7],
    [-1.89, 10.03],
    [-1.58, 11.02],
    [-0.82, 11.58],
    [0.83, 11.58],
    [1.61, 11.02],
    [1.88, 10.03],
    [1.62, 2.7],
    [2.22, 1.16],
    [2.22, -1.84],
  ]
  endPlate(g, alloy, outline, 8.68, 0.98)
  endPlate(g, M.rim, outline, 9.19, 0.13)
  for (const [z, y] of outline) bolt(g, 9.28, y * 0.97, z * 0.91, 0.116, 'x', M.steel)
  disc(g, M.cast, 9.29, 9.73, 0, 1.36, 0.26, 'x')
  for (const s of [-1, 1]) box(g, lightAlloy, 9.25, 5.5, s * 0.69, 0.2, 6.83, 0.14, 0.064)
}
export function lid(g) {
  box(g, M.plate, 0, 8.86, -0.97, 16.58, 0.24, 1.94, 0.096)
  box(g, alloy, 0, 9.75, -1.58, 16.42, 1.76, 0.62, 0.22)
  box(g, lightAlloy, 0, 10.49, -0.84, 16.42, 0.96, 1.69, 0.36)
  box(g, lightAlloy, 0, 10.57, -0.33, 16.04, 0.82, 0.68, 0.07)
  for (const x of [-7.87, -cycle.pitch, cycle.pitch, 7.87]) {
    box(g, alloy, x, 9.53, -0.72, 0.59, 1.84, 1.52, 0.13)
    disc(g, M.steel, x, 10.97, -0.98, 0.219, 0.081)
    bolt(g, x, 11.038, -0.98, 0.144, 'y', M.polished)
  }
  for (const z of [-1.33, -1.17]) box(g, M.rim, 0, 10.97, z, 15.77, 0.1, 0.087, 0.039)
  for (const n of cylinders) bolt(g, centerX(n), 9.03, -1.81, 0.099, 'y', M.steel)
}
export function oilCap(g) {
  disc(g, M.cast, 5.7, 11.1, 0, 0.762, 0.35)
  disc(g, M.enamel, 5.7, 11.39, 0, 0.86, 0.31)
  disc(g, M.polished, 5.7, 11.56, 0, 0.72, 0.057)
  box(g, M.rim, 5.7, 11.65, 0, 1.22, 0.18, 0.24, 0.067)
}
export function oilFilter(g) {
  const h = group(g, -3.17, 0.84, -3.46)
  h.rotation.x = PI / 4
  disc(h, lightAlloy, 0, 0, 0, 0.914, 3.54, 'y', 0.17)
  disc(h, M.plate, 0, 1.38, 0, 0.953, 0.16)
  disc(h, alloy, 0, 1.68, 0, 1.009, 0.43)
  bolt(h, 0, 1.92, 0, 0.216, 'y', M.steel)
  box(h, alloy, 0, 1.44, 0.78, 1.35, 0.75, 1.56, 0.12)
  path(
    g,
    M.bronze,
    [
      [-3.14, 2, -2.62],
      [-1.93, 2.23, -3.12],
      [-1.72, 1.84, -3.37],
      [-1.72, -1.29, -3.22],
      [-0.74, -2.31, -2.02],
    ],
    0.094,
  )
}
function rockers(g) {
  const y = moving.seatY + 2.58
  cylinder(g, M.steel, 0, y, -1.01, 0.138, 15.97, 'x')
  const arms = []
  for (const n of cylinders)
    for (const side of [-1, 1]) {
      const a = group(g, centerX(n) + side * 0.55, y, -1.01)
      ring(a, M.bronze, 0, 0, 0, 0.219, 0.14, 0.46, 'x')
      box(a, M.steel, 0, 0, 0.54, 0.29, 0.181, 1.14, 0.065)
      box(a, M.polished, 0, 0, 1.01, 0.363, 0.234, 0.44, 0.094)
      arms.push({ a, n, index: side < 0 ? 0 : 1 })
    }
  return (r) => {
    const angle = (180 * r) / PI / cycle.rotation
    for (const { a, n, index } of arms) {
      const lift = cycle.mechanism(cycle.localAngle(angle, n)).lifts[index]
      a.rotation.x = Math.asin(lift / 1.01)
    }
  }
}
export const rotors = { rockers }
export function pumps(g) {
  const h = group(g, 1.86, 3.18, -3.39)
  box(h, M.cast, 0, 0, 0, 4.78, 1.86, 1.53, 0.22)
  box(h, alloy, 0, 0.89, 0, 4.87, 0.36, 1.57, 0.082)
  box(h, M.iron, 0, -0.3, 1.13, 4.01, 1.11, 1.49, 0.18)
  disc(h, alloy, -2.74, 0, 0, 1.016, 0.93, 'x')
  disc(h, M.rim, -3.25, 0, 0, 0.83, 0.18, 'x')
  disc(h, M.deep, 2.72, -0.16, 0, 0.68, 0.91, 'x')
  cylinder(h, M.steel, 4.14, -0.16, 0, 0.22, 2.28, 'x')
  box(h, alloy, 5.57, -0.16, 0.81, 1.44, 1.12, 2.67, 0.25)
  for (const n of cylinders) {
    const x = (3.5 - n) * 0.763
    disc(h, M.plate, x, 1.17, 0, 0.303, 0.27)
    cylinder(h, M.bronze, x, 1.41, 0, 0.227, 0.272, 'y', 6)
    cylinder(h, M.rim, x, 1.61, 0, 0.168, 0.201, 'y', 6)
    box(h, lightAlloy, x, 0, -0.77, 0.61, 1.43, 0.19, 0.08)
    for (const y of [-0.47, 0.47]) bolt(h, x, y, -0.937, 0.098, 'z', M.steel)
  }
  box(h, M.enamel, 0, 0, -0.91, 2.69, 0.55, 0.09, 0.044)
  const badge = group(h, 0, 0, -0.961)
  badge.rotation.y = PI
  lettering(badge, 'BOSCH', 1.78, 0.5, 'bold 178px Arial')
}
export function rail(g) {
  for (const n of cylinders) {
    const x = centerX(n),
      a = 1.86 + (3.5 - n) * 0.763,
      b = 4.96 + 0.151 * n
    path(
      g,
      M.polished,
      [
        [a, 4.86, -3.39],
        [a, 5.07, -3.42],
        [a, b + 0.12, -3.97],
        [x * 0.67 + a * 0.33, b + 0.17, -4.04],
        [x, b + 0.31, -3.95],
        [x, 6.46, -3.67],
        [x, dimensions.injector[1], -2.85],
      ],
      0.064,
      36,
    )
    cylinder(g, M.bronze, x, dimensions.injector[1], -2.99, 0.132, 0.32, 'z', 6)
  }
}
export function coil(g) {
  const h = group(g, 0, 8.01, -2.97)
  h.rotation.x = -1.074
  disc(h, M.rim, 0, -0.042, 0, 0.258, 0.88)
  disc(h, M.rubber, 0, 0.53, 0, 0.263, 0.46)
  ring(h, M.enamel, 0, 0.42, 0, 0.297, 0.25, 0.107)
}
function terminal(n) {
  const angle = (TAU * cycle.firingOrder.indexOf(n)) / 6
  return [-5.66 + Math.cos(angle) * 0.661, 5.31, -4.48 + Math.sin(angle) * 0.661]
}
export function distributor(g) {
  const h = group(g, -5.66, 3.69, -4.48)
  box(h, M.cast, 0, -0.94, 1.17, 1.17, 0.84, 2.65, 0.21)
  disc(h, M.rim, 0, -0.45, 0, 0.41, 1.37)
  disc(h, alloy, 0, 0, 0, 0.979, 0.87)
  disc(h, M.gasket, 0, 0.89, 0, 1.021, 1.11, 'y', 0.161)
  for (const n of cylinders) {
    const [x, y, z] = terminal(n)
    disc(g, M.gasket, x, y - 0.18, z, 0.211, 0.52)
    disc(g, M.oil, x, y + 0.19, z, 0.188, 0.37)
  }
  disc(h, M.rubber, 0, 1.71, 0, 0.201, 0.68)
}
export function harness(g) {
  for (const n of cylinders) {
    const [x, y, z] = terminal(n),
      end = centerX(n)
    const level = 8.91 + (6 - n) * 0.183
    path(
      g,
      M.rubber,
      [
        [x, y + 0.32, z],
        [x, 6.73, z - 0.22],
        [x + 0.24, level - 0.11, -3.37],
        [end - 0.48, level, -2.91],
        [end, 8.78, -3.75],
        [end, 8.31, -3.53],
      ],
      0.084,
      38,
    )
  }
  for (const x of [-3, 0.31, 3.12]) box(g, M.enamel, x, 9.48, -3.1, 0.21, 1.01, 0.518, 0.102)
}
export function intake(g) {
  for (const n of cylinders) {
    const x = centerX(n) - 0.55
    const t = x * 0.68 + (n % 2 ? -0.19 : 0.19)
    path(
      g,
      lightAlloy,
      [
        [x, 7.37, 1.98],
        [x, 7.37, 3.23],
        [x, 7.01, 4.87],
        [t, 5.91, 6.6],
        [t, 4.53, 7.83],
        [t, 2.77, 9.14],
      ],
      0.638,
      38,
      22,
    )
    disc(g, alloy, x, 7.37, 2.22, 0.728, 0.27, 'z')
    const h = group(g, t, 3.76, 8.4)
    h.rotation.x = -0.68
    disc(h, M.rim, 0, 0, 0, 0.691, 0.19)
  }
  const a = group(g, 0, 2.39, 9.19)
  a.rotation.x = PI / 4
  box(a, lightAlloy, 0, 0, 0, 12.69, 2.42, 3.08, 0.77)
  for (const z of [-0.74, -0.58, 0.58, 0.74]) box(a, M.rim, 0, 1.22, z, 11.23, 0.094, 0.069, 0.034)
  for (const z of [-1.51, 1.51])
    for (const y of [-0.33, 0, 0.33]) box(a, M.rim, 0, y, z, 11.69, 0.082, 0.114, 0.041)
  const badge = group(a, 0.53, 1.237, 0)
  badge.rotation.x = -PI / 2
  badge.rotation.z = PI
  lettering(badge, 'Mercedes-Benz', 6.82, 1.012, 'bold 161px Georgia, serif')
  ring(a, M.bright, 4.55, 1.24, 0, 0.507, 0.451, 0.074)
  for (let i = 0; i < 3; i++) {
    const ray = group(a, 4.55, 1.245, 0)
    ray.rotation.y = (TAU * i) / 3
    box(ray, M.polished, 0, 0, -0.217, 0.067, 0.08, 0.463, 0.024)
  }
}
export function throttle(g) {
  const h = group(g, 6.77, 2.39, 9.19)
  disc(h, alloy, 0, 0, 0, 1.04, 1.76, 'x')
  for (const x of [-0.62, 0.41, 0.87]) ring(h, M.rim, x, 0, 0, 1.13, 0.93, 0.149, 'x')
  ring(h, M.enamel, 1.33, 0, 0, 0.985, 0.851, 1.11, 'x')
  ring(h, M.rim, 1.81, 0, 0, 1.019, 0.97, 0.12, 'x')
  disc(h, M.oil, 0.91, 0, 0, 0.921, 0.103, 'x')
  disc(h, M.bronze, 1.34, 0, 0, 0.823, 0.08, 'x').rotation.y = 0.43
  cylinder(h, M.steel, 1.34, 0, 0, 0.091, 2.64)
  path(
    g,
    M.bronze,
    [
      [8.11, 3.71, 9.19],
      [8.06, 4.35, 8.35],
      [7.58, 8.69, 3.04],
      [7.53, 9.19, 2.03],
      [6.11, 9.19, 1.89],
    ],
    0.06,
  )
}
export function shield(g) {
  const h = group(g, 0, 4.25, 6.42)
  h.rotation.x = PI / 4
  box(h, M.rim, 0, 0, 0, 15.92, 0.11, 5.92, 0.038)
  for (const x of [-7.87, 7.87]) box(h, M.bright, x, 0.12, 0, 0.104, 0.29, 5.93, 0.045)
  for (const x of [-6.4, -3.22, 0, 3.22, 6.4]) {
    box(h, M.bright, x, 0.047, 0, 0.17, 0.114, 4.21, 0.056)
    for (const z of [-2.49, 2.49]) bolt(h, x, 0.086, z, 0.115, 'y', M.steel)
  }
}
export function exhaust(g) {
  for (const n of cylinders) {
    const pts = exhaustPoints(n)
    path(g, heated, pts, 0.42, 33, 18)
    disc(g, M.iron, ...pts[0], 0.555, 0.436, 'z')
  }
  for (const n of [1, 4])
    path(g, heated, [exhaustPoints(n).at(-1), ...collector(n), branch().junction], 0.624, 22, 18)
}
export function pipe(g) {
  const { junction, mid } = branch()
  path(g, heated, [junction, mid, ...downpipe, tail.toArray()], 0.718, 30, 18)
  ring(g, M.rim, -9.96, tail.y, tail.z, 0.766, 0.622, 1.29, 'x')
  ring(g, M.oil, -10.07, tail.y, tail.z, 0.633, 0.602, 1.01, 'x')
  disc(g, M.shadow, -9.66, tail.y, tail.z, 0.623, 0.039, 'x')
}
