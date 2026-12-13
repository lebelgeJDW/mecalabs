import { M, PI, TAU, group, box, bolt, ring, cylinder, disc } from '../core/metal.js'
import { alloy, lightAlloy } from '../core/hardware.js'
import { createBlock } from '../core/block.js'
import {
  flank,
  cylinders,
  face,
  port,
  fin,
  boss,
  column,
  skirt,
  saddles,
  rail,
  flange,
  oilPan,
} from '../core/casting.js'
import { cycle, bankAngle, bankSize, stagger, journalX, bore } from './catalog.js'
import { top, dimensions, moving } from './dimensions.js'

const { bores, webs, half, section, shell } = cylinders(bankSize, cycle.pitch, 1.244)
const block = createBlock({ ...cycle, count: bankSize, centerX: journalX }, moving, dimensions, {
  linerSize: {
    outer: 1.235,
    inner: bore / 2,
    height: top - 2.18,
    center: (top + 2.18) / 2,
    edgeX: 1.21,
    edgeY: (top + 2.18) / 2,
    edgeWidth: 0.047,
  },
})
export const { liner } = block
export function injector(g) {
  cylinder(g, M.polished, 0, 0.62, 0, 0.092, 1.34)
  ring(g, M.bronze, 0, 0.284, 0, 0.126, 0.08, 0.106)
  cylinder(g, M.deep, 0, -0.078, 0, 0.063, 0.039)
  block.injector(group(g, 0, 1.19))
  disc(g, M.rim, 0, 2.52, 0, 0.118, 1.1)
  ring(g, M.bronze, 0, 2.78, 0, 0.161, 0.102, 0.127)
}
export function banks(g, fn) {
  for (const s of [-1, 1]) {
    const b = group(g, stagger * s)
    b.rotation.x = bankAngle(s > 0 ? 1 : 5)
    fn(b, s)
  }
}
export function barrel(g) {
  banks(g, (b, s) => {
    for (const d of [1, -1]) {
      const f = flank(b, d)
      shell(f, alloy, [
        [2.12, 1.86, 1.53, 0.22, 0.11],
        [3.3, 1.76, 1.41, 0.28, 0.1],
        [top - 0.67, 1.64, 1.37, 0.33, 0.13],
        [top - 0.13, 1.79, 1.56, 0.25, 0.12],
      ])
      const holes = webs.map((x) => port(x, 1.49, 0.112))
      for (const x of bores) {
        for (const a of [-1, 1]) holes.push(port(x + 0.48 * a, 1.43, 0.116, 0.49, -a * 0.27))
      }
      face(f, lightAlloy, section(1.86, 1.59, 0.269, 0.126), top, 0.15, holes)
      for (const x of webs) {
        column(f, alloy, x, 1.47, 2.16, top - 0.128, 0.233, 0.292)
        if (s === d) {
          for (const y of [2.67, 4.24, top - 0.61]) boss(f, lightAlloy, x, y, 1.922, 0.212, 0.53)
          fin(f, alloy, [x, 2.44, 2.13], [x, top - 0.22, 1.93], 0.156, 0.59)
        }
      }
      if (s !== d) continue
      for (const x of bores) {
        for (const q of [-1, 1])
          fin(f, alloy, [x, 3.8, 1.69], [x + (q * cycle.pitch) / 2, 2.54, 1.91], 0.118, 0.49)
        boss(f, alloy, x, 3.8, 1.853, 0.374, 0.39)
        for (let i = 0; i < 4; i++) box(f, lightAlloy, x, 4.32 + 0.25 * i, 1.655, 2.36, 0.097, 0.171, 0.025)
      }
    }
  })
  box(g, alloy, 0, 3.08, 0, half * 2, 0.77, 1.42, 0.082)
  for (const x of webs) disc(g, M.rim, x, 3.53, 0, 0.23, 0.17)
}
export function casing(g) {
  for (const d of [-1, 1]) {
    const f = flank(g, d)
    skirt(f, alloy, half, [
      [-2.08, 2.53, 1.92, 0.1],
      [-1.42, 2.78, 2.06, 0.17],
      [-0.17, 2.82, 2.19, 0.18],
      [0.47, 2.86, 2.12, 0.21],
      [1.23, 2.99, 2.1, 0.23],
      [2.27, 2.43, 2.1, 0.21],
    ])
    saddles(f, M.cast, webs, { top: 2.16, base: -1.88, span: 2.19, thick: 0.41 })
    rail(f, lightAlloy, half + 0.19, -0.12, 2.9, webs)
    for (const x of webs) {
      column(f, alloy, x, 2.67, -1.62, 1.17, 0.264, 0.337)
      boss(f, alloy, x, 1.09, 3.03, 0.236, 0.51)
      for (const y of [-1.57, 0.82]) bolt(f, x, y, 3.06, 0.181, 'z')
    }
    for (const x of bores) {
      for (const q of [-1, 1])
        fin(f, alloy, [x, -1.31, 2.77], [x + (q * cycle.pitch) / 2, 0.83, 2.98], 0.137, 0.417)
      disc(f, M.steel, x, -1.11, 2.84, 0.366, 0.136, 'z')
    }
  }
  const circle = (r) =>
    Array.from({ length: 14 }, (_, i) => [r * Math.cos((TAU * i) / 14), r * Math.sin((TAU * i) / 14)])
  flange(g, alloy, -5.48, 0.33, circle(2.77), null, circle(2.59))
}
// A shallow scavenge tray replaces a deep wet sump.
export function sump(g) {
  oilPan(g, M.iron, 2.61, [
    [-5.62, -2.31, 2.27],
    [-5.19, -2.58, 2.32],
    [4.99, -2.58, 2.32],
    [5.58, -2.34, 2.25],
  ])
  for (const s of [-1, 1]) {
    box(g, M.plate, 0, -2.046, 2.51 * s, 11.24, 0.24, 0.33, 0.046)
    for (let i = -5; i <= 5; i++) bolt(g, i * 1.04, -2.211, 2.52 * s, 0.103, 'y')
    for (let i = -4; i <= 4; i++) box(g, M.cast, i * 1.13, -2.34, 2.26 * s, 0.11, 0.52, 0.23, 0.041)
    for (let i = 0; i < 4; i++) box(g, M.steel, 0, -2.616, s * (i + 0.5) * 0.49, 9.81, 0.094, 0.102, 0.03)
  }
  disc(g, M.bronze, -4.76, -2.654, 0, 0.18, 0.1, 'y', 0.02, 6)
}
function deck(g, m, y, h, r) {
  for (const a of [0, PI]) {
    const frame = group(g)
    frame.rotation.y = a
    block.deck(frame, m, y, h, 2 * half + 0.26, 1.84, r, 0.009)
  }
}
export function seal(g) {
  banks(g, (b) => deck(b, M.steel, top, 0.061, bore / 2 + 0.011))
}
export function head(g) {
  banks(g, (b, s) => {
    deck(b, lightAlloy, top + 0.061, 0.199, 1.13)
    box(b, alloy, 0, top + 0.86, 0, 2 * half + 0.31, 1.25, 3.69, 0.122)
    for (const y of [top + 0.314, top + 1.414]) {
      box(b, lightAlloy, 0, y, 0, 2 * half + 0.34, 0.142, 3.96, 0.053)
      for (const x of webs)
        for (const d of [-1, 1]) {
          disc(b, alloy, x, y, 1.898 * d, 0.208, 0.163)
          bolt(b, x, y + 0.12, 1.898 * d, 0.108, 'y')
        }
    }
    for (const x of bores) {
      for (const d of [s, -s]) {
        box(b, lightAlloy, x, top + 0.764, 1.88 * d, d === s ? 1.66 : 1.54, 0.893, 0.213, 0.083)
        ring(
          b,
          d === s ? M.steel : M.iron,
          x,
          top + 0.78,
          1.98 * d,
          d === s ? 0.49 : 0.384,
          0.287,
          0.16,
          'z',
        )
        for (const q of [-1, 1]) bolt(b, x + 0.64 * q, top + 0.78 + 0.2 * q, 2 * d, 0.11, 'z')
      }
      cylinder(b, M.deep, x, top + 2.11, 0, 0.293, 1.2)
    }
    for (const d of [-1, 1]) {
      disc(b, M.plate, -half - 0.204, moving.camY, moving.camZ * d, 0.624, 0.235, 'x')
      ring(b, M.rim, -half - 0.31, moving.camY, moving.camZ * d, 0.551, 0.46, 0.068, 'x')
      bolt(b, -half - 0.352, moving.camY, moving.camZ * d, 0.194, 'x')
    }
  })
}
