import { M, box, bolt, disc, ring, path } from '../core/metal.js'
import { alloy } from '../core/hardware.js'
import { createBlock } from '../core/block.js'
import { cycle, bore, centerX } from './catalog.js'
import { dimensions, moving, deckY } from './dimensions.js'
// The WR and ADU share the cast-iron five-cylinder silhouette and bore spacing.
export { barrel, casing, sump } from '../audi-quattro/fixed.js'
const width = 13.89
const block = createBlock(cycle, moving, dimensions, {
  linerSize: {
    outer: 1.244,
    inner: bore / 2,
    height: deckY - 1.91,
    center: (deckY + 1.91) / 2,
    edgeX: 1.224,
    edgeY: (deckY + 1.91) / 2,
    edgeWidth: 0.041,
  },
  headSize: {
    gasketWidth: width,
    gasketDepth: 1.98,
    gasketBore: 1.218,
    width,
    rim: 13.9,
    top: 13.913,
    bore: 1.16,
    rimBore: 1.216,
    endX: width / 2,
  },
})
export const { liner, gasket } = block
export function head(g) {
  block.head(g)
  box(g, alloy, 0, 6.826, -1.766, 13.87, 1.296, 0.477, 0.071)
  for (let n = 1; n <= 5; n++) {
    const x = centerX(n)
    box(g, M.rim, x, 5.988, -2.028, 1.91, 0.944, 0.19, 0.158)
    for (const s of [-1, 1]) bolt(g, x + s * 0.916, 6.444, -2.081, 0.112, 'z')
  }
}
export function injector(g) {
  block.injector(g)
  ring(g, alloy, 0, 0.049, 0, 0.251, 0.136, 0.308)
  disc(g, M.bronze, 0, 0.784, 0, 0.19, 0.142)
  path(
    g,
    M.cast,
    [
      [0, -0.013, 0],
      [0, -0.36, 0.41],
      [0, -0.528, 0.987],
    ],
    0.219,
  )
}
