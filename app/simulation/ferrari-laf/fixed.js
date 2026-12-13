import { M, PI, group, box, bolt, ring, cylinder, disc } from '../core/metal.js'
import { alloy, lightAlloy } from '../core/hardware.js'
import { createBlock } from '../core/block.js'
import { cycle, bankAngle, stagger, journalX, bore } from './catalog.js'
import { top, dimensions, moving } from './dimensions.js'

const block = createBlock({ ...cycle, count: 6, centerX: journalX }, moving, dimensions, {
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
// Long nozzle on the valley side of the combustion chamber.
export function injector(g) {
  cylinder(g, M.bright, 0, 0.25, 0, 0.081, 1.26)
  disc(g, M.bronze, 0, 0.47, 0, 0.146, 0.132)
  disc(g, M.steel, 0, 0.92, 0, 0.156, 0.79)
  disc(g, M.shadow, 0, 1.24, 0, 0.195, 0.234)
  box(g, M.enamel, 0, 1.33, 0.16, 0.35, 0.32, 0.4, 0.055)
  disc(g, M.bright, 0, 1.54, 0, 0.13, 0.29)
}
export function banks(g, fn) {
  for (const s of [-1, 1]) {
    const bank = group(g, stagger * s)
    bank.rotation.x = bankAngle(s > 0 ? 1 : 7)
    fn(bank, s)
  }
}
function deck(g, m, base, h, d, r, bev = 0.01) {
  for (const a of [0, PI]) {
    const frame = group(g)
    frame.rotation.y = a
    block.deck(frame, m, base, h, 16.14, d, r, bev)
  }
}
export { barrel, casing, sump } from './casting.js'
export function seal(g) {
  banks(g, (b) => deck(b, M.bronze, top, 0.06, 1.793, bore / 2 + 0.011, 0.002))
}
export function head(g) {
  banks(g, (b, s) => {
    deck(b, lightAlloy, top + 0.06, 0.203, 1.837, 1.134)
    box(b, alloy, 0, top + 0.88, 0, 16.17, 1.274, 3.68, 0.125)
    for (const y of [top + 0.341, top + 1.42]) {
      box(b, lightAlloy, 0, y, 0, 16.34, 0.143, 3.93, 0.041)
      for (let i = 0; i < 7; i++) {
        const x = (i - 3) * 2.6
        for (const side of [-1, 1]) {
          disc(b, alloy, x, y, 1.925 * side, 0.193, 0.149)
          bolt(b, x, y + 0.095, side * 1.925, 0.102, 'y')
        }
      }
    }
    for (let i = 1; i <= 6; i++) {
      const x = journalX(i)
      for (const side of [-1, 1]) {
        box(b, lightAlloy, x, 5.998, 1.88 * side, 1.63, 0.829, 0.184, 0.078)
        ring(b, M.steel, x, 6.016, side * 1.98, 0.389, 0.297, 0.126, 'z')
        for (const d of [-1, 1]) bolt(b, x + 0.651 * d, 6.021 + 0.197 * d, 2.01 * side, 0.116, 'z')
      }
      for (let j = 0; j < 3; j++) box(b, alloy, x, 6.573 + j * 0.122, 1.853 * s, 2.2, 0.06, 0.113, 0.025)
      cylinder(b, M.deep, x, 7.495, 0, 0.312, 1.16)
    }
    for (const end of [-1, 1])
      for (const side of [-1, 1]) {
        disc(b, M.cast, 8.059 * end, 7.23, 1.05 * side, 0.604, 0.203, 'x')
        ring(b, M.plate, 8.173 * end, 7.23, 1.05 * side, 0.53, 0.418, 0.061, 'x')
      }
  })
}
