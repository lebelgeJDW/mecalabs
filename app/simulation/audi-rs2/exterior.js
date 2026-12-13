import { M, PI, TAU, group, disc, box, cylinder, ring, bolt, path } from '../core/metal.js'
import { alloy, lightAlloy, profile, hose, band, behind } from '../core/hardware.js'
import { lettering } from '../core/lettering.js'
import { rotor } from '../audi-quattro/turbo.js'
import { water, moving } from './dimensions.js'
import { centerX } from './catalog.js'

export { wheels, accessory, belt, rearPlate, oilFilter } from '../audi-quattro/exterior.js'
export { turbo, compressor, wastegate } from '../audi-quattro/turbo.js'
export { exhaust, pipe, cat, charge, cooler, airDuct } from './turbo.js'
export const rotors = { water, rotor }
const cylinders = Array.from({ length: 5 }, (_, i) => centerX(i + 1))
function inscription(g, x, y, z, text, w, h, font = 'bold 188px Arial') {
  const mark = group(g, x, y, z)
  mark.rotation.x = -PI / 2
  mark.rotation.z = PI
  const mesh = lettering(mark, text, w, h, font)
  if (mesh) mesh.material.color.setHex(0x2d3034)
}
export function intake(g) {
  // Cast aluminium chamber with a rounded underside and a machined upper pad.
  const contour = [
    [8.25, -3.35],
    [8.06, -3.95],
    [8.23, -4.87],
    [8.71, -5.27],
    [9.53, -5.25],
    [9.9, -4.99],
    [10.038, -4.77],
    [10.038, -3.49],
    [9.69, -3.19],
    [8.72, -3.17],
  ]
  profile(g, alloy, contour, -6.14, 4.92, 0.1)
  box(g, lightAlloy, -0.69, 10.122, -4.11, 10.42, 0.161, 1.467, 0.075)
  for (const z of [-3.43, -4.79]) box(g, M.rim, -0.67, 10.224, z, 10.09, 0.088, 0.106, 0.039)
  inscription(g, 2.23, 10.214, -4.11, 'powered by', 2.93, 0.728, 'italic bold 170px Arial')
  inscription(g, -2.104, 10.214, -4.11, 'P O R S C H E', 5.184, 0.836, '900 200px Arial')
  for (const x of [-5.607, 4.141]) bolt(g, x, 10.23, -4.13, 0.114, 'y', M.steel)
  for (const x of [-5.89, 4.54]) profile(g, lightAlloy, contour, x - 0.089, x + 0.089, 0.136)
  for (const x of [-4.25, -2.61, 0.12, 2.84]) {
    box(g, lightAlloy, x, 8.739, -5.198, 0.161, 1.311, 0.313, 0.048)
    disc(g, M.rim, x, 9.43, -5.267, 0.192, 0.265, 'z')
    behind(g, x, 9.428, -5.429, 0.088, M.steel)
  }
  for (const y of [8.665, 8.95, 9.246]) box(g, M.rim, -0.613, y, -5.29, 10.879, 0.076, 0.134, 0.037)
  const vent = hose(
    g,
    [
      [-5.65, 8.51, -4.61],
      [-6.94, 8.57, -4.59],
      [-7.201, 7.92, -3.92],
      [-6.78, 7.48, -1.84],
    ],
    0.177,
  )
  band(g, vent, 0.27, 0.177, 0.088)
}
export function runners(g) {
  for (const x of cylinders) {
    path(
      g,
      alloy,
      [
        [x, 7.16, -1.947],
        [x, 7.119, -2.85],
        [x * 0.957, 6.93, -3.955],
        [x * 0.91 - 0.12, 7.318, -4.678],
        [x * 0.885 - 0.449, 8.17, -4.312],
      ],
      0.563,
      36,
      26,
    )
    box(g, M.rim, x, 7.17, -2.133, 1.836, 1.075, 0.382, 0.18)
    ring(g, lightAlloy, x, 7.141, -2.455, 0.624, 0.437, 0.151, 'z')
    for (const s of [-1, 1]) bolt(g, x + s * 0.779, 7.58, -2.303, 0.083, 'z', M.steel)
    box(g, lightAlloy, x * 0.905 - 0.14, 7.96, -4.979, 0.191, 1.028, 0.544, 0.09)
  }
  for (const x of [-3.94, 1.31, 3.933]) {
    box(g, M.rim, x, 6.47, -2.94, 0.298, 0.714, 1.978, 0.082)
    bolt(g, x, 6.832, -3.695, 0.149, 'y', M.steel)
  }
}
export function throttle(g) {
  for (const [x, r, w] of [
    [4.968, 0.991, 0.212],
    [5.631, 0.874, 1.282],
    [6.244, 0.782, 0.34],
    [6.489, 0.811, 0.154],
  ])
    ring(g, lightAlloy, x, 9.163, -4.12, r, 0.625, w, 'x')
  cylinder(g, M.bronze, 5.712, 9.163, -4.12, 0.62, 0.074, 'x').rotation.z = 0.922
  cylinder(g, M.steel, 5.712, 9.163, -4.12, 0.092, 2.412, 'z')
  disc(g, M.plate, 5.712, 9.163, -5.246, 0.56, 0.165, 'z')
  behind(g, 5.712, 9.163, -5.343, 0.157, M.bronze)
  path(
    g,
    M.dark,
    [
      [5.71, 9.52, -5.29],
      [4.89, 9.86, -5.33],
      [1.39, 9.77, -5.55],
      [-3.83, 9.71, -5.46],
      [-6.62, 8.71, -4.58],
    ],
    0.039,
  )
}
export function rail(g) {
  disc(g, M.bright, 0, 8.515, -2.568, 0.201, 12.37, 'x')
  for (const x of cylinders) {
    disc(g, M.rim, x, 8.425, -2.56, 0.225, 0.213)
    box(g, M.enamel, x, 8.112, -2.57, 0.412, 0.322, 0.371, 0.073)
    path(
      g,
      M.rubber,
      [
        [x, 8.084, -2.637],
        [x + 0.306, 8.234, -2.848],
        [x + 0.39, 8.49, -2.901],
      ],
      0.053,
    )
  }
  path(
    g,
    M.rubber,
    [
      [5.845, 8.461, -2.91],
      [2, 8.421, -2.86],
      [-4.37, 8.49, -2.902],
      [-6.04, 8.417, -2.902],
      [-7.41, 7.7, -2.15],
    ],
    0.084,
  )
  disc(g, M.steel, -6.17, 8.46, -2.6, 0.416, 0.818)
  ring(g, M.rim, -6.17, 8.532, -2.6, 0.467, 0.386, 0.092)
  box(g, alloy, -6.17, 8.16, -2.418, 0.829, 0.328, 0.714, 0.096)
}
export function coil(g) {
  disc(g, M.rubber, 0, 9.431, 0, 0.259, 1.038)
  box(g, M.dark, 0, 9.819, 0, 1.215, 0.658, 0.834, 0.135)
  box(g, M.plate, 0, 10.141, 0, 0.943, 0.064, 0.709, 0.024)
  box(g, M.rubber, 0, 9.847, 0.481, 0.884, 0.397, 0.389, 0.072)
}
export function harness(g) {
  for (const x of cylinders)
    path(
      g,
      M.rubber,
      [
        [x, 9.794, 0.49],
        [x + 0.183, 9.772, 0.763],
        [x + 0.528, 9.781, 0.756],
      ],
      0.092,
    )
  path(
    g,
    M.enamel,
    [
      [5.91, 9.792, 0.752],
      [2.872, 9.792, 0.752],
      [-5.449, 9.792, 0.752],
      [-7.517, 9.422, 0.622],
      [-7.406, 7.68, 1.015],
    ],
    0.14,
  )
  box(g, M.enamel, -7.41, 7.571, 1.01, 0.571, 0.591, 0.542, 0.076)
}
export function lid(g) {
  box(g, M.cast, 0, 8.488, -1.984, 13.949, 1.572, 0.283, 0.091)
  box(g, M.rim, 0, 7.836, -1.965, 14.137, 0.179, 0.419, 0.056)
  box(g, alloy, 0, 9.334, -1.197, 14.128, 1.014, 1.733, 0.194)
  box(g, M.cast, 0, 9.107, -0.546, 14.155, 0.392, 0.489, 0.071)
  for (let i = 0; i < 5; i++) box(g, lightAlloy, 0, 9.858, -1.171 - 0.17 * i, 13.817, 0.116, 0.082, 0.041)
  for (let j = 0; j <= 5; j++) {
    const x = ((j - 2.5) * 88) / 33.6
    box(g, lightAlloy, x, 8.536, -2.073, 0.176, 1.34, 0.235, 0.087)
    disc(g, M.rim, x, 9.492, -1.904, 0.202, 0.683)
    bolt(g, x, 9.852, -1.903, 0.113, 'y', M.steel)
  }
  box(g, M.cast, -7.018, 8.931, -1.13, 0.643, 1.92, 2.278, 0.14)
  for (const x of [-6.19, -3.96, -1.316, 1.316, 3.96, 6.19])
    box(g, alloy, x, 9.246, -0.15, 0.275, 0.468, 0.321, 0.046)
}
export function cover(g) {
  box(g, M.rim, -0.923, 10.189, 0, 11.971, 0.273, 1.989, 0.091)
  box(g, lightAlloy, -0.911, 10.342, 0, 11.673, 0.094, 1.841, 0.039)
  for (const z of [-0.833, 0.833]) box(g, M.bright, -0.98, 10.398, z, 11.145, 0.077, 0.084, 0.027)
  for (let i = 0; i < 4; i++) ring(g, M.plate, 2.359 - 0.548 * i, 10.426, 0, 0.369, 0.295, 0.059, 'y')
  inscription(g, -2.316, 10.41, 0, '20V turbo', 5.974, 1.217, 'italic bold 185px Arial')
  for (const x of [-6.44, 4.587])
    for (const z of [-0.545, 0.545]) bolt(g, x, 10.395, z, 0.117, 'y', M.steel)
}
export function oilCap(g) {
  disc(g, alloy, 5.982, 9.916, -0.017, 0.796, 0.712)
  disc(g, M.oil, 5.982, 10.382, -0.017, 0.726, 0.36)
  box(g, M.enamel, 5.982, 10.574, -0.017, 1.227, 0.197, 0.279, 0.08)
  for (let i = 0; i < 16; i++) {
    const grip = group(g, 5.982, 10.381, -0.017)
    grip.rotation.y = (i * TAU) / 16
    box(grip, M.rubber, 0, 0, 0.711, 0.157, 0.327, 0.105, 0.028)
  }
}
export function timingCover(g) {
  const y = moving.camY,
    z = moving.camZ
  disc(g, M.enamel, 7.535, y, z, 1.998, 0.824, 'x', 0.118)
  ring(g, M.dark, 7.959, y, z, 1.784, 1.702, 0.076, 'x')
  disc(g, M.enamel, 7.995, y, z, 0.722, 0.218, 'x')
  profile(
    g,
    M.enamel,
    [
      [y, z - 1.96],
      [y, z + 1.926],
      [5.943, 2.881],
      [1.49, 1.161],
      [-0.7, 0.98],
      [-1.126, -0.76],
      [4.518, -3.728],
      [5.293, -3.581],
    ],
    7.162,
    7.934,
    0.088,
  )
  for (const [a, b] of [
    [y + 1.222, z],
    [y - 0.948, z + 1.28],
    [y - 1.439, z - 1.062],
    [4.78, -2.52],
    [2.12, 0.747],
  ])
    bolt(g, 8.016, a, b, 0.141, 'x', M.rim)
}
