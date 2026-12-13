import { turboGeometry } from '../core/turbo.js'
import * as T from 'three'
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
} from '../core/hardware.js'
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

const iron = new T.MeshStandardMaterial({
  color: 0x805642,
  roughness: 0.66,
  metalness: 0.67,
  bumpMap: M.cast.bumpMap,
  bumpScale: 0.021,
})
const { volute, rotor } = turboGeometry(y, z, hotX, coldX)
export { rotor }
export function exhaust(g) {
  box(g, iron, 0, 6.91, 2.025, 10.36, 1.012, 0.202, 0.083)
  for (let i = 1; i <= 4; i++) {
    const x = centerX(i)
    path(g, iron, exhaustPoints(i), 0.371, 44, 22)
    disc(g, iron, x, 6.91, 2.2, 0.452, 0.3, 'z')
    for (let s of [-1, 1]) bolt(g, x + s * 0.788, 6.91 + 0.328 * s, 2.13, 0.124, 'z', nickel)
  }
  box(g, heated, hotX, 5.63, 4.467, 1.486, 0.99, 0.25, 0.115)
  for (const s of [-1, 1])
    for (const q of [-1, 1]) bolt(g, hotX + s * 0.591, 5.63 + q * 0.332, 4.614, 0.091, 'z')
}
export function turbo(g) {
  volute(g, iron, hotX, PI, -1)
  box(g, iron, hotX, 5.636, 4.886, 1.198, 0.965, 0.808, 0.233)
  box(g, M.plate, hotX, 5.629, 4.717, 0.063, 1.008, 0.55)
  ring(g, iron, hotX, y, z, 0.918, 0.656, 1.225, 'x', 0.061)
  ring(g, heated, 1.97, y, z, 0.884, 0.601, 0.39, 'x')
  ring(g, iron, 2.24, y, z, 0.809, 0.575, 0.446, 'x')
  for (const x of [0.774, 2.401]) ring(g, nickel, x, y, z, 0.994, 0.733, 0.131, 'x')
  for (let i = 0; i < 6; i++) {
    const a = group(g, 2.33, y, z)
    a.rotation.x = (i * TAU) / 6
    bolt(a, 0.148, 0.839, 0, 0.104, 'x', nickel)
  }
}
export function compressor(g) {
  volute(g, lightAlloy, coldX, 0, -1)
  ring(g, alloy, coldX, y, z, 0.994, 0.69, 1.235, 'x', 0.091)
  ring(g, lightAlloy, -2.047, y, z, 0.839, 0.571, 0.579, 'x', 0.072)
  ring(g, M.rim, -2.434, y, z, 0.73, 0.573, 0.365, 'x')
  for (const x of [-2.504, -2.208, -0.811])
    ring(g, M.bright, x, y, z, x === -0.811 ? 1.088 : 0.813, x === -0.811 ? 0.862 : 0.681, 0.106, 'x')
  ring(g, M.steel, 0, y, z, 0.578, 0.194, 1.6, 'x')
  for (const s of [-1, 1]) disc(g, M.deep, s * 0.636, y, z, 0.738, 0.242, 'x')
  for (let i = 0; i < 8; i++) {
    const a = group(g, -0.784, y, z)
    a.rotation.x = (i * TAU) / 8
    bolt(a, 0.069, 0.962, 0, 0.089, 'x', M.steel)
  }
}
export function bypass(g) {
  const body = oriented(g, [-1.935, 7.838, 4.991], [-0.76, 0.618, -0.204])
  disc(body, alloy, 0, 0, 0, 0.549, 0.315, 'z')
  disc(body, nylon, 0, 0, 0.335, 0.445, 0.414, 'z', 0.116)
  ring(body, M.steel, 0, 0, 0.36, 0.461, 0.424, 0.075, 'z')
  disc(body, polymer, 0, 0, 0.577, 0.193, 0.112, 'z')
  cylinder(body, nickel, 0, 0, 0.706, 0.082, 0.236, 'z')
  for (let i = 0; i < 3; i++) {
    const lug = group(body)
    lug.rotation.z = (i * TAU) / 3
    disc(lug, lightAlloy, 0, 0.548, 0, 0.178, 0.317, 'z')
    bolt(lug, 0, 0.548, 0.175, 0.094)
  }
  hose(
    g,
    [
      [-2.534, 8.32, 4.83],
      [-2.927, 8.67, 4.747],
      [-3.363, 8.657, 4.215],
      [-4.284, 8.302, 2.214],
    ],
    0.065,
    17,
  )
}
export function wastegate(g) {
  disc(g, alloy, -0.77, 8.48, 6.09, 0.666, 0.659, 'x', 0.141)
  ring(g, M.rim, -0.83, 8.48, 6.09, 0.711, 0.638, 0.123, 'x')
  disc(g, M.steel, -0.41, 8.48, 6.09, 0.44, 0.12, 'x')
  path(
    g,
    nickel,
    [
      [-0.39, 8.48, 6.09],
      [0.75, 8.48, 6.09],
      [1.81, 8.29, 6.15],
      [2.14, 7.89, 6.12],
    ],
    0.067,
  )
  strut(g, M.steel, [2.14, 7.89, 6.12], [1.97, 7.17, 6.091], 0.132, 0.216)
  bolt(g, 2.132, 7.87, 6.236, 0.121)
  strut(g, M.plate, [-0.42, 8.4, 6], [-0.34, 7.12, 5.67], 0.288, 0.216)
  hose(
    g,
    [
      [-1.09, 8.48, 6.09],
      [-1.467, 8.66, 6.09],
      [-2.15, 8.32, 5.708],
      [-2, 7.91, 5.569],
    ],
    0.075,
    12,
  )
}
export function turboOil(g) {
  for (const pts of [
    [
      [0, 7.36, z],
      [0, 8.07, z],
      [0.2, 8.69, 4.84],
      [1.68, 8.56, 3.766],
      [2, 8.45, 2],
    ],
    [
      [0, 6.45, z],
      [0, 5.31, z],
      [-0.37, 4.3, 4],
      [-0.666, 3.146, 1.919],
    ],
    [
      [0, y, 5.78],
      [0, 6.69, 6.554],
      [-0.58, 6.139, 6.678],
      [-2.66, 5.414, 5.324],
      [-4.881, 5.4, 1.75],
    ],
    [
      [0, y, 4.786],
      [0, 7.463, 4.097],
      [-1.334, 7.738, 3.525],
      [-4.891, 7.6, 1.92],
    ],
  ]) {
    const c = hose(g, pts, pts[1][1] < 6 ? 0.181 : 0.104, 0, nickel)
    for (const k of [0.058, 0.934]) band(g, c, k, 0.173, 0.166)
  }
}
export function cat(g) {
  path(g, heated, elbow, 0.644, 32, 28)
  ring(g, nickel, 2.56, y, z, 0.993, 0.597, 0.152, 'x')
  const [x, h, d] = catTop,
    low = catBottom[1]
  cylinder(g, heated, x, h - 0.357, d, 0.652, 0.748, 'y', 56, 1.157)
  disc(g, nickel, x, (h + low) / 2, d, 1.156, h - low - 1.362, 'y', 0.094, 68)
  cylinder(g, heated, x, low + 0.357, d, 1.157, 0.748, 'y', 56, 0.648)
  for (const height of [h - 0.714, h - 0.831, low + 0.714, low + 0.831])
    ring(g, M.rim, x, height, d, 1.18, 1.11, 0.064)
  for (const height of [h - 0.296, low + 0.296]) ring(g, heated, x, height, d, 0.916, 0.835, 0.084)
  ring(g, heated, x, low, d, 0.904, 0.55, 0.179)
  for (let i = 0; i < 3; i++) {
    const a = group(g, x, low, d)
    a.rotation.y = (i * TAU) / 3
    bolt(a, 0, 0.08, 0.794, 0.121, 'y')
  }
}
export function pipe(g) {
  path(g, heated, downpipe, 0.623, 58, 32)
  ring(g, nickel, ...catBottom, 0.91, 0.53, 0.18)
  for (let i = 0; i < 13; i++) ring(g, M.steel, 2.16, -2.36, 8.545 + 0.079 * i, 0.688, 0.588, 0.059, 'z')
  ring(g, M.steel, tail.x, tail.y, tail.z - 0.299, 0.635, 0.539, 0.613, 'z')
  ring(g, M.rim, tail.x, tail.y, tail.z, 0.642, 0.556, 0.05, 'z')
}
function lambda(g, at, axis) {
  const a = oriented(g, at, axis)
  for (const [h, r, l, m] of [
    [0, 0.285, 0.207, heated],
    [0.18, 0.21, 0.23, M.bright],
    [0.5, 0.148, 0.492, M.rim],
    [0.78, 0.116, 0.144, nylon],
  ]) {
    cylinder(a, m, 0, 0, h, r, l, 'z', h === 0.18 ? 6 : 26)
  }
  path(
    a,
    nylon,
    [
      [0, 0, 0.814],
      [0, 0, 1.112],
      [-0.304, 0.487, 1.247],
      [-0.886, 1.06, 1.069],
    ],
    0.059,
  )
}
export const sensor = (g) => lambda(g, [4.029, 5.46, 6.23], [0.55, 0.18, 0.79])
export const post = (g) => lambda(g, [3.581, 0.302, 6.324], [-0.114, -0.216, 1])
export function shield(g) {
  const shield = box(g, lightAlloy, 3.932, 7.663, 3.836, 2.817, 0.154, 3.634, 0.074)
  shield.rotation.x = 0.177
  for (const s of [-1, 1]) {
    strut(g, alloy, [3.933 + 1.184 * s, 7.377, 5.54], [3.933 + 1.184 * s, 7.94, 2.08], 0.12, 0.24)
    bolt(g, 3.933 + 1.184 * s, 8.022, 2.229, 0.128, 'y')
  }
  box(g, alloy, 4.17, 7.353, 5.492, 2.27, 0.477, 0.121, 0.043)
}
