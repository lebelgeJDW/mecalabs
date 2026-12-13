import { M, cylinder, disc, ring, bolt, box, group, PI } from '../core/metal.js'
import { alloy, lightAlloy, polymer } from '../core/hardware.js'
import {
  flank,
  cylinders,
  face,
  port,
  fin,
  boss,
  skirt,
  saddles,
  rail,
  sidePad,
  flange,
  oilPan,
  column,
} from '../core/casting.js'
import { cycle, bore } from './catalog.js'
import { deckY } from './dimensions.js'

// The water jacket follows the four bores. Its outer wall is comparatively
// straight with a wide recess at the gearbox end and oil returns on the sides.
export const boreRadius = bore / 2 + 0.033
const { bores, webs, half, shell, inner, section } = cylinders(4, cycle.pitch, boreRadius)
export function barrel(parent, side) {
  const g = flank(parent, side)
  shell(g, alloy, [
    [1.971, 2.214, 2.022, 0.18, 0.194],
    [2.442, 2.031, 1.746, 0.164, 0.15],
    [3.52, 1.814, 1.522, 0.244, 0.092],
    [4.414, 1.775, 1.506, 0.283, 0.114],
    [5.486, 1.998, 1.792, 0.144, 0.186],
  ])
  const island = [...inner(boreRadius), ...inner(1.362).reverse()]
  face(g, M.cast, island, deckY - 0.062, 0.97)
  face(g, M.rim, island, deckY, 0.073, [], 0.005)
  face(g, M.deep, [...inner(1.362), ...inner(1.654).reverse()], 5.501, 0.061, [], 0.005)
  const outline = section(1.965, 1.842, 0.16, 0.279, 1.635)
  const holes = webs.map((x) => port(x, 1.397, 0.144))
  for (const [i, x] of bores.entries()) {
    if (side < 0 || i === 2) holes.push(port(x, 1.789, 0.087, 0.789))
  }
  face(g, alloy, outline, deckY - 0.157, 0.859, holes, 0.017)
  face(g, M.rim, outline, deckY, 0.179, holes, 0.009)
  for (const x of webs) {
    column(g, alloy, x, 1.552, 2.263, deckY - 0.21, 0.282, 0.242)
    fin(g, lightAlloy, [x, 2.04, 2.227], [x, 5.586, 1.954], 0.205, 0.492)
    boss(g, alloy, x, 5.337, 2.042, 0.206, 0.454)
  }
  for (const x of [-2.7, 2.7]) {
    sidePad(
      g,
      alloy,
      [
        [x - 1.189, 2.15],
        [x - 0.706, 4.873],
        [x + 0.76, 4.971],
        [x + 1.238, 2.15],
      ],
      1.788,
      0.279,
    )
    for (const d of [-1, 1]) {
      fin(g, alloy, [x + d * 0.462, 4.96, 2.146], [x + d * 0.593, 2.34, 2.269], 0.083, 0.277)
      fin(g, alloy, [x, 5.374, 2.112], [x + d * 1.194, 4.921, 2.048], 0.091, 0.365)
    }
    for (const y of [2.83, 3.319, 3.986, 4.551])
      fin(g, lightAlloy, [x - 0.97, y, 2.122], [x + 0.984, y, 2.122], 0.081, 0.366)
    boss(g, alloy, x, 2.751, 2.226, 0.223, 0.62)
  }
  if (side === 1) {
    for (const x of [-4.56, -0.39, 4.485]) {
      boss(g, alloy, x, 4.614, 2.34, 0.268, 0.813)
      fin(g, alloy, [x, 4.577, 2.27], [x + 0.514, 2.149, 2.285], 0.167, 0.646)
    }
    cylinder(g, alloy, -0.524, 5.717, 1.94, 0.152, 9.633, 'x')
  } else {
    // Timing-end pump mounting and the inclined return under the inlet ports.
    sidePad(
      g,
      alloy,
      [
        [-5.58, 2.03],
        [-5.284, 5.47],
        [-4.241, 5.54],
        [-3.676, 3.023],
        [-4.22, 2.06],
      ],
      1.631,
      0.811,
      [port(-4.796, 3.04, 0.581)],
    )
    ring(g, M.rim, -4.796, 3.04, 2.462, 0.704, 0.591, 0.125, 'z')
    cylinder(g, lightAlloy, 1.31, 4.908, 2.061, 0.188, 7.342, 'x')
    fin(g, alloy, [-1.761, 5.304, 2.236], [0.74, 2.184, 2.267], 0.202, 0.592)
    for (const x of [-1.4, 0.606, 3.741]) boss(g, alloy, x, 4.91, 2.45, 0.286, 0.704)
  }
}

