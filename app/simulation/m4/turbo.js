import * as T from 'three'
import { M, PI, TAU, group, disc, ring, cylinder, box, path, bolt } from '../core/metal.js'
import { alloy, lightAlloy, heated, nickel, nylon, polymer, hose, band } from '../core/hardware.js'
import { turboGeometry } from '../core/turbo.js'
import { centerX } from './catalog.js'
import { axis, y, z, hot, cold, catX, exhaustPoints, branch } from './routing.js'
const iron = new T.MeshStandardMaterial({
  color: 0x845d49,
  roughness: 0.65,
  metalness: 0.69,
  bumpMap: M.cast.bumpMap,
  bumpScale: 0.017,
})
function manifold(g, b) {
  for (let n = 1 + 3 * b; n <= 3 + 3 * b; n++) {
    const x = centerX(n)
    path(g, iron, exhaustPoints(n), 0.372, 35, 20)
    box(g, heated, x, 7.66, 2.12, 2.23, 1.18, 0.18, 0.086)
    disc(g, iron, x, 7.66, 2.33, 0.476, 0.32, 'z')
    for (const s of [-1, 1]) bolt(g, x + s * 0.84, 7.66 + s * 0.34, 2.25, 0.134, 'z')
  }
  box(g, iron, hot(b), 6.19, 4.59, 1.39, 1.02, 1.02, 0.21)
  box(g, heated, hot(b), 6.19, 4.39, 1.56, 1.25, 0.198, 0.08)
}
const { volute, rotor } = turboGeometry(0, 0, 1.38, -1.38)
function hub(g, b) {
  const a = group(g, axis(b), y, z)
  a.rotation.y = PI
  return a
}
function housing(g, b, exhaust) {
  const a = hub(g, b),
    s = exhaust ? 1 : -1,
    m = exhaust ? iron : lightAlloy
  volute(a, m, s * 1.38, 0, exhaust ? -1 : 1)
  ring(a, m, s * 1.38, 0, 0, 0.96, 0.676, 1.25, 'x', 0.068)
  ring(a, m, s * 2.08, 0, 0, 0.84, 0.584, 0.478, 'x', 0.06)
  ring(a, M.rim, s * 2.35, 0, 0, 0.765, 0.575, 0.275, 'x')
  for (const d of [0.8, 2.24, 2.47])
    ring(a, nickel, s * d, 0, 0, d < 1 ? 1.09 : 0.817, d < 1 ? 0.85 : 0.677, 0.11, 'x')
  for (let j = 0; j < 8; j++) {
    const p = group(a, 0.809 * s)
    p.rotation.x = (TAU * j) / 8
    bolt(p, -s * 0.071, 0.962, 0, 0.091, 'x', M.steel)
  }
  if (!exhaust) {
    ring(a, M.steel, 0, 0, 0, 0.554, 0.165, 1.62, 'x')
    for (const d of [-1, 1]) disc(a, M.deep, 0.618 * d, 0, 0, 0.718, 0.242, 'x')
    const x = axis(b)
    for (const d of [-1, 1])
      path(
        g,
        M.steel,
        [
          [x, y, z],
          [x, y + d * 0.96, z - 0.26],
          [x - 0.45, y + 1.38 * d, z - 1.14],
          [x + 0.12, y + 1.8 * d, 2.06],
        ],
        0.098,
      )
  }
}
function actuator(g, b) {
  const a = group(g, axis(b), 4.12, 6.7)
  box(a, nylon, 0.36, 0, 0, 1.58, 0.81, 0.72, 0.126)
  box(a, alloy, 0.36, 0, 0.317, 1.46, 0.75, 0.19, 0.075)
  disc(a, M.dark, 0.36, 0, 0.45, 0.297, 0.175, 'z')
  for (const s of [-1, 1]) bolt(a, 0.36 + s * 0.57, 0.21 * s, 0.43, 0.089, 'z')
  box(a, polymer, 1.26, 0, 0, 0.52, 0.56, 0.47, 0.08)
  cylinder(a, M.bright, -0.98, 0, 0, 0.072, 1.57, 'x')
  path(
    a,
    nickel,
    [
      [-1.78, 0, 0],
      [-1.95, 0.31, -0.42],
      [-2.13, 0.91, -1],
    ],
    0.109,
  )
  disc(a, heated, -2.14, 0.91, -1, 0.29, 0.45, 'z')
}
function catalyst(g, b) {
  const { main } = branch(b),
    x = catX(b),
    a = group(g, x, 1.81, z + 0.65)
  path(g, heated, main.slice(1, 5), 0.673, 38, 28)
  disc(a, nickel, 0, 0, 0, 1.084, 2.82, 'y', 0.15)
  for (const s of [-1, 1]) {
    cylinder(a, heated, 0, s * 1.57, 0, s > 0 ? 0.66 : 1.04, 0.59, 'y', 44, s > 0 ? 1.04 : 0.66)
    for (const d of [1.32, 1.79]) disc(a, M.rim, 0, s * d, 0, d > 1.5 ? 0.815 : 1.132, 0.124)
    cylinder(a, M.plate, 0, s * 1.47, 1.02, 0.213, 0.47, 'z', 6)
    disc(a, M.steel, 0, s * 1.47, 1.3, 0.118, 0.41, 'z')
    hose(
      a,
      [
        [0, s * 1.47, 1.47],
        [0.23, s * 1.47, 1.65],
        [0.96, s * 1.45, 1.44],
        [1.51, s * 1.5, -0.05],
        [1.59, 1, -3.61],
      ],
      0.064,
    )
  }
  for (let j = 0; j < 8; j++)
    box(a, heated, (j - 3.5) * 0.167, 0, 1.086 - 0.014 * (j - 3.5) ** 2, 0.077, 2.13, 0.071, 0.032)
}
function downpipe(g, b) {
  const { tail, main } = branch(b)
  const curve = hose(g, main.slice(5), 0.638, 0, nickel)
  for (const u of [0.035, 0.57, 0.928]) band(g, curve, u, 0.674, 0.143)
  ring(g, M.rim, -12.79, tail.y, tail.z, 0.77, 0.551, 0.423, 'x')
  ring(g, M.shadow, -12.81, tail.y, tail.z, 0.558, 0.52, 0.37, 'x')
  disc(g, M.shadow, -12.62, tail.y, tail.z, 0.56, 0.05, 'x')
}
export const exhaust = (g) => manifold(g, 0),
  exhaustB = (g) => manifold(g, 1)
