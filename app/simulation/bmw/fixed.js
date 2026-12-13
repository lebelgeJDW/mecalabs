import { cycle } from './catalog.js'
import { moving, dimensions } from './dimensions.js'
import { createBlock } from '../core/block.js'
const sizes = {
  linerSize: {
    outer: 1.365,
    inner: 1.3125,
    height: 4.39,
    center: 4.36,
    edgeX: 1.34,
    edgeY: 4.36,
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
const { liner, gasket, head, injector } = createBlock(cycle, moving, dimensions, sizes)
export { liner, gasket, head, injector }
export { barrel, casing } from './casting.js'