export function casing(parent, side) {
  const g = flank(parent, side)
  skirt(g, alloy, half, [
    [-1.874, 2.178, 1.829, 0.285],
    [-1.63, 2.031, 1.725, 0.223],
    [-0.55, 1.913, 1.728, 0.165],
    [0.68, 1.992, 1.687, 0.134],
    [1.499, 2.193, 1.754, 0.182],
    [2.044, 2.204, 1.768, 0.212],
  ])
  saddles(g, alloy, webs, { top: 1.961, base: -1.749, span: 1.958, thick: 0.424, cap: 0.896 })
  rail(g, lightAlloy, half + 0.319, -1.944, 2.311, [...webs, ...bores])
  for (const [i, x] of webs.entries()) {
    const dx = i < 2 ? 1 : -1
    fin(g, lightAlloy, [x, -1.776, 2.35], [x, 2.035, 2.283], 0.157, 0.517)
    boss(g, alloy, x, 1.468, 2.497, 0.271, 0.584)
    if (i === 2) continue
    fin(g, alloy, [x, -1.673, 2.239], [x + dx * 1.26, 0.863, 2.187], 0.157, 0.44)
    boss(g, alloy, x + dx * 1.26, 0.863, 2.33, 0.23, 0.49)
  }
  fin(g, alloy, [-5.5, 1.654, 2.328], [5.49, 1.654, 2.328], 0.133, 0.396)
  if (side < 0) {
    cylinder(g, alloy, 0.51, 0.313, 2.003, 0.282, 9.775, 'x')
    for (const x of [-1.4, 0.459]) boss(g, lightAlloy, x, 0.28, 2.529, 0.443, 0.703)
  } else {
    sidePad(
      g,
      alloy,
      [
        [-5.492, -1.451],
        [-4.513, -1.52],
        [-3.419, 1.693],
        [-5.499, 1.9],
      ],
      1.78,
      0.687,
    )
    for (const x of [-5.102, -4.31]) boss(g, alloy, x, 1.186, 2.681, 0.262, 0.438)
  }
}

export function rearPlate(g) {
  flange(
    g,
    alloy,
    -5.911,
    0.544,
    [
      [-4.747, 0.51],
      [-4.828, 1.873],
      [-4.14, 2.432],
      [-3.616, 3.317],
      [-2.615, 3.895],
      [2.301, 3.895],
      [3.406, 3.245],
      [3.937, 1.532],
      [3.834, -0.373],
      [3.407, -2.36],
      [2.076, -3.479],
      [-2.122, -3.479],
      [-3.121, -2.734],
      [-3.61, -1.164],
    ],
    [-4.021, 1.444, 0.696],
    [
      [-4.423, 2.092],
      [-3.02, 3.579],
      [-1.514, 3.745],
      [1.46, 3.745],
      [3.232, 3.032],
      [3.636, 1.138],
      [3.328, -1.728],
      [2.32, -3.01],
      [-2.442, -2.841],
      [-3.367, -0.471],
    ],
  )
  for (let i = 0; i < 12; i++) {
    const p = group(g, -6.027)
    p.rotation.x = (i * PI) / 6
    box(p, alloy, 0.035, 2.01, 0, 0.148, 2.19, 0.116, 0.039)
  }
}

export function sump(g) {
  oilPan(g, alloy, 2.31, [
    [-5.739, -2.818, 2.079],
    [-5.489, -2.931, 2.16],
    [-2.94, -2.969, 2.146],
    [-1.626, -3.104, 2.236],
    [-0.898, -3.451, 2.214],
    [0.234, -3.77, 2.278],
    [4.89, -3.74, 2.26],
    [5.94, -3.589, 2.18],
    [6.423, -3.296, 2.011],
    [6.654, -3.154, 1.996],
  ])
  face(
    g,
    polymer,
    [
      [-1.56, -1.436],
      [-0.797, -2.154],
      [4.971, -2.154],
      [6.484, -1.462],
      [6.52, 1.442],
      [4.964, 2.12],
      [-0.958, 2.12],
      [-1.623, 1.39],
    ],
    -3.508,
    0.437,
    [],
    0.139,
  )
  for (const side of [-1, 1]) {
    const a = flank(g, side)
    for (let i = 0; i < 10; i++) {
      const x = (-5.318 + i * 1.274) * side
      column(a, alloy, x, 2.191, -2.549, -2, 0.183, 0.212)
      bolt(a, x, -2.582, 2.191, 0.12, 'y').rotation.x = PI
      if (i >= 4) fin(a, alloy, [x, -2.236, 2.32], [x - 0.331 * side, -3.459, 2.174], 0.126, 0.428)
    }
    for (let i = 0; i < 6; i++)
      bolt(a, side * (-0.456 + 1.05 * i), -3.987, 1.931, 0.111, 'y').rotation.x = PI
  }
  for (let i = -2; i <= 2; i++) box(g, M.dark, 2.409, -3.973, 0.47 * i, 6.972, 0.122, 0.217, 0.049)
  disc(g, M.rim, 0.24, -3.94, 0.52, 0.339, 0.157)
  bolt(g, 0.24, -4.04, 0.52, 0.229, 'y', M.bronze).rotation.x = PI
}
