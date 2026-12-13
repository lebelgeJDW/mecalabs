import { oilPan, oilSensor, fin } from '../core/casting.js'
import * as T from 'three'
import { centerX } from './catalog.js'
import { M, PI, TAU, V, mesh, group, box, cylinder, ring, disc, path, bolt } from '../core/metal.js'
import * as H from '../core/hardware.js'
import {
  oriented,
  strut,
  polymer,
  nylon,
  lightAlloy,
  alloy,
  heated,
  nickel,
  behind,
  hose,
  band,
  profile,
} from '../core/hardware.js'
export { oriented, strut }
const drive = {
  station: 10.44,
  acStation: 10.99,
  depth: 1.54,
  fan: true,
  acMount: -1.2,
  pumpMount: 0.871,
  hydraulics: [
    [0.126, 1.612, 0.084],
    [-0.234, 1.682, 0.436],
    [-0.355, 1.902, 1.027],
  ],
  route: ['pulley', 'tension', 'water', 'idler', 'alternator', 'power'],
}
export const accessory = (g, id) => H.accessory(g, id, wheels, drive)
export const belt = (g) => H.belt(g, wheels, drive.route, drive.station)
export const acBelt = (g) => H.belt(g, wheels, ['pulley', 'acTension', 'ac'], drive.acStation)
export { rearPlate } from './casting.js'
export const starter = (g) => H.starter(g, [-2.81, 0.46, -1.34])
import { exhaustPoints, pipePoints, station, tail, slope } from './routing.js'
export const wheels = {
  pulley: [0, 0, 1.254],
  tension: [-2.186, 1.35, -0.73],
  water: [0, 3.664, 1.255],
  idler: [-3.0, 3.795, -0.707],
  alternator: [-4.757, 2.845, 0.668],
  power: [-4.242, -0.946, 1.35],
  ac: [4.38, 0.46, 1.322],
  acTension: [2.246, -1.583, -0.637],
}
// The two halves of the lid share the same machined plane as the head.
export function lid(g) {
  box(g, alloy, 0, 8.06, -1.91, 17.69, 1.12, 0.29, 0.12)
  box(g, polymer, 0, 8.69, -1.12, 17.69, 0.2, 2.24, 0.08)
  box(g, nylon, 0, 9.21, -1.155, 17.53, 1.06, 2.31, 0.27)
  box(g, M.rubber, 0, 8.54, -1.11, 17.78, 0.086, 2.22, 0.02)
  for (let i = 0; i < 7; i++) {
    const x = (i - 3) * 2.84375
    box(g, alloy, x, 8, -2.05, 0.42, 0.99, 0.31, 0.116)
    box(g, nylon, x, 9.14, -2.218, 0.425, 0.915, 0.42, 0.138)
    disc(g, polymer, x, 9.64, -2.16, 0.22, 0.094)
    bolt(g, x, 9.71, -2.16, 0.131, 'y', M.steel)
    for (const z of [-1.76, -0.77]) box(g, polymer, x, 9.722, z, 0.148, 0.104, 0.75, 0.035)
  }
  for (let i = 0; i < 4; i++) box(g, nylon, 0, 8.92 + i * 0.175, -2.292, 17.11, 0.062, 0.105, 0.024)
}
export function coil(g) {
  cylinder(g, M.rubber, 0, 9.17, 0, 0.33, 1.23)
  box(g, polymer, 0, 9.926, 0, 1.45, 0.42, 1.08, 0.14)
  box(g, nylon, 0.061, 10.13, 0.061, 0.942, 0.16, 0.891, 0.07)
  box(g, M.deep, 0, 9.976, 0.86, 0.687, 0.41, 0.671, 0.09)
  for (const d of [-1, 1]) bolt(g, d * 0.581, 10.13, -0.29, 0.109, 'y', M.steel)
}
// Raised lettering and aluminium strips on the two removable acoustic covers.
function letters(g, x, y, z) {
  const mark = group(g, x, y, z)
  mark.rotation.y = PI
  const bars = [
    [
      [0, 0],
      [0, 1],
      [0.55, 1],
      [0.701, 0.9],
      [0.701, 0.65],
      [0.58, 0.51],
      [0, 0.51],
      [0.596, 0.51],
      [0.74, 0.39],
      [0.74, 0.142],
      [0.58, 0],
      [0, 0],
    ],
    [
      [1, 0],
      [1, 1],
      [1.08, 1],
      [1.43, 0.234],
      [1.765, 1],
      [1.85, 1],
      [1.85, 0],
    ],
    [
      [2.08, 1],
      [2.312, 0],
      [2.4, 0],
      [2.61, 0.737],
      [2.82, 0],
      [2.912, 0],
      [3.14, 1],
    ],
  ]
  for (const row of bars)
    for (let j = 1; j < row.length; j++) {
      const [a, b] = row[j - 1],
        [c, d] = row[j]
      const o = box(
        mark,
        M.rim,
        (a + c) / 2 - 1.57,
        0,
        -(b + d) / 2 + 0.5,
        Math.hypot(c - a, d - b) + 0.092,
        0.049,
        0.153,
        0.022,
      )
      o.rotation.y = Math.atan2(d - b, c - a)
    }
}
export function cover(g) {
  profile(
    g,
    polymer,
    [
      [9.78, -1.71],
      [10.49, -1.61],
      [10.655, -1.26],
      [10.655, 1.48],
      [10.23, 1.99],
      [9.78, 1.99],
    ],
    -8.74,
    8.55,
    0.071,
  )
  for (let i = 0; i < 5; i++) {
    const z = (i - 2) * 0.216 + 0.12
    box(g, M.rim, -4.98, 10.748, z, 6.31, 0.045, 0.089, 0.02)
    box(g, M.rim, 2.96, 10.748, z, 2.23, 0.045, 0.089, 0.02)
    box(g, M.rim, 7.45, 10.748, z, 1.52, 0.045, 0.089, 0.02)
  }
  letters(g, 0, 10.75, 0.12)
  for (const x of [-6.4, 2.36]) {
    disc(g, M.rubber, x, 10.736, 1.124, 0.246, 0.05)
    disc(g, polymer, x, 10.78, 1.124, 0.209, 0.081)
  }
  box(g, nylon, 0, 9.842, 1.99, 17.04, 0.081, 0.18, 0.04)
}
export function railCover(g) {
  profile(
    g,
    polymer,
    [
      [9.22, -4.47],
      [10.03, -4.37],
      [10.35, -4.019],
      [10.42, -2.27],
      [10.11, -2.02],
      [9.42, -2.08],
    ],
    -8.56,
    8.47,
    0.063,
  )
  for (let i = 0; i < 5; i++) {
    const z = -3.279 + (i - 2) * 0.213
    box(g, M.rim, -0.04, 10.469 + i * 0.008, z, 16.365, 0.044, 0.089, 0.02)
  }
  for (const x of [-5.66, 5.51]) disc(g, nylon, x, 10.492, -2.433, 0.197, 0.09)
  for (let i = -1; i <= 1; i++) box(g, nylon, 0, 9.651 + i * 0.132, -4.439, 16.545, 0.043, 0.115, 0.011)
}
export function oilCap(g) {
  const h = group(g, 5.365, 10.705, 0.074)
  disc(h, M.rubber, 0, 0.035, 0, 0.994, 0.156)
  disc(h, nylon, 0, 0.224, 0, 0.863, 0.337, 'y', 0.07)
  for (let j = 0; j < 20; j++) {
    const v = group(h)
    v.rotation.y = (j * PI) / 10
    box(v, polymer, 0, 0.243, 0.84, 0.126, 0.32, 0.107, 0.041)
  }
  box(h, polymer, 0, 0.439, 0, 1.629, 0.197, 0.475, 0.081)
  // Oil can symbol
  for (const [x, z, w, d] of [
    [0, 0, 0.431, 0.184],
    [-0.356, -0.05, 0.32, 0.061],
    [0.272, 0, 0.134, 0.134],
    [0.04, -0.136, 0.186, 0.05],
  ])
    box(h, nickel, x, 0.542, z, w, 0.014, d)
}
export function harness(g) {
  box(g, M.rubber, 0, 9.889, 1.481, 16.62, 0.29, 0.336, 0.085)
  for (let n = 1; n <= 6; n++) {
    const x = centerX(n)
    for (let i = 0; i < 3; i++)
      path(
        g,
        [M.copper, M.deep, M.red][i],
        [
          [x - 0.118 + i * 0.09, 9.93, 0.89],
          [x + 0.09 * i, 9.91, 1.27],
          [x + 0.64, 9.93, 1.48],
        ],
        0.045,
      )
    box(g, polymer, x, 9.902, 1.477, 0.28, 0.378, 0.42, 0.049)
  }
  hose(
    g,
    [
      [-7.99, 9.93, 1.44],
      [-8.688, 9.82, 1.27],
      [-9.26, 9.05, 0.97],
      [-9.36, 8.197, -1.85],
      [-8.49, 8.17, -3.71],
      [-7.61, 8.85, -3.476],
    ],
    0.173,
    46,
  )
  box(g, nylon, 0, 8.96, -3.45, 15.31, 0.45, 0.582, 0.068)
}
export function rail(g) {
  disc(g, M.rim, 0, 8.884, -2.709, 0.224, 15.968, 'x')
  for (let n = 1; n <= 6; n++) {
    const x = centerX(n)
    disc(g, M.steel, x, 8.752, -2.715, 0.241, 0.272)
    box(g, M.plate, x, 8.74, -2.985, 0.38, 0.106, 0.726, 0.025)
    bolt(g, x, 8.806, -3.167, 0.106, 'y')
  }
  cylinder(g, M.dark, 8.067, 8.883, -2.709, 0.232, 0.311, 'x', 6)
  hose(
    g,
    [
      [-7.92, 8.88, -2.71],
      [-8.73, 8.73, -2.782],
      [-9.045, 7.68, -3.433],
      [-8.46, 6.35, -4.46],
      [-7.75, 4.59, -4.85],
    ],
    0.117,
    34,
  )
}
export function intake(g) {
  // Large-volume plastic plenum with a mould seam and six individually flared inlet necks.
  box(g, nylon, -0.846, 5.71, -6.306, 14.342, 3.54, 3.45, 1.03)
  box(g, polymer, -0.84, 5.46, -6.24, 14.476, 0.165, 3.773, 0.081)
  box(g, nylon, -1.02, 6.419, -6.714, 13.43, 2.021, 2.783, 0.61)
  for (let n = 1; n <= 6; n++) {
    const x = centerX(n)
    const pts = [
      [x, 7.143, -1.951],
      [x, 7.126, -2.512],
      [x - 0.03, 7.627, -3.406],
      [x - 0.15, 8.183, -4.53],
      [x - 0.235, 8.329, -5.509],
      [x - 0.43, 8.046, -6.465],
      [x * 0.872 - 0.72, 7.373, -7.082],
      [x * 0.863 - 0.697, 6.335, -7.173],
    ]
    const t = path(g, nylon, pts, 0.807, 39, 32)
    const curve = t.geometry.parameters.path
    for (const d of [0.116, 0.52, 0.848]) {
      const a = oriented(g, curve.getPointAt(d).toArray(), curve.getTangentAt(d).toArray())
      disc(a, polymer, 0, 0, 0, d === 0.116 ? 0.93 : 0.842, 0.107, 'z')
    }
    for (const s of [-1, 1])
      path(
        g,
        polymer,
        pts.map(([xx, y, z]) => [xx + s * 0.783, y, z]),
        0.053,
        34,
        8,
      )
    box(g, polymer, x, 7.148, -2.119, 2.35, 1.31, 0.261, 0.128)
    for (const s of [-1, 1]) behind(g, x + s * 1.022, 7.133, -2.26, 0.137)
    const a = group(g, x, 7.916, -2.527)
    a.rotation.x = -0.18
    disc(a, polymer, 0, 0, 0, 0.314, 0.533)
    box(g, polymer, x - 0.323, 8.966, -5.285, 0.58, 0.35, 0.489, 0.109)
    cylinder(g, nylon, x - 0.323, 9.145, -5.285, 0.223, 0.48)
    for (let i = 0; i < 3; i++)
      box(g, nylon, x * 0.855 - 0.61, 4.945, -7.88 - i * 0.026, 0.126, 0.984, 0.115, 0.046)
  }
  disc(g, nylon, -0.298, 9.383, -5.283, 0.165, 15.652, 'x')
  for (let j = -2; j <= 2; j++) {
    const x = j * 2.844 - 1.642
    box(g, polymer, x, 8.355, -5.138, 1.474, 0.445, 0.681, 0.18)
    box(g, polymer, x, 6.07, -7.445, 0.145, 1.751, 1.15, 0.058)
    behind(g, x, 5.033, -7.931, 0.121)
  }
  for (const x of [-5.74, -2.17]) {
    strut(g, alloy, [x, 4.87, -6.12], [x + 0.841, 0.29, -2.07], 0.42, 0.51)
    strut(g, M.plate, [x, 4.68, -5.994], [x + 0.841, 0.19, -2.057], 0.267, 0.677)
    behind(g, x + 0.841, 0.275, -2.423, 0.176)
  }
}
export function disa(g) {
  const p = group(g, 0.81, 5.912, -8.12)
  box(p, M.rubber, 0, 0, 0, 5.35, 1.836, 0.303, 0.15)
  box(p, polymer, 0, 0.04, -0.271, 4.963, 1.59, 0.583, 0.249)
  for (let j = 0; j < 4; j++) box(p, nylon, -0.813, -0.38 + 0.236 * j, -0.58, 2.357, 0.099, 0.108, 0.042)
  disc(p, nylon, 1.311, 0.038, -0.562, 0.824, 0.733, 'z', 0.1)
  disc(p, polymer, 1.311, 0.038, -0.924, 0.642, 0.077, 'z')
  for (let j = 0; j < 8; j++) {
    const a = group(p, 1.311, 0.038, -0.922)
    a.rotation.z = (j * PI) / 4
    box(a, nylon, 0, 0.514, 0, 0.084, 0.307, 0.127, 0.028)
  }
  for (const s of [-1, 1]) behind(p, 2.442 * s, 0.6 * s, -0.477, 0.155)
  box(p, nylon, -2.5, 0.117, -0.58, 0.868, 0.565, 0.683, 0.112)
  box(p, M.dark, 0.621, 0, 1.801, 2.77, 0.111, 3.438, 0.045)
  cylinder(p, M.steel, 0.621, 0, 1.338, 0.117, 4.017, 'z')
}
export function throttle(g) {
  const a = group(g, 1.566, 3.749, -6.664)
  for (let i = 0; i < 3; i++) disc(a, [M.plate, lightAlloy, M.rim][i], i * 0.434, 0, 0, 1.248, 0.52, 'x')
  box(a, alloy, 0.315, 0.026, 0.866, 1.43, 1.379, 2.03, 0.333)
  box(a, nylon, 1.045, 0, 1.53, 0.61, 1.122, 1.193, 0.298)
  disc(a, M.shadow, 1.136, 0, 0, 1.084, 0.041, 'x')
  disc(a, M.bronze, 1.168, 0, 0, 1.024, 0.039, 'x').rotation.z += 0.196
  cylinder(a, M.steel, 1.208, 0, 0, 0.068, 2.18)
  for (const s of [-1, 1]) for (const t of [-1, 1]) bolt(a, 1.003, s * 0.797, t * 0.829, 0.109, 'x')
}
export function airDuct(g) {
  const cv = hose(
    g,
    [
      [2.714, 3.749, -6.664],
      [3.571, 3.739, -6.825],
      [4.62, 3.38, -7.745],
      [5.065, 3.489, -8.507],
      [6.26, 3.851, -8.85],
    ],
    1.127,
  )
  for (let i = 0; i < 9; i++) {
    const t = 0.1 + 0.093 * i
    const a = oriented(g, cv.getPointAt(t).toArray(), cv.getTangentAt(t).toArray())
    disc(a, nylon, 0, 0, 0, 1.218, 0.23, 'z', 0.108)
  }
  for (const t of [0.045, 0.94]) band(g, cv, t, 1.148, 0.22)
  const end = oriented(g, [6.26, 3.851, -8.85], [1, 0.283, -0.14])
  ring(end, nylon, 0, 0, 0.309, 1.222, 1.054, 0.763, 'z', 0.066)
  ring(end, M.rim, 0, 0, 0.519, 1.241, 1.195, 0.172, 'z')
  disc(end, M.shadow, 0, 0, 0.031, 1.108, 0.039, 'z')
  hose(
    g,
    [
      [4.14, 3.43, -6.767],
      [4.548, 3.11, -5.58],
      [4.059, 4.028, -4.894],
      [3.323, 4.82, -4.973],
    ],
    0.31,
    13,
  )
}
export function dipstick(g) {
  const c = hose(
    g,
    [
      [-2.68, -3.004, -2.25],
      [-2.59, -2.44, -2.93],
      [-2.37, 1.139, -3.22],
      [-1.794, 2.793, -3.369],
      [1.962, 2.471, -2.866],
      [4.931, 3.256, -2.749],
      [6.889, 5.016, -4.478],
      [7.226, 5.418, -5.533],
      [7.19, 6.182, -7.012],
      [6.96, 8.642, -7.972],
    ],
    0.119,
    0,
    M.steel,
  )
  for (const t of [0.31, 0.64, 0.85]) band(g, c, t, 0.13)
  const red = new T.MeshStandardMaterial({ color: 0xe74616, roughness: 0.36 })
  disc(g, red, 6.96, 8.884, -7.972, 0.219, 0.745)
  const a = mesh(g, new T.TorusGeometry(0.384, 0.114, 12, 40), red, 6.96, 9.501, -7.972)
  a.rotation.y = -0.577
}

