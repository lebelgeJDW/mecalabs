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
  endPlate,
} from '../core/casting.js'
import { cycle } from './catalog.js'

const { bores, webs, half, shell, section } = cylinders(6, cycle.pitch, 1.377)
const top = 6.587

// M54. The jacket follows the six bores almost to the deck. Separate
// machined lands surround the curved water slots and the paired drillings.
export function barrel(parent, side) {
  const g = flank(parent, side)
  shell(g, alloy, [
    [2.04, 2.24, 2.05, 0.14, 0.23],
    [2.25, 2.18, 1.91, 0.17, 0.22],
    [2.82, 1.94, 1.52, 0.38, 0.19],
    [3.69, 1.756, 1.28, 0.49, 0.18],
    [6.11, 1.769, 1.32, 0.56, 0.18],
    [6.36, 1.81, 1.39, 0.59, 0.22],
  ])
  const holes = []
  for (const x of webs) {
    column(g, alloy, x, 1.42, 2.33, 6.39, 0.385, 0.31)
    holes.push(port(x, 1.354, 0.147), port(x, 1.726, 0.119))
  }
  for (const x of bores) {
    for (const s of [-1, 1]) {
      holes.push(port(x + s * 0.405, 1.568, 0.083, 0.46, -s * 0.245))
    }
  }
  face(g, M.rim, section(1.855, 1.45, 0.64, 0.31), top, 0.254, holes)
  for (const i of [1, 3, 5]) {
    const x = webs[i]
    // Upper sensor and the triangulated pads over the engine mounting rail.
    boss(g, lightAlloy, x, 5.46, 2.151, 0.249, 0.605)
    fin(g, alloy, [x, 5.25, 1.963], [x, 3.54, 2.03], 0.176, 0.45)
    sidePad(
      g,
      alloy,
      [
        [x - 0.71, 2.33],
        [x - 0.62, 3.26],
        [x - 0.37, 3.59],
        [x + 0.42, 3.59],
        [x + 0.73, 2.33],
      ],
      2.055,
      0.43,
    )
    for (let j = -2; j <= 2; j++) {
      const a = x + j * 0.19
      fin(g, lightAlloy, [a - 0.18, 2.49, 2.323], [a + 0.15, 3.25, 2.323], 0.068, 0.115)
      fin(g, lightAlloy, [a + 0.18, 2.49, 2.323], [a - 0.15, 3.25, 2.323], 0.068, 0.115)
    }
  }
  // Cast longitudinal oil gallery and its threaded plugs.
  cylinder(g, alloy, 0, 3.58, 1.912, 0.179, 16.88, 'x', 22)
  for (const x of [webs[2], webs[4]]) boss(g, M.cast, x, 3.57, 2.35, 0.265, 0.75)
  for (const s of [-1, 1]) fin(g, alloy, [s * 5.79, 3.57, 2.09], [s * 8.46, 5.91, 2.03], 0.15, 0.59)
  if (side < 0) {
    // Oil filter stand and the rectangular return at the front of the intake face.
    const ports = [port(-7.34, 4.52, 0.402, 0.431), port(-7.34, 3.47, 0.2, 0.79)]
    const base = [
      [-8.41, 3.04],
      [-8.41, 5.36],
      [-6.59, 5.36],
      [-6.27, 4.67],
      [-6.27, 3.04],
    ]
    sidePad(g, alloy, base, 2.089, 0.93, ports)
    sidePad(g, M.rim, base, 2.594, 0.095, ports)
    face(
      g,
      alloy,
      [
        [-7.76, 1.45],
        [-6.11, 1.45],
        [-6.11, 2.53],
        [-6.4, 2.85],
        [-7.59, 2.85],
        [-7.76, 2.6],
      ],
      top - 0.035,
      1.215,
      [port(-6.96, 2.236, 0.388, 0.422)],
      0.048,
    )
    for (const x of [-8.11, -6.61]) for (const y of [3.16, 5.134]) boss(g, alloy, x, y, 2.696, 0.163, 0.526)
  } else {
    // Circular coolant outlet in the timing end casting.
    cylinder(g, alloy, 7.89, 4.35, 1.89, 1.065, 1.69, 'x')
    ring(g, M.rim, 8.755, 4.35, 1.89, 1.077, 0.79, 0.162, 'x')
    disc(g, M.deep, 8.784, 4.35, 1.89, 0.78, 0.045, 'x')
    for (const x of [-6.74, -2.36, 3.11]) boss(g, alloy, x, 4.27, 2.112, 0.21, 0.65)
  }
}
export function casing(parent, side) {
  const g = flank(parent, side)
  skirt(g, alloy, half, [
    [-1.88, 2.14, 1.78, 0.248],
    [-1.51, 2.03, 1.73, 0.227],
    [0.78, 2.016, 1.72, 0.224],
    [1.69, 2.16, 1.784, 0.233],
    [2.14, 2.27, 1.752, 0.23],
  ])
  saddles(g, alloy, webs, { top: 2.08, base: -1.78, span: 1.923 })
  rail(g, lightAlloy, half + 0.28, -1.944, 2.389, [...webs, ...bores])
  for (const y of [-1.22, -0.46, 0.31, 1.26]) {
    fin(g, alloy, [-8.57, y, 2.304], [8.57, y, 2.304], 0.099, 0.364)
  }
  for (const x of webs) {
    for (const s of [-1, 1]) {
      if (Math.abs(x + s * 0.269) > 8.62) continue
      fin(g, alloy, [x + s * 0.272, -1.78, 2.408], [x + s * 0.189, 2.14, 2.361], 0.133, 0.417)
    }
    for (const y of [-1.19, 1.31]) boss(g, alloy, x, y, 2.485, 0.213, 0.527)
  }
  for (const x of bores) fin(g, alloy, [x, -1.78, 2.31], [x, 2.12, 2.29], 0.106, 0.38)
  for (const x of [webs[1], webs[4], webs[5]]) {
    boss(g, alloy, x, 2.043, 2.691, 0.257, 0.733)
    for (const s of [-1, 1]) fin(g, alloy, [x, 1.94, 2.601], [x + s * 0.75, 0.34, 2.33], 0.142, 0.498)
  }
  for (const y of [-1.65, 0.21, 1.58]) {
    const x = -side
    face(
      g,
      alloy,
      [
        [8.53 * x, 1.84],
        [6.36 * x, 1.97],
        [8.54 * x, 3.72],
      ],
      y,
      0.138,
      [],
      0.02,
    )
  }
  // Boss on the front bulkhead, concentric with the damper.
  if (side === 1)
    endPlate(
      g,
      lightAlloy,
      [
        [0.54, -1.39],
        [1.76, -1.62],
        [1.98, 0.83],
        [1.52, 1.68],
        [0.54, 1.39],
      ],
      8.77,
      0.156,
      [port(1.29, 0.41, 0.243)],
    )
}

export const rearPlate = (g) =>
  flange(
    g,
    alloy,
    -8.963,
    0.891,
    [
      [-5.66, 0.25],
      [-5.82, 1.39],
      [-5.43, 2.52],
      [-4.42, 2.763],
      [-2.58, 4.285],
      [-1.85, 4.407],
      [1.734, 4.067],
      [3.023, 3.636],
      [4.4, 1.59],
      [4.649, 0.29],
      [4.017, -1.876],
      [2.546, -2.16],
      [-3.234, -2.184],
      [-4.765, -1.432],
    ],
    [-4.875, 1.67, 0.81],
    [
      [-5.37, 0.208],
      [-3.486, 3.32],
      [-1.567, 4.16],
      [1.33, 3.972],
      [3.07, 3.432],
      [4.409, 0.52],
      [3.786, -1.741],
      [-3.243, -1.985],
    ],
  )
