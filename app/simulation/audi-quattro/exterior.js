import { M, PI, TAU, group, disc, ring, cylinder, box, path, bolt } from '../core/metal.js'
import {
  alloy,
  lightAlloy,
  profile,
  hose,
  band,
  behind,
  belt as driveBelt,
  accessory as buildAccessory,
} from '../core/hardware.js'
import { flange } from '../core/casting.js'
import { lettering } from '../core/lettering.js'
import { centerX } from './catalog.js'
import { water } from './dimensions.js'
import { rotor } from './turbo.js'
export { turbo, rotor, compressor, exhaust, pipe, charge, wastegate, cooler } from './turbo.js'

export const rotors = { water, rotor }
export const wheels = { pulley: [0, 0, 1.255], alternator: [-4.25, 1.25, 0.693] }
export const accessory = (g, id) => buildAccessory(g, id, wheels, { station: 8.37, depth: 2.075 })
export const belt = (g) => driveBelt(g, wheels, ['pulley', 'alternator'], 8.37, 0.254, 0.067)
export const rearPlate = (g) =>
  flange(
    g,
    M.iron,
    -7.069,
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

export function oilFilter(g) {
  box(g, M.cast, 2.23, 3.48, -2.324, 1.859, 1.191, 1.489, 0.229)
  disc(g, alloy, 2.23, 3.242, -3.077, 0.969, 0.362)
  disc(g, M.blue, 2.23, 2.092, -3.077, 0.937, 2.045, 'y', 0.118)
  ring(g, M.rim, 2.23, 3.054, -3.077, 0.958, 0.896, 0.108)
  for (let i = 0; i < 14; i++) {
    const a = group(g, 2.23, 1.504, -3.077)
    a.rotation.y = (i * TAU) / 14
    box(a, M.blue, 0, 0, 0.926, 0.163, 0.591, 0.093, 0.037)
  }
}
export function timingCover(g) {
  disc(g, M.enamel, 7.535, 10.06, 0, 2.016, 0.826, 'x', 0.118)
  ring(g, M.dark, 7.963, 10.06, 0, 1.787, 1.724, 0.08, 'x')
  disc(g, M.enamel, 8.01, 10.06, 0, 0.796, 0.215, 'x')
  profile(
    g,
    M.enamel,
    [
      [10, -2],
      [10, 2],
      [8, 1.88],
      [0.72, 1.16],
      [-1, 1.03],
      [-1, -1.07],
      [4.57, -3.98],
      [5.49, -3.8],
    ],
    7.162,
    7.934,
    0.088,
  )
  for (const [y, z] of [
    [11.36, 0],
    [8.95, 1.27],
    [8.95, -1.27],
    [4.78, -2.47],
    [2.18, 0.7],
  ])
    bolt(g, 8.019, y, z, 0.139, 'x', M.rim)
}
export function lid(g) {
  box(g, M.enamel, 0, 9.914, -1.072, 13.859, 1.347, 0.406, 0.142)
  box(g, M.enamel, 0, 10.891, -0.607, 13.737, 0.482, 1.232, 0.119)
  box(g, M.enamel, 0, 10.521, -1.002, 13.8, 0.758, 0.522, 0.117)
  box(g, M.plate, 0, 9.23, -1.388, 13.832, 0.139, 0.55, 0.051)
  for (const x of [-6.512, -3.929, -1.31, 1.31, 3.929, 6.512]) {
    bolt(g, x, 9.351, -1.495, 0.102, 'y', M.rim)
    box(g, M.enamel, x, 10.084, -1.228, 0.257, 1.309, 0.149, 0.063)
  }
  for (const x of [-6.697, 6.697]) box(g, M.dark, x, 10.01, -0.53, 0.237, 1.595, 1.071, 0.056)
  for (const z of [-0.968, -0.826]) box(g, M.plate, 0, 11.127, z, 12.76, 0.051, 0.056, 0.018)
}
export function oilCap(g) {
  disc(g, M.plate, 4.62, 11.167, 0, 0.699, 0.19)
  disc(g, M.oil, 4.62, 11.366, 0, 0.682, 0.31)
  box(g, M.enamel, 4.62, 11.536, 0, 1.142, 0.177, 0.263, 0.071)
  for (let n = 0; n < 16; n++) {
    const a = group(g, 4.62, 11.376)
    a.rotation.y = (n * TAU) / 16
    box(a, M.rubber, 0, 0, 0.677, 0.148, 0.294, 0.083, 0.024)
  }
}
export function intake(g) {
  box(g, alloy, -0.631, 10.058, 3.275, 11.22, 1.924, 1.915, 0.425)
  for (let n = 1; n <= 5; n++) {
    const x = centerX(n) - 0.55
    path(
      g,
      lightAlloy,
      [
        [x, 7.6, 1.965],
        [x, 7.677, 2.637],
        [x, 8.044, 3.482],
        [x, 8.94, 3.624],
        [x * 0.96, 9.758, 3.427],
      ],
      0.465,
      30,
      22,
    )
    disc(g, M.rim, x, 7.653, 2.07, 0.545, 0.216, 'z')
    box(g, M.rim, x, 9.371, 3.716, 0.125, 1.738, 0.477, 0.057)
  }
  for (const z of [2.614, 3.946]) box(g, lightAlloy, -0.659, 10.987, z, 10.327, 0.13, 0.09, 0.04)
  box(g, M.plate, -0.54, 11.045, 3.284, 8.796, 0.143, 1.166, 0.063)
  const badge = group(g, -0.54, 11.131, 3.284)
  badge.rotation.x = -PI / 2
  badge.rotation.z = PI
  lettering(badge, 'quattro', 5.368, 1.025, 'italic bold 192px Arial, sans-serif')
  for (const x of [-4.47, 3.41]) bolt(g, x, 11.136, 3.29, 0.095, 'y', M.bright)
  for (const y of [9.566, 10.013, 10.449]) box(g, M.rim, -0.11, y, 4.233, 9.295, 0.07, 0.111, 0.022)
}
export function throttle(g) {
  for (const [x, r, w] of [
    [4.968, 0.945, 0.211],
    [5.631, 0.84, 1.282],
    [6.244, 0.757, 0.34],
    [6.489, 0.787, 0.154],
  ])
    ring(g, lightAlloy, x, 10, 3, r, 0.615, w, 'x')
  cylinder(g, M.bronze, 5.712, 10, 3, 0.62, 0.074, 'x').rotation.z = 0.922
  cylinder(g, M.steel, 5.712, 10, 3, 0.092, 2.407, 'z')
  disc(g, M.plate, 5.712, 10, 1.989, 0.63, 0.159, 'z')
  behind(g, 5.712, 10, 1.848, 0.102, M.bronze)
}
export function coil(g) {
  const h = group(g, 0, 8.14, -2.87)
  h.rotation.x = -1.074
  disc(h, M.rim, 0, -0.015, 0, 0.294, 0.972)
  disc(h, M.oil, 0, 0.576, 0, 0.312, 0.497)
  ring(h, M.enamel, 0, 0.428, 0, 0.339, 0.278, 0.085)
}
const terminals = (n) => [
  -5.72 + Math.sin((n * TAU) / 5) * 0.599,
  9.926,
  -3.12 + Math.cos((n * TAU) / 5) * 0.599,
]
export function distributor(g) {
  box(g, alloy, -5.72, 7.835, -2.344, 1.096, 1.294, 1.738, 0.169)
  disc(g, M.rim, -5.72, 8.254, -3.12, 0.813, 1.346)
  disc(g, M.red, -5.72, 9.121, -3.12, 0.933, 0.87, 'y', 0.124)
  ring(g, M.enamel, -5.72, 8.836, -3.12, 0.956, 0.9, 0.122)
  for (let n = 1; n <= 5; n++) {
    const [x, y, z] = terminals(n)
    disc(g, M.red, x, y - 0.251, z, 0.222, 0.512)
    disc(g, M.oil, x, y, z, 0.203, 0.277)
  }
  disc(g, M.red, -5.72, 9.886, -3.12, 0.209, 0.752)
  hose(
    g,
    [
      [-5.72, 10.246, -3.12],
      [-6.411, 10.627, -3.59],
      [-7.143, 9.59, -3.76],
      [-7.142, 7.459, -3.864],
    ],
    0.096,
  )
  disc(g, M.dark, -7.142, 6.425, -3.864, 0.677, 2.06)
  box(g, M.plate, -6.483, 6.448, -2.89, 1.857, 0.559, 2.18, 0.111)
  ring(g, M.rim, -7.142, 6.408, -3.864, 0.699, 0.661, 0.355)
}
export function harness(g) {
  for (let i = 0; i < 5; i++) {
    const x = centerX(i + 1),
      [u, y, z] = terminals([1, 2, 4, 5, 3].indexOf(i + 1)),
      h = 9.657 - 0.216 * i
    hose(
      g,
      [
        [u, y, z],
        [u + 0.18, y + 0.386, z - 0.235],
        [-4.22, h + 0.861, -2.65 - i * 0.121],
        [-3.32, h, -2.39],
        [(x - 3.32) / 2, h, -2.51],
        [x - 0.34, h - 0.029, -2.99],
        [x, 8.875, -3.851],
        [x, 8.493, -3.54],
      ],
      0.091,
      0,
      M.red,
    )
  }
  for (const x of [-2.71, 0.19, 2.815]) box(g, M.dark, x, 9.536, -2.571, 0.222, 0.621, 0.335, 0.071)
}
export function airDuct(g) {
  box(g, M.rubber, -5.521, 6.69, 7.232, 3.951, 2.187, 3.435, 0.207)
  box(g, M.enamel, -5.521, 7.761, 7.232, 4.046, 0.29, 3.512, 0.113)
  for (let i = 0; i < 8; i++) box(g, M.enamel, -7.221 + i * 0.48, 6.773, 8.947, 0.113, 1.69, 0.103, 0.038)
  const duct = hose(
    g,
    [
      [-4.427, 8.214, 7.625],
      [-2.828, 8.161, 7.683],
      [-0.219, 7.769, 7.668],
      [2.814, 7.262, 7.55],
      [4.547, 6.931, 7.115],
      [4.973, 5.29, 5.643],
      [4.224, 4.32, 5.39],
      [2.526, 4.32, 5.39],
    ],
    0.633,
    34,
  )
  for (const t of [0.064, 0.907]) band(g, duct, t, 0.729, 0.158)
}
export function metering(g) {
  disc(g, M.dark, -4.641, 8.261, 7.358, 1.094, 0.824)
  ring(g, M.rim, -4.641, 8.271, 7.358, 1.129, 1.017, 0.102)
  disc(g, M.iron, -6.385, 8.377, 7.371, 0.894, 0.964)
  disc(g, M.plate, -6.385, 8.923, 7.371, 0.832, 0.189)
  bolt(g, -6.385, 9.119, 7.371, 0.19, 'y', M.bronze)
  for (let n = 1; n <= 5; n++) {
    const a = (n * TAU) / 5
    cylinder(
      g,
      M.gold,
      -6.385 + 0.607 * Math.sin(a),
      9.184,
      7.371 + 0.607 * Math.cos(a),
      0.143,
      0.374,
      'y',
      6,
    )
  }
}
export function rail(g) {
  for (let n = 1; n <= 5; n++) {
    const a = (n * TAU) / 5,
      x = centerX(n) - 0.55,
      u = -6.385 + 0.607 * Math.sin(a),
      v = 7.371 + 0.607 * Math.cos(a)
    path(
      g,
      M.bronze,
      [
        [u, 9.315, v],
        [u, 9.77 + 0.081 * n, v],
        [-4.941, 10.176 + 0.181 * n, 6.185],
        [x * 0.63 - 1.046, 10.194 + 0.21 * n, 5.261 + 0.072 * n],
        [x, 9.646, 4.784],
        [x, 8.68, 4.436],
        [x, 9.134, 3.573],
        [x, 8.726, 2.775],
      ],
      0.056,
      54,
      10,
    )
  }
}
