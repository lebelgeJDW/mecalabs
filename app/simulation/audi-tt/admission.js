import { MeshStandardMaterial } from 'three'
import { M, PI, TAU, group, disc, box, ring, bolt, path } from '../core/metal.js'
import { profile, nylon, polymer, lightAlloy, alloy, hose, band } from '../core/hardware.js'
import { lettering } from '../core/lettering.js'
import { centerX } from './catalog.js'

const red = new MeshStandardMaterial({ color: 0xb6111c, metalness: 0.35, roughness: 0.36 })
const railX = Array.from({ length: 5 }, (_, i) => centerX(i + 1))
export function cover(g) {
  // Two moulded levels separated by a silver fillet. The forward apron slopes over the MPI rail.
  const cap = group(g, -1.47, 10.43, 0)
  box(cap, polymer, 0, 0, 0, 11.44, 0.68, 4.77, 0.31)
  box(cap, nylon, 0, 0.33, 0.15, 10.92, 0.17, 3.98, 0.081)
  box(cap, M.rim, 0, 0.407, -1.68, 10.83, 0.061, 0.099, 0.026)
  for (let i = 0; i < 6; i++)
    box(cap, polymer, -0.34, 0.418, 0.37 + i * 0.272, 9.73 - i * 0.37, 0.12, 0.126, 0.05)
  const badge = group(cap, 1.31, 0.445, -0.595)
  badge.rotation.x = -PI / 2
  badge.rotation.z = PI
  for (let i = 0; i < 4; i++) ring(badge, M.bright, -1.356 + i * 0.904, 0, 0, 0.553, 0.459, 0.091, 'z')
  const rs = group(badge, 4.021)
  const square = box(rs, red, -0.62, 0, 0.004, 0.538, 0.686, 0.101, 0.042)
  square.rotation.z = -0.233
  const word = group(rs, 0.338, 0, 0.082)
  lettering(word, 'RS', 2.84, 1.014, 'italic 900 196px Arial')
  const area = group(g, 5.55, 10.33, 0.81)
  box(area, polymer, 0, 0, 0, 2.78, 0.57, 3.27, 0.25)
  for (let i = 0; i < 4; i++) box(area, nylon, -0.73 + 0.493 * i, 0.286, 0.12, 0.22, 0.11, 2.22, 0.066)
  const strip = group(g, 0, 9.32, -3.285)
  strip.rotation.x = -0.612
  box(strip, nylon, 0, -0.246, 0, 13.4, 0.51, 3.84, 0.249)
  for (const x of railX) {
    const runner = group(strip, x, 0, -0.08)
    box(runner, polymer, 0, 0.02, 0, 2.29, 0.21, 3.47, 0.105)
    box(runner, red, 0, 0.086, 0.11, 1.97, 0.25, 3.23, 0.122)
    box(runner, red, 0, 0.147, 0.13, 1.68, 0.189, 2.91, 0.094)
  }
  const lip = group(strip, -0.2, 0.085, -1.945)
  box(lip, polymer, 0, 0, 0, 13.22, 0.35, 0.881, 0.148)
  box(lip, M.steel, 0, 0.171, 0.35, 12.97, 0.028, 0.064, 0.012)
  const tfsi = group(lip, -2.61, 0.189, -0.004)
  tfsi.rotation.x = -PI / 2
  tfsi.rotation.z = PI
  lettering(tfsi, 'TFSI', 3.04, 0.68, 'bold 184px Arial')
}
export function intake(g) {
  const manifold = [
    [5.34, -5.1],
    [5.16, -4.42],
    [5.48, -3.78],
    [6.06, -3.42],
    [6.88, -3.65],
    [7.09, -4.21],
    [6.92, -4.93],
    [6.53, -5.34],
    [5.71, -5.39],
  ]
  profile(g, alloy, manifold, -5.31, 6.212, 0.055)
  // Port-deactivation shaft and its actuator along the forward face of the manifold.
  disc(g, M.steel, 0.28, 5.742, -5.511, 0.089, 11.44, 'x')
  disc(g, nylon, 5.99, 5.98, -4.95, 0.499, 0.876, 'x')
  ring(g, polymer, 6.42, 5.98, -4.95, 0.535, 0.382, 0.145, 'x')
  bolt(g, 6.487, 5.98, -4.95, 0.152, 'x')
  for (const x of [-4.78, -0.717, 3.532]) {
    box(g, alloy, x, 5.918, -5.378, 0.441, 0.817, 0.317, 0.061)
    const tab = group(g, x, 6.152, -5.573)
    tab.rotation.y = PI
    bolt(tab, 0, 0, 0, 0.136, 'z', M.steel)
  }
  for (const x of railX) {
    box(g, lightAlloy, x * 0.89, 5.244, -4.582, 0.294, 0.307, 0.727, 0.092)
    disc(g, nylon, x * 0.89, 5.74, -5.485, 0.143, 0.363, 'x')
    path(
      g,
      lightAlloy,
      [
        [0.878 * x, 6.42, -4.53],
        [0.97 * x, 6.96, -4.29],
        [x, 7.37, -3.56],
        [x, 7.31, -2.87],
        [x, 7.186, -1.92],
      ],
      0.602,
      32,
    )
    box(g, alloy, x, 7.22, -2.19, 1.89, 1.152, 0.43, 0.207)
    for (const d of [-1, 1]) bolt(g, x + d * 0.749, 7.64, -2.431, 0.105, 'z')
    profile(g, lightAlloy, manifold, x * 0.89 - 0.065, x * 0.89 + 0.065, 0.094)
  }
  for (let i = 0; i < 4; i++) box(g, lightAlloy, 0.41, 5.66 + i * 0.172, -5.37, 10.82, 0.07, 0.111, 0.032)
}
export function throttle(g) {
  disc(g, lightAlloy, -5.47, 6.09, -4.38, 0.959, 1.35, 'x')
  for (const x of [-6.137, -4.856]) ring(g, M.rim, x, 6.09, -4.38, 1.039, 0.818, 0.154, 'x')
  box(g, nylon, -5.622, 6.88, -5.32, 1.514, 1.172, 0.994, 0.199)
  disc(g, M.enamel, -5.63, 6.79, -5.81, 0.477, 0.161, 'z')
  for (const d of [-1, 1]) bolt(g, -5.63 + d * 0.535, 7.28, -5.85, 0.074, 'z')
}
export function airDuct(g) {
  const t = hose(
    g,
    [
      [-5.96, 6.09, -4.38],
      [-6.98, 5.91, -4.4],
      [-7.39, 5.29, -4.57],
      [-7.39, 3.86, -4.64],
      [-6.67, 2.86, -4.92],
      [-5.36, 2.26, -5.66],
      [-4.75, 2.24, -6.99],
    ],
    0.784,
  )
  for (const u of [0.064, 0.411, 0.557, 0.95]) band(g, t, u, 0.794, 0.161)
  ring(g, nylon, -4.75, 2.24, -7.12, 0.844, 0.672, 0.494, 'z')
}
export function mpi(g) {
  disc(g, nylon, 0, 8.209, -3.285, 0.188, 11.42, 'x')
  for (const x of railX) {
    const b = group(g, x, 7.573, -3.092)
    b.rotation.x = -0.286
    disc(b, M.plate, 0, 0.217, 0, 0.155, 0.827)
    disc(b, polymer, 0, 0.48, 0, 0.206, 0.418)
    box(b, M.enamel, 0, 0.347, -0.271, 0.418, 0.322, 0.426, 0.053)
    disc(b, M.red, 0, 0.168, 0, 0.168, 0.088)
  }
}
export function rail(g) {
  disc(g, M.bright, -0.282, 7.682, -2.592, 0.187, 11.999, 'x')
  for (const x of railX) disc(g, M.steel, x, 7.676, -2.534, 0.235, 0.381, 'z')
  path(
    g,
    M.bright,
    [
      [-6.14, 7.68, -2.59],
      [-7.12, 7.56, -2.66],
      [-7.71, 6.32, -2.82],
      [-8.23, 5.83, -2.171],
      [-8.23, 5.41, -1.34],
    ],
    0.082,
  )
}
export function pumps(g) {
  disc(g, M.steel, -8.19, 4.619, -1.06, 0.53, 1.61, 'z')
  disc(g, lightAlloy, -8.19, 4.619, -1.83, 0.767, 0.349, 'z')
  disc(g, polymer, -8.19, 4.619, -2.31, 0.494, 0.77, 'z')
  box(g, polymer, -8.71, 4.619, -2.312, 0.741, 0.43, 0.473, 0.123)
  for (let i = 0; i < 4; i++) {
    const h = group(g, -8.19, 4.619, -2.052)
    h.rotation.z = (TAU * (i + 0.5)) / 4
    bolt(h, 0, 0.634, 0, 0.108, 'z')
  }
  disc(g, M.steel, -8.19, 5.297, -1.232, 0.244, 0.674)
}
