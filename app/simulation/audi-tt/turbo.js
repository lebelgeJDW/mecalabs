import { M, PI, TAU, group, disc, box, ring, bolt, path, cylinder } from '../core/metal.js'
import { lightAlloy, alloy, nylon, heated, nickel, hose, band, strut } from '../core/hardware.js'
import { turboGeometry } from '../core/turbo.js'
import { y, z, hot, cold, exhaustPoints, downpipe, elbow, tail } from './routing.js'
import { centerX } from './catalog.js'
const { volute, rotor } = turboGeometry(y, z, hot, cold)
export { rotor }
export function exhaust(g) {
  for (let n = 1; n <= 5; n++) {
    const x = centerX(n)
    path(g, heated, exhaustPoints(n), 0.437, 36, 22)
    box(g, nickel, x, 7.186, 2.084, 1.866, 1.138, 0.284, 0.113)
    for (const d of [-1, 1]) bolt(g, x + d * 0.72, 7.23, 2.29, 0.129, 'z')
  }
  ring(g, nickel, hot, 6.45, 4.675, 0.676, 0.411, 0.214, 'z')
}
export function turbo(g) {
  volute(g, heated, hot, 0, 1)
  cylinder(g, heated, hot, 6.45, 4.991, 0.54, 0.717, 'z', 34, 0.629)
  ring(g, heated, hot, y, z, 0.949, 0.703, 1.35, 'x', 0.05)
  ring(g, nickel, 2.11, y, z, 0.882, 0.644, 0.458, 'x')
  for (const x of [0.71, 2.31]) ring(g, M.plate, x, y, z, 0.99, 0.718, 0.165, 'x')
  for (let j = 0; j < 6; j++) {
    const a = group(g, 2.42, y, z)
    a.rotation.x = (j * TAU) / 6
    bolt(a, 0, 0.853, 0, 0.102, 'x', nickel)
  }
}
export function compressor(g) {
  volute(g, lightAlloy, cold, PI, 1)
  ring(g, alloy, cold, y, z, 0.973, 0.671, 1.37, 'x', 0.056)
  ring(g, M.rim, -2.312, y, z, 0.845, 0.668, 0.72, 'x')
  ring(g, M.steel, 0, y, z, 0.578, 0.22, 1.47, 'x')
  for (const d of [-1, 1]) disc(g, M.deep, d * 0.627, y, z, 0.711, 0.256, 'x')
  for (let i = 0; i < 6; i++) {
    const a = group(g, -0.71, y, z)
    a.rotation.x = (i * TAU) / 6
    bolt(a, 0, 0.891, 0, 0.096, 'x')
  }
}
export function wastegate(g) {
  strut(g, M.steel, [-0.69, 5.82, 5.91], [0.18, 7.5, 5.93], 0.38, 0.26)
  disc(g, M.rim, 0.11, 7.604, 5.91, 0.598, 1.034, 'x')
  ring(g, M.plate, 0.11, 7.604, 5.91, 0.655, 0.542, 0.12, 'x')
  path(
    g,
    M.bright,
    [
      [0.611, 7.604, 5.91],
      [1.84, 7.604, 5.91],
      [2.55, 7.253, 5.91],
      [2.58, 6.19, 5.91],
    ],
    0.082,
  )
  disc(g, heated, 2.581, 6.089, 5.91, 0.192, 0.212, 'z')
  hose(
    g,
    [
      [-0.38, 7.61, 5.91],
      [-1.1, 7.71, 5.94],
      [-3.13, 7.53, 4.57],
      [-3.6, 6.97, 3.53],
    ],
    0.098,
  )
}
export function filterHose(g) {
  const h = hose(
    g,
    [
      [-2.389, y, z],
      [-4.31, y, z],
      [-5.641, 5.77, 5.4],
      [-6.41, 7.81, 4.87],
      [-7.74, 8.93, 4.39],
      [-8.9, 8.93, 4.39],
    ],
    0.771,
    25,
  )
  for (const u of [0.047, 0.57, 0.956]) band(g, h, u, 0.867, 0.176)
  ring(g, nylon, -9.02, 8.93, 4.39, 0.927, 0.724, 0.49, 'x')
}
export function charge(g) {
  const h = hose(
    g,
    [
      [cold, y - 1.169, z],
      [cold, 4.01, 6.24],
      [-1.71, 3.5, 6.91],
      [-2.76, 1.45, 6.393],
      [-3.14, -0.38, 5.31],
      [-3.51, -0.89, 3.64],
      [-3.94, -1.6, 3.26],
    ],
    0.556,
  )
  for (const u of [0.082, 0.393, 0.918]) band(g, h, u, 0.559, 0.169)
}
export function cat(g) {
  path(g, heated, elbow, 0.584, 32, 28)
  ring(g, nickel, 2.543, y, z, 0.867, 0.537, 0.17, 'x')
  cylinder(g, heated, 4.32, 3.94, 5.82, 0.582, 0.731, 'y', 46, 1.092)
  disc(g, nickel, 4.32, 2.28, 5.82, 1.099, 2.7, 'y', 0.116)
  cylinder(g, heated, 4.32, 0.58, 5.82, 1.092, 0.806, 'y', 46, 0.596)
  for (const h of [1.01, 3.55]) ring(g, M.rim, 4.32, h, 5.82, 1.15, 1.071, 0.103)
}
export function pipe(g) {
  path(g, heated, downpipe, 0.542, 54, 30)
  ring(g, nickel, ...downpipe[0], 0.818, 0.488, 0.183)
  for (let i = 0; i < 12; i++) ring(g, M.steel, -1.32, -2.61, 7.414 + 0.058 * i, 0.631, 0.514, 0.052, 'z')
  ring(g, M.steel, tail.x, tail.y, tail.z - 0.24, 0.569, 0.492, 0.53, 'z')
  ring(g, M.rim, ...tail.toArray(), 0.589, 0.486, 0.072, 'z')
}
