import { M, box, bolt } from '../core/metal.js'
import { alloy, lightAlloy } from '../core/hardware.js'
import { cycle, bore, centerX } from './catalog.js'
import { moving, dimensions, headOffset, camY, camZ } from './dimensions.js'
import { createBlock } from '../core/block.js'
const top = 5.23 + headOffset
const sizes = {
  linerSize: {
    outer: 1.236,
    inner: bore / 2,
    height: top - 1.91,
    center: (top + 1.91) / 2,
    edgeX: 1.209,
    edgeY: (top + 1.91) / 2,
    edgeWidth: 0.055,
  },
  headSize: {
    gasketWidth: 11.19,
    gasketDepth: 1.88,
    gasketBore: 1.193,
    width: 11.19,
    rim: 11.23,
    top: 11.28,
    bore: 1.144,
    rimBore: 1.17,
    endX: 5.627,
  },
}
const block = createBlock(cycle, moving, dimensions, sizes)
export const { liner, gasket, injector } = block
export { barrel, casing } from './casting.js'
export function head(g) {
  block.head(g)
  const h = camY - headOffset
  for (let i = 0; i <= 4; i++) {
    const x = (i - 2) * cycle.pitch
    box(g, alloy, x, (6.32 + h) / 2, -1.373, 0.371, h - 6.32, 1.374, 0.099)
    box(g, lightAlloy, x, h - 0.329, -camZ, 0.486, 0.245, 1.25, 0.071)
    for (const z of [-camZ - 0.45, -camZ + 0.45]) bolt(g, x, h + 0.334, z, 0.106, 'y', M.steel)
  }
  box(g, alloy, 0, 6.879, -1.916, 11.16, 1.196, 0.235, 0.1)
  for (let n = 1; n <= 4; n++) {
    const x = centerX(n)
    for (const s of [-1, 1]) {
      box(g, M.cast, x + s * 0.667, 6.636, -1.996, 0.128, 0.834, 0.196, 0.035)
      box(g, alloy, x + s * 0.496, 6.71, -0.894, 0.455, 0.66, 0.54, 0.144)
    }
  }
}
export function sump(g) {
  box(g, alloy, 0, -1.984, 0, 11.26, 0.158, 4.341, 0.048)
  box(g, M.iron, 0, -2.337, 0, 10.919, 0.621, 4.117, 0.181)
  box(g, alloy, -1.28, -2.73, 0, 8.35, 0.67, 3.988, 0.204)
  for (let i = 0; i < 13; i++) box(g, M.cast, -5 + i * 0.625, -3.024, 0, 0.135, 0.215, 3.88, 0.043)
  for (const s of [-1, 1])
    for (let i = 0; i <= 10; i++) {
      const x = (i - 5) * 1.06
      bolt(g, x, -1.917, s * 2.025, 0.115, 'y', M.rim)
      box(g, M.cast, x, -2.327, s * 2.048, 0.147, 0.487, 0.177, 0.04)
    }
  bolt(g, 1.658, -2.757, 2, 0.187)
}
