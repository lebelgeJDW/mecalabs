import * as T from 'three'
import { M, PI, TAU, box, cylinder, group, disc, bolt, ring, path, extrusion } from '../core/metal.js'
import { nylon, polymer, alloy, lightAlloy, hose, band } from '../core/hardware.js'
import { lettering } from '../core/lettering.js'
import { centerX } from './catalog.js'

const stripes = [0x42c8fa, 0x3549bd, 0xec2141].map(
  (color) => new T.MeshStandardMaterial({ color, roughness: 0.36 }),
)
const silver = new T.MeshStandardMaterial({ color: 0xe6e9ed, metalness: 0.45, roughness: 0.33 })
function panel(g, material, points, y, depth, bevel = 0.045) {
  const outline = new T.Shape(points.map(([x, z]) => new T.Vector2(x, -z)))
  outline.closePath()
  const p = extrusion(g, material, outline, depth, 0, 0, 0, bevel)
  p.rotation.x = -PI / 2
  p.position.set(0, y, 0)
}
export function cover(g) {
  const outline = [
    [-9, -3.3],
    [-7.6, -4.2],
    [6.68, -4.2],
    [8.93, -2.14],
    [8.93, 2.1],
    [7.38, 3.8],
    [-7.48, 3.8],
    [-9, 2.48],
  ]
  panel(g, nylon, outline, 10.43, 0.67, 0.136)
  panel(g, polymer, outline, 11.06, 0.17, 0.062)
  for (const side of [-1, 1]) {
    const a = group(g)
    if (side < 0) a.rotation.y = PI
    panel(
      a,
      M.enamel,
      [
        [-7.25, 0.84],
        [7.28, 0.84],
        [7.7, 2.32],
        [6.7, 3.33],
        [-6.74, 3.33],
        [-7.68, 2.51],
      ],
      11.24,
      0.099,
    )
    for (let i = 0; i < 6; i++) {
      const x = -6.1 + i * 2.35
      if (side < 0 && !i) continue
      const x1 = x + 0.78 * side
      panel(
        a,
        nylon,
        [
          [x - 0.45, 3.2],
          [x + 0.22, 3.2],
          [x + 0.22, 2.15],
          [x1 + 0.22, 1],
          [x1 - 0.45, 1],
          [x - 0.45, 2.15],
        ],
        11.357,
        0.096,
        0.03,
      )
      path(
        a,
        silver,
        [
          [x, 11.48, 3.1],
          [x, 11.48, 2.27],
          [x + 0.06 * side, 11.48, 2.09],
          [x1, 11.48, 1.08],
        ],
        0.054,
      )
    }
    for (const x of [-7.95, 7.95]) {
      disc(a, nylon, x, 11.28, 1.8, 0.292, 0.096)
      bolt(a, x, 11.335, 1.8, 0.151, 'y', M.steel)
    }
  }
  const mark = group(g, 0, 11.344, 0)
  mark.rotation.y = PI
  box(mark, nylon, 0, 0, 0, 17.41, 0.295, 1.63, 0.127)
  for (let i = 0; i < 5; i++) box(mark, silver, 3.02, 0.16, (i - 2) * 0.238, 10.33, 0.042, 0.102, 0.017)
  stripes.forEach((m, i) => {
    box(mark, m, -7.85 + i * 0.354, 0.171, 0, 0.329, 0.045, 1.05).rotation.y = -0.358
  })
  const badge = lettering(mark, 'M POWER', 4.04, 1.07, 'italic 900 182px Arial, sans-serif')
  if (badge) {
    badge.position.set(-4.52, 0.184, 0)
    badge.rotation.x = -PI / 2
  }
}
export function oilCap(g) {
  const a = group(g, 5.9, 11.47, -2.12)
  disc(a, M.dark, 0, -0.071, 0, 0.947, 0.27)
  ring(a, M.rim, 0, 0.046, 0, 0.87, 0.789, 0.05)
  disc(a, polymer, 0, 0.17, 0, 0.795, 0.32)
  box(a, nylon, 0, 0.437, 0, 1.43, 0.21, 0.34, 0.087)
  for (let i = 0; i < 20; i++) {
    const t = group(a)
    t.rotation.y = (i * TAU) / 20
    box(t, nylon, 0.773, 0.18, 0, 0.062, 0.28, 0.086, 0.016)
  }
}
export function intake(g) {
  for (let n = 1; n <= 6; n++) {
    const x = centerX(n)
    box(g, alloy, x, 7.63, -2.05, 2.39, 1.17, 0.23, 0.084)
    hose(
      g,
      [
        [x, 7.66, -2.14],
        [x, 7.67, -2.85],
        [x, 7.58, -3.43],
        [x, 7.21, -4.3],
      ],
      0.562,
      0,
      polymer,
    )
    for (const d of [-1, 1]) bolt(g, x + d * 0.9, 8.06, -2.22, 0.128, 'y')
    box(g, nylon, x, 7.67, -4.33, 2.58, 2.95, 2.08, 0.46)
  }
  for (const y of [6.34, 8.89]) box(g, polymer, 0, y, -4.45, 17.11, 0.335, 2.79, 0.084)
  box(g, polymer, -0.15, 7.77, -5.27, 16.91, 3.47, 1.32, 0.32)
  for (let i = 0; i < 7; i++) {
    const x = (i - 3) * 2.78
    box(g, nylon, x, 7.72, -5.95, 0.238, 3.34, 0.5, 0.089)
    for (const y of [6.27, 9.21]) bolt(g, x, y, -6.21, 0.113, 'z')
  }
}
export function cooler(g) {
  box(g, alloy, -0.75, 7.77, -6.46, 14.53, 3.01, 1.55, 0.18)
  for (let i = 0; i < 15; i++) box(g, M.steel, -0.75, 6.52 + 0.176 * i, -7.24, 13.97, 0.077, 0.139, 0.028)
  for (let i = 0; i < 6; i++) box(g, lightAlloy, -7.6 + i * 2.753, 7.76, -7.31, 0.116, 2.928, 0.18, 0.04)
  for (const d of [-1, 1]) {
    box(g, nylon, -0.75, 7.77 + 1.54 * d, -6.42, 14.73, 0.258, 1.883, 0.118)
    const x = -0.75 + 7.25 * d
    box(g, polymer, x, 7.78, -6.49, 0.666, 3.25, 1.858, 0.26)
    for (const q of [-1, 1]) bolt(g, x, 7.77 + q * 1.11, -7.41, 0.137, 'z')
    const h = hose(
      g,
      [
        [x, 7.13, -7.3],
        [x, 7.08, -7.82],
        [x - 0.65 * d, 6.57, -7.95],
        [x - 0.87 * d, 5.35, -7.42],
        [x - 0.86 * d, 5.13, -5.84],
      ],
      0.223,
    )
    for (const u of [0.1, 0.91]) band(g, h, u, 0.24)
  }
}
export function throttle(g) {
  const a = group(g, 7.76, 7.82, -6.2)
  ring(a, lightAlloy, 0, 0, 0, 1.087, 0.798, 2.04, 'x', 0.078)
  for (const x of [-0.71, 0.78]) ring(a, M.rim, x, 0, 0, 1.27, 0.819, 0.179, 'x')
  const v = group(a)
  v.rotation.z = 0.51
  disc(v, M.bronze, 0, 0, 0, 0.8, 0.067, 'x')
  cylinder(a, M.steel, 0, 0, 0, 0.088, 2.28, 'z')
  box(a, polymer, 0, 0, -1.34, 1.584, 1.52, 0.793, 0.236)
}
export function rail(g) {
  disc(g, M.bright, 0.18, 10.324, 0.686, 0.155, 16.94, 'x')
  for (let n = 1; n <= 6; n++) {
    const x = centerX(n) + 0.357
    disc(g, alloy, x, 10.32, 0.687, 0.231, 0.493, 'x')
    cylinder(g, M.steel, x, 10.09, 0.634, 0.18, 0.42, 'y', 6)
  }
}
export function pumps(g) {
  for (const x of [-4.26, 1.43]) {
    const a = group(g, x, 9.52, 1.8)
    a.rotation.x = 0.58
    disc(a, alloy, 0, 0.18, 0, 0.651, 1.07)
    disc(a, M.steel, 0, 0.776, 0, 0.488, 0.87)
    cylinder(a, M.rim, 0, 1.184, 0, 0.332, 0.359, 'y', 6)
    box(a, nylon, 0, 0.862, 0.491, 0.497, 0.5, 0.6, 0.078)
    path(
      g,
      M.rim,
      [
        [x, 10.49, 2.42],
        [x + 0.758, 10.57, 2.42],
        [x + 1, 10.42, 1.81],
        [x + 1, 10.32, 0.68],
      ],
      0.085,
    )
  }
}
export function valvetronic(g) {
  cylinder(g, M.steel, 0, 9.65, -1.838, 0.165, 16.85, 'x')
  for (let n = 1; n <= 6; n++)
    for (const d of [-0.496, 0.496]) {
      const x = centerX(n) + d
      disc(g, M.bright, x, 9.685, -1.923, 0.249, 0.283, 'x')
      box(g, M.plate, x, 9.47, -1.63, 0.148, 0.22, 0.756, 0.072).rotation.x = 0.55
    }
  disc(g, alloy, 6.81, 9.69, -2.357, 0.442, 2.11, 'x')
  disc(g, nylon, 7.85, 9.69, -2.357, 0.445, 0.507, 'x')
}
