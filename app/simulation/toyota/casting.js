import { M, disc, ring, cylinder } from '../core/metal.js'
import { alloy, lightAlloy } from '../core/hardware.js'
import {
  flange,
  flank,
  cylinders,
  face,
  port,
  fin,
  boss,
  column,
  skirt,
  saddles,
  rail,
  sidePad,
} from '../core/casting.js'
import { cycle } from './catalog.js'
const { bores, webs, half, shell, section, inner } = cylinders(4, cycle.pitch, 1.275)
const top = 5.237
// SAE 981087 fig. 18. The four liners form one continuous central island.
// The outer jacket has a separate rim, with a real open gap between them.
export function barrel(parent, side) {
  const g = flank(parent, side)
  shell(g, alloy, [
    [1.814, 2.072, 1.934, 0.21, 0.236],
    [2.214, 1.968, 1.651, 0.332, 0.168],
    [3.014, 1.789, 1.422, 0.438, 0.116],
    [4.413, 1.762, 1.36, 0.539, 0.164],
  ])
  const island = [...inner(1.275), ...inner(1.466).reverse()]
  face(g, M.cast, island, top - 0.054, 0.832, [], 0.011)
  face(g, M.rim, island, top, 0.062, [], 0.006)
  // Recess floor and gallery, narrower at the bridges between adjacent bores.
  face(g, M.deep, [...inner(1.467), ...inner(1.632).reverse()], 4.432, 0.064, [], 0.003)
  const holes = webs.map((x) => port(x, 1.394, 0.151))
  if (side === 1) {
    for (const x of [-4.41, 1.57, 4.27]) holes.push(port(x, 1.867, 0.157, 0.428, 0.071))
  } else {
    for (const x of [-4.498, 3.97]) holes.push(port(x, 1.862, 0.147, 0.396, -0.063))
  }
  // Local ears on the water side carry the irregular drain drillings.
  function perimeter(height) {
    const p = section(height, 1.637, 0.431, 0.39, 1.625)
    for (const v of p.slice(inner(1.625).length + 2)) {
      for (const hole of holes.slice(5)) {
        const distance = Math.max(0, Math.abs(hole.getPoint(0.25).x - v[0]) - 0.36)
        v[1] = Math.max(v[1], 2.171 - Math.pow(distance, 2) * 1.8)
      }
    }
    return p
  }
  face(g, alloy, perimeter(1.819), top - 0.146, 0.752, holes, 0.017)
  face(g, lightAlloy, perimeter(1.92), top, 0.176, holes, 0.013)
  for (const x of webs) column(g, lightAlloy, x, 1.559, 2.142, top - 0.166, 0.303, 0.405)
  for (const [i, x] of bores.entries()) {
    const d = i % 2 ? 1 : -1
    for (const a of [-1, 1]) {
      fin(g, lightAlloy, [x + a * 0.726, 1.901, 2.187], [x + a * 0.658, 3.97, 1.808], 0.111, 0.431)
    }
    if (i === 1 || i === 2) boss(g, alloy, x + d * 0.233, 3.815, 1.99, 0.224, 0.343)
  }
  if (side < 0) {
    // Integrated water-pump chamber and inlet casting, with a triangular machined flange.
    const pad = [
      [-5.812, 1.926],
      [-5.84, 3.825],
      [-5.018, 4.176],
      [-3.619, 3.148],
      [-3.348, 2.282],
      [-4.377, 1.867],
    ]
    sidePad(g, lightAlloy, pad, 2.13, 0.934, [port(-4.728, 2.945, 0.684)])
    ring(g, M.rim, -4.728, 2.945, 2.661, 0.813, 0.621, 0.187, 'z')
    disc(g, M.deep, -4.728, 2.945, 2.153, 0.609, 0.17, 'z')
    for (const [x, y] of [
      [-5.533, 3.638],
      [-3.907, 2.994],
      [-5.34, 2.116],
    ])
      boss(g, alloy, x, y, 2.734, 0.211, 0.551)
    cylinder(g, alloy, 0, 2.87, 1.794, 0.199, 7.785, 'x')
  } else {
    for (const x of [-4.427, 3.113, 4.64]) boss(g, lightAlloy, x, 3.123, 2.238, 0.259, 0.847)
    fin(g, alloy, [-5.19, 3.072, 2.183], [-2.847, 2.848, 2.088], 0.125, 0.587)
  }
}
export function casing(parent, side) {
  const g = flank(parent, side)
  skirt(g, alloy, half, [
    [-1.852, 2.081, 1.799, 0.217],
    [-1.389, 1.994, 1.66, 0.196],
    [-0.22, 2.083, 1.747, 0.192],
    [0.17, 2.12, 1.796, 0.19],
    [1.88, 2.017, 1.689, 0.221],
  ])
  saddles(g, lightAlloy, webs, { top: 1.876, base: -1.773, span: 1.873, thick: 0.443 })
  rail(g, lightAlloy, half + 0.308, -1.949, 2.193, [...webs, ...bores])
  // The machined horizontal joint and paired ribs identify the lower bearing frame.
  rail(g, M.rim, half + 0.252, -0.136, 2.31, webs)
  for (const x of webs) {
    for (const s of [-1, 1]) {
      if (Math.abs(x + s * 0.517) > half) continue
      fin(g, alloy, [x + s * 0.383, -1.697, 2.233], [x + s * 0.48, 1.873, 2.26], 0.147, 0.378)
    }
    column(g, lightAlloy, x, 2.09, -1.738, 1.867, 0.227, 0.268)
    boss(g, alloy, x, 0.819, 2.462, 0.221, 0.455)
  }
  for (const y of [0.759, 1.696]) fin(g, alloy, [-5.81, y, 2.166], [5.73, y, 2.166], 0.117, 0.282)
  for (const x of bores) fin(g, alloy, [x - 0.884, -1.723, 2.177], [x + 0.701, -0.04, 2.299], 0.133, 0.399)
  const rear = -side
  for (const y of [-1.25, 0.148, 1.316]) {
    face(
      g,
      alloy,
      [
        [rear * 3.436, 2.07],
        [rear * 5.91, 2.001],
        [rear * 5.898, 3.47],
      ],
      y,
      0.138,
      [],
      0.025,
    )
  }
  if (side < 0) boss(g, alloy, 4.359, 0.61, 2.808, 0.47, 1.042, 0.71)
}

export const rearPlate = (g) =>
  flange(
    g,
    alloy,
    -6.21,
    0.821,
    [
      [-4.432, 0.636],
      [-4.408, 1.981],
      [-3.951, 2.24],
      [-3.272, 2.218],
      [-2.139, 3.406],
      [0.874, 3.6],
      [2.521, 2.52],
      [3.163, 1.235],
      [3.231, -0.64],
      [2.701, -1.836],
      [1.776, -2.02],
      [-2.74, -2.013],
      [-3.774, -1.23],
    ],
    [-3.533, 1.21, 0.627],
    [
      [-4.201, 0.449],
      [-2.296, 3.046],
      [1.019, 3.42],
      [2.456, 2.318],
      [3.043, 0.716],
      [2.581, -1.681],
      [-2.624, -1.845],
    ],
  )
