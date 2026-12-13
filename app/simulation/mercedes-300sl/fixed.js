import { M, disc, cylinder, box, bolt, ring } from '../core/metal.js'
import { alloy, lightAlloy } from '../core/hardware.js'
import { cylinders, skirt, rail, saddles, flank, boss, fin, face, port } from '../core/casting.js'
import { createBlock } from '../core/block.js'
import { cycle, bore } from './catalog.js'
import { dimensions, moving, top } from './dimensions.js'

const { bores, webs, half, section, shell } = cylinders(cycle.count, cycle.pitch, 1.249)
const { deck, liner, gasket } = createBlock(cycle, moving, dimensions, {
  linerSize: {
    outer: 1.239,
    inner: bore / 2,
    height: top - 1.91,
    center: (top + 1.91) / 2,
    edgeX: 1.21,
    edgeY: (top + 1.91) / 2,
    edgeWidth: 0.055,
  },
  headSize: { gasketWidth: 16.54, gasketDepth: 1.98, gasketBore: 1.205 },
})
export { liner, gasket }
export function barrel(parent, side) {
  const g = flank(parent, side)
  shell(g, M.iron, [
    [1.874, 2.1, 2.01, 0.066, 0.358],
    [2.28, 1.96, 1.81, 0.06, 0.322],
    [3.51, 1.746, 1.53, 0.1, 0.152],
    [4.32, 1.81, 1.73, 0.085, 0.244],
    [5.82, 1.88, 1.82, 0.095, 0.284],
    [top - 0.19, 1.97, 1.89, 0.054, 0.394],
  ])
  const holes = webs.map((x) => port(x, 1.38, 0.139))
  for (const x of bores) {
    holes.push(port(x + 0.48, 1.42, 0.09, 0.31, -0.34), port(x - 0.48, 1.42, 0.09, 0.31, 0.34))
    box(g, M.enamel, x, 5.08, 1.94, 2.38, 1.98, 0.22, 0.1)
    box(g, M.dark, x, 5.08, 2.04, 1.87, 1.48, 0.08, 0.04)
    for (const q of [-1, 1]) for (const t of [-1, 1]) bolt(g, x + q, 5.08 + t * 0.8, 2.064, 0.092)
    for (const s of [-1, 1]) fin(g, M.iron, [x, 0.982, 2.04], [x + s * 0.78, 3.98, 1.86], 0.14, 0.42)
  }
  face(g, M.iron, section(1.99, 1.95, 0.05, 0.4), top - 0.091, 0.188, [], 0.019)
  face(g, M.rim, section(2, 1.986, 0.04, 0.45), top, 0.113, holes)
  fin(g, M.iron, [-7.7, 3.78, 1.945], [7.7, 3.78, 1.945], 0.142, 0.49)
  for (const x of webs) {
    boss(g, M.iron, x, 5.84, 2.145, 0.227, 0.54)
    fin(g, M.iron, [x, 5.86, 2.09], [x * 0.97, 2.1, 2.115], 0.142, 0.58)
  }
}
export function casing(parent, side) {
  const g = flank(parent, side)
  skirt(g, M.iron, half, [
    [-1.95, 2.093, 1.715, 0.32],
    [-0.46, 2.07, 1.72, 0.318],
    [0.91, 2.15, 1.833, 0.36],
    [1.87, 2.18, 1.888, 0.352],
  ])
  saddles(g, M.iron, webs, { top: 1.94, base: -1.84, span: 1.906, cap: 0.924, thick: 0.386 })
  rail(g, M.plate, half + 0.416, -2, 2.25, [...webs, ...bores])
  for (const x of webs) {
    fin(g, M.iron, [x * 0.98, -1.785, 2.27], [x, 1.77, 2.32], 0.175, 0.391)
    boss(g, M.iron, x, 0.86, 2.471, 0.235, 0.65)
  }
  for (const x of [-4.84, 2.27]) {
    disc(g, M.bronze, side * x, -0.23, 2.123, 0.32, 0.195, 'z')
    bolt(g, side * x, -0.23, 2.24, 0.146, 'z', M.steel)
  }
}
export function head(g) {
  const y = moving.camY - dimensions.headOffset
  deck(g, alloy, 5.311, 0.81, 16.54, 1.97, 1.145)
  deck(g, M.plate, 5.302, 0.086, 16.54, 2, 1.18, 0.014)
  deck(g, lightAlloy, 6.115, 0.21, 16.54, 1.945, 0.799)
  box(g, alloy, 0, 6.983, -1.615, 16.54, 1.46, 0.695, 0.102)
  for (const x of webs) {
    box(g, M.cast, x, 6.737, -0.927, 0.451, 1.597, 1.815, 0.075)
    if (webs.indexOf(x) % 2 === 0) {
      box(g, alloy, x, y - 0.712, -0.51, 0.524, 1.431, 1.03, 0.099)
      box(g, lightAlloy, x, y + 0.129, -0.356, 0.479, 0.586, 0.708, 0.125)
      bolt(g, x, y + 0.452, -0.531, 0.12, 'y', M.steel)
    }
    cylinder(g, M.rim, x, 5.865, 0.031, 0.219, 0.044, 'z')
    bolt(g, x, 5.865, 0.057, 0.118, 'z', M.steel)
  }
  for (const x of bores)
    for (const s of [-1, 1]) {
      box(g, M.cast, x + s * 0.55, 6.12, -1.955, 0.985, 0.953, 0.236, 0.153)
      cylinder(g, M.plate, x + s * 0.55, 6.14, -2.085, 0.36, 0.069, 'z')
      bolt(g, x + s * 1.03, 6.56, -2.03, 0.09, 'z')
    }
}
export function injector(g) {
  cylinder(g, M.steel, 0, 0, -0.51, 0.14, 1.16, 'z')
  disc(g, M.bright, 0, 0, -0.91, 0.27, 0.34, 'z')
  cylinder(g, M.bronze, 0, 0, -1.23, 0.235, 0.38, 'z', 6)
  cylinder(g, M.rim, 0, 0, -1.48, 0.135, 0.23, 'z')
  cylinder(g, M.gold, 0, 0, -1.67, 0.18, 0.24, 'z', 6)
}
export function sump(g) {
  box(g, M.plate, 0, -2.05, 0, 16.9, 0.18, 4.52, 0.07)
  box(g, alloy, 0, -2.38, 0, 16.55, 0.68, 4.22, 0.24)
  for (let i = -5; i <= 5; i++) box(g, M.rim, 0, -2.71, 0.34 * i, 15.95, 0.16, 0.09, 0.03)
  for (const s of [-1, 1])
    for (const x of [...bores, ...webs]) bolt(g, x, -2.14, 2.16 * s, 0.104, 'y', M.steel)
  bolt(g, -6.8, -2.46, 2.12, 0.195, 'z', M.bronze)
}
