import { exhaustPoints, slope, station, joint, normal, probe } from './routing.js'
import { oriented, flange, strut } from './exterior.js'
import * as T from 'three'
import { M, TAU, box, ring, disc, path, mesh, bolt } from '../core/metal.js'
import { centerX, cycle } from './catalog.js'
import { moving, dimensions } from './dimensions.js'
import { createBlock } from '../core/block.js'
const sizes = {
  linerSize: {
    outer: 1.263,
    inner: 1.193,
    height: 3.35,
    center: 3.566,
    edgeX: 1.228,
    edgeY: 3.568,
    edgeWidth: 0.075,
  },
  headSize: {
    gasketWidth: 11.887,
    gasketDepth: 1.874,
    gasketBore: 1.2,
    width: 11.916,
    rim: 11.975,
    top: 12.0,
    bore: 1.152,
    rimBore: 1.17,
    endX: 5.981,
  },
}
const { liner, gasket, head, injector } = createBlock(cycle, moving, dimensions, sizes)
export { liner, gasket, head, injector }
export { barrel, casing } from './casting.js'
export function sump(g) {
  box(g, M.plate, 0, -1.985, 0, 12.06, 0.127, 4.3, 0.058)
  box(g, M.enamel, 0, -2.273, 0, 11.612, 0.526, 3.888, 0.194)
  box(g, M.enamel, -1.601, -2.548, 0, 7.375, 0.471, 3.625, 0.184)
  for (let i = 0; i < 15; i++) box(g, M.iron, -4.891 + i * 0.451, -2.703, 0, 0.117, 0.259, 3.287, 0.048)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 12; i++) {
      const x = -5.371 + i * 0.973
      bolt(g, x, -1.915, s * 2.0, 0.113, 'y', M.rim)
      box(g, M.iron, x, -2.253, s * 1.922, 0.162, 0.369, 0.109, 0.04)
    }
    for (let i = 0; i < 5; i++)
      box(g, M.iron, 5.791 * s, -2.261, (i - 2) * 0.611, 0.142, 0.326, 0.179, 0.048)
  }
  bolt(g, 1.236, -2.562, 1.815, 0.177, 'z')
}
export function exhaust(g) {
  box(g, M.plate, 0, 5.816, 1.998, 10.85, 0.832, 0.148, 0.073)
  for (let n = 1; n <= 4; n++) {
    const x = centerX(n)
    path(g, M.steel, exhaustPoints(n), 0.337, 41, 26)
    for (const z of [2.126, 2.201]) ring(g, M.plate, x, 5.814, z, 0.389, 0.325, 0.096, 'z')
  }
  for (const x of [-5.203, -2.86, 0, 2.86, 5.203]) {
    const y = 5.81 + (Math.abs(x) === 2.86 ? -0.385 : 0.356)
    disc(g, M.plate, x, y, 2.013, 0.248, 0.197, 'z')
    bolt(g, x, y, 2.118, 0.128, 'z', M.rim)
  }
  // Stamped 4-into-1 collector, taper from the bank of tubes to a single bore.
  const a = oriented(g, station(0).toArray(), slope.toArray())
  const rows = [
    [-0.095, 1.396, 0.443],
    [0.015, 1.394, 0.455],
    [0.386, 1.106, 0.546],
    [0.698, 0.746, 0.624],
    [0.867, 0.636, 0.636],
    [1.84, 0.636, 0.636],
    [2.256, 0.59, 0.59],
  ]
  const verts = [],
    idx = []
  for (const [j, [z, w, h]] of rows.entries())
    for (let i = 0; i < 48; i++) {
      const angle = (i * TAU) / 48
      verts.push(w * Math.cos(angle), h * Math.sin(angle), z)
      const k = j * 48 + i,
        b = j * 48 + ((i + 1) % 48)
      if (j > 0) idx.push(k - 48, b - 48, k, k, b - 48, b)
    }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(verts, 3))
  geo.setAttribute(
    'uv',
    new T.Float32BufferAttribute(
      verts.flatMap((v, i) => (i % 3 === 0 ? [v, verts[i + 2]] : [])),
      2,
    ),
  )
  geo.setIndex(idx)
  geo.computeVertexNormals()
  mesh(a, geo, M.plate)
  for (const s of [0.904, 1.895]) ring(a, M.steel, 0, 0, s, 0.66, 0.61, 0.062, 'z')
  const bung = oriented(g, station(probe, 0.632).toArray(), normal.toArray())
  ring(bung, M.steel, 0, 0, 0.022, 0.343, 0.193, 0.181, 'z')
  flange(a, joint - 0.18)
  ring(a, M.deep, 0, 0, joint - 0.004, 0.662, 0.497, 0.224, 'z', 0.061)
  for (const x of [-2.04, -0.46]) {
    strut(g, M.plate, [x, 0.856, 2.041], [-1.25 + (x + 1.25) * 0.43, 1.875, 4.24], 0.21, 0.152)
    bolt(g, x, 0.856, 2.265, 0.146)
  }
}
