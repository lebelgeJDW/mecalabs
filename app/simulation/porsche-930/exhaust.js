import { M, PI, TAU, V, bolt, box, cylinder, disc, group, path, ring } from '../core/metal.js'
import { alloy, band, heated, hose, lightAlloy, nickel } from '../core/hardware.js'
import { turboGeometry } from '../core/turbo.js'

// The turbo sits across the rear of the engine, below the intercooler.
// In its own frame +x is the hot end. Rotate that axis towards world −z.
const X = 7.28,
  Y = -1.62,
  Z = 4.55
const scale = 0.9
const hot = 1.38,
  cold = -hot
const hotZ = Z - hot * scale,
  coldZ = Z - cold * scale
const tangent = 1.169 * scale
const { volute, rotor } = turboGeometry(0, 0, hot, cold)
const oxide = M.iron.clone()
oxide.color.set(0x92614d)
export const compressorIn = [X, Y, Z + 2.45 * scale]
export const compressorOut = [X - tangent, Y, coldZ]

function frame(g) {
  const f = group(g, X, Y, Z)
  f.rotation.y = PI / 2
  f.scale.setScalar(scale)
  return f
}

function turbo(g) {
  const f = frame(g)
  volute(f, oxide, hot, PI, -1)
  ring(f, oxide, hot, 0, 0, 0.87, 0.65, 1.26, 'x', 0.055)
  ring(f, heated, 2.17, 0, 0, 0.76, 0.56, 0.55, 'x')
  ring(f, oxide, 2.39, 0, 0, 0.98, 0.55, 0.17, 'x')
  box(f, oxide, hot, -1.169, -0.39, 1.13, 0.98, 0.9, 0.26)
  box(f, oxide, hot, -1.169, -0.79, 1.44, 1.22, 0.13, 0.055)
  for (const i of [-1, 1])
    for (const j of [-1, 1]) bolt(f, hot + i * 0.59, -1.169 + j * 0.48, -0.72, 0.092, 'z', nickel)
  for (let i = 0; i < 6; i++) {
    const lug = group(f)
    lug.rotation.x = (i * TAU) / 6
    bolt(lug, 2.48, 0.81, 0, 0.1, 'x', nickel)
  }
}

function compressor(g) {
  const f = frame(g)
  volute(f, lightAlloy, cold, -PI / 2, -1)
  ring(f, alloy, cold, 0, 0, 0.97, 0.66, 1.23, 'x', 0.08)
  ring(f, lightAlloy, -2.16, 0, 0, 0.78, 0.56, 0.58, 'x', 0.06)
  ring(f, M.rim, -2.39, 0, 0, 0.84, 0.58, 0.08, 'x')
  ring(f, lightAlloy, cold, 0.42, -1.169, 0.57, 0.46, 0.88)
  ring(f, M.rim, cold, 0.82, -1.169, 0.61, 0.49, 0.11)
  ring(f, M.steel, 0, 0, 0, 0.56, 0.15, 1.55, 'x')
  for (const side of [-1, 1]) {
    ring(f, M.plate, side * 0.71, 0, 0, 0.84, 0.2, 0.2, 'x')
    ring(f, M.rim, side * 0.8, 0, 0, 1.025, 0.69, 0.08, 'x')
  }
  for (let i = 0; i < 8; i++) {
    const lug = group(f)
    lug.rotation.x = (i * TAU) / 8
    bolt(lug, -0.76, 0.919, 0, 0.08, 'x', M.steel)
  }
}

function turboOil(g) {
  const feed = hose(
    g,
    [
      [X, Y + 0.44, Z],
      [X, -0.1, Z],
      [6.8, 0.57, Z],
      [5.48, 1.07, 3.95],
      [3.91, 1.61, 2.11],
    ],
    0.085,
    0,
    nickel,
  )
  for (const k of [0.07, 0.9]) band(g, feed, k, 0.15, 0.17)
  cylinder(g, M.bronze, X, Y + 0.56, Z, 0.19, 0.23, 'y', 6)
  cylinder(g, nickel, X, -2.75, Z, 0.17, 1.5)
  disc(g, M.plate, X, -3.58, Z, 0.48, 0.89, 'y', 0.096)
  ring(g, M.rim, X, -3.63, Z, 0.504, 0.46, 0.09)
  const drain = hose(
    g,
    [
      [X, -3.79, Z],
      [6.73, -3.79, 4.62],
      [5.64, -3.36, 5.61],
      [5.12, -1.61, 6.54],
    ],
    0.12,
  )
  for (const k of [0.15, 0.91]) band(g, drain, k, 0.16, 0.2)
}

function wastegate(g) {
  // External bypass to the silencer, separate from the turbine shaft.
  path(
    g,
    heated,
    [
      [4.56, -3.62, 0.85],
      [4.9, -3.55, 0.85],
      [5.62, -3.38, 0.85],
    ],
    0.318,
  )
  path(
    g,
    heated,
    [
      [5.62, -3.38, 0.85],
      [5.62, -3.4, -0.27],
      [5.88, -3.23, -0.85],
      [6.55, -2.17, -0.85],
    ],
    0.312,
  )
  disc(g, oxide, 5.62, -3.38, 0.85, 0.49, 0.78, 'y', 0.104)
  cylinder(g, nickel, 5.62, -2.95, 0.85, 0.32, 0.4)
  disc(g, alloy, 5.62, -2.51, 0.85, 0.631, 0.56, 'y', 0.143)
  ring(g, M.rim, 5.62, -2.61, 0.85, 0.67, 0.58, 0.078)
  for (let i = 0; i < 6; i++) {
    const lug = group(g, 5.62, -2.38, 0.85)
    lug.rotation.y = (i * TAU) / 6
    bolt(lug, 0.49, 0.11, 0, 0.071, 'y')
  }
  cylinder(g, M.bronze, 5.62, -2.17, 0.85, 0.129, 0.2, 'y', 6)
  hose(
    g,
    [
      [5.62, -2.14, 0.85],
      [5.67, -1.69, 1.44],
      [5.89, -0.21, 1.96],
      [5.82, 2.75, 2.78],
      [5.68, 5.06, 3.2],
      [4.73, 6.44, 5.12],
    ],
    0.061,
  )
}

