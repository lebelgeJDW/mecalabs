import { M, group, disc, box, bolt, ring, cylinder } from '../core/metal.js'
import { alloy, lightAlloy, nylon, polymer, hose, band } from '../core/hardware.js'
import { cycle, centerX, sign, world, stagger } from './catalog.js'
import { top } from './dimensions.js'
import { banks } from './fixed.js'
import { cold, axis, offset } from './routing.js'
const sides = [-1, 1]
export function lid(g) {
  banks(g, (b, s) => {
    box(b, polymer, 0, top + 2.06, 0, 10.98, 1.23, 3.91, 0.307)
    box(b, M.iron, 0, top + 1.6, 0, 11.04, 0.14, 4.09, 0.051)
    for (const d of sides) {
      box(b, nylon, 0, top + 2.46, 1.28 * d, 10.83, 0.696, 1.279, 0.27)
      for (let j = 0; j < 5; j++) {
        const x = (j - 2) * cycle.pitch
        disc(b, alloy, x, top + 2.708, 1.361 * d, 0.196, 0.275)
        bolt(b, x, top + 2.886, 1.361 * d, 0.111, 'y')
        for (const z of [0.99, 1.69]) box(b, M.deep, x, top + 2.686, z * d, 0.071, 0.213, 0.325, 0.025)
      }
    }
  })
}
export function coil(g) {
  const y = top + 2.68
  disc(g, M.rubber, 0, y - 0.478, 0, 0.233, 1.081)
  ring(g, nylon, 0, y - 0.116, 0, 0.356, 0.226, 0.223)
  box(g, M.iron, 0, y + 0.142, 0, 0.649, 0.461, 0.68, 0.131)
  box(g, M.rubber, -0.479, y + 0.148, 0, 0.44, 0.276, 0.416, 0.076)
  box(g, M.red, -0.521, y + 0.294, 0, 0.133, 0.066, 0.307, 0.021)
}
export function rail(g) {
  banks(g, (b, s) => {
    const z = 0.528 * s
    cylinder(b, M.rim, 0, top + 3.11, z, 0.163, 10.15, 'x')
    for (let i = 0; i < 4; i++) {
      const x = (1.5 - i) * cycle.pitch + 0.409
      cylinder(b, M.bronze, x, top + 3.063, 0.427 * s, 0.126, 0.41, 'z')
      for (const q of [-1, 1]) ring(b, M.steel, x + q * 0.244, top + 3.11, z, 0.213, 0.133, 0.132, 'x')
    }
    for (const q of [-1, 1]) disc(b, M.bronze, q * 5.06, top + 3.11, z, 0.22, 0.21, 'x', 0.02, 6)
  })
}
export function intake(g) {
  for (const s of sides) {
    const f = group(g, s * stagger, 3.52, s * 8.01)
    box(f, M.iron, 0, 0, 0, 10.46, 2.13, 1.736, 0.65)
    box(f, nylon, 0, -0.413, 0, 10.531, 0.173, 1.703, 0.063)
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * cycle.pitch
      for (const d of sides) {
        box(f, M.iron, x + 0.93 * d, 0, 0.15 * s, 0.163, 2.194, 1.732, 0.077)
        bolt(f, x + 0.93 * d, 0.233, 1.062 * s, 0.122, 'z')
      }
      for (let j = -2; j <= 2; j++)
        box(f, M.enamel, x, 0.48 + j * 0.121, 0.82 * s, 1.551, 0.063, 0.17, 0.022)
    }
    for (const d of sides) {
      disc(f, M.dark, 5.199 * d, 0, 0, 0.759, 0.19, 'x')
      ring(f, M.iron, 5.311 * d, 0, 0, 0.63, 0.521, 0.086, 'x')
    }
  }
  for (let n = 1; n <= 8; n++) {
    const s = sign(n),
      x = centerX(n)
    const points = [
      world(n, x, top + 0.78, 1.98 * s),
      world(n, x, top + 0.78, 2.45 * s),
      [x, 2.95, s * 7.04],
      [x, 3.33, s * 7.61],
    ]
    hose(g, points, 0.548, 0, nylon)
  }
}
export function throttle(g) {
  for (const s of sides) {
    const f = group(g, -1.59, 5.61, 8.52 * s)
    ring(f, alloy, 0, 0, 0, 0.818, 0.611, 1.267)
    cylinder(f, M.bronze, 0, 0, 0, 0.594, 0.062).rotation.x = 0.59
    for (const d of sides) ring(f, M.rim, 0, d * 0.579, 0, 0.887, 0.614, 0.107)
    cylinder(f, M.steel, 0, 0, 0, 0.088, 1.942, 'x')
    box(f, polymer, -1.12, -0.11, 0, 0.72, 0.926, 1.478, 0.197)
    const line = hose(
      f,
      [
        [0, -0.625, 0],
        [0, -1.051, 0],
        [0, -1.53, -s * 0.348],
      ],
      0.682,
    )
    band(f, line, 0.17, 0.697)
  }
}
export function cooler(g) {
  for (const s of sides) {
    const f = group(g, 2.17, 6.12, 8.52 * s)
    box(f, alloy, 0, 0, 0, 3.79, 1.827, 1.643, 0.121)
    for (const d of sides) {
      box(f, M.plate, d * 1.831, 0, 0, 0.598, 1.929, 1.784, 0.19)
      box(f, M.rim, d * 1.53, 0, 0, 0.153, 2.026, 1.867, 0.055)
      for (const k of sides) bolt(f, d * 1.781, 0.701 * k, 0.921 * s, 0.109, 'z')
      for (let i = -6; i <= 6; i++) box(f, lightAlloy, 0, i * 0.133, d * 0.851, 3.091, 0.066, 0.103, 0.015)
    }
    for (let i = -6; i <= 6; i++) box(f, alloy, i * 0.22, 0.917, 0, 0.118, 0.089, 1.471, 0.019)
    box(f, M.plate, 0, 0, 0.922 * s, 0.27, 1.856, 0.085, 0.017)
  }
}
export function pumps(g) {
  banks(g, (b, s) => {
    const x = -4.89,
      y = top + 3.26,
      z = 1.09 * s
    disc(b, alloy, x, y - 0.22, z, 0.42, 0.89)
    for (const dy of [-0.54, 0.18]) ring(b, M.steel, x, y + dy, z, 0.455, 0.379, 0.102)
    disc(b, M.iron, x, y + 0.31, z, 0.268, 0.227)
    box(b, nylon, x + 0.24, y + 0.31, z, 0.777, 0.219, 0.274, 0.035)
    const line = hose(
      b,
      [
        [x, y, z],
        [x - 0.58, y, z],
        [x - 0.66, y + 0.234, 0.487 * s],
        [x - 0.28, y + 0.193, 0.487 * s],
        [-5.01, top + 3.11, 0.528 * s],
      ],
      0.071,
      0,
      M.bright,
    )
    band(b, line, 0.15, 0.116)
  })
}
export function charge(g) {
  for (const s of sides) {
    const line = hose(
      g,
      [
        [cold, axis + 0.774, (offset + 1.169) * s],
        [1.61, 10.107, 3.54 * s],
        [3.86, 9.0, 4.14 * s],
        [5.49, 8.34, 4.84 * s],
        [5.94, 7.17, 6.65 * s],
        [5.56, 6.5, 8.35 * s],
        [4.12, 6.11, 8.52 * s],
      ],
      0.466,
      0,
      M.plate,
    )
    for (const v of [0.066, 0.403, 0.733, 0.955]) band(g, line, v, 0.484, 0.194)
    const out = hose(
      g,
      [
        [0.131, 6.12, 8.52 * s],
        [-0.83, 6.63, 8.52 * s],
        [-1.42, 6.51, 8.52 * s],
        [-1.59, 6.12, 8.52 * s],
      ],
      0.586,
    )
    for (const v of [0.091, 0.884]) band(g, out, v, 0.603, 0.16)
  }
}
export function airDuct(g) {
  for (const s of sides) {
    const filt = group(g, -0.73, 9.43, 6.78 * s)
    filt.rotation.x = -s * 0.18
    box(filt, nylon, 0, 0, 0, 8.68, 1.72, 3.58, 0.432)
    box(filt, M.rubber, 0, 0.173, 0, 8.79, 0.163, 3.67, 0.074)
    box(filt, polymer, 0, 0.658, 0, 8.63, 0.994, 3.54, 0.38)
    for (const d of sides) {
      for (let j = -1; j < 2; j++) {
        const x = 3.378 * j
        box(filt, M.plate, x, 0.21, 1.817 * d, 0.247, 0.552, 0.119, 0.052)
        bolt(filt, x, 0.524, 1.756 * d, 0.099, 'y')
      }
    }
    for (let i = 0; i < 11; i++) {
      const x = -3.24 + i * 0.636
      box(filt, M.iron, x, 1.128, 0, 0.125, 0.186, 2.54, 0.053).rotation.y = -s * 0.153
    }
    const inlet = hose(
      g,
      [
        [3.41, 9.35, 6.76 * s],
        [4.48, 9.45, 6.76 * s],
        [5.88, 9.34, 7.13 * s],
        [7.24, 9.15, 7.31 * s],
      ],
      0.918,
      14,
    )
    for (const v of [0.07, 0.88]) band(g, inlet, v, 1.042, 0.174)
    box(g, nylon, 7.31, 9.15, 7.31 * s, 0.796, 1.938, 2.662, 0.327)
    box(g, M.shadow, 7.722, 9.15, 7.31 * s, 0.109, 1.531, 2.338, 0.044)
    for (const k of [-1, 1]) box(g, polymer, 7.79, 9.15, 7.31 * s + 0.442 * k, 0.095, 1.597, 0.098, 0.029)
    const duct = hose(
      g,
      [
        [1.98, axis, s * offset],
        [3.62, axis, s * offset],
        [4.76, 9.16, 2.21 * s],
        [5.05, 9.93, 3.43 * s],
        [4.02, 10.07, 4.91 * s],
        [2.24, 9.75, 5.25 * s],
      ],
      0.712,
      0,
      nylon,
    )
    for (const v of [0.033, 0.177, 0.687, 0.895]) band(g, duct, v, 0.742, 0.143)
  }
}
