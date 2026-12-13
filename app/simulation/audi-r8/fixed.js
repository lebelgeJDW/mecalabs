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
} from '../core/casting.js'
import { cycle, bankAngle, bankSize, stagger, journalX, bore } from './catalog.js'
import { top, dimensions, moving } from './dimensions.js'

const { bores, webs, half, section, shell } = cylinders(bankSize, cycle.pitch, 1.238)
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
  // The GDI nozzle enters the chamber between the two intake valves.
  cylinder(g, M.polished, 0, 0.55, 0, 0.093, 1.24)
  ring(g, M.bronze, 0, 0.284, 0, 0.126, 0.08, 0.106)
  cylinder(g, M.deep, 0, -0.086, 0, 0.064, 0.035)
  block.injector(group(g, 0, 0.86))
}
export function banks(g, fn) {
  for (const s of [-1, 1]) {
    const bank = group(g, stagger * s)
    bank.rotation.x = bankAngle(s > 0 ? 1 : bankSize + 1)
    fn(bank, s)
  }
}

export function barrel(parent) {
  banks(parent, (bank, sign) => {
    for (const side of [-1, 1]) {
      const g = flank(bank, side)
      shell(g, alloy, [
        [2.13, 1.92, 1.58, 0.22, 0.09],
        [2.79, 1.74, 1.4, 0.3, 0.11],
        [top - 0.64, 1.63, 1.28, 0.34, 0.09],
        [top - 0.12, 1.76, 1.49, 0.28, 0.1],
      ])
      const holes = webs.map((x) => port(x, 1.4, 0.13))
      for (const x of bores) {
        holes.push(port(x, 1.52, 0.079))
        for (const d of [-1, 1]) holes.push(port(x + d * 0.68, 1.355, 0.09, 0.34, -d * 0.37))
      }
      face(g, lightAlloy, section(1.82, 1.59, 0.263, 0.13), top, 0.16, holes)
      for (const x of webs) {
        column(g, alloy, x, 1.393, 2.18, top - 0.15, 0.233, 0.26)
        if (sign !== side) continue
        fin(g, alloy, [x, 2.44, 2.02], [x, top - 0.18, 1.93], 0.166, 0.58)
        for (const y of [2.57, top - 0.39]) boss(g, lightAlloy, x, y, 2.044, 0.21, 0.63)
      }
      if (sign !== side) continue
      for (const x of bores) {
        boss(g, alloy, x, 3.54, 1.956, 0.356, 0.45)
        for (let i = 0; i < 4; i++) box(g, lightAlloy, x, 4.2 + 0.302 * i, 1.76, 2.4, 0.109, 0.274, 0.023)
        for (const d of [-1, 1]) {
          fin(g, lightAlloy, [x, 3.51, 1.84], [x + 1.12 * d, 2.49, 1.963], 0.127, 0.58)
          fin(g, alloy, [x, 3.63, 1.84], [x + 1.12 * d, top - 0.42, 1.93], 0.12, 0.55)
        }
      }
      cylinder(g, lightAlloy, 0, 2.76, 1.75, 0.135, 2 * half, 'x', 22)
    }
  })
  box(parent, alloy, 0, 3.02, 0, 2 * half, 0.85, 1.3, 0.12)
  for (const x of webs.slice(1, -1)) {
    ring(parent, lightAlloy, x, 3.45, 0, 0.24, 0.114, 0.15)
    disc(parent, M.oil, x, 3.45, 0, 0.11, 0.05)
  }
}

