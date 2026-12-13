import { M, PI, group, disc, box, bolt, ring, path, cylinder } from '../core/metal.js'
import { alloy, lightAlloy, heated, nickel, hose, band } from '../core/hardware.js'
import { hotX, coldX, y, z } from '../audi-quattro/routing.js'
import { exhaustPoints, downpipe, tail } from './routing.js'
export function exhaust(g) {
  for (let n = 1; n <= 5; n++) {
    const pts = exhaustPoints(n),
      x = pts[0][0]
    box(g, heated, x, 7.127, 2.094, 1.77, 1.087, 0.215, 0.084)
    for (const s of [-1, 1]) bolt(g, x + s * 0.682, 7.127 + s * 0.354, 2.24, 0.104, 'z', nickel)
    path(g, heated, pts, 0.393, 36, 21)
  }
  box(g, heated, hotX, 5.55, 4.566, 1.583, 1.09, 0.21, 0.066)
  for (const a of [-1, 1]) for (const b of [-1, 1]) bolt(g, hotX + 0.61 * a, 5.55 + 0.389 * b, 4.685, 0.099)
}
export function pipe(g) {
  path(g, nickel, downpipe, 0.542, 53, 25)
  for (const x of [-2.507, -3.082]) ring(g, heated, x, y, z, 0.787, 0.551, 0.131, 'x')
  for (const d of [-1, 1])
    path(g, nickel, [downpipe.at(-1), [-8.72, -1.45, z + d * 0.33], [-9.244, -1.45, z + d * 0.82]], 0.346)
}
export function cat(g) {
  for (const d of [-1, 1]) {
    const h = z + 0.82 * d
    cylinder(g, nickel, -9.484, -1.45, h, 0.368, 0.621, 'x', 40, 0.761)
    cylinder(g, nickel, -10.397, -1.45, h, 0.761, 1.21, 'x')
    cylinder(g, nickel, -11.278, -1.45, h, 0.761, 0.58, 'x', 40, 0.368)
    for (const x of [-9.79, -10.95]) ring(g, M.rim, x, -1.45, h, 0.806, 0.709, 0.096, 'x')
    path(
      g,
      nickel,
      [
        [-11.53, -1.45, h],
        [-11.829, -1.45, z + 0.542 * d],
        [-12.107, -1.45, z],
      ],
      0.359,
    )
  }
  ring(g, M.steel, tail.x + 0.285, tail.y, z, 0.542, 0.467, 0.73, 'x')
  disc(g, M.shadow, tail.x + 0.176, tail.y, z, 0.492, 0.048, 'x')
}
export function cooler(g) {
  box(g, M.plate, 10.06, 1.279, 0, 1.162, 3.891, 10.133, 0.093)
  for (let i = 0; i < 32; i++) box(g, M.rim, 10.651, -0.501 + 0.113 * i, 0, 0.131, 0.041, 10.097, 0.007)
  for (let i = -3; i <= 3; i++) box(g, M.rim, 10.718, 1.277, 1.597 * i, 0.071, 3.897, 0.084, 0.013)
  for (const s of [-1, 1]) {
    box(g, alloy, 10.061, 1.274, 5.758 * s, 1.587, 3.859, 1.477, 0.237)
    box(g, lightAlloy, 10.061, 1.279, 5.136 * s, 1.71, 3.983, 0.146, 0.069)
    for (let i = 0; i < 6; i++) bolt(g, 10.926, -0.36 + i * 0.667, 5.136 * s, 0.065, 'x', M.steel)
  }
}
export function charge(g) {
  const a = hose(
    g,
    [
      [coldX, y - 1.153, z],
      [coldX, 3.027, 6.42],
      [2.13, 2.151, 7.45],
      [4.32, 0.741, 7.416],
      [7.81, 0.441, 7.332],
      [9.248, 0.416, 5.854],
    ],
    0.551,
  )
  const b = hose(
    g,
    [
      [10.065, 2.792, -5.745],
      [10.025, 4.638, -5.701],
      [9.481, 7.744, -4.73],
      [8.49, 8.936, -4.184],
      [6.413, 9.163, -4.121],
    ],
    0.679,
  )
  for (const t of [0.09, 0.89]) {
    band(g, a, t, 0.551, 0.142)
    band(g, b, t, 0.679, 0.152)
  }
}
export function airDuct(g) {
  const tube = hose(
    g,
    [
      [2.592, y, z],
      [3.738, y, z],
      [4.38, 4.55, z + 0.242],
      [4.84, 5.153, z + 0.981],
      [4.89, 5.477, 6.618],
    ],
    0.659,
  )
  for (const t of [0.067, 0.47, 0.74]) band(g, tube, t, 0.659, 0.119)
  box(g, M.dark, 4.451, 6.621, 6.883, 4.947, 2.614, 3.272, 0.285)
  box(g, M.enamel, 4.451, 7.866, 6.883, 5.036, 0.397, 3.381, 0.145)
  box(g, M.plate, 4.451, 7.706, 6.883, 5.127, 0.114, 3.457, 0.054)
  for (let i = 0; i < 11; i++) box(g, M.rubber, 2.457 + i * 0.397, 8.072, 6.883, 0.127, 0.181, 2.918, 0.064)
  disc(g, M.enamel, 6.98, 6.526, 6.853, 0.984, 0.586, 'x')
  ring(g, M.dark, 7.453, 6.526, 6.853, 1.004, 0.809, 0.728, 'x')
  disc(g, M.shadow, 7.491, 6.526, 6.853, 0.864, 0.098, 'x')
  for (const s of [-1, 1])
    for (const d of [-1, 1]) bolt(g, 4.451 + s * 2.293, 8.069, 6.883 + d * 1.374, 0.086, 'y', M.steel)
}
