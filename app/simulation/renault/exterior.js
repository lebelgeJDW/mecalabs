import * as T from 'three'
import { M, PI, TAU, mesh, group, disc, ring, cylinder, box, path, bolt, extrusion } from '../core/metal.js'
import {
  alloy,
  lightAlloy,
  polymer,
  nylon,
  yellow,
  nickel,
  hose,
  band,
  behind,
  profile,
  strut,
  accessory as buildAccessory,
  belt as buildBelt,
  starter as motor,
} from '../core/hardware.js'
import { centerX, cycle } from './catalog.js'
import { timing } from './dimensions.js'
import { rotor } from './turbo.js'
import { wheelY, wheelZ, coldX } from './routing.js'
export {
  turbo,
  compressor,
  bypass,
  wastegate,
  turboOil,
  shield,
  cat,
  exhaust,
  pipe,
  sensor,
  post,
} from './turbo.js'
export const rotors = { ...timing.rotors, rotor }
export const wheels = {
  pulley: [0, 0, 1.254],
  tension: [-3.26, 1.46, -0.59],
  alternator: [-4.7, 3.6, 0.6],
  ac: [-4.28, -0.48, 1.16],
}
const drive = { station: 7.22, depth: 1.739, acMount: 1.178 }
export function accessory(g, id) {
  if (id === 'alternator') {
    box(g, alloy, 5.183, 2.1, -2.712, 1.08, 4.274, 0.732, 0.128)
    for (const [a, b] of [
      [4.81, 4.172],
      [2.554, 2.225],
      [1.97, 0.434],
    ]) {
      strut(g, alloy, [5.166, a, -3.962], [5.166, b, -1.906], 0.528, 0.422)
      bolt(g, 5.734, b, -2.733, 0.19, 'x')
    }
  }
  return buildAccessory(g, id, wheels, drive)
}
export const belt = (g) => buildBelt(g, wheels, Object.keys(wheels), drive.station)
export { rearPlate } from './casting.js'
export const starter = (g) => motor(g, [0.411, 0.21, -0.51])
export function timingCover(g) {
  profile(
    g,
    nylon,
    [
      [-0.89, -1.15],
      [-1.16, 0.71],
      [0.19, 1.35],
      [3.58, 2.1],
      [6.88, 2.76],
      [10.27, 3.71],
      [11.74, 2.977],
      [11.98, 1.99],
      [11.98, -1.97],
      [11.49, -3.288],
      [10.25, -3.66],
      [3.47, -2.974],
      [1.44, -2.31],
    ],
    5.674,
    6.682,
    0.047,
  )
  profile(
    g,
    alloy,
    [
      [6.64, -3.47],
      [6.64, 2.891],
      [10.69, 3.654],
      [11.96, 2.47],
      [12.046, 0.229],
      [8.37, 0.11],
      [7.94, -2.834],
    ],
    6.69,
    6.965,
    0.048,
  )
  const hub = [7.119, 10.122, 1.46]
  for (const [h, z] of [
    [11.66, 0.568],
    [11.808, 2.47],
    [10.64, 3.343],
    [7.048, 2.52],
    [7.159, -1.21],
    [7.249, -2.913],
    [8.157, 0.664],
  ]) {
    strut(g, lightAlloy, hub, [6.999, h, z], 0.259, 0.135)
    disc(g, alloy, 6.95, h, z, 0.239, 0.323, 'x')
    bolt(g, 7.126, h, z, 0.139, 'x', M.steel)
  }
  ring(g, lightAlloy, ...hub, 0.535, 0.295, 0.938, 'x', 0.053)
  ring(g, M.rim, 7.07, 10.168, -1.764, 1.616, 1.397, 0.23, 'x')
  disc(g, polymer, 7.187, 10.168, -1.764, 1.397, 0.082, 'x')
  for (let i = 0; i < 5; i++) {
    box(g, polymer, 6.691, 2.82 + i * 0.606, -0.29, 0.115, 0.121, 4.62, 0.054)
    for (const s of [-1, 1]) bolt(g, 6.722, 2.801 + i * 0.606, s * 1.974 - 0.29, 0.096, 'x')
  }
}
export function lid(g) {
  box(g, alloy, 0, 8.666, -2.211, 11.284, 2.504, 0.288, 0.116)
  box(g, lightAlloy, 0, 10.332, -2.227, 11.37, 1.038, 0.407, 0.161)
  box(g, alloy, 0, 10.751, -1.355, 11.232, 0.379, 2.078, 0.158)
  box(g, M.plate, 0, 9.601, -2.368, 11.34, 0.075, 0.159, 0.031)
  for (const s of [-1, 1]) box(g, alloy, 5.529 * s, 9.152, -1.089, 0.188, 3.355, 2.208, 0.073)
  for (let i = 0; i <= 4; i++) {
    const x = (i - 2) * cycle.pitch
    box(g, alloy, x, 9.625, -2.321, 0.247, 2.343, 0.281, 0.07)
    for (const z of [-2.196, -0.55]) {
      disc(g, lightAlloy, x, 10.89, z, 0.197, 0.206)
      bolt(g, x, 11.002, z, 0.104, 'y', M.steel)
    }
    strut(g, lightAlloy, [x, 10.944, -2.217], [x + 0.241, 10.944, -0.561], 0.082, 0.084)
  }
  for (let n = 1; n <= 4; n++) {
    const x = centerX(n)
    box(g, alloy, x + 0.865, 10.701, -0.159, 0.698, 0.46, 0.327, 0.072)
    ring(g, M.steel, x, 10.806, 0, 0.526, 0.343, 0.256)
  }
}
export function coil(g) {
  disc(g, nylon, 0, 9.846, 0, 0.266, 2.514)
  disc(g, M.rubber, 0, 10.939, 0, 0.473, 0.16)
  disc(g, polymer, 0, 11.181, 0, 0.34, 0.503)
  box(g, nylon, 0, 11.243, 0.264, 0.571, 0.377, 0.762, 0.084)
  box(g, M.plate, 0, 11.242, 0.616, 0.539, 0.278, 0.303, 0.043)
  box(g, polymer, 0.443, 11.015, 0, 0.554, 0.123, 0.329, 0.046)
  bolt(g, 0.619, 11.102, 0, 0.089, 'y')
}
// Small raised lettering in the mould. Strokes remain sharp at any zoom.
const letters = {
  R: '0600404303 2346',
  E: '40000646 0333',
  N: '06004640',
  A: '062046 1333',
  U: '000516364540',
  L: '000646',
  T: '0040 2026',
  S: '400003434606',
  P: '0600404303',
  O: '0006464000',
}
function lettering(g) {
  const marks = group(g, 4.627, 11.674, -3.111)
  marks.scale.set(-0.077, 0.026, -0.074)
  for (const [j, line] of ['RENAULT', 'SPORT'].entries()) {
    const k = j ? 0.733 : 1
    for (const [i, l] of [...line].entries())
      for (const code of letters[l].split(' ')) {
        const pts = code
          .match(/../g)
          .map((pair) => [k * (i * 5.776 + Number(pair[0])), 0, k * Number(pair[1]) + 8.324 * j])
        for (let m = 1; m < pts.length; m++) strut(marks, nylon, pts[m - 1], pts[m], 0.856, 0.853)
      }
  }
}
const silver = new T.MeshStandardMaterial({
  color: 0xa5a6a2,
  metalness: 0.55,
  roughness: 0.46,
  roughnessMap: M.cast.roughnessMap,
})
export function cover(g) {
  const shell = new T.Shape()
  shell.moveTo(-5.695, -4.333)
  shell.lineTo(-5.695, -4.025)
  shell.lineTo(-6.017, -3.745)
  shell.lineTo(-5.915, 1.877)
  shell.quadraticCurveTo(-5.884, 2.751, -5.116, 2.81)
  shell.lineTo(5.021, 2.81)
  shell.quadraticCurveTo(5.561, 2.782, 5.64, 2.05)
  shell.lineTo(5.769, -3.572)
  shell.lineTo(5.493, -3.808)
  shell.lineTo(5.493, -4.333)
  shell.closePath()
  const openings = [
    [0.04, -1.712, 1.191],
    [-4.496, -2.409, 0.839],
  ]
  for (const [x, z, r] of openings) {
    const hole = new T.Path()
    hole.absarc(x, z, r, 0, TAU, false)
    shell.holes.push(hole)
    ring(g, silver, x, 11.421, z, r + 0.039, r - 0.178, 0.374, 'y', 0.077)
    ring(g, M.deep, x, 11.211, z, r - 0.034, r - 0.204, 0.079)
  }
  const cap = extrusion(g, silver, shell, 0.143, 0, 0, 0, 0.087, 4)
  cap.rotation.x = PI / 2
  cap.position.y = 11.514
  // The leading lip slopes down to the intake rail.
  profile(
    g,
    silver,
    [
      [11.599, -4.332],
      [11.585, -4.61],
      [11.47, -5.03],
      [11.244, -5.469],
      [10.938, -5.923],
      [10.621, -6.027],
      [10.591, -5.886],
      [10.85, -5.756],
      [11.298, -4.931],
      [11.413, -4.332],
    ],
    -5.704,
    5.495,
    0.069,
  )
  for (const s of [-1, 1]) box(g, silver, 5.692 * s - 0.113, 11.256, -1.072, 0.174, 0.652, 4.809, 0.084)
  for (const s of [-1, 1]) {
    strut(g, silver, [5.478 * s, 11.41, -4.413], [5.478 * s, 10.795, -5.804], 0.184, 0.214)
    for (const z of [-2.008, 1.844]) disc(g, nylon, 4.846 * s, 11.191, z, 0.181, 0.573)
  }
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 2.107
    box(g, silver, x, 11.703, 1.606, 0.973, 0.289, 2.842, 0.124)
    box(g, M.plate, x, 11.861, 1.859, 0.162, 0.026, 2.201, 0.012)
    for (const s of [-1, 1]) box(g, silver, x + s * 0.203, 11.853, 1.888, 0.146, 0.204, 2.228, 0.071)
  }
  lettering(g)
}
export function oilCap(g) {
  const a = group(g, 0.04, 10.9, -1.712)
  disc(a, nylon, 0, 0.32, 0, 0.604, 0.693)
  disc(a, yellow, 0, 0.627, 0, 0.816, 0.212, 'y', 0.074)
  box(a, yellow, 0, 0.81, 0, 1.444, 0.267, 0.356, 0.108)
  for (let i = -6; i <= 6; i++) box(a, yellow, i * 0.094, 0.92, 0, 0.047, 0.067, 0.302, 0.017)
}
export function dipstick(g) {
  path(
    g,
    nickel,
    [
      [-3.453, -2.572, -1.49],
      [-3.46, -0.651, -2.47],
      [-3.576, 2.434, -2.688],
      [-4.757, 5.499, -2.643],
      [-4.72, 7.718, -2.682],
      [-4.496, 10.689, -2.409],
    ],
    0.086,
  )
  disc(g, nylon, -4.496, 10.617, -2.409, 0.18, 0.438)
  cylinder(g, yellow, -4.496, 10.879, -2.409, 0.086, 0.371)
  const a = mesh(g, new T.TorusGeometry(0.381, 0.085, 12, 42), yellow, -4.496, 11.382, -2.409)
  a.rotation.y = 0.35
}
export function rail(g) {
  box(g, M.rim, 0, 8.131, -2.617, 9.483, 0.284, 0.297, 0.053)
  for (let n = 1; n <= 4; n++) {
    const x = centerX(n)
    disc(g, M.steel, x, 8.088, -2.571, 0.199, 0.23)
    box(g, nylon, x, 7.78, -2.876, 0.427, 0.284, 0.54, 0.076)
  }
  disc(g, M.steel, 0.186, 8.164, -2.838, 0.319, 0.426, 'z')
  behind(g, 0.186, 8.164, -3.046, 0.178, nylon)
  path(
    g,
    M.rim,
    [
      [-4.68, 8.171, -2.587],
      [-5.379, 8.31, -2.553],
      [-5.641, 9.018, -2.358],
      [-5.367, 10.942, -2.655],
      [-3.386, 11.071, -1.029],
      [2.233, 11.068, -0.956],
      [2.641, 10.994, -2.352],
      [2.641, 9.617, -2.663],
    ],
    0.064,
  )
}
export function intake(g) {
  const plenum = disc(g, lightAlloy, 0.056, 6.494, -4.103, 0.861, 10.903, 'x', 0.268, 64)
  plenum.scale.z = 0.921
  box(g, alloy, 0.112, 6.51, -4.874, 10.552, 0.084, 0.093, 0.041)
  for (const s of [-1, 1]) {
    strut(g, alloy, [s * 4.74, 7.08, -4.027], [s * 5.017, 8.439, -2.021], 0.237, 0.406)
    behind(g, 5.027 * s, 8.507, -2.368, 0.131, M.steel)
  }
  for (let n = 1; n <= 4; n++) {
    const x = centerX(n)
    path(
      g,
      alloy,
      [
        [x, 6.91, -1.959],
        [x, 6.801, -2.522],
        [x, 6.279, -3.016],
        [x * 0.944, 6.081, -3.749],
        [x * 0.946, 6.323, -4.117],
      ],
      0.481,
      27,
      24,
    )
    box(g, alloy, x, 6.966, -2.082, 1.367, 1.166, 0.212, 0.126)
    disc(g, lightAlloy, x * 0.949, 6.28, -3.965, 0.724, 0.943, 'x', 0.158)
    strut(g, alloy, [x, 7.209, -2.399], [x * 0.941, 6.875, -3.794], 0.154, 0.254)
    bolt(g, x + 0.578, 7.306, -2.13, 0.098, 'y')
  }
  for (const x of [-4.554, 1.121, 4.555]) {
    box(g, lightAlloy, x, 7.169, -4.139, 0.492, 0.629, 0.564, 0.134)
    bolt(g, x, 7.496, -4.15, 0.122, 'y', M.steel)
  }
  ring(g, alloy, -5.316, 6.494, -4.103, 0.972, 0.764, 0.212, 'x')
  box(g, polymer, 1.141, 7.386, -4.218, 1.169, 0.245, 0.663, 0.089)
  box(g, M.plate, 1.781, 7.389, -4.164, 0.413, 0.179, 0.394, 0.033)
  behind(g, 1.06, 6.528, -4.926, 0.182)
  for (const s of [-1, 1]) box(g, alloy, 0.027 + s * 0.316, 6.571, -4.868, 0.128, 0.527, 0.137, 0.037)
}
export function throttle(g) {
  const a = group(g, -6.037, 6.494, -4.103)
  ring(a, alloy, 0, 0, 0, 0.873, 0.716, 1.273, 'x', 0.063)
  for (const s of [-1, 1]) {
    ring(a, M.rim, s * 0.565, 0, 0, 0.957, 0.721, 0.112, 'x')
    for (const q of [-1, 1]) bolt(a, 0.66, s * 0.641, q * 0.671, 0.117, 'x', M.steel)
  }
  disc(a, M.bronze, 0, 0, 0, 0.702, 0.045, 'x').rotation.z = -PI / 2 + 0.427
  cylinder(a, M.steel, 0, 0, 0, 0.061, 1.639, 'z')
  box(a, nylon, -0.013, -0.889, 0.237, 1.036, 0.746, 1.778, 0.207)
  box(a, M.plate, 0.085, -0.838, -0.988, 0.471, 0.417, 0.752, 0.072)
}
function duct(g, pts, r, ribs = 0, m = nylon) {
  const c = hose(g, pts, r, ribs, m)
  for (const k of [0.069, 0.922]) band(g, c, k, r * 1.104, 0.171)
  const end = c.getPoint(1),
    a = group(g, ...end.toArray())
  a.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), c.getTangent(1))
  ring(a, m, 0, 0, 0, r * 1.108, 0.918 * r, 0.27)
  ring(a, M.oil, 0, -0.139, 0, r, 0.921 * r, 0.177)
}
export function airDuct(g) {
  duct(
    g,
    [
      [-6.58, 6.494, -4.103],
      [-7.437, 6.444, -4.103],
      [-8.093, 5.949, -4.583],
      [-8.153, 4.499, -5.159],
      [-7.892, 3.718, -6.445],
    ],
    0.718,
    0,
    polymer,
  )
}
export function charge(g) {
  duct(
    g,
    [
      [coldX, 8.021, wheelZ],
      [coldX, 8.287, 4.291],
      [coldX, 9.972, 3.495],
      [coldX, 10.721, 2.941],
      [coldX, 10.813, 1.417],
    ],
    0.497,
    0,
    lightAlloy,
  )
}
export function filterHose(g) {
  duct(
    g,
    [
      [-2.533, wheelY, wheelZ],
      [-3.616, 6.963, 5.352],
      [-4.667, 7.193, 5.652],
      [-5.849, 7.724, 5.411],
      [-7.768, 8.023, 4.167],
    ],
    0.703,
    18,
  )
  box(g, nylon, -5.663, 8.328, 5.296, 0.716, 0.947, 0.659, 0.124)
}
export function harness(g) {
  hose(
    g,
    [
      [-5.722, 8.367, -3.066],
      [-4.197, 8.692, -3.347],
      [1.323, 8.61, -3.119],
      [3.97, 8.611, -3.088],
      [5.043, 9.397, -2.377],
    ],
    0.135,
    48,
  )
  for (let i = 1; i <= 4; i++) {
    const x = centerX(i)
    hose(
      g,
      [
        [x, 7.784, -3.137],
        [x + 0.24, 8.177, -3.324],
        [x + 0.181, 8.626, -3.188],
      ],
      0.077,
      7,
    )
    hose(
      g,
      [
        [x, 11.237, 0.606],
        [x, 11.264, 1.116],
        [x + 0.659, 11.147, 1.611],
        [x + 0.773, 11.114, 2.524],
      ],
      0.083,
      11,
    )
  }
  hose(
    g,
    [
      [4.678, 11.05, 2.532],
      [0.552, 11.129, 2.503],
      [-4.918, 11.154, 2.483],
      [-5.618, 10.262, 1.191],
      [-5.726, 8.341, -3.033],
    ],
    0.14,
    55,
  )
}
export function vent(g) {
  const c = hose(
    g,
    [
      [-3.086, 10.88, 1.526],
      [-3.702, 11.052, 2.586],
      [-4.496, 10.399, 3.224],
      [-5.488, 9.126, 4.415],
      [-5.68, 8.647, 5.262],
    ],
    0.193,
    17,
  )
  for (const t of [0.09, 0.906]) band(g, c, t, 0.214)
}
export function coolant(g) {
  box(g, alloy, -5.99, 6.201, 0.227, 0.768, 1.794, 2.589, 0.184)
  disc(g, nylon, -6.42, 6.218, 0.17, 0.69, 0.478, 'x')
  duct(
    g,
    [
      [-6.048, 5.992, -0.568],
      [-6.557, 5.119, -1.335],
      [-6.853, 4.631, -2.766],
      [-6.469, 3.767, -4.375],
      [-5.828, 2.887, -5.176],
    ],
    0.388,
  )
  for (const s of [-1, 1]) {
    const x = -5.981 + s * 0.311
    duct(
      g,
      [
        [x, 6.211, 1.17],
        [x, 6.193, 2.012],
        [x - 0.299, 5.356, 3.188],
        [x - 0.512, 5.31, 4.413],
      ],
      0.202,
    )
  }
}
export function oilFilter(g) {
  for (const [z, r, l, m] of [
    [-2.057, 0.928, 0.58, alloy],
    [-2.683, 0.79, 0.862, lightAlloy],
    [-3.615, 0.781, 1.176, nylon],
  ])
    disc(g, m, -0.427, 2.885, z, r, l, 'z', 0.116)
  for (let i = 0; i < 6; i++) ring(g, M.rim, -0.427, 2.885, -2.429 - i * 0.096, 0.848, 0.765, 0.044, 'z')
  for (const s of [-1, 1]) {
    const x = -0.421 + s * 0.487
    cylinder(g, alloy, x, 3.632, -2.71, 0.172, 0.661)
    ring(g, M.rim, x, 3.945, -2.71, 0.208, 0.124, 0.099)
    hose(
      g,
      [
        [x, 3.925, -2.71],
        [x, 4.298, -2.811],
        [x + s * 0.286, 4.476, -2.524],
        [x + s * 0.712, 4.663, -1.76],
      ],
      0.149,
      6,
    )
  }
}
