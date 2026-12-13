import { M, TAU, group, disc, box, bolt, ring, cylinder } from '../core/metal.js'
import { alloy, lightAlloy, profile, polymer, nylon } from '../core/hardware.js'
import { createBlock } from '../core/block.js'
import { bore, cycle } from './catalog.js'
import { dimensions, moving, camY, camZ, deckY } from './dimensions.js'
import { boreRadius } from './casting.js'
export { barrel, casing, sump } from './casting.js'
const h = deckY - 2.016
const block = createBlock(cycle, moving, dimensions, {
  linerSize: {
    outer: boreRadius - 0.003,
    inner: bore / 2,
    height: h,
    center: deckY - h / 2,
    edgeX: bore / 2 + 0.011,
    edgeY: deckY - h / 2,
    edgeWidth: 0.024,
  },
  headSize: {
    gasketWidth: 11.385,
    gasketDepth: 1.955,
    gasketBore: bore / 2,
    width: 11.39,
    rim: 11.42,
    top: 11.43,
    bore: 1.153,
    rimBore: 1.178,
    endX: 5.683,
  },
})
export const { liner, gasket } = block
export function head(g) {
  block.head(g)
  const axis = camY - dimensions.headOffset
  // The two sloped covers converge towards the central plug and injector wells.
  profile(
    g,
    alloy,
    [
      [5.992, -1.894],
      [6.332, -2.262],
      [6.758, -2.317],
      [axis + 0.03, -1.863],
      [axis + 0.033, -1.579],
      [6.104, -1.431],
    ],
    -5.643,
    5.643,
    0.055,
  )
  profile(
    g,
    lightAlloy,
    [
      [axis - 0.174, -1.956],
      [axis + 0.064, -1.924],
      [axis + 0.068, -0.633],
      [axis - 0.117, -0.643],
    ],
    -5.692,
    5.692,
  )
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * cycle.pitch
    box(g, alloy, x, 7.049, -1.155, 0.437, 1.788, 1.615, 0.087)
    cylinder(g, lightAlloy, x, axis, -camZ, 0.418, 0.473, 'x')
    disc(g, lightAlloy, x, 6.661, -2.167, 0.216, 1.26)
    bolt(g, x, 7.329, -2.161, 0.128, 'y')
    for (const z of [-camZ - 0.407, -camZ + 0.407]) bolt(g, x, axis + 0.327, z, 0.091, 'y')
  }
  for (const s of [-1, 1]) box(g, alloy, s * 5.574, 7.213, -0.814, 0.246, 2.104, 1.791, 0.077)
}
export function injector(g) {
  cylinder(g, M.bright, 0, 0.672, 0, 0.108, 1.398)
  disc(g, M.bronze, 0, 0.117, 0, 0.133, 0.071)
  disc(g, M.steel, 0, 1.985, 0, 0.153, 1.281)
  disc(g, M.deep, 0, 2.578, 0, 0.17, 0.293)
  box(g, polymer, 0.177, 2.534, -0.097, 0.369, 0.239, 0.185, 0.049)
  disc(g, M.rim, 0, 3.015, 0, 0.174, 0.716)
  ring(g, nylon, 0, 3.276, 0, 0.206, 0.139, 0.073)
  for (let j = 0; j < 6; j++) {
    const q = group(g)
    q.rotation.y = (j * TAU) / 6
    cylinder(q, M.shadow, 0, -0.029, 0.064, 0.017, 0.021, 'y', 10)
  }
}