export function vent(g) {
  const h = hose(
    g,
    [
      [8.059, 9.284, -1.84],
      [8.29, 9.095, -2.678],
      [7.72, 8.127, -3.22],
      [7.132, 6.196, -3.329],
      [5.72, 5.24, -3.22],
      [3.348, 4.634, -3.92],
    ],
    0.273,
    33,
  )
  for (const t of [0.025, 0.93]) band(g, h, t, 0.318, 0.218)
  disc(g, nylon, 3.162, 4.397, -3.876, 0.624, 1.172)
  cylinder(g, nylon, 3.162, 3.235, -3.876, 0.612, 1.235, 'y', 36, 0.177)
  hose(
    g,
    [
      [3.162, 2.777, -3.876],
      [2.537, 1.677, -4.256],
      [-0.44, 0.414, -4.211],
      [-2.616, -1.524, -3.904],
      [-2.619, -1.82, -3.241],
    ],
    0.132,
    37,
  )
}
export function oilFilter(g) {
  const a = group(g, 9.374, 6.352, -4.073)
  box(a, alloy, -0.013, -1.422, 0.599, 2.021, 1.233, 2.74, 0.268)
  disc(a, alloy, 0, 0, 0, 1.103, 2.366)
  for (let i = 0; i < 11; i++) {
    const h = group(a)
    h.rotation.y = (TAU * i) / 11
    box(h, lightAlloy, 0, -0.116, 1.08, 0.151, 1.912, 0.179, 0.068)
  }
  disc(a, M.rubber, 0, 0.953, 0, 1.158, 0.183)
  disc(a, polymer, 0, 1.296, 0, 1.093, 0.575, 'y', 0.19)
  cylinder(a, nylon, 0, 1.7, 0, 0.537, 0.325, 'y', 6)
  cylinder(a, polymer, 0, 1.868, 0, 0.408, 0.043, 'y', 6)
  for (let j = 0; j < 3; j++) ring(a, M.deep, 0, 1.011 + 0.082 * j, 0, 1.126, 1.063, 0.041)
  hose(
    g,
    [
      [9.32, 6.15, -3.071],
      [8.249, 6.746, -2.734],
      [9.604, 7.199, -2.802],
      [10.296, 7.763, -2.434],
    ],
    0.124,
  )
  for (const d of [-1, 1]) bolt(a, 1.043, -1.635, 0.504 + d * 0.803, 0.163, 'x')
}
export function reservoir(g) {
  const a = group(g, 8.751, 6.006, -6.871)
  strut(a, alloy, [0, -0.877, 0.847], [0, -1.103, 2.394], 0.433, 0.534)
  disc(a, nylon, 0, 0.228, 0, 1.079, 2.195, 'y', 0.263)
  for (const y of [-0.61, 0.28, 0.446]) disc(a, y < 0 ? M.steel : polymer, 0, y, 0, 1.148, 0.126)
  disc(a, polymer, 0, 1.381, 0, 0.727, 0.32, 'y', 0.09)
  for (let i = 0; i < 8; i++) {
    const q = group(a)
    q.rotation.y = (i * PI) / 4
    box(q, nylon, 0, 1.513, 0.486, 0.212, 0.367, 0.705, 0.102)
  }
  disc(a, nylon, 0, 1.673, 0, 0.405, 0.159)
  const t = hose(
    a,
    [
      [0.11, -0.763, -0.175],
      [0.049, -1.644, -0.389],
      [-0.433, -2.379, -0.407],
      [-0.92, -3.95, 0.244],
      [-1.274, -5.956, 1.229],
      [-0.462, -6.514, 2.115],
    ],
    0.249,
  )
  for (const v of [0.092, 0.942]) band(a, t, v, 0.253, 0.194)
}
export function timingCover(g) {
  profile(
    g,
    alloy,
    [
      [-1.877, -2.072],
      [4.193, -2.14],
      [6.774, -1.753],
      [7.828, 1.878],
      [6.332, 2.223],
      [-1.876, 2.159],
    ],
    8.804,
    9.624,
    0.068,
  )
  ring(g, M.rim, 9.689, 0, 0, 1.032, 0.498, 0.177, 'x')
  for (let i = 0; i < 7; i++) {
    const y = -1.426 + i * 1.286
    for (const d of [-1, 1]) {
      const z = d * (1.834 - 0.061 * (i % 2))
      disc(g, lightAlloy, 9.698, y, z, 0.249, 0.235, 'x')
      bolt(g, 9.833, y, z, 0.14, 'x', M.plate)
      strut(g, alloy, [9.658, y, z], [9.658, y + 0.804, 0.682 * d], 0.123, 0.164)
    }
  }
  for (const s of [-1, 1]) box(g, lightAlloy, 9.624, 2.615, s * 1.296, 0.151, 8.965, 0.185, 0.054)
  box(g, alloy, 9.053, 1.682, 2.797, 1.849, 1.213, 2.417, 0.156)
  box(g, alloy, 8.88, -0.75, -2.81, 1.694, 1.315, 1.976, 0.179)
}
export function vanos(g) {
  profile(
    g,
    lightAlloy,
    [
      [7.185, -1.968],
      [7.977, -2.257],
      [9.567, -2.234],
      [9.978, -1.671],
      [9.963, 1.81],
      [9.517, 2.275],
      [7.832, 2.186],
      [7.274, 1.357],
    ],
    8.855,
    10.428,
    0.083,
  )
  for (const d of [-1, 1]) {
    const z = d * 1.13
    disc(g, alloy, 10.466, 8.652, z, 1.109, 0.256, 'x')
    disc(g, lightAlloy, 10.592, 8.652, z, 1.039, 0.213, 'x')
    disc(g, M.rim, 10.706, 8.652, z, 0.531, 0.133, 'x')
    bolt(g, 10.787, 8.652, z, 0.287, 'x', M.plate)
    for (let i = 0; i < 6; i++) {
      const v = group(g, 10.549, 8.652, z)
      v.rotation.x = (i * PI) / 3 + 0.15
      disc(v, lightAlloy, 0, 0.974, 0, 0.212, 0.302, 'x')
      bolt(v, 0.164, 0.974, 0, 0.106, 'x', M.steel)
    }
    cylinder(g, M.plate, 9.956, 8.629, 2.431 * d, 0.467, 0.528, 'z', 6)
    disc(g, M.steel, 9.956, 8.629, 2.977 * d, 0.374, 0.792, 'z')
    box(g, nylon, 9.681, 8.595, d * 3.49, 0.847, 0.546, 0.531, 0.124)
  }
  box(g, nylon, 9.363, 10.033, 0, 1.418, 0.405, 3.793, 0.193)
}
export function coolant(g) {
  disc(g, nylon, 9.876, 6.032, 0, 0.95, 0.872, 'x')
  box(g, polymer, 10.181, 6.134, 0, 0.708, 1.046, 3.152, 0.282)
  for (const d of [-1, 1]) {
    const c = hose(
      g,
      [
        [10.171, 6.068, d * 0.622],
        [10.346, 6.124, d * 1.553],
        [10.954, 6.337, d * 2.311],
        [11.815, 6.4, d * 2.742],
      ],
      0.496,
    )
    band(g, c, 0.668, 0.522, 0.176)
    const h = oriented(g, c.getPointAt(1).toArray(), c.getTangentAt(1).toArray())
    ring(h, polymer, 0, 0, 0.222, 0.57, 0.459, 0.535, 'z')
    disc(h, M.shadow, 0, 0, 0.068, 0.472, 0.027, 'z')
    bolt(g, 10.519, 6.43, 0.88 * d, 0.131, 'x')
  }
}
export function sump(g) {
  // E46 RWD. The wide rear well gives way to a shallow shelf over the crossmember.
  oilPan(g, alloy, 2.38, [
    [-8.84, -3.78, 2.16],
    [-8.63, -3.88, 2.32],
    [-8.32, -4.037, 2.453],
    [-7.011, -4.136, 2.513],
    [-3.4, -4.187, 2.618, 0.091],
    [-1.512, -4.19, 2.613, 0.091],
    [-0.94, -4.04, 2.489, 0.067],
    [-0.48, -3.61, 2.226],
    [-0.18, -2.974, 2.193],
    [0.182, -2.82, 2.125],
    [5.221, -2.694, 2.057],
    [8.712, -2.766, 2.152],
    [9.18, -2.71, 2.081],
    [9.368, -2.647, 2.012],
  ])
  for (const d of [-1, 1]) {
    for (let i = 0; i < 17; i++) {
      const x = -8.397 + 1.069 * i
      disc(g, lightAlloy, x, -2.185, d * 2.293, 0.195, 0.559)
      bolt(g, x, -2.467, d * 2.293, 0.103, 'y', M.steel).rotation.x = PI
    }
    const a = group(g)
    if (d < 0) a.rotation.y = PI
    for (let i = 0; i < 6; i++) {
      const x = -8.28 + 1.326 * i
      fin(a, alloy, [x * d, -2.15, 2.399], [(x + 0.43) * d, -3.87, 2.623 + 0.085 * d], 0.122, 0.367)
    }
    fin(a, lightAlloy, [-8.471 * d, -2.98, 2.545], [-1.143 * d, -3.26, 2.742 + 0.084 * d], 0.116, 0.363)
  }
  for (let i = -4; i <= 4; i++)
    box(g, alloy, 4.322, -2.774, i * 0.363, 8.767, 0.185, 0.126, 0.046).rotation.z = 0.007
  disc(g, lightAlloy, -1.63, -3.758, 2.591, 0.359, 0.41, 'z')
  bolt(g, -1.63, -3.758, 2.819, 0.236, 'z', M.bronze)
  oilSensor(g, polymer, -3.88, -4.212, 0.244)
}

