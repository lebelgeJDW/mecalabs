import { M, PI, TAU, group, disc, box, ring, bolt, cylinder, path } from '../core/metal.js'
import { alloy, lightAlloy, nickel, polymer, nylon, hose, band } from '../core/hardware.js'
import { lettering } from '../core/lettering.js'
import { sign, centerX } from './catalog.js'
import { moving, top, portZ } from './dimensions.js'

const sides = [-1, 1]
const silver = lightAlloy.clone()
silver.color.set(0xd0cec5)
const cable = M.red.clone()
cable.color.set(0xb3251b)
cable.metalness = 0.16
const intakeZ = 3.63
export function intake(g) {
  for (const s of sides) {
    const p = group(g, 2.38, 5.63, s * intakeZ)
    box(p, silver, 0, 0, 0, 11.31, 2.05, 3.38, 0.621)
    box(p, alloy, 0, -0.263, 0, 11.46, 0.157, 3.452, 0.077)
    box(p, M.plate, 0, -0.369, 0, 11.39, 0.063, 3.371, 0.027)
    box(p, silver, 0, 0.993, 0, 10.89, 0.19, 2.64, 0.086)
    for (let i = 0; i < 7; i++) {
      const dz = (i - 3) * 0.373
      if (Math.abs(i - 3) <= 1) {
        for (const d of sides) box(p, alloy, d * 4.454, 1.119, dz, 1.586, 0.141, 0.105, 0.051)
      } else box(p, alloy, 0, 1.119, dz, 10.55, 0.141, 0.105, 0.051)
    }
    const panel = group(p, 0, 1.095, 0)
    panel.rotation.x = -PI / 2
    if (s < 0) panel.rotation.z = PI
    box(panel, M.plate, 0, 0, 0, 6.85, 1.166, 0.093, 0.04)
    const logo = group(panel, 0, 0, 0.052)
    lettering(logo, 'F e r r a r i', 5.49, 0.993, 'bold italic 206px Georgia, serif')
    for (const d of sides) {
      for (let j = 0; j <= 5; j++) {
        const x = (j - 2.5) * 2.12
        disc(p, alloy, x, -0.194, d * 1.713, 0.169, 0.157)
        bolt(p, x, -0.095, d * 1.713, 0.093, 'y')
      }
      bolt(panel, d * 3.18, 0, 0.061, 0.103)
      for (let i = 0; i < 4; i++)
        box(p, silver, 5.601 * d, 0.056, (i - 1.5) * 0.341, 0.164, 1.122, 0.118, 0.058)
    }
  }
}
export function runners(g) {
  for (let n = 1; n <= 12; n++) {
    const s = sign(n),
      x = centerX(n),
      feed = 2.38 + x * 0.689
    const line = hose(
      g,
      [
        [x, 1.99, s * portZ],
        [x, 2.83, s * portZ],
        [x * 0.78 + feed * 0.22, 3.51, s * (portZ - 0.21)],
        [(x + feed) / 2, 4.013, s * 5.87],
        [feed, 4.419, s * 4.743],
        [feed, 5.05, s * 4.179],
      ],
      0.452,
      0,
      silver,
    )
    for (const at of [0.09, 0.18, 0.8]) band(g, line, at, 0.49, 0.137)
    box(g, alloy, x, 2.101, s * portZ, 1.743, 0.222, 1.151, 0.093)
    for (const d of sides) bolt(g, x + d * 0.718, 2.223, s * portZ, 0.115, 'y')
  }
}
export function throttle(g) {
  for (const s of sides) {
    const b = group(g, -3.783, 5.64, s * intakeZ)
    box(b, alloy, 0.539, 0, 0, 0.209, 1.91, 1.974, 0.095)
    ring(b, silver, 0, 0, 0, 0.847, 0.71, 1.381, 'x')
    ring(b, M.rim, -0.544, 0, 0, 0.931, 0.724, 0.166, 'x')
    disc(b, M.bronze, -0.09, 0, 0, 0.695, 0.073, 'x').rotation.y = 0.43
    cylinder(b, M.steel, -0.09, 0, 0, 0.074, 2.15, 'y', 16)
    box(b, M.plate, -0.168, 1.073, 0, 0.724, 0.096, 0.297, 0.044)
    bolt(b, -0.092, 1.125, 0, 0.122, 'y')
    for (const y of [-0.732, 0.732])
      for (const z of [-0.732, 0.732]) bolt(b, 0.426, y, z, 0.104, 'x').rotation.z = PI / 2
  }
  cylinder(g, M.steel, -4.032, 5.67, 0, 0.068, 5.94, 'z')
}
export function cover(g) {
  box(g, nylon, -7.43, 6.186, 0, 5.61, 1.86, 4.71, 0.273)
  box(g, M.rubber, -7.43, 6.253, 0, 5.81, 0.167, 4.893, 0.082)
  box(g, polymer, -7.43, 7.127, 0, 5.26, 0.207, 4.38, 0.09)
  for (let i = 0; i < 10; i++) box(g, M.dark, -7.43, 7.239, (i - 4.5) * 0.42, 4.94, 0.096, 0.125, 0.041)
  for (const s of sides) {
    for (const x of [-9.34, -5.27]) {
      box(g, M.steel, x, 6.383, s * 2.445, 0.418, 0.873, 0.099, 0.041)
      box(g, M.rim, x, 6.67, s * 2.509, 0.445, 0.143, 0.097, 0.023)
    }
    disc(g, polymer, -8.316, 5.855, s * 2.58, 0.627, 1.064, 'z')
  }
}
export function airDuct(g) {
  for (const s of sides) {
    const line = hose(
      g,
      [
        [-4.3, 5.64, s * intakeZ],
        [-5.09, 5.64, s * intakeZ],
        [-5.89, 5.332, s * 3.689],
        [-6.104, 4.256, s * 3.751],
      ],
      0.701,
      7,
    )
    for (const at of [0.055, 0.939]) band(g, line, at, 0.823, 0.14)
    const inlet = hose(
      g,
      [
        [-8.31, 5.854, 2.92 * s],
        [-8.318, 5.788, 3.67 * s],
        [-8.04, 5.114, 4.276 * s],
        [-8.04, 4.11, 4.276 * s],
      ],
      0.584,
      5,
    )
    for (const at of [0.12, 0.934]) band(g, inlet, at, 0.675, 0.14)
  }
}
function supply(i, s) {
  const a = (TAU * (i + 0.5)) / 6
  return [-7.041 + Math.cos(a) * 0.677, 4.601, s * (4.887 + Math.sin(a) * 0.654)]
}
export function metering(g) {
  for (const s of sides) {
    box(g, alloy, -7.08, 3.64, s * 4.023, 3.627, 1.039, 2.784, 0.341)
    disc(g, M.iron, -7.041, 4.117, s * 4.887, 0.931, 0.526)
    disc(g, M.steel, -7.041, 4.369, s * 4.887, 0.536, 0.154)
    bolt(g, -7.041, 4.449, 4.887 * s, 0.183, 'y')
    for (let i = 0; i < 6; i++) {
      const [x, y, z] = supply(i, s)
      cylinder(g, M.bronze, x, y - 0.113, z, 0.15, 0.267, 'y', 6)
    }
  }
}
export function rail(g) {
  for (let n = 1; n <= 12; n++) {
    const s = sign(n),
      i = (n - 1) % 6,
      x = centerX(n)
    const src = supply(i, s)
    const z = 5.52 + (5 - i) * 0.119
    const feed = [x, 2.36 + 1.079 * Math.sin(2.41), s * (portZ - 0.31 + 1.079 * Math.cos(2.41))]
    const line = hose(
      g,
      [
        src,
        [src[0], 4.975, src[2]],
        [-5.97 + i * 0.128, 4.443, z * s],
        [-3.38 + x * 0.49, 3.472, z * s],
        [x, 3.233, s * 5.867],
        feed,
      ],
      0.046,
      0,
      nickel,
    )
    band(g, line, 0.984, 0.082, 0.137)
    cylinder(g, M.bronze, ...feed, 0.116, 0.14, 'y', 6)
  }
}
export function coil(g) {
  disc(g, M.rubber, 0, top + 2.826, 0, 0.292, 1.04)
  disc(g, M.iron, 0, top + 2.53, 0, 0.373, 0.18)
  disc(g, cable, 0, top + 3.249, 0, 0.308, 0.41)
  for (const i of [2.774, 2.86, 2.946]) ring(g, M.shadow, 0, top + i, 0, 0.32, 0.26, 0.046)
}
function outlet(i, s) {
  return [
    -9.703,
    moving.camZ + 0.579 * Math.cos((i * TAU) / 6),
    s * (moving.camY + 0.579 * Math.sin((i * TAU) / 6)),
  ]
}
export function distributors(g) {
  for (const s of sides) {
    disc(g, alloy, -8.622, moving.camZ, moving.camY * s, 0.937, 0.979, 'x')
    disc(g, M.gasket, -9.173, moving.camZ, moving.camY * s, 0.918, 0.588, 'x')
    ring(g, M.iron, -9.418, moving.camZ, moving.camY * s, 0.925, 0.857, 0.082, 'x')
    for (let i = 0; i < 6; i++) {
      const [x, y, z] = outlet(i, s)
      disc(g, nylon, x + 0.081, y, z, 0.164, 0.434, 'x')
    }
  }
}
export function harness(g) {
  for (let n = 1; n <= 12; n++) {
    const s = sign(n),
      i = (n - 1) % 6,
      x = centerX(n)
    const start = outlet(i, s),
      z = top + 3.426
    const lane = 0.862 - i * 0.139
    path(
      g,
      cable,
      [
        start,
        [-10.28, start[1], start[2]],
        [-9.476, lane, s * (z + 0.393)],
        [-6.992, lane, s * (z + 0.518)],
        [(x - 7.03) / 2, lane, s * (z + 0.457)],
        [x - 0.659, lane, s * (z + 0.484)],
        [x, 0.163, s * (z + 0.283)],
        [x, 0, z * s],
      ],
      0.061,
      46,
      9,
    )
  }
  for (const s of sides)
    for (const x of [-5.69, -2.81, 0.07, 2.73])
      box(g, nylon, x, 0.52, s * (top + 3.879), 0.17, 0.995, 0.184, 0.052)
}