const tail = V(9.46, -4.04, 6.68)
const outlet = [
  [X, Y, -5.28],
  [X, -2.03, -5.79],
  [X, -2.81, -5.86],
  [X, -3.49, -5.19],
  [X, -3.54, -3.7],
  [X, -3.54, 2.74],
  [X, -4.04, 5.24],
  [7.6, -4.04, 6.36],
  [8.16, -4.04, tail.z],
  [8.74, tail.y, tail.z],
]
function pipe(g) {
  const muffler = group(g, X, Y, -1.77)
  disc(muffler, nickel, 0, 0, 0, 1.11, 7.45, 'z', 0.17, 64)
  for (const side of [-1, 1]) {
    ring(muffler, heated, 0, 0, side * 3.56, 1.153, 1.08, 0.109, 'z')
    ring(muffler, M.steel, 0, 0, side * 2.51, 1.17, 1.09, 0.21, 'z')
    box(muffler, M.plate, -0.98, 0.67, side * 2.51, 0.45, 0.27, 0.26, 0.04)
    bolt(muffler, -0.98, 0.8, side * 2.51, 0.1, 'y')
  }
  ring(g, heated, X, Y, 2.16, 0.61, 0.485, 0.72, 'z')
  ring(g, nickel, X, Y, 2.28, 0.867, 0.495, 0.125, 'z')
  path(g, heated, outlet, 0.495, 85, 24)
  ring(g, M.oil, 9.036, tail.y, tail.z, 0.524, 0.45, 0.84, 'x')
  ring(g, M.steel, 9.04, tail.y, tail.z, 0.55, 0.5, 0.84, 'x')
  ring(g, M.rim, ...tail.toArray(), 0.566, 0.46, 0.052, 'x')
}

export function exhaustSystem({ centerX, sign, top, phaseOffset }) {
  const neck = (s) => [4.47, -3.62, 4.83 * s]
  const merge = [5.14, -3.62, hotZ]
  const link = (s) =>
    s > 0
      ? [[4.81, -3.62, 4.44]]
      : [
          [4.55, -3.62, -4.05],
          [4.56, -3.62, 0.85],
          [4.69, -3.62, 2.73],
        ]
  const throat = [
    [5.65, -3.21, hotZ],
    [6.17, Y - tangent, hotZ],
    [X, Y - tangent, hotZ],
  ]
  function exhaustPoints(n) {
    const s = sign(n),
      x = centerX(n)
    const track = (n - 1) % 3
    const depth = top + 0.78
    const z = (depth - 1.38 + track * 0.805) * s
    return [
      [x, -1.68, s * depth],
      [x, -2.31, s * depth],
      [x + 0.03, -2.97, z],
      [x + 0.29, -3.48, z],
      [x + 0.49, -3.62, z],
      [4.33, -3.62, (4.6 + track * 0.28) * s],
      neck(s),
    ]
  }
  function collector(g, first) {
    for (let n = first; n < first + 3; n++) {
      const points = exhaustPoints(n)
      const [x, y, z] = points[0]
      box(g, heated, x, y - 0.08, z, 1.48, 0.177, 1.07, 0.08)
      for (const i of [-1, 1]) {
        cylinder(g, nickel, x + 0.56 * i, y - 0.22, z, 0.119, 0.15, 'y', 6)
      }
      path(g, heated, points, 0.339, 40, 18)
      ring(g, nickel, x, y - 0.33, z, 0.417, 0.3, 0.245)
    }
    disc(g, heated, ...neck(sign(first)), 0.49, 0.56, 'x', 0.095)
  }
  function crossover(g) {
    for (const s of [1, -1]) path(g, heated, [neck(s), ...link(s), merge], 0.412, 28, 22)
    path(g, oxide, [merge, ...throat], 0.468, 29, 22)
    for (const z of [-3.88, 2.21]) ring(g, nickel, 4.56, -3.62, z, 0.524, 0.38, 0.199, 'z')
    box(g, nickel, 6.49, Y - tangent, hotZ, 0.141, 1.08, 1.28, 0.058)
  }
  // Use the physical tube centre lines both for the castings and for the pulses.
  function branch() {
    return {
      tail,
      jet: V(1, 0, 0),
      offset: phaseOffset(1) + 540,
      mergeAngle: 42,
      inlet: (n) => link(sign(n)),
      junction: merge,
      mid: throat[0],
      main: [
        ...throat.slice(1),
        [X + 0.9, Y, hotZ],
        [X, Y + 0.72, hotZ],
        [X - 0.46, Y, hotZ],
        [X, Y, hotZ - 0.53],
        [X, Y, 1.96],
        ...outlet,
      ],
    }
  }
  return {
    exterior: {
      exhaust: (g) => collector(g, 1),
      exhaustB: (g) => collector(g, 4),
      crossover,
      turbo,
      compressor,
      wastegate,
      turboOil,
      pipe,
      rotors: { rotor: (g) => rotor(frame(g)) },
    },
    routing: { exhaustPoints, branch },
    dimensions: {
      portRadius: 0.259,
      pipeRadius: 0.394,
      cutParts: ['compressor', 'wastegate', 'turboOil', 'rotor'],
      cutWithExhaust: ['compressor', 'wastegate', 'turboOil'],
      exhaustRotors: ['rotor'],
    },
  }
}