function manifold(g, b) {
  for (let i = 1; i <= 3; i++) {
    const n = b * 3 + i,
      x = centerX(n)
    box(g, nickel, x, 7.17, 2.046, 2.299, 1.14, 0.201, 0.092)
    for (const d of [-1, 1]) {
      disc(g, heated, x + d * 0.98, 7.15 + 0.263 * d, 2.137, 0.223, 0.181, 'z')
      bolt(g, x + d * 0.98, 7.15 + 0.263 * d, 2.242, 0.13, 'z', M.bronze)
    }
    path(g, heated, exhaustPoints(n), 0.477, 34, 26)
    for (let j = 0; j < 2; j++)
      ring(g, j ? nickel : M.plate, x, 7.144, 2.172 + j * 0.112, 0.56, 0.45, 0.095, 'z')
  }
  const a = oriented(g, station(b, 0).toArray(), slope[b].toArray())
  disc(a, heated, 0, 0, 0, 0.739, 0.652, 'z', 0.164).scale.x = 1.606
  cylinder(a, heated, 0, 0, 0.546, 1.168, 0.806, 'z', 50, 0.795)
  ring(a, nickel, 0, 0, 0.853, 1.189, 0.859, 0.125, 'z')
}
export const exhaust = (g) => manifold(g, 0),
  exhaustB = (g) => manifold(g, 1)
