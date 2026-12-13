import { lettering } from '../core/lettering.js'
import { M, PI, group, disc, box, bolt, ring, cylinder, path } from '../core/metal.js'
import { nylon, lightAlloy, alloy, polymer, hose } from '../core/hardware.js'
import { loft } from '../core/casting.js'
import { banks } from './fixed.js'
import { cycle, centerX, journalX, world, sign, bankSize, stagger } from './catalog.js'

const sides = [-1, 1]
const stations = Array.from({ length: bankSize }, (_, i) => journalX(i + 1))
function badge(g, text, width, height) {
  const logo = lettering(g, text, width, height, 'bold 192px Arial, sans-serif')
  if (logo) {
    logo.rotation.x = -PI / 2
    logo.material.color.copy(M.dark.color)
    logo.material.metalness = 0.21
  }
}

// A long rounded reservoir above each bank, with a clamped perimeter joint.
function oval(l, d) {
  const outline = []
  for (let i = 0; i < 64; i++) {
    const a = (2 * PI * i) / 64
    const rounded = (t) => Math.sign(t) * Math.abs(t) ** 0.36
    outline.push([l * rounded(Math.cos(a)), d * rounded(Math.sin(a))])
  }
  return outline
}
export function intake(g) {
  for (const s of sides) {
    const b = group(g, stagger * s, 0, 2.38 * s)
    loft(b, lightAlloy, [
      [8.44, oval(6.26, 1.21)],
      [8.69, oval(6.78, 1.7)],
      [9.47, oval(6.85, 1.82)],
      [10.08, oval(6.74, 1.78)],
      [10.38, oval(6.54, 1.64)],
      [10.62, oval(6.24, 1.33)],
      [10.72, oval(5.83, 0.93)],
    ])
    for (const [y, m] of [
      [9.38, M.steel],
      [9.48, M.rubber],
      [9.55, alloy],
    ])
      loft(b, m, [
        [y, oval(6.97, 1.93)],
        [y + 0.079, oval(6.97, 1.93)],
      ])
    const panel = group(b, 0, 10.72, 0)
    if (s < 0) panel.rotation.y = PI
    box(panel, M.rim, 0, 0, 0, 9.43, 0.12, 1.22, 0.058)
    box(panel, lightAlloy, 0, 0.06, 0, 9.26, 0.09, 1.055, 0.042)
    badge(group(panel, 0, 0.117), 'P O R S C H E', 7.72, 1.14)
    for (const d of sides) {
      bolt(panel, 4.35 * d, 0.113, 0, 0.12, 'y', M.steel)
      for (let j = 0; j < 3; j++)
        box(panel, M.rim, d * (5.17 + 0.246 * j), -0.01, 0, 0.114, 0.126, 1.68 - 0.155 * j, 0.055)
      for (const x of stations) {
        disc(b, alloy, x, 9.494, 1.92 * d, 0.185, 0.235)
        bolt(b, x, 9.63, 1.92 * d, 0.113, 'y', M.steel)
      }
    }
    disc(b, alloy, -2.4 - stagger * s, 9.52, 1.94 * s, 1.02, 0.83, 'z', 0.065)
    ring(b, M.rim, -2.4 - stagger * s, 9.52, 2.32 * s, 1.08, 0.82, 0.145, 'z')
  }
}
export function cover(g) {
  box(g, nylon, 0, 9.24, 0, 13.314, 1.48, 1.23, 0.214)
  for (const z of [-0.33, 0, 0.33]) box(g, polymer, 0, 10.016, z, 12.82, 0.104, 0.115, 0.043)
  for (const x of [-5.71, -2.68, 2.68, 5.71]) {
    disc(g, nylon, x, 10.063, 0, 0.321, 0.157)
    bolt(g, x, 10.137, 0, 0.113, 'y', M.rim)
  }
  box(g, M.bright, 0, 10.092, 0, 2.73, 0.162, 0.94, 0.068)
  badge(group(g, 0, 10.185), 'V10', 2.55, 1.08)
}
export function throttle(g) {
  for (const s of sides) {
    const b = group(g, -2.4, 9.52, 4.68 * s)
    if (s < 0) b.rotation.y = PI
    ring(b, lightAlloy, 0, 0, 0.482, 1.014, 0.827, 0.94, 'z')
    ring(b, M.bright, 0, 0, 0.95, 0.98, 0.824, 0.215, 'z')
    ring(b, M.steel, 0, 0, 1.087, 1.025, 0.819, 0.095, 'z')
    disc(b, M.shadow, 0, 0, 0.071, 0.836, 0.07, 'z')
    disc(b, M.bronze, 0, 0, 0.638, 0.816, 0.056, 'z').rotation.x = 0.443
    cylinder(b, M.steel, 0, 0, 0.64, 0.063, 1.81, 'x')
    for (const d of sides)
      for (const t of sides) {
        disc(b, alloy, d * 0.806, t * 0.714, 0.228, 0.199, 0.33, 'z')
        bolt(b, d * 0.806, t * 0.714, 0.412, 0.11)
      }
    box(b, nylon, 1.15, -0.295, 0.49, 0.624, 1.42, 0.934, 0.158)
    disc(b, polymer, 1.24, 0, 0.54, 0.418, 0.591, 'x')
  }
}
export function runners(g) {
  for (let n = 1; n <= cycle.count; n++) {
    const x = centerX(n),
      s = sign(n)
    path(
      g,
      alloy,
      [
        world(n, x, 6.025, -1.87 * s),
        world(n, x, 6.08, -2.44 * s),
        [x, 6.94, 1.24 * s],
        [x, 7.44, 1.47 * s],
        [x, 8.05, 2.12 * s],
        [x, 8.7, 2.38 * s],
      ],
      0.567,
      36,
      22,
    )
    disc(g, nylon, x, 8.4, 2.32 * s, 0.693, 0.281)
    for (const d of sides) bolt(g, x + d * 0.626, 8.421, 2.8 * s, 0.105, 'y')
  }
}
export function rail(g) {
  banks(g, (b, s) => {
    cylinder(b, M.rim, 0, 7.06, -2.17 * s, 0.202, 12.85, 'x')
    for (const x of stations) {
      disc(b, M.steel, x, 7.053, -2.17 * s, 0.233, 0.424, 'x')
      box(b, M.cast, x, 6.99, -1.94 * s, 0.282, 0.242, 0.663, 0.048)
    }
    for (const d of sides) disc(b, M.bronze, d * 6.43, 7.056, -2.165 * s, 0.234, 0.214, 'x', 0.024, 6)
  })
}
export function coil(g) {
  disc(g, nylon, 0, 7.75, 0, 0.206, 1.34)
  box(g, polymer, 0, 8.517, 0, 0.86, 0.536, 0.76, 0.128)
  box(g, nylon, 0, 8.449, 0.483, 0.581, 0.277, 0.436, 0.065)
  box(g, M.red, 0, 8.545, 0.548, 0.349, 0.112, 0.139, 0.032)
  bolt(g, 0.548, 8.25, 0, 0.102, 'y')
}
export function harness(g) {
  banks(g, (b, s) => {
    hose(
      b,
      [
        [-6.65, 7.8, 1.52 * s],
        [-6.02, 8.4, 1.16 * s],
        [4.36, 8.4, 1.16 * s],
        [6.06, 8.32, 1.32 * s],
        [6.72, 7.32, 2 * s],
      ],
      0.117,
      51,
    )
    for (const x of stations)
      path(
        b,
        nylon,
        [
          [x, 8.44, 0.54],
          [x, 8.49, 0.92 * s],
          [x + 0.31, 8.39, 1.16 * s],
        ],
        0.069,
        13,
      )
  })
}
export function lid(g) {
  banks(g, (b, s) => {
    box(b, alloy, 0, 7.326, 0, 13.62, 0.88, 3.94, 0.19)
    for (const d of sides) {
      box(b, M.cast, 0, 7.791, d * 1.092, 13.59, 0.78, 1.41, 0.32)
      for (const z of [0.815, 1.058, 1.29]) box(b, lightAlloy, 0, 8.164, d * z, 13.24, 0.092, 0.117, 0.04)
      for (let i = 0; i <= bankSize; i++) bolt(b, (i - 2.5) * 2.59, 7.73, d * 1.85, 0.12, 'y')
    }
    for (const x of stations) {
      ring(b, alloy, x, 7.988, 0, 0.492, 0.306, 0.552)
      ring(b, M.steel, x, 8.212, 0, 0.398, 0.333, 0.127)
    }
    disc(b, nylon, 5.96, 8.246, s * 1.14, 0.477, 0.27)
    box(b, M.deep, 5.96, 8.412, s * 1.14, 0.712, 0.1, 0.152, 0.04)
  })
}
