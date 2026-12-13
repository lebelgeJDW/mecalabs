import { M, PI, TAU, group, disc, ring, cylinder, box, path, bolt } from '../core/metal.js'
import { turboGeometry } from '../core/turbo.js'
import { heated, alloy, lightAlloy, nickel, hose, band } from '../core/hardware.js'
import { hotX, coldX, y, z, exhaustPoints, downpipe, tail } from './routing.js'
const unit = turboGeometry(y, z, -hotX, -coldX)
export function rotor(g) {
  g.scale.x = -1
  return unit.rotor(g)
}
export function exhaust(g) {
  for (let n = 1; n <= 5; n++) {
    const pts = exhaustPoints(n),
      x = pts[0][0]
    box(g, heated, x, 7.23, 2.094, 1.3, 1, 0.215, 0.084)
    for (const s of [-1, 1]) bolt(g, x + s * 0.544, 7.23 + s * 0.327, 2.24, 0.104, 'z', nickel)
    path(g, heated, pts, 0.365, 36, 21)
  }
  box(g, heated, hotX, 5.55, 4.566, 1.583, 1.09, 0.21, 0.066)
  for (const a of [-1, 1]) for (const b of [-1, 1]) bolt(g, hotX + 0.61 * a, 5.55 + 0.389 * b, 4.685, 0.099)
}
export function turbo(g) {
  unit.volute(g, heated, hotX, 0, 1)
  box(g, heated, hotX, 5.51, 4.884, 1.08, 0.95, 0.77, 0.222)
  ring(g, heated, hotX, y, z, 0.938, 0.654, 1.212, 'x', 0.075)
  ring(g, heated, -2.16, y, z, 0.821, 0.593, 0.526, 'x')
  for (const x of [-2.386, -0.78]) ring(g, nickel, x, y, z, 0.982, 0.701, 0.131, 'x')
  for (let i = 0; i < 6; i++) {
    const a = group(g, -2.382, y, z)
    a.rotation.x = (i * TAU) / 6
    a.rotation.y = PI
    bolt(a, 0.12, 0.864, 0, 0.099, 'x', nickel)
  }
}
export function compressor(g) {
  unit.volute(g, lightAlloy, coldX, PI, -1)
  ring(g, alloy, coldX, y, z, 0.997, 0.698, 1.204, 'x', 0.075)
  ring(g, lightAlloy, 2.155, y, z, 0.832, 0.582, 0.63, 'x')
  ring(g, M.rim, 2.486, y, z, 0.737, 0.573, 0.329, 'x')
  ring(g, M.bright, 0.814, y, z, 1.079, 0.868, 0.117, 'x')
  ring(g, M.steel, 0, y, z, 0.594, 0.18, 1.609, 'x')
  for (const s of [-1, 1]) disc(g, M.iron, s * 0.636, y, z, 0.756, 0.237, 'x')
  for (let i = 0; i < 8; i++) {
    const a = group(g, 0.804, y, z)
    a.rotation.x = (i * TAU) / 8
    bolt(a, -0.087, 0.976, 0, 0.083, 'x', M.steel)
  }
  path(
    g,
    nickel,
    [
      [0, y + 0.42, z],
      [0, 5.36, 5.25],
      [0.5, 5.44, 4.12],
      [1.32, 4.61, 1.85],
    ],
    0.097,
  )
  hose(
    g,
    [
      [0, y - 0.44, z],
      [0, 3.17, 4.99],
      [0.23, 1.67, 4.18],
      [-0.37, 0.43, 2.08],
    ],
    0.158,
  )
}
export function wastegate(g) {
  const x = -4.31,
    s = 4.87
  path(
    g,
    heated,
    [
      [-3.91, 6.04, 3.42],
      [x, 5.64, 4.01],
      [x, 5.16, s],
      [x, 4.47, z],
    ],
    0.331,
  )
  disc(g, heated, x, 5.53, s, 0.537, 1.04)
  disc(g, alloy, x, 6.225, s, 0.579, 0.48)
  for (let i = 0; i < 5; i++) disc(g, lightAlloy, x, 6.094 + 0.122 * i, s, 0.681, 0.046)
  disc(g, M.rim, x, 6.824, s, 0.867, 0.433, 'y', 0.122)
  ring(g, M.bright, x, 6.718, s, 0.944, 0.83, 0.116)
  for (let i = 0; i < 6; i++) {
    const a = (i * TAU) / 6
    bolt(g, x + 0.757 * Math.cos(a), 7.019, s + 0.757 * Math.sin(a), 0.081, 'y', M.steel)
  }
  bolt(g, x, 7.108, s, 0.145, 'y', M.bronze)
  path(
    g,
    nickel,
    [
      [x, 7.19, s],
      [-3.74, 7.42, 5.68],
      [-2.28, 7.27, 5.8],
      [0.44, 6.58, 5.36],
      [1.32, 5.72, 5.18],
    ],
    0.044,
  )
}
export function pipe(g) {
  path(g, nickel, downpipe, 0.574, 53, 25)
  for (const x of [-2.507, -3.082]) ring(g, heated, x, y, z, 0.787, 0.59, 0.131, 'x')
  ring(g, M.steel, tail.x + 0.285, tail.y, z, 0.602, 0.536, 0.733, 'x')
  ring(g, M.oil, tail.x + 0.26, tail.y, z, 0.54, 0.508, 0.608, 'x')
  disc(g, M.shadow, tail.x + 0.133, tail.y, z, 0.532, 0.035, 'x')
}
export function cooler(g) {
  box(g, M.plate, 9.21, 3.161, 5.73, 1.406, 4.86, 5.224, 0.144)
  for (let j = 0; j < 39; j++) box(g, M.rim, 9.935, 0.856 + j * 0.121, 5.73, 0.137, 0.044, 5.067, 0.011)
  for (let i = 0; i < 4; i++)
    box(g, lightAlloy, 10.014, 3.165, 3.274 + 1.647 * i, 0.057, 4.91, 0.083, 0.012)
  for (const s of [-1, 1]) {
    box(g, M.enamel, 9.211, 3.167 + 2.807 * s, 5.73, 1.571, 0.92, 5.28, 0.236)
    box(g, M.rim, 9.217, 3.167 + 2.36 * s, 5.73, 1.695, 0.115, 5.451, 0.029)
  }
}
export function charge(g) {
  const lower = hose(
    g,
    [
      [coldX, y - 1.153, z],
      [coldX, 3.04, 6.41],
      [2.13, 2.15, 7.453],
      [4.32, 0.724, 7.434],
      [6.36, 0.3, 7.415],
      [8.729, 0.353, 7.415],
    ],
    0.574,
  )
  const upper = hose(
    g,
    [
      [9.066, 6.08, 4.051],
      [9.039, 7.44, 3.92],
      [8.51, 8.85, 3.49],
      [7.89, 9.97, 3.184],
      [6.422, 10, 3],
    ],
    0.674,
  )
  for (const t of [0.093, 0.889]) {
    band(g, lower, t, 0.574, 0.138)
    band(g, upper, t, 0.674, 0.148)
  }
}