function catalyst(g, b) {
  const a = oriented(g, station(b, 0).toArray(), slope[b].toArray())
  const jacket = new T.MeshStandardMaterial({
    color: 0xb8a38e,
    roughness: 0.48,
    metalness: 0.8,
    bumpMap: M.cast.bumpMap,
    bumpScale: 0.007,
  })
  cylinder(a, heated, 0, 0, 1.331, 1.498, 1.023, 'z', 56, 1.134)
  disc(a, jacket, 0, 0, 3.064, 1.511, 2.729, 'z', 0.176, 64)
  for (const z of [1.731, 1.93, 4.199, 4.382]) {
    ring(a, nickel, 0, 0, z, 1.541, 1.31, 0.092, 'z')
    ring(a, heated, 0, 0, z + 0.065, 1.507, 1.31, 0.034, 'z')
  }
  for (let i = 0; i < 10; i++) {
    const h = group(a)
    h.rotation.z = (TAU * i) / 10
    box(h, jacket, 0, 1.493, 3.06, 0.142, 0.094, 1.77, 0.046)
  }
  cylinder(a, heated, 0, 0, 5.028, 0.77, 1.424, 'z', 56, 1.493)
  disc(a, heated, 0, 0, 5.776, 0.799, 0.371, 'z')
  ring(a, nickel, 0, 0, 5.887, 0.832, 0.613, 0.132, 'z')
}
export const cat = (g) => catalyst(g, 0),
  catB = (g) => catalyst(g, 1)
