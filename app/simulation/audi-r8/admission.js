import { M, PI, group, disc, box, ring, bolt, path, cylinder } from '../core/metal.js'
import { nylon, polymer, lightAlloy, alloy, strut, oriented } from '../core/hardware.js'
import { lettering } from '../core/lettering.js'
import { banks } from './fixed.js'
import { top, moving } from './dimensions.js'
import { bankSize, centerX, journalX, sign, world } from './catalog.js'

const sides = [-1, 1]
const plugs = moving.camY + 0.875
const dark = M.enamel.clone()
dark.color.set(0x282c30)
dark.roughness = 0.37
const silver = M.rim.clone()
silver.color.set(0xc8c8c3)
silver.roughness = 0.47
const runnersX = Array.from({ length: bankSize }, (_, i) => journalX(i + 1))
export function lid(g) {
  banks(g, (b, s) => {
    const y = plugs - 1.02
    box(b, dark, 0, y, 0, 13.07, 1.79, 4.06, 0.31)
    box(b, nylon, 0, y - 0.863, 0, 13.22, 0.169, 4.31, 0.078)
    for (const d of sides) {
      box(b, M.plate, 0, y + 0.87, d * 1.12, 12.58, 0.22, 1.238, 0.11)
      for (let j = 0; j < 4; j++)
        box(b, dark, 0, y + 0.948, d * (0.77 + 0.237 * j), 11.59, 0.138, 0.121, 0.052)
      for (let i = 0; i < 6; i++) {
        const x = (i - 2.5) * 2.437
        disc(b, dark, x, y + 0.805, d * 1.78, 0.208, 0.303)
        bolt(b, x, y + 0.958, d * 1.78, 0.124, 'y')
      }
    }
    for (const x of runnersX) {
      ring(b, nylon, x, y + 0.879, 0, 0.517, 0.288, 0.245)
      ring(b, M.rim, x, y + 1.013, 0, 0.452, 0.298, 0.05)
    }
    disc(b, polymer, -5.61, y + 1.17, -1.027 * s, 0.557, 0.435)
    for (let i = 0; i < 12; i++) {
      const h = group(b, -5.61, y + 1.19, -1.027 * s)
      h.rotation.y = (i * PI) / 6
      box(h, nylon, 0, 0, 0.539, 0.099, 0.311, 0.098, 0.035)
    }
  })
}
export function coil(g) {
  disc(g, nylon, 0, plugs - 0.487, 0, 0.243, 1.19)
  box(g, polymer, 0, plugs + 0.164, 0, 0.727, 0.546, 0.683, 0.112)
  box(g, M.plate, 0, plugs + 0.401, 0, 0.529, 0.099, 0.525, 0.046)
  box(g, nylon, 0.376, plugs + 0.246, 0, 0.47, 0.322, 0.426, 0.053)
  box(g, M.red, 0.534, plugs + 0.389, 0, 0.145, 0.096, 0.289, 0.019)
}
export function harness(g) {
  banks(g, (b, s) => {
    const z = 1.36 * s,
      y = plugs + 0.26
    cylinder(b, polymer, 0, y, z, 0.135, 11.86, 'x')
    for (const x of runnersX) {
      path(
        b,
        nylon,
        [
          [x + 0.5, y, 0],
          [x + 0.721, y + 0.105, 0.195 * s],
          [x + 0.754, y + 0.013, 1.14 * s],
          [x + 0.357, y, z],
        ],
        0.086,
      )
      box(b, polymer, x, y, z, 0.271, 0.383, 0.369, 0.047)
      box(b, M.steel, x, y + 0.182, z, 0.168, 0.073, 0.198, 0.022)
    }
  })
}
export function intake(g) {
  for (const s of sides) {
    const p = group(g, 0, 9.481, s * 2.861)
    box(p, alloy, 0, 0, 0, 12.91, 2.19, 3.54, 0.799)
    box(p, silver, 0, 0.06, 0, 12.73, 2.28, 3.42, 0.807)
    box(p, lightAlloy, 0, -0.116, 0, 13.053, 0.164, 3.702, 0.081)
    for (const z of [-1.23, -0.976, 0.976, 1.23]) {
      box(p, silver, 0.067, 1.098, z, 11.75, 0.13, 0.129, 0.058)
    }
    for (const x of runnersX) {
      const h = group(p, x, 0, 0)
      box(h, silver, 0, -0.31, 1.41 * s, 2.095, 2.18, 1.419, 0.59)
      for (const d of sides) bolt(h, 0.877 * d, 0.027, 1.97 * s, 0.12, 'y')
    }
    for (const x of [-5.64, 5.64]) bolt(p, x, 1.19, 0, 0.115, 'y')
    const badge = group(p, 2.635, 1.209, 0)
    badge.rotation.x = -PI / 2
    for (let i = 0; i < 4; i++) ring(badge, M.steel, -1.099 + i * 0.729, 0, 0, 0.458, 0.36, 0.076, 'z')
    for (let i = 0; i < 4; i++) box(p, alloy, -2.116, 1.233, (i - 1.5) * 0.318, 4.63, 0.081, 0.099, 0.041)
  }
}
export function cover(g) {
  const b = group(g, 0.04, 10.17)
  box(b, nylon, 0, -0.17, 0, 12.47, 1.379, 2.31, 0.411)
  box(b, dark, 0, 0.464, 0, 12.21, 0.36, 2.043, 0.164)
  for (const s of sides) box(b, M.rim, 0, 0.551, 0.956 * s, 11.18, 0.069, 0.061, 0.027)
  for (const x of [-5.57, 5.57]) bolt(b, x, 0.665, 0, 0.123, 'y')
  const badge = group(b, -1.79, 0.663)
  badge.rotation.x = -PI / 2
  badge.rotation.z = PI
  lettering(badge, 'V10 FSI', 5.061, 1.37, 'italic bold 174px Arial')
  for (let i = 0; i < 5; i++) box(b, nylon, 2.47, 0.65, (i - 2) * 0.243, 3.9, 0.073, 0.121, 0.029)
}
export function runners(g) {
  for (let n = 1; n <= 10; n++) {
    const s = sign(n),
      x = centerX(n)
    const p = world(n, x, top + 0.78, -1.978 * s)
    path(
      g,
      alloy,
      [
        p,
        world(n, x, top + 0.78, -2.67 * s),
        [x, 8.059, 2.59 * s],
        [x, 8.671, 3.697 * s],
        [x, 9.27, 4.48 * s],
      ],
      0.598,
      46,
    )
    box(g, lightAlloy, x, p[1] + 0.541, p[2] - 0.57 * s, 1.737, 0.36, 1.275, 0.152).rotation.x = 0.67 * s
  }
  for (const s of sides) {
    disc(g, M.steel, 0.12, 7.77, 3.065 * s, 0.082, 12.16, 'x')
    for (const x of runnersX) box(g, M.deep, x, 7.77, 3.065 * s, 0.263, 0.236, 0.276, 0.063)
    disc(g, nylon, 6.11, 7.77, 3.065 * s, 0.568, 0.815, 'x')
  }
}
export function rail(g) {
  for (const s of sides) {
    const y = 7.17,
      z = 1.517 * s
    disc(g, M.rim, 0, y, z, 0.183, 11.38, 'x')
    for (let n = s > 0 ? 1 : 6; n <= (s > 0 ? 5 : 10); n++) {
      const x = centerX(n)
      const tip = world(n, x, top + 0.712, -3.18 * s)
      strut(g, M.steel, [x, y, z], tip, 0.104, 0.099)
      disc(g, M.bronze, x, y, z, 0.244, 0.224, 'x', 0.01, 6)
    }
  }
}
export function throttle(g) {
  for (const s of sides) {
    const b = group(g, -6.84, 9.47, 2.865 * s)
    box(b, alloy, 0.479, 0, 0, 0.222, 2.185, 2.31, 0.104)
    ring(b, lightAlloy, 0, 0, 0, 1.013, 0.884, 1.363, 'x')
    disc(b, M.bronze, -0.12, 0, 0, 0.872, 0.069, 'x').rotation.z = 0.578
    disc(b, M.steel, -0.12, 0, 0, 0.079, 2.245)
    box(b, nylon, 0, -0.298, s * 1.221, 1.332, 1.076, 0.745, 0.141)
    for (const d of sides)
      for (const e of sides) bolt(b, 0.28, 0.888 * d, 0.906 * e, 0.108, 'x').rotation.z = PI
  }
}
export function airDuct(g) {
  for (const s of sides) {
    const pts = [
      [-7.435, 9.47, 2.865 * s],
      [-8.23, 9.47, 2.865 * s],
      [-8.93, 9.33, 3.726 * s],
      [-9.037, 8.77, 5.08 * s],
      [-9.003, 8.68, 6.62 * s],
    ]
    path(g, polymer, pts, 0.97, 54, 32)
    for (const x of [-7.55, -7.664, -7.992, -8.16])
      ring(g, x === -7.664 ? M.steel : nylon, x, 9.47, 2.865 * s, 1.046, 0.946, 0.117, 'x')
    const r = oriented(g, pts.at(-1), [0, 0, s])
    ring(r, nylon, 0, 0, 0, 1.054, 0.899, 1.37, 'z')
    for (const z of [-0.57, -0.41, 0.138, 0.61]) ring(r, M.steel, 0, 0, z, 1.134, 1.036, 0.11, 'z')
    disc(r, M.shadow, 0, 0, 0.047, 0.911, 0.054, 'z')
    box(r, nylon, 0, 1.049, -0.206, 0.645, 0.479, 0.695, 0.086)
    box(r, M.rim, 0, 1.276, -0.206, 0.391, 0.052, 0.463, 0.018)
  }
}
