import { M, PI, group, disc, ring, bolt, box } from '../core/metal.js'
import { alloy, lightAlloy } from '../core/hardware.js'
import { flank, cylinders, face, port, fin, boss } from '../core/casting.js'
import { createBlock } from '../core/block.js'
import { top, cycle, stagger, bankAngle, bore } from './catalog.js'
import { moving, dimensions } from './dimensions.js'

const { bores, webs, half, section, shell } = cylinders(6, cycle.pitch, 1.26)
export { bores, webs, half }
const base = 1.932
const block = createBlock({ ...cycle, count: 6 }, moving, dimensions, {
  linerSize: {
    inner: bore / 2,
    outer: 1.256,
    height: top - base,
    center: (top + base) / 2,
    edgeX: 1.224,
    edgeY: (top + base) / 2,
    edgeWidth: 0.06,
  },
})
export const liner = block.liner
export function banks(g, build) {
  for (const s of [-1, 1]) {
    const bank = group(g, s * stagger)
    bank.rotation.x = bankAngle(s > 0 ? 1 : 7)
    build(bank, s)
  }
}
export function barrel(g) {
  banks(g, (bank, s) => {
    for (const k of [-1, 1]) {
      const f = flank(bank, k)
      shell(f, alloy, [
        [base, 1.784, 1.592, 0.19, 0.107],
        [2.67, 1.608, 1.326, 0.292, 0.083],
        [top - 0.44, 1.572, 1.314, 0.303, 0.08],
        [top - 0.196, 1.762, 1.452, 0.216, 0.094],
      ])
      const holes = webs.map((x) => port(x, 1.388, 0.124))
      for (const x of bores) {
        for (const d of [-1, 1]) holes.push(port(x + d * 0.573, 1.41, 0.089, 0.512, -d * 0.264))
      }
      face(f, lightAlloy, section(1.788, 1.56, 0.215, 0.109), top, 0.221, holes)
      if (s !== k) continue
      for (const x of webs) {
        fin(f, alloy, [x, base + 0.166, 1.854], [x, top - 0.189, 1.741], 0.139, 0.533)
        boss(f, M.cast, x, 2.628, 1.928, 0.24, 0.566)
        boss(f, lightAlloy, x, top - 0.46, 1.774, 0.19)
      }
      for (const x of bores) {
        boss(f, M.cast, x, 3.717, 1.747, 0.397, 0.29, 0.784)
        disc(f, M.bronze, x, 3.717, 1.764, 0.301, 0.042, 'z')
      }
    }
  })
}
export { casing, sump } from '../ferrari-250/fixed.js'
export function seal(g) {
  banks(g, (b) => {
    for (const d of [-1, 1])
      block.deck(flank(b, d), M.bronze, top, 0.051, half * 2 + 0.19, 1.812, bore / 2 + 0.022, 0.005)
  })
}
export function head(g) {
  banks(g, (b) => {
    box(b, alloy, 0, top + 0.831, 0, half * 2 + 0.188, 1.511, 3.869, 0.14)
    for (const y of [top + 0.168, top + 1.472]) {
      box(b, lightAlloy, 0, y, 0, half * 2 + 0.247, 0.135, 4.123, 0.056)
    }
    for (const d of [-1, 1]) {
      for (const x of bores) {
        box(b, lightAlloy, x, top + 0.79, d * 1.907, 1.662, 0.963, 0.197, 0.086)
        ring(b, M.rim, x, top + 0.79, d * 2.021, 0.424, 0.321, 0.126, 'z')
        for (const k of [-1, 1])
          bolt(b, x + k * 0.621, top + 0.79 + k * 0.228, 2.021 * d, 0.097, 'z').rotation.x = (d * PI) / 2
      }
      for (const x of webs) disc(b, alloy, x, top + 1.633, d * 1.192, 0.262, 0.502)
    }
  })
}