function downpipe(g, b) {
  const c = pipePoints(b)
  const tube = path(g, heated, c, 0.769, 59, 40)
  const cv = tube.geometry.parameters.path
  for (const t of [0.038, 0.765, 0.949]) {
    const a = oriented(g, cv.getPointAt(t).toArray(), cv.getTangentAt(t).toArray())
    ring(a, nickel, 0, 0, 0, 0.803, 0.701, 0.101, 'z')
    ring(a, heated, 0, 0, 0.097, 0.796, 0.671, 0.076, 'z')
  }
  const a = oriented(g, tail[b].toArray(), [-1, 0, 0])
  ring(a, M.rim, 0, 0, -0.224, 0.936, 0.632, 0.244, 'z', 0.037)
  ring(a, M.steel, 0, 0, -0.071, 0.778, 0.661, 0.155, 'z', 0.023)
  ring(a, M.oil, 0, 0, -0.195, 0.67, 0.637, 0.362, 'z')
  disc(a, M.shadow, 0, 0, -0.317, 0.749, 0.039, 'z', 0.01)
  for (const d of [-1, 1]) {
    const h = group(a)
    h.rotation.z = 0.137 * d
    box(h, heated, 0, d * 0.95, -0.243, 0.653, 0.572, 0.224, 0.098)
    disc(h, nickel, 0, d * 1.198, -0.236, 0.332, 0.244, 'z')
    disc(h, M.shadow, 0, d * 1.198, -0.106, 0.151, 0.02, 'z')
    ring(h, M.steel, 0, d * 1.198, -0.095, 0.18, 0.146, 0.032, 'z')
  }
}
export const pipe = (g) => downpipe(g, 0),
  pipeB = (g) => downpipe(g, 1)
