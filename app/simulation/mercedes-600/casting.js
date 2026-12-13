import { M, PI, TAU, group, disc, ring, cylinder, bolt, box } from '../core/metal.js'
import { alloy, lightAlloy } from '../core/hardware.js'
import {
  flank,
  cylinders,
  face,
  port,
  fin,
  boss,
  column,
  saddles,
  rail,
  loft,
  sidePad,
  endPlate,
} from '../core/casting.js'
import { cycle, stagger, bankAngle } from './catalog.js'
import { top } from './dimensions.js'

const { bores, webs, section, shell } = cylinders(6, cycle.pitch, 1.244)
// The offset between the two banks leaves space for each pair of connecting rods.
export function barrel(parent) {
  for (const sign of [-1, 1]) {
    const bank = group(parent, sign * stagger)
    bank.rotation.x = bankAngle(sign === 1 ? 1 : 7)
    for (const side of [-1, 1]) {
      const g = flank(bank, side)
      shell(g, alloy, [
        [2.133, 1.843, 1.546, 0.24, 0.079],
        [2.619, 1.71, 1.352, 0.337, 0.099],
        [3.657, 1.58, 1.176, 0.443, 0.068],
        [top - 0.393, 1.607, 1.273, 0.354, 0.065],
        [top - 0.16, 1.704, 1.475, 0.281, 0.081],
      ])
      const holes = webs.map((x) => port(x, 1.387, 0.143))
      for (const x of bores) {
        for (const s of [-1, 1]) holes.push(port(x + s * 0.594, 1.372, 0.095, 0.46, -s * 0.425))
        if (sign === side) holes.push(port(x, 1.505, 0.079))
      }
      face(g, lightAlloy, section(1.776, 1.567, 0.278, 0.119), top, 0.187, holes)
      for (const [i, x] of webs.entries()) {
        column(g, alloy, x, 1.397, 2.214, top - 0.14, 0.231, 0.277)
        if (sign !== side) continue
        const z = i === 0 || i === 6 ? 1.856 : 2.021
        boss(g, lightAlloy, x, 4.995, z, 0.194, 0.662)
        boss(g, lightAlloy, x, 2.638, z, 0.213, 0.609)
        fin(g, alloy, [x, 2.359, z - 0.09], [x, 5.15, z - 0.088], 0.183, 0.573)
      }
      if (sign !== side) continue
      for (const [i, x] of bores.entries()) {
        const y = i === 0 || i === 5 ? 3.95 : 3.62
        const r = i === 0 || i === 5 ? 0.414 : 0.261
        boss(g, alloy, x, y, 1.925, r, 0.531, 0.57)
        for (const d of [-1, 1]) {
          fin(g, lightAlloy, [x, y, 1.858], [x + d * 0.978, 2.425, 1.815], 0.117, 0.541)
        }
        if (i === 2 || i === 3) fin(g, alloy, [x, 3.8, 1.839], [x, top - 0.159, 1.676], 0.132, 0.42)
      }
      cylinder(g, lightAlloy, 0, 2.7, 1.735, 0.137, 15.845, 'x', 22)
      fin(g, alloy, [-8.036, 5.181, 1.761], [8.036, 5.181, 1.761], 0.115, 0.433)
    }
  }
  // The central spine joins the inner flanks above the crank tunnel.
  const spine = [
    [-7.91, -0.55],
    [7.91, -0.55],
    [7.91, 0.55],
    [-7.91, 0.55],
  ]
  face(parent, alloy, spine, 3.315, 0.895, [], 0.089)
  for (const x of webs.slice(1, -1)) {
    ring(parent, lightAlloy, x, 3.346, 0, 0.24, 0.114, 0.212)
    disc(parent, M.oil, x, 3.327, 0, 0.111, 0.048)
  }
}