// The separate collection plate can be removed to inspect the sump.
export function casing(parent) {
  for (const side of [-1, 1]) {
    const g = flank(parent, side)
    skirt(g, alloy, half, [
      [-2.08, 2.39, 1.79, 0.08],
      [-1.57, 2.69, 1.97, 0.18],
      [-0.38, 2.68, 2.05, 0.19],
      [0.52, 2.76, 2.08, 0.21],
      [1.32, 2.95, 2.1, 0.21],
      [2.24, 2.48, 2.05, 0.23],
    ])
    saddles(g, alloy, webs, { top: 2.16, base: -1.84, span: 2.19, thick: 0.39 })
    rail(g, lightAlloy, half + 0.22, -0.06, 2.83, webs)
    for (const x of webs) {
      column(g, alloy, x, 2.54, -1.62, 0.45, 0.27, 0.32)
      fin(g, alloy, [x, -1.51, 2.86], [x, 1.5, 3.04], 0.205, 0.63)
      boss(g, lightAlloy, x, 0.65, 3.17, 0.228, 0.714)
    }
    for (const x of bores) {
      boss(g, alloy, x, -0.784, 2.85, 0.28, 0.46)
      for (const d of [-1, 1]) fin(g, alloy, [x, -0.84, 2.79], [x + d, 0.66, 2.99], 0.139, 0.49)
    }
    cylinder(g, lightAlloy, 0, -1.45, 2.58, 0.145, 2 * half, 'x', 22)
  }
  const circle = (r) =>
    Array.from({ length: 12 }, (_, i) => [r * Math.cos((TAU * i) / 12), r * Math.sin((TAU * i) / 12)])
  flange(parent, alloy, -6.68, 0.28, circle(2.71), null, circle(2.61))
}
export function sump(parent) {
  box(parent, alloy, 0, -2.019, 0, 2 * half + 0.21, 0.336, 4.52, 0.16)
  for (const z of [-1.48, -0.84, 0, 0.84, 1.48])
    cylinder(parent, lightAlloy, 0, -2.17, z, 0.079, 2 * half, 'x', 16)
  for (const x of bores) {
    disc(parent, M.steel, x, -2.17, 0, 0.51, 0.21)
    for (const s of [-1, 1]) bolt(parent, x, -2.196, 1.96 * s, 0.123, 'y').rotation.z = PI
  }
  bolt(parent, 0, -2.294, 0, 0.265, 'y').rotation.z = PI
}
function deck(g, m, base, h, d, r, bev = 0.01) {
  for (const a of [0, PI]) {
    const frame = group(g)
    frame.rotation.y = a
    block.deck(frame, m, base, h, 2 * half + 0.28, d, r, bev)
  }
}
export function seal(g) {
  banks(g, (b) => deck(b, M.bronze, top, 0.06, 1.793, bore / 2 + 0.011, 0.002))
}
export function head(g) {
  banks(g, (b, s) => {
    deck(b, lightAlloy, top + 0.06, 0.203, 1.837, 1.134)
    box(b, alloy, 0, top + 0.88, 0, 2 * half + 0.27, 1.274, 3.68, 0.125)
    for (const y of [top + 0.341, top + 1.42]) {
      box(b, lightAlloy, 0, y, 0, 2 * half + 0.32, 0.143, 3.93, 0.041)
      for (const x of webs) {
        for (const side of [-1, 1]) {
          disc(b, alloy, x, y, 1.925 * side, 0.193, 0.149)
          bolt(b, x, y + 0.095, side * 1.925, 0.102, 'y')
        }
      }
    }
    for (const x of bores) {
      for (const side of [-1, 1]) {
        box(b, lightAlloy, x, top + 0.78, 1.88 * side, 1.63, 0.829, 0.184, 0.078)
        if (side === -s) ring(b, M.steel, x, top + 0.35, side * 1.99, 0.155, 0.1, 0.35, 'z')
        ring(b, M.steel, x, top + 0.78, side * 1.98, 0.389, 0.297, 0.126, 'z')
        for (const d of [-1, 1]) bolt(b, x + 0.651 * d, top + 0.78 + 0.197 * d, 2.01 * side, 0.116, 'z')
      }
      for (let j = 0; j < 3; j++)
        box(b, alloy, x, top + 1.22 + j * 0.11, 1.853 * s, 2.2, 0.06, 0.113, 0.025)
      cylinder(b, M.deep, x, top + 2.25, 0, 0.312, 1.16)
    }
    for (const side of [-1, 1]) {
      disc(b, M.cast, half + 0.14, moving.camY, moving.camZ * side, 0.604, 0.203, 'x')
      ring(b, M.plate, half + 0.25, moving.camY, moving.camZ * side, 0.53, 0.418, 0.061, 'x')
    }
  })
}
