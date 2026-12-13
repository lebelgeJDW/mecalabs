import { M, PI, group, disc, box, bolt, ring, cylinder, path } from '../core/metal.js'
import { alloy, lightAlloy, heated, nickel, hose, band } from '../core/hardware.js'
import { turboGeometry } from '../core/turbo.js'
import { hot, cold, axis, offset, exhaustPoints, branch } from './routing.js'
const scroll = turboGeometry(0, 0, 1.2, -1.2)
const iron = M.iron.clone()
iron.color.set(0x92675a)
function frame(g, s) {
  const f = group(g, (hot + cold) / 2, axis, offset * s)
  f.rotation.y = PI
  return f
}
function turbine(g, s) {
  const f = frame(g, s)
  scroll.volute(f, iron, 1.2, PI, s)
  ring(f, iron, 1.48, 0, 0, 0.881, 0.64, 0.98, 'x')
  disc(f, M.steel, 0, 0, 0, 0.58, 1.39, 'x')
  for (const d of [-1, 1]) ring(f, nickel, 0.54 * d, 0, 0, 0.72, 0.526, 0.194, 'x')
  for (let j = 0; j < 6; j++) {
    const a = group(f, 1.92)
    a.rotation.x = (j * PI) / 3
    bolt(a, 0, 0.746, 0, 0.088, 'x')
  }
  const b = branch(s < 0)
  path(g, iron, [b.junction, b.mid], 0.49, 14, 24)
  box(g, nickel, hot, 1.61, s * (offset - 0.433), 1.31, 0.198, 1.531, 0.067)
  for (const x of [-1, 1])
    for (const q of [-1, 1]) bolt(g, hot + x * 0.52, 1.74, s * (offset - 0.433) + q * 0.577, 0.103, 'y')
}
function compressorWheel(g, s) {
  const f = frame(g, s)
  scroll.volute(f, lightAlloy, -1.2, (-s * PI) / 2, s)
  ring(f, alloy, -1.42, 0, 0, 0.828, 0.618, 0.96, 'x')
  ring(f, nickel, -1.97, 0, 0, 0.822, 0.62, 0.2, 'x')
  const z = (offset + 1.169) * s
  disc(g, lightAlloy, cold, axis + 0.39, z, 0.508, 0.904)
  ring(g, nickel, cold, axis + 0.79, z, 0.53, 0.41, 0.176)
}
function manifold(g, s) {
  const first = s > 0 ? 1 : 5
  for (let n = first; n < first + 4; n++) {
    const pts = exhaustPoints(n)
    path(g, n % 2 ? nickel : heated, [...pts, branch(s < 0).junction], 0.319, 48, 18)
    const [x, y, z] = pts[0]
    const foot = group(g, x, y, z)
    foot.rotation.x = (s * PI) / 4
    ring(foot, nickel, 0, 0, 0.17 * s, 0.434, 0.278, 0.352, 'z')
  }
}
function outlet(g, s) {
  const { main, tail } = branch(s < 0)
  path(g, heated, main.slice(2), 0.515, 52, 21)
  ring(g, M.rim, -8.19, axis, s * offset, 0.614, 0.448, 0.194, 'x')
  ring(g, M.steel, tail.x + 0.61, tail.y, tail.z, 0.663, 0.498, 1.22, 'x')
  ring(g, M.rim, tail.x + 0.032, tail.y, tail.z, 0.681, 0.531, 0.064, 'x')
  disc(g, M.shadow, tail.x + 0.42, tail.y, tail.z, 0.526, 0.031, 'x')
}
export function wastegate(g) {
  for (const s of [-1, 1]) {
    const neck = branch(s < 0).junction
    path(
      g,
      heated,
      [
        neck,
        [-7.52, 1.73, 6.51 * s],
        [-7.94, 3.66, 4.83 * s],
        [-8.12, 4.78, 2.86 * s],
        [-8.25, 4.98, 0.64 * s],
      ],
      0.302,
      40,
      16,
    )
    ring(g, nickel, -8.25, 4.98, 0.92 * s, 0.391, 0.278, 0.22, 'z')
  }
  disc(g, iron, -8.25, 5.12, 0, 0.756, 1.53)
  disc(g, M.steel, -8.25, 6.12, 0, 0.898, 0.856)
  for (let j = 0; j < 4; j++) ring(g, alloy, -8.25, 5.88 + j * 0.153, 0, 0.958, 0.851, 0.086)
  disc(g, M.rim, -8.25, 6.63, 0, 1.023, 0.241)
  cylinder(g, M.plate, -8.25, 6.931, 0, 0.563, 0.49, 'y', 38, 0.91)
  bolt(g, -8.25, 7.207, 0, 0.204, 'y', M.bronze)
  path(
    g,
    heated,
    [
      [-8.29, 4.85, 0],
      [-9.15, 4.81, 0],
      [-10.22, 4.59, 0],
      [-12.23, 4.59, 0],
    ],
    0.394,
  )
  ring(g, M.rim, -12.15, 4.59, 0, 0.481, 0.384, 0.98, 'x')
  disc(g, M.shadow, -12.3, 4.59, 0, 0.402, 0.025, 'x')
}
function ducts(g, s) {
  const pts = [
    [-3.72, axis, s * offset],
    [-2.8, axis, s * offset],
    [-1.88, axis, 9.7 * s],
    [0.92, axis, 10.05 * s],
  ]
  const line = hose(g, pts, 0.667, 18)
  for (const t of [0.07, 0.95]) band(g, line, t, 0.78)
  ring(g, M.rim, 0.95, axis, 10.05 * s, 0.761, 0.578, 0.291, 'x')
  disc(g, M.shadow, 0.986, axis, 10.05 * s, 0.583, 0.056, 'x')
}
function chargeAir(g, s) {
  const z = (offset + 1.169) * s
  for (const pts of [
    [
      [cold, 3.92, z],
      [cold, 5.09, z],
      [cold - 0.18, 7.41, 9.334 * s],
      [-4.18, 8.52, 8.18 * s],
      [-3.36, 8.52, 8.18 * s],
    ],
    [
      [3.55, 8.52, 8.18 * s],
      [4.67, 8.63, 8.18 * s],
      [5.19, 9.75, 7.24 * s],
      [5.17, 9.83, 4.32 * s],
      [4.63, 9.74, 2.37 * s],
      [4.02, 9.74, 1.61 * s],
    ],
  ]) {
    const line = hose(g, pts, 0.517, 0, lightAlloy)
    for (const t of [0.122, 0.815]) {
      band(g, line, t, 0.572, 0.56)
      for (const delta of [-0.031, 0.031]) band(g, line, t + delta, 0.594)
    }
  }
}
function intercooler(g, s) {
  const core = group(g, 0.09, 8.52, 8.18 * s)
  box(core, M.deep, 0, 0, 0, 5.47, 1.032, 3.75, 0.081)
  for (const k of [-1, 1]) {
    box(core, lightAlloy, k * 3.068, 0, 0, 0.876, 1.463, 3.88, 0.292)
    box(core, nickel, k * 2.661, 0, 0, 0.148, 1.518, 3.92, 0.041)
    box(core, lightAlloy, 0, 0, k * 1.912, 5.366, 1.395, 0.176, 0.068)
    for (let i = 0; i < 34; i++) box(core, M.rim, i * 0.15 - 2.475, 0.57 * k, 0, 0.069, 0.146, 3.692, 0.019)
    for (let i = 0; i < 71; i++) box(core, M.steel, 0, 0.527 * k, i * 0.051 - 1.785, 5.28, 0.027, 0.018)
    for (let i = 0; i < 5; i++) {
      box(core, M.rim, k * 3.041, 0.728, (i - 2) * 0.614, 0.644, 0.072, 0.076, 0.019)
      bolt(core, k * 2.67, 0.778, (i - 2) * 0.78, 0.087, 'y')
    }
  }
}
export const rotors = { rotor: (g) => scroll.rotor(frame(g, 1)), rotorB: (g) => scroll.rotor(frame(g, -1)) }
export const turbo = (g) => turbine(g, 1),
  turboB = (g) => turbine(g, -1)
export const compressor = (g) => compressorWheel(g, 1),
  compressorB = (g) => compressorWheel(g, -1)
export const exhaust = (g) => manifold(g, 1),
  exhaustB = (g) => manifold(g, -1)
export const pipe = (g) => outlet(g, 1),
  pipeB = (g) => outlet(g, -1)
export const cooler = (g) => intercooler(g, 1),
  coolerB = (g) => intercooler(g, -1)
export const charge = (g) => chargeAir(g, 1),
  chargeB = (g) => chargeAir(g, -1)
export const airDuct = (g) => ducts(g, 1),
  airDuctB = (g) => ducts(g, -1)