export const turbo = (g) => housing(g, 0, true),
  turboB = (g) => housing(g, 1, true)
export const compressor = (g) => housing(g, 0, false),
  compressorB = (g) => housing(g, 1, false)
export const cat = (g) => catalyst(g, 0),
  catB = (g) => catalyst(g, 1)
export const pipe = (g) => downpipe(g, 0),
  pipeB = (g) => downpipe(g, 1)
export const wastegate = (g) => actuator(g, 0),
  wastegateB = (g) => actuator(g, 1)
export const turbines = { rotor: (g) => rotor(hub(g, 0)), rotorB: (g) => rotor(hub(g, 1)) }
export function airDuct(g) {
  for (let b = 0; b < 2; b++) {
    const x = cold(b),
      d = b ? 8.23 : 7.41
    const p = hose(
      g,
      [
        [x + 0.98, y, z],
        [x + 1.78, y, z],
        [x + 2.35, y + 0.48, z + 0.53],
        [x + 2.53, 6.4, d - 0.41],
        [x + 2.95, 7.5, d],
        [x + 3.99, 8.35, d],
      ],
      0.69,
      0,
      nylon,
    )
    for (const u of [0.04, 0.18, 0.73, 0.96]) band(g, p, u, 0.711, 0.142)
    ring(g, polymer, x + 4, 8.35, d, 0.8, 0.617, 0.38, 'x').rotation.z += 0.6
  }
}
export function charge(g) {
  for (let b = 0; b < 2; b++) {
    const x = cold(b)
    const p = hose(
      g,
      [
        [x, 6.17, z],
        [x, 6.17, z + 0.71],
        [x + 0.31, 6.64, z + 1.36],
        [x + 0.68, 7.64, z + 1.31],
        [x + 1.52, 8.18, z + 1.04],
        [7.79, 8.18, z + 1.04],
      ],
      0.513,
      0,
      polymer,
    )
    for (const u of [0.06, 0.22]) band(g, p, u, 0.537)
  }
  const pipe = hose(
    g,
    [
      [7.64, 8.18, 6.27],
      [9.46, 8.18, 6.14],
      [10.53, 7.8, 5],
      [10.59, 7.42, 1.7],
      [10.59, 7.42, -3.92],
      [10.1, 7.59, -5.43],
      [8.65, 7.82, -6.2],
    ],
    0.705,
    0,
    nylon,
  )
  for (const u of [0.035, 0.204, 0.737, 0.964]) band(g, pipe, u, 0.739, 0.156)
}
