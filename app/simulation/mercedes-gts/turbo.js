import { M, PI, group, disc, box, bolt, ring, cylinder, path } from '../core/metal.js'
import { alloy, lightAlloy, heated, nickel, hose, band } from '../core/hardware.js'
import { turboGeometry } from '../core/turbo.js'
import { hot, cold, axis, offset, exhaustPoints, branch } from './routing.js'
const scroll = turboGeometry(0, 0, 1.2, -1.2)
const iron = M.iron.clone()
iron.color.set(0x8c6b59)
function frame(g, s) {
  const f = group(g, (hot + cold) / 2, axis, offset * s)
  f.rotation.y = PI
  return f
}
function rotor(g, s) {
  const rotate = scroll.rotor(frame(g, s))
  // Viewed from the compressor inlets, the two shafts counter-rotate.
  return (r) => rotate(s * r)
}
function turbine(g, s) {
  const f = frame(g, s)
  scroll.volute(f, iron, 1.2, PI, s)
  ring(f, iron, 1.49, 0, 0, 0.873, 0.64, 0.97, 'x')
  disc(f, M.steel, 0, 0, 0, 0.587, 1.37, 'x')
  for (const d of [-1, 1]) {
    ring(f, nickel, 0.54 * d, 0, 0, 0.72, 0.526, 0.194, 'x')
  }
  cylinder(g, iron, hot, 7.53, s * offset, 0.451, 0.67)
  box(g, heated, hot, 7.29, s * offset, 1.31, 0.24, 1.25, 0.148)
  for (const a of [-1, 1])
    for (const b of [-1, 1]) bolt(g, hot + a * 0.49, 7.44, s * offset + b * 0.44, 0.119, 'y')
  for (let i = 0; i < 6; i++) {
    const a = group(f, 1.929)
    a.rotation.x = (i * PI) / 3
    bolt(a, 0, 0.741, 0, 0.099, 'x')
  }
  const line = hose(
    g,
    [
      [-0.03, 9.33, s * offset],
      [-0.05, 9.82, 1.1 * s],
      [-0.83, 9.63, 0.69 * s],
      [-2.47, 8.11, 0.66 * s],
      [-2.97, 4.38, 0.65 * s],
    ],
    0.107,
    0,
    nickel,
  )
  for (const v of [0.04, 0.87]) band(g, line, v, 0.123, 0.23)
}
function compressorWheel(g, s) {
  const f = frame(g, s)
  scroll.volute(f, lightAlloy, -1.2, (-s * PI) / 2, s)
  ring(f, alloy, -1.42, 0, 0, 0.832, 0.619, 0.976, 'x')
  ring(f, nickel, -1.972, 0, 0, 0.823, 0.622, 0.202, 'x')
  const z = (offset + 1.169) * s
  disc(g, lightAlloy, cold, axis + 0.391, z, 0.509, 0.905)
  ring(g, nickel, cold, axis + 0.79, z, 0.531, 0.409, 0.174)
}
function manifold(g, s) {
  const first = s > 0 ? 1 : 5
  for (let n = first; n < first + 4; n++) {
    const points = exhaustPoints(n)
    path(g, heated, points, 0.309, 39, 19)
    const f = group(g, ...points[0])
    f.rotation.x = (s * PI) / 4
    ring(f, M.iron, 0, 0, -0.17 * s, 0.427, 0.275, 0.337, 'z')
  }
}
function catalyst(g, s) {
  const f = group(g, -5.37, axis, s * offset)
  disc(f, nickel, 0, 0, 0, 0.98, 2.7, 'x', 0.196)
  for (const d of [-1, 1]) {
    cylinder(f, heated, 1.566 * d, 0, 0, d < 0 ? 0.94 : 0.49, 0.623, 'x', 44, d < 0 ? 0.49 : 0.94)
    ring(f, M.rim, 1.13 * d, 0, 0, 1, 0.944, 0.124, 'x')
    ring(f, M.bright, 1.83 * d, 0, 0, 0.567, 0.412, 0.12, 'x')
  }
  // Crimped stainless heat shield and the lambda sensor boss.
  for (let d of [-1, 1])
    for (let j = 0; j < 3; j++) ring(f, M.rim, d * (0.86 - j * 0.118), 0, 0, 1.034, 0.962, 0.073, 'x')
  for (let j = 0; j < 16; j++) {
    const rib = group(f)
    rib.rotation.x = (j * PI) / 8
    box(rib, nickel, 0, 0.98, 0, 1.17, 0.085, 0.12, 0.038)
  }
  disc(f, M.bronze, 0.73, 1.04, 0, 0.17, 0.317, 'y', 0.018, 6)
  cylinder(f, M.steel, 0.73, 1.3, 0, 0.108, 0.27)
  path(
    f,
    M.rubber,
    [
      [0.73, 1.43, 0],
      [0.77, 1.75, 0.12 * s],
      [0.44, 1.82, 0.81 * s],
      [-0.76, 1.1, 1.52 * s],
    ],
    0.047,
  )
}
function outlet(g, s) {
  const { main, tail } = branch(s < 0)
  path(g, heated, main.slice(2), 0.49, 68, 22)
  for (const x of [-2.53, -3.33]) ring(g, M.rim, x, axis, s * offset, 0.569, 0.427, 0.136, 'x')
  ring(g, M.steel, tail.x + 0.58, tail.y, tail.z, 0.639, 0.492, 1.167, 'x')
  ring(g, M.rim, tail.x + 0.03, tail.y, tail.z, 0.668, 0.521, 0.063, 'x')
  disc(g, M.shadow, tail.x + 0.44, tail.y, tail.z, 0.508, 0.032, 'x')
}
export function wastegate(g) {
  for (const s of [-1, 1]) {
    disc(g, nickel, -0.34, 9.24, 3.66 * s, 0.368, 1.2, 'x')
    for (let i = -1; i < 2; i++)
      ring(g, M.bright, -0.34 + i * 0.29, 9.24, 3.66 * s, 0.392, 0.344, 0.082, 'x')
    path(
      g,
      M.steel,
      [
        [-0.91, 9.24, 3.66 * s],
        [-1.95, 9.23, 3.56 * s],
        [-2.23, 9.12, 2.67 * s],
      ],
      0.094,
    )
    bolt(g, -2.23, 9.16, 2.77 * s, 0.173, 'y')
    hose(
      g,
      [
        [0.19, 9.24, 3.66 * s],
        [0.47, 9.31, 4.23 * s],
        [0.29, 8.74, 4.8 * s],
        [0.38, 7.89, 4.97 * s],
      ],
      0.073,
    )
  }
}
export const rotors = { rotor: (g) => rotor(g, 1), rotorB: (g) => rotor(g, -1) }
export const turbo = (g) => turbine(g, 1),
  turboB = (g) => turbine(g, -1)
export const compressor = (g) => compressorWheel(g, 1),
  compressorB = (g) => compressorWheel(g, -1)
export const exhaust = (g) => manifold(g, 1),
  exhaustB = (g) => manifold(g, -1)
export const cat = (g) => catalyst(g, 1),
  catB = (g) => catalyst(g, -1)
export const pipe = (g) => outlet(g, 1),
  pipeB = (g) => outlet(g, -1)