export function shield(g) {
  for (let j = 0; j < 2; j++) {
    const x = j ? -4.317 : 4.209
    const v = group(g, x, 7.857, 3.747)
    v.rotation.x = 0.305
    box(v, lightAlloy, 0, 0, 0, 8.29, 0.109, 3.457, 0.052)
    box(v, nickel, 0, -0.15, 1.682, 8.242, 0.353, 0.128, 0.06)
    for (let i = -1; i <= 1; i++) {
      const k = i * 2.844
      box(v, nickel, k, 0.043, 0, 2.006, 0.273, 2.913, 0.133)
      for (const s of [-1, 1]) box(v, lightAlloy, k + s * 0.516, 0.166, 0, 0.124, 0.116, 2.375, 0.043)
      bolt(v, k, 0.211, -0.986, 0.128, 'y', M.steel)
    }
  }
}
function lambda(g, b, after) {
  const v = station(b, after ? 5.31 : 0.474),
    axis = V(b ? -0.56 : 0.55, 0.44, 1).normalize()
  const a = oriented(g, v.toArray(), axis.toArray())
  disc(a, heated, 0, 0, 1.044, 0.327, 0.47, 'z')
  cylinder(a, M.steel, 0, 0, 1.319, 0.329, 0.296, 'z', 6)
  disc(a, M.rim, 0, 0, 1.861, 0.204, 0.927, 'z')
  for (let j = 0; j < 4; j++) ring(a, M.plate, 0, 0, 1.65 + j * 0.105, 0.218, 0.193, 0.041, 'z')
  disc(a, nylon, 0, 0, 2.38, 0.141, 0.403, 'z')
  const t = v.clone().addScaledVector(axis, 2.557).toArray()
  const x = b ? (after ? -8.747 : -8.381) : after ? 8.64 : 8.43
  const cv = hose(
    g,
    [
      t,
      [t[0] + (b ? -0.32 : 0.32), t[1] + 0.307, t[2] + 0.32],
      [after ? (b ? -7.38 : 3.983) : x, after ? 2.099 : 6.443, t[2] + 0.057],
      [after ? (b ? -7.491 : 5.48) : x, after ? 4.387 : 7.22, after ? (b ? 6.166 : 7.052) : 5.884],
      [after ? (b ? -7.276 : 6.884) : x, 7.93, after ? 6.33 : 5.752],
      [after ? (b ? -6.734 : 6.589) : x, 8.834, 3.266],
      [x * (after ? 0.64 : 0.87), 9.296, 2.314],
    ],
    0.075,
  )
  for (const k of [0.1, 0.66, 0.912]) band(g, cv, k, 0.091)
  box(g, polymer, x * (after ? 0.64 : 0.87), 9.318, 2.306, 0.565, 0.343, 0.337, 0.108)
}
export const sensor = (g) => lambda(g, 0, false),
  sensorB = (g) => lambda(g, 1, false),
  post = (g) => lambda(g, 0, true),
  postB = (g) => lambda(g, 1, true)