// Scalloped bedplate with seven separate saddles, open on both sides of
// the crank centreline. The shoulders widen toward the cylinder banks.
function edge(l, r, wave) {
  const pts = []
  for (let i = 0; i <= 120; i++) {
    const t = i / 120,
      x = (2 * t - 1) * l
    pts.push([x, r + wave * Math.cos(12 * PI * t) - Math.max(0, Math.abs(x) - l + 0.36) * 0.629])
  }
  return pts
}
export function casing(parent) {
  for (const side of [-1, 1]) {
    const g = flank(parent, side)
    const wall = (l, r, w) => [
      [-l, 1.97],
      [-l + 0.489, 2.043],
      [l - 0.489, 2.043],
      [l, 1.97],
      ...edge(l, r, w).reverse(),
    ]
    loft(g, alloy, [
      [-1.62, wall(8.071, 2.71, 0.144)],
      [-1.374, wall(8.076, 2.499, 0.154)],
      [-0.64, wall(8.126, 2.384, 0.104)],
      [0.115, wall(8.151, 2.492, 0.094)],
      [0.527, wall(8.199, 2.681, 0.136)],
      [1.365, wall(8.21, 2.909, 0.157)],
      [1.744, wall(8.213, 2.588, 0.06)],
      [2.212, wall(8.215, 2.274, 0.082)],
    ])
    saddles(g, alloy, webs, { top: 2.163, base: -1.597, span: 2.172, thick: 0.419, cap: 0.862 })
    rail(g, lightAlloy, 8.131, -1.685, 2.772, webs)
    rail(g, M.rim, 8.153, -0.065, 2.691, webs)
    for (const [i, x] of webs.entries()) {
      const z = i === 0 || i === 6 ? 2.708 : 2.869
      column(g, alloy, x, 2.543, -1.493, 0.36, 0.25, 0.316)
      fin(g, alloy, [x, -1.391, z], [x, 1.435, 3.062], 0.227, 0.681)
      boss(g, lightAlloy, x, 0.643, z + 0.252, 0.222, 0.736)
      if (i === 6) continue
      const c = x + cycle.pitch / 2
      for (const d of [-1, 1]) {
        fin(g, alloy, [c, -1.498, 2.555], [c + d * 1.117, 0.673, z + 0.066], 0.139, 0.475)
      }
      if (i === 1 || i === 4) {
        sidePad(
          g,
          alloy,
          [
            [c - 0.769, 0.322],
            [c - 0.577, -0.82],
            [c + 0.471, -1.15],
            [c + 0.748, 0.219],
            [c + 0.305, 1.085],
          ],
          2.782,
          0.626,
        )
        for (const d of [-1, 1]) boss(g, lightAlloy, c + d * 0.426, 0.086, 3.184, 0.203, 0.415)
      } else {
        boss(g, alloy, c, -0.625, 2.624, 0.296, 0.448, 0.671)
      }
    }
    cylinder(g, lightAlloy, 0, -1.255, 2.57, 0.156, 15.51, 'x', 26)
  }
  // Flange and seal carrier around the output shaft.
  ring(parent, alloy, -8.25, 0, 0, 3.482, 2.952, 0.344, 'x')
  ring(parent, M.rim, -8.45, 0, 0, 3.44, 3.21, 0.06, 'x')
  ring(parent, M.cast, -8.26, 0, 0, 1.071, 0.812, 0.454, 'x')
  for (let j = 0; j < 16; j++) {
    const a = group(parent)
    a.rotation.x = (TAU * (j + 0.5)) / 16
    ring(a, lightAlloy, -8.198, 3.436, 0, 0.192, 0.093, 0.554, 'x')
    if (j % 2 === 0)
      endPlate(
        a,
        alloy,
        [
          [-0.33, 0.94],
          [0.273, 0.94],
          [0.136, 3.08],
          [-0.139, 3.08],
        ],
        -8.259,
        0.231,
      )
  }
}
export function sump(g) {
  const tray = (l, r, w) => {
    const pts = edge(l, r, w)
    return [...pts.map(([x, z]) => [x, -z]), ...pts.reverse()]
  }
  loft(g, alloy, [
    [-2.401, tray(7.418, 1.882, 0.078)],
    [-2.292, tray(7.71, 2.176, 0.097)],
    [-1.883, tray(7.99, 2.54, 0.141)],
    [-1.614, tray(8.057, 2.737, 0.121)],
  ])

  // Deep front reservoir under the shallow rear section of the oil pan.
  const bowl = group(g, 4.2, 0, 0)
  loft(bowl, alloy, [
    [-3.61, tray(2.94, 1.67, 0.031)],
    [-3.35, tray(3.13, 1.89, 0.039)],
    [-2.13, tray(3.45, 2.1, 0.048)],
  ])
  for (let i = -3; i <= 3; i++) {
    box(bowl, lightAlloy, 0, -3.61, i * 0.43, 5.51, 0.14, 0.104, 0.043)
    box(g, lightAlloy, -3.48, -2.39, i * 0.43, 7.88, 0.116, 0.116, 0.038)
  }
  for (const s of [-1, 1])
    for (let i = -3; i <= 3; i++) box(bowl, alloy, i * 0.87, -2.88, 1.87 * s, 0.115, 1.28, 0.219, 0.045)
  disc(bowl, M.bronze, 2.35, -3.66, 0, 0.236, 0.193, 'y', 0.018, 6)

  for (const s of [-1, 1]) {
    const a = flank(g, s)
    for (const x of webs) {
      column(a, alloy, x, 2.584, -1.937, -1.62, 0.243, 0.169)
      bolt(a, x, -1.951, 2.587, 0.118, 'y').rotation.x = PI
      fin(a, lightAlloy, [x * 0.923, -2.351, 2.065], [x, -1.69, 2.696], 0.135, 0.338)
    }
  }
}
