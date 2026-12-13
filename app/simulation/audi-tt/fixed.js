import { M, box, disc, cylinder, ring, bolt } from '../core/metal.js'
import { cylinders, flank, fin, column, boss, skirt, saddles } from '../core/casting.js'
import { lightAlloy, alloy } from '../core/hardware.js'
import { createBlock } from '../core/block.js'
import { cycle, bore } from './catalog.js'
import { moving, dimensions, deckY } from './dimensions.js'
const linersBottom = 2.06,
  headWidth = 13.86
const { liner, gasket, head } = createBlock(cycle, moving, dimensions, {
  linerSize: {
    outer: 1.296,
    inner: bore / 2,
    height: deckY - linersBottom,
    center: (deckY + linersBottom) / 2,
    edgeX: 1.27,
    edgeY: (deckY + linersBottom) / 2,
    edgeWidth: 0.05,
  },
  headSize: {
    gasketWidth: headWidth,
    gasketDepth: 2.035,
    gasketBore: 1.253,
    width: headWidth,
    rim: 13.9,
    top: 13.93,
    bore: 1.2,
    rimBore: 1.24,
    endX: 6.93,
  },
})
export { liner, gasket, head }
export function injector(g) {
  cylinder(g, M.bright, 0, 0.67, 0, 0.11, 1.39)
  disc(g, M.copper, 0, 0.12, 0, 0.14, 0.08)
  disc(g, M.steel, 0, 1.54, 0, 0.157, 0.51)
  ring(g, M.deep, 0, 1.68, 0, 0.182, 0.139, 0.11)
  box(g, M.enamel, 0, 1.68, 0.22, 0.26, 0.38, 0.42, 0.04)
  disc(g, M.rim, 0, 1.94, 0, 0.128, 0.33)
}
const { shell, bores, webs, half } = cylinders(5, cycle.pitch, 1.3)
export function barrel(parent, side) {
  const g = flank(parent, side)
  shell(g, lightAlloy, [
    [2.04, 2.1, 1.84, 0.17, 0.22],
    [2.39, 2.08, 1.76, 0.18, 0.22],
    [2.72, 1.84, 1.49, 0.22, 0.18],
    [deckY - 0.24, 1.73, 1.47, 0.24, 0.18],
    [deckY, 1.88, 1.74, 0.19, 0.26],
  ])
  for (const x of webs) {
    column(g, alloy, x, 1.56, 2.25, deckY - 0.12, 0.2, 0.26)
    for (const s of [-1, 1])
      if (Math.abs(x + s) < half) {
        fin(g, alloy, [x, 2.25, 2.15], [x + s * 0.91, deckY - 0.35, 1.81])
        fin(g, lightAlloy, [x + s * 1.1, 2.25, 2.1], [x, 4.32, 1.87])
      }
    boss(g, alloy, x, 4.33, 1.76, 0.255, 0.48)
  }
  for (const x of bores) {
    box(g, alloy, x, 5.86, 1.7, 1.38, 0.43, 0.28, 0.086)
    for (const d of [-1, 1]) bolt(g, x + d * 0.53, 5.86, 1.86, 0.091, 'z')
  }
}
export function casing(parent, side) {
  const g = flank(parent, side)
  skirt(g, alloy, half, [
    [-1.95, 2.52, 1.89, 0.23],
    [-1.6, 2.42, 1.89, 0.2],
    [0.4, 2.29, 1.85, 0.19],
    [2.08, 2.11, 1.79, 0.21],
  ])
  saddles(g, alloy, webs, { top: 1.94, base: -1.82, span: 1.96 })
  for (const x of webs) {
    fin(g, lightAlloy, [x, -1.84, 2.55], [x, 2.12, 2.24], 0.21, 0.38)
    boss(g, alloy, x, 0.58, 2.562, 0.28, 0.39)
    bolt(g, x, 0.58, 2.573, 0.146, 'z', M.steel)
    for (const y of [-1.579, 1.644]) {
      disc(g, alloy, x, y, 2.315, 0.235, 0.619, 'z')
      bolt(g, x, y, 2.657, 0.132, 'z', M.steel)
    }
  }
  box(g, alloy, 0, 1.642, 2.251, 13.553, 0.254, 0.281, 0.066)
  for (const x of bores) {
    box(g, lightAlloy, x, -1.19, 2.398, 0.731, 0.517, 0.268, 0.122)
    ring(g, M.rim, x, -1.16, 2.56, 0.199, 0.122, 0.121, 'z')
    disc(g, M.shadow, x, -1.16, 2.578, 0.122, 0.04, 'z')
  }
  for (const x of bores)
    for (const d of [-1, 1]) fin(g, lightAlloy, [x, -1.79, 2.56], [x + d * 1.31, 0.59, 2.45])
}
