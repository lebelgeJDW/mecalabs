import { M, box, disc, cylinder, ring } from '../core/metal.js'
import { cycle } from './catalog.js'
import { moving, dimensions, deckY } from './dimensions.js'
import { createBlock } from '../core/block.js'
const sizes = {
  linerSize: {
    outer: 1.365,
    inner: 1.3125,
    height: deckY - 2.13,
    center: (deckY + 2.13) / 2,
    edgeX: 1.34,
    edgeY: (deckY + 2.13) / 2,
    edgeWidth: 0.055,
  },
  headSize: {
    gasketWidth: 17.507,
    gasketDepth: 2.05,
    gasketBore: 1.31,
    width: 17.536,
    rim: 17.595,
    top: 17.62,
    bore: 1.24,
    rimBore: 1.287,
    endX: 8.79,
  },
}
const { liner, gasket, head } = createBlock(cycle, moving, dimensions, sizes)
export { liner, gasket, head }
export { barrel, casing } from './casting.js'

export function injector(g) {
  cylinder(g, M.steel, 0, 0.85, 0, 0.107, 1.71)
  cylinder(g, M.bright, 0, 0.1, 0, 0.065, 0.35)
  ring(g, M.copper, 0, 0.24, 0, 0.127, 0.1, 0.079)
  disc(g, M.plate, 0, 1.98, 0, 0.162, 0.75)
  disc(g, M.deep, 0, 2.38, 0, 0.187, 0.33)
  box(g, M.enamel, 0, 2.34, 0.23, 0.26, 0.28, 0.44, 0.042)
  cylinder(g, M.bright, 0, 2.69, 0, 0.146, 0.35, 'y', 6)
}
