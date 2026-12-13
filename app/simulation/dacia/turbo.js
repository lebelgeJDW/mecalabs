import { M, PI, TAU, group, disc, ring, cylinder, box, path, bolt } from '../core/metal.js'
import {
  alloy,
  lightAlloy,
  heated,
  nickel,
  nylon,
  polymer,
  hose,
  band,
  oriented,
  strut,
  profile,
} from '../core/hardware.js'
import { turboGeometry } from '../core/turbo.js'
import {
  wheelY as y,
  wheelZ as z,
  hotX,
  coldX,
  exhaustPoints,
  elbow,
  catTop,
  catBottom,
  downpipe,
  tail,
} from './routing.js'
import { centerX } from './catalog.js'
const { volute, rotor } = turboGeometry(y, z, hotX, coldX)
export { rotor }
export function exhaust(g) {
  for (let n = 1; n <= 4; n++) {
    const x = centerX(n)
    path(g, alloy, exhaustPoints(n), 0.349, 34, 22)
    disc(g, lightAlloy, x * 0.916, 7.13, 2.009, 0.466, 0.265, 'z')
  }
  box(g, alloy, 0.476, 6.751, 2.398, 4.37, 0.99, 0.626, 0.241)
  box(g, heated, hotX, 6.341, 3.592, 1.611, 1.246, 0.212, 0.089)
  for (const d of [-1, 1])
    for (const s of [-1, 1]) bolt(g, hotX + d * 0.635, 6.333 + s * 0.466, 3.763, 0.109)
}
export function turbo(g) {
  volute(g, heated, hotX, PI, -1)
  cylinder(g, heated, hotX, 6.349, 4.06, 0.542, 0.961, 'z', 34, 0.671)
  ring(g, heated, hotX, y, z, 0.938, 0.687, 1.265, 'x', 0.052)
  ring(g, nickel, 2.031, y, z, 0.836, 0.588, 0.554, 'x')
  for (const x of [0.719, 2.265]) ring(g, M.plate, x, y, z, 0.961, 0.71, 0.143, 'x')
  for (let j = 0; j < 5; j++) {
    const a = group(g, 2.327, y, z)
    a.rotation.x = (j * TAU) / 5
    bolt(a, 0.139, 0.802, 0, 0.108, 'x', nickel)
  }
}
export function compressor(g) {
  volute(g, lightAlloy, coldX, 0, -1)
  ring(g, alloy, coldX, y, z, 0.942, 0.663, 1.349, 'x', 0.076)
  ring(g, M.rim, -2.15, y, z, 0.754, 0.557, 0.817, 'x')
  for (const x of [-2.527, -2.168]) ring(g, lightAlloy, x, y, z, 0.827, 0.681, 0.106, 'x')
  ring(g, M.steel, 0, y, z, 0.572, 0.183, 1.422, 'x')
  for (const d of [-1, 1]) disc(g, M.deep, d * 0.627, y, z, 0.701, 0.242, 'x')
  for (let i = 0; i < 7; i++) {
    const a = group(g, -0.69, y, z)
    a.rotation.x = (TAU * i) / 7
    bolt(a, 0.051, 0.907, 0, 0.096, 'x')
  }
}
export function wastegate(g) {
  box(g, alloy, -0.42, 8.607, 5.443, 1.961, 0.483, 0.763, 0.097)
  box(g, polymer, -0.65, 8.801, 5.723, 1.751, 1.024, 0.836, 0.18)
  disc(g, nylon, -0.062, 8.88, 5.887, 0.556, 0.569, 'z')
  disc(g, M.rim, -0.062, 8.88, 6.237, 0.235, 0.162, 'z')
  box(g, nylon, -1.803, 8.866, 5.792, 0.834, 0.541, 0.477, 0.076)
  for (const x of [-1.322, -0.68]) bolt(g, x, 8.419, 6.145, 0.092)
  strut(g, M.steel, [-0.062, 8.88, 6.313], [0.281, 8.593, 6.309], 0.16, 0.104)
  path(
    g,
    M.bright,
    [
      [0.281, 8.593, 6.309],
      [1.108, 8.423, 6.062],
      [2.149, 8.126, 5.72],
    ],
    0.077,
  )
  strut(g, M.steel, [2.149, 8.126, 5.72], [2.104, 7.742, 5.357], 0.173, 0.132)
  bolt(g, 2.149, 8.126, 5.784, 0.101)
}
export function turboOil(g) {
  for (const pts of [
    [
      [0, 7.679, 5.065],
      [0, 8.1, 4.813],
      [-0.236, 8.435, 3.123],
      [-3.211, 8.137, 2.186],
    ],
    [
      [0, 7.077, 4.577],
      [0, 5.912, 4.633],
      [-0.425, 4.327, 3.572],
      [-0.409, 4.514, 2.342],
    ],
    [
      [0, 7.522, 4.148],
      [-0.317, 7.252, 3.738],
      [-2.121, 6.312, 3.525],
      [-5.948, 6.233, 1.462],
    ],
  ]) {
    const c = hose(g, pts, pts[1][1] < 6 ? 0.164 : 0.108, 0, nickel)
    for (const k of [0.046, 0.946]) band(g, c, k, 0.195, 0.18)
  }
}
export function shield(g) {
  profile(
    g,
    lightAlloy,
    [
      [8.456, 2.02],
      [9.438, 2.71],
      [9.604, 5.068],
      [9.169, 5.644],
      [8.982, 5.63],
      [9.444, 4.961],
      [9.286, 2.823],
      [8.31, 2.106],
    ],
    0.087,
    4.96,
    0.053,
  )
  for (const x of [0.378, 2.241, 4.651]) {
    strut(g, M.rim, [x, 9.451, 2.751], [x, 9.651, 4.974], 0.162, 0.097)
    bolt(g, x, 9.441, 3.058, 0.136, 'y')
  }
  for (const x of [0.378, 4.651]) strut(g, alloy, [x, 9.233, 2.639], [x, 7.732, 1.81], 0.184, 0.292)
}
// The catalyst and filter share an axial exhaust line. They can be removed separately.
function can(g, top, bottom, m, r) {
  const [x, , d] = catTop
  cylinder(g, heated, x, top - 0.24, d, 0.614, 0.504, 'y', 50, r)
  disc(g, m, x, (top + bottom) / 2, d, r, top - bottom - 0.918, 'y', 0.116, 56)
  cylinder(g, heated, x, bottom + 0.24, d, r, 0.504, 'y', 50, 0.606)
  for (const h of [top - 0.486, bottom + 0.486]) ring(g, M.rim, x, h, d, r + 0.032, r - 0.046, 0.08)
}
export function cat(g) {
  path(g, heated, elbow, 0.581, 30, 26)
  ring(g, nickel, 2.53, y, z, 0.927, 0.57, 0.136, 'x')
  can(g, catTop[1], 2.96, nickel, 1.113)
}
export function gpf(g) {
  can(g, 2.96, catBottom[1], M.plate, 1.208)
  ring(g, nickel, 3.78, 2.96, 5.47, 0.838, 0.53, 0.215)
  for (let i = 0; i < 4; i++) ring(g, M.rim, 3.78, 1.071 + 0.296 * i, 5.47, 1.226, 1.153, 0.071)
}
export function pipe(g) {
  path(g, heated, downpipe, 0.542, 54, 30)
  ring(g, nickel, ...catBottom, 0.818, 0.488, 0.183)
  for (let i = 0; i < 13; i++) ring(g, M.steel, 0.933, -2.491, 8.471 + 0.082 * i, 0.637, 0.511, 0.061, 'z')
  ring(g, M.steel, tail.x, tail.y, tail.z - 0.24, 0.569, 0.492, 0.53, 'z')
  ring(g, M.rim, ...tail.toArray(), 0.589, 0.486, 0.072, 'z')
}
function probe(g, at, axis) {
  const a = oriented(g, at, axis)
  disc(a, M.steel, 0, 0, 0, 0.282, 0.192, 'z')
  cylinder(a, M.rim, 0, 0, 0.157, 0.211, 0.222, 'z', 6)
  disc(a, nickel, 0, 0, 0.543, 0.131, 0.592, 'z')
  hose(
    a,
    [
      [0, 0, 0.814],
      [0, 0, 1.162],
      [-0.311, 0.36, 1.344],
      [-1.064, 0.812, 1.17],
    ],
    0.061,
  )
}
export const sensor = (g) => probe(g, [4.029, 5.667, 5.965], [0.41, 0.03, 0.912])
export const post = (g) => probe(g, [3.327, 2.968, 6.095], [-0.628, 0.112, 0.778])
