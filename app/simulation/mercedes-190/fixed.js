import { M, disc, cylinder, box, bolt, ring } from '../core/metal.js'
import { alloy, lightAlloy } from '../core/hardware.js'
import { cylinders, skirt, rail, saddles, flank, boss, fin, face, port } from '../core/casting.js'
import { createBlock } from '../core/block.js'
import { cycle, bore } from './catalog.js'
import { dimensions, moving, deckY } from './dimensions.js'

const { bores, webs, half, section, shell } = cylinders(cycle.count, cycle.pitch, 1.248)
const width = 2 * half + 0.53
const { liner, gasket, head } = createBlock(cycle, moving, dimensions, {
  linerSize: {
    outer: 1.239,
    inner: bore / 2,
    height: deckY - 1.91,
    center: (deckY + 1.91) / 2,
    edgeX: 1.211,
    edgeY: (deckY + 1.91) / 2,
    edgeWidth: 0.05,
  },
  headSize: {
    gasketWidth: width,
    gasketDepth: 1.977,
    gasketBore: 1.211,
    width,
    rim: width + 0.04,
    top: width + 0.055,
    bore: 1.163,
    rimBore: 1.189,
    endX: width / 2,
  },
})
export { liner, gasket, head }
export function barrel(parent, side) {
  const g = flank(parent, side)
  shell(g, M.iron, [
    [1.874, 2.079, 1.954, 0.05, 0.32],
    [2.478, 1.822, 1.728, 0.18, 0.27],
    [4.791, 1.854, 1.708, 0.19, 0.219],
    [deckY - 0.118, 1.948, 1.84, 0.086, 0.31],
  ])
  const holes = webs.map((x) => port(x, 1.48, 0.105))
  for (const x of bores) {
    holes.push(port(x + 0.48, 1.45, 0.091, 0.314, -0.34), port(x - 0.48, 1.45, 0.091, 0.314, 0.34))
    cylinder(g, M.iron, x, 4.259, 1.849, 0.432, 0.235, 'z')
    ring(g, M.cast, x, 4.259, 1.981, 0.409, 0.338, 0.081, 'z')
    disc(g, M.bronze, x, 4.259, 1.939, 0.339, 0.099, 'z')
    for (const s of [-1, 1]) fin(g, M.iron, [x, 0.927, 2.042], [x + s * 0.748, 3.546, 1.886], 0.14, 0.383)
  }
  face(g, M.iron, section(1.973, 1.944, 0.042, 0.28), deckY - 0.035, 0.195, [], 0.018)
  face(g, M.rim, section(1.99, 1.929, 0.055, 0.285), deckY, 0.069, holes)
  fin(g, M.iron, [-5.34, 3.677, 1.938], [5.34, 3.677, 1.938], 0.131, 0.433)
  for (const x of webs) {
    boss(g, M.iron, x, 4.92, 2.068, 0.219, 0.55)
    fin(g, M.iron, [x, 4.94, 1.969], [x * 0.97, 1.875, 2.14], 0.133, 0.43)
  }
}
export function casing(parent, side) {
  const g = flank(parent, side)
  skirt(g, M.iron, half, [
    [-1.903, 2.184, 1.729, 0.252],
    [-0.81, 2.125, 1.707, 0.31],
    [1.859, 2.125, 1.827, 0.326],
  ])
  saddles(g, M.iron, webs, { top: 1.921, base: -1.879, span: 1.883, cap: 0.977, thick: 0.422 })
  rail(g, M.plate, half + 0.32, -1.926, 2.25, [...webs, ...bores])
  for (const x of webs) {
    fin(g, M.iron, [0.973 * x, -1.877, 2.247], [x, 1.874, 2.243], 0.179, 0.419)
    boss(g, M.iron, x, 0.726, 2.438, 0.22, 0.649)
  }
  for (const x of [-3.88, 1.35]) {
    disc(g, M.bronze, side * x, -0.128, 2.22, 0.29, 0.238, 'z')
    bolt(g, side * x, -0.128, 2.341, 0.14, 'z', M.steel)
  }
}
export function sump(g) {
  box(g, alloy, 0.21, -2.201, 0, 11.507, 0.514, 4.356, 0.11)
  box(g, alloy, 2.421, -2.876, 0, 6.87, 1.167, 4.102, 0.221)
  box(g, M.plate, 2.42, -3.466, 0, 6.82, 0.169, 3.969, 0.073)
  for (let n = 0; n < 12; n++) box(g, lightAlloy, -0.45 + n * 0.523, -3.561, 0, 0.078, 0.147, 3.49, 0.044)
  for (const s of [-1, 1]) {
    for (const x of [...webs, ...bores]) bolt(g, x, -2.293, s * 2.186, 0.104, 'y')
    for (let i = 0; i < 6; i++)
      box(g, alloy, 0.093 + i * 1.028, -2.816, s * 2.047, 0.139, 1.135, 0.19, 0.058)
  }
  bolt(g, 2.41, -3.226, 2.063, 0.193)
}
export function injector(g) {
  cylinder(g, M.steel, 0, -0.144, 0, 0.089, 0.581)
  disc(g, M.rubber, 0, 0.119, 0, 0.186, 0.309)
  disc(g, M.bronze, 0, 0.417, 0, 0.128, 0.462)
  cylinder(g, M.gold, 0, 0.614, 0, 0.173, 0.277, 'y', 6)
  ring(g, M.steel, 0, 0.745, 0, 0.113, 0.048, 0.059)
}
