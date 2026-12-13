import { M, cylinder, ring, disc } from '../core/metal.js'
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
import { deckY } from './dimensions.js'

const { bores, webs, half, shell, section } = cylinders(6, cycle.pitch, 1.375)
// BMW ST1926, fig. on p. 15. The wide outer lands close the jacket.
// Discrete oil returns and paired coolant windows pierce the deck.
export function barrel(parent, side) {
  const g = flank(parent, side)
  shell(g, lightAlloy, [
    [2.04, 2.25, 2.144, 0.174, 0.26],
    [2.43, 2.14, 1.874, 0.18, 0.23],
    [3.77, 1.84, 1.526, 0.246, 0.166],
    [6.68, 1.91, 1.811, 0.119, 0.182],
    [deckY - 0.174, 2.052, 1.943, 0.163, 0.263],
  ])
  const holes = []
  for (const [i, x] of webs.entries()) {
    holes.push(port(x, 1.465, 0.162))
    if (i && i < 6) holes.push(port(x, 1.883, 0.121, 0.297))
    column(g, alloy, x, 1.677, 2.41, deckY - 0.194, 0.258, 0.394)
  }
  for (const [i, x] of bores.entries()) {
    for (const s of [-1, 1]) holes.push(port(x + s * 0.835, 1.344, 0.116, 0.308, -s * 0.511))
    holes.push(i === 1 || i === 4 ? port(x, 1.718, 0.231) : port(x, 1.703, 0.156, 0.439))
  }
  face(g, M.bright, section(2.117, 2.049, 0.14, 0.322), deckY, 0.21, holes)
  // Tall cast trunks kick out toward the main bearings, unlike the M54 lattice.
  for (const x of webs.slice(1, -1)) {
    column(g, lightAlloy, x, 1.99, 4.13, deckY - 0.16, 0.297, 0.348)
    cylinder(g, alloy, x, 4.313, 2.009, 0.357, 0.45)
    column(g, alloy, x, 2.081, 2.08, 4.149, 0.393, 0.585)
    fin(g, lightAlloy, [x, 4.321, 2.397], [x, 2.055, 2.71], 0.168, 0.467)
    boss(g, lightAlloy, x, 4.291, 2.939, 0.272, 0.974)
    for (const s of [-1, 1]) fin(g, alloy, [x, 4.233, 2.62], [x + s * 0.91, 2.147, 2.313], 0.126, 0.666)
  }
  for (const x of [-7.04, 5.51]) boss(g, lightAlloy, x, 6.458, 2.45, 0.259, 0.734)
  cylinder(g, alloy, 0, 4.156, 1.818, 0.235, 17.119, 'x')
  if (side < 0) {
    // Water connection and oil filter module on distinct machined mounting pads.
    const pad = [
      [3.63, 3.54],
      [3.22, 4.86],
      [3.32, 5.744],
      [4.12, 6.078],
      [5.55, 5.757],
      [5.97, 4.31],
      [5.24, 3.465],
      [4.91, 2.52],
      [4.114, 2.56],
    ]
    const windows = [
      port(4.58, 3.698, 0.498),
      port(4.107, 5.102, 0.324, 0.459, 0.62),
      port(5.036, 5.058, 0.229, 0.477, -0.8),
    ]
    sidePad(g, alloy, pad, 2.397, 1.22, windows)
    sidePad(g, M.bright, pad, 3.049, 0.081, windows)
    for (const [x, y] of [
      [3.5, 4.37],
      [4.16, 2.784],
      [5.716, 4.296],
      [5.157, 5.69],
    ])
      boss(g, lightAlloy, x, y, 3.167, 0.17, 0.77)
    boss(g, alloy, 2.297, 6.063, 2.347, 0.683, 0.66, 0.733)
    const pump = [
      [-8.688, 3.937],
      [-8.688, 6.457],
      [-7.795, 6.457],
      [-6.181, 4.988],
      [-6.618, 3.537],
      [-7.668, 3.482],
    ]
    sidePad(g, alloy, pump, 2.117, 0.85, [port(-7.474, 4.414, 0.491, 0.384)])
    for (const y of [5.252, 6.175]) boss(g, lightAlloy, -8.417, y, 2.945, 0.212, 1.205)
  } else {
    for (const x of [-6.86, -1.318, 4.238]) {
      boss(g, lightAlloy, x, 5.4, 2.278, 0.338, 0.568)
      fin(g, lightAlloy, [x, 5.328, 2.194], [x + 0.67, 4.18, 2.017], 0.143, 0.427)
    }
    for (const h of [2.26, 3.01, 4.6, 5.9])
      fin(g, lightAlloy, [-8.58, h, 2.819], [-6.49, h + 0.76, 2.018], 0.135, 1.239)
    disc(g, alloy, 8.514, 4.882, 0.935, 0.842, 0.64, 'x')
    ring(g, M.rim, 8.841, 4.882, 0.935, 0.832, 0.52, 0.085, 'x')
  }
}
export function casing(parent, side) {
  const g = flank(parent, side)
  // Returns behind the chain housing flank the sprockets and connect the mounting face.
  const end = -side
  sidePad(
    g,
    alloy,
    [
      [8.421 * end, -1.799],
      [10.144 * end, -1.861],
      [10.144 * end, 2.36],
      [8.501 * end, 2.185],
    ],
    1.914,
    0.435,
  )
  for (const h of [-1.34, 0.01, 1.33]) {
    fin(g, lightAlloy, [8.211 * end, h, 2.211], [10.143 * end, h + 0.18, 2.923], 0.178, 0.997)
  }
  skirt(g, lightAlloy, half, [
    [-1.85, 2.181, 1.86, 0.241],
    [-1.481, 2.089, 1.765, 0.207],
    [-0.259, 1.94, 1.732, 0.191],
    [0.766, 2.043, 1.789, 0.219],
    [2.127, 2.245, 1.906, 0.25],
  ])
  saddles(g, alloy, webs, { top: 2.08, base: -1.801, span: 1.955, thick: 0.473, cap: 0.946 })
  rail(g, lightAlloy, half + 0.32, -1.948, 2.51, [...webs, ...bores])
  for (const x of webs) {
    column(g, alloy, x, 2.112, -1.762, 2.076, 0.267, 0.224)
    boss(g, lightAlloy, x, 1.89, 2.761, 0.261, 0.775)
    boss(g, lightAlloy, x, -1.238, 2.633, 0.232, 0.668)
    for (const s of [-1, 1]) {
      if (Math.abs(x + s * 0.346) > half) continue
      fin(g, lightAlloy, [x, 1.957, 2.593], [x + s * 1.41, -1.671, 2.34], 0.156, 0.625)
      fin(g, alloy, [x, -1.31, 2.5], [x + s * 0.716, 0.138, 2.331], 0.124, 0.467)
    }
  }
  fin(g, lightAlloy, [-8.62, 1.92, 2.618], [8.62, 1.92, 2.618], 0.111, 0.626)
  for (const x of [-side * 7.964, -side * 6.67, side * 7.41]) {
    const h = x * side < 0 ? 3.47 : 2.85
    column(g, alloy, x, h, -1.87, -1.42, 0.235)
    for (const s of [-1, 1])
      fin(g, alloy, [x, -1.592, h + 0.126], [x + s * 0.47, 0.55, 2.12], 0.19, h - 1.785)
    face(
      g,
      alloy,
      [
        [x - 0.536, 2],
        [x + 0.55, 2],
        [x + 0.229, h + 0.154],
        [x - 0.216, h + 0.154],
      ],
      -1.587,
      0.272,
      [port(x, h - 0.084, 0.103)],
    )
  }
}

export const rearPlate = (g) =>
  flange(
    g,
    lightAlloy,
    -10.318,
    1.798,
    [
      [-4.16, -1.641],
      [-4.527, -0.418],
      [-4.616, 0.974],
      [-3.896, 2.328],
      [-2.316, 3.294],
      [-1.58, 3.316],
      [1.294, 3.316],
      [2.632, 2.843],
      [3.99, 1.302],
      [4.031, -0.716],
      [3.378, -1.684],
      [2.044, -2.292],
      [-2.347, -2.292],
    ],
    [-3.256, 1.013, 0.804],
    [
      [-3.776, -1.531],
      [-4.392, 0.18],
      [-3.701, 2.23],
      [-1.976, 3.12],
      [1.214, 3.169],
      [3.47, 1.533],
      [3.784, -0.713],
      [2.127, -1.967],
    ],
  )
