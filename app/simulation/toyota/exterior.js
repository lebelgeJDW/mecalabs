import * as T from 'three'
import { centerX } from './catalog.js'
import {
  M,
  PI,
  TAU,
  V,
  mesh,
  group,
  box,
  cylinder,
  ring,
  disc,
  path,
  bolt,
  extrusion,
} from '../core/metal.js'
import * as H from '../core/hardware.js'
import {
  oriented,
  strut,
  polymer,
  nylon,
  yellow,
  lightAlloy,
  alloy,
  heated,
  nickel,
  behind,
  hose,
  band,
  profile,
} from '../core/hardware.js'
export { oriented, strut }
const drive = {
  station: 6.798,
  acStation: null,
  depth: 1.478,
  fan: false,
  acMount: 1.2,
  pumpMount: -0.871,
  hydraulics: [
    [0.276, 1.821, 0.364],
    [0.885, 2.169, 0.429],
    [0.927, 2.668, 0.072],
  ],
  route: ['pulley', 'power', 'tension', 'alternator', 'ac', 'water'],
}
export const accessory = (g, id) => H.accessory(g, id, wheels, drive)
export const belt = (g) => H.belt(g, wheels, drive.route, drive.station)
export { rearPlate } from './casting.js'
export const starter = (g) => H.starter(g, [0, 0, 0])
import { slope, station, joint, normal, probe, pipePoints, jet, tail } from './routing.js'
// Aluminium cam cover and the four individual coil wells below the acoustic cover.
export function lid(g) {
  box(g, lightAlloy, 0, 7.23, -1.965, 12.075, 1.395, 0.412, 0.169)
  box(g, M.shadow, 0, 6.42, -2.066, 12.066, 0.093, 0.37, 0.036)
  box(g, alloy, 0, 6.295, -2.009, 12.14, 0.176, 0.481, 0.041)
  box(g, lightAlloy, 0, 7.895, -1.365, 12.19, 0.535, 1.486, 0.235)
  box(g, alloy, 0, 7.819, -0.478, 12.065, 0.297, 0.498, 0.104)
  box(g, lightAlloy, 0, 6.536, -2.153, 12.148, 0.168, 0.247, 0.048)
  for (let i = -2; i <= 2; i++) {
    const x = i * 2.793
    cylinder(g, lightAlloy, x, 7.125, -2.109, 0.206, 1.119)
    disc(g, alloy, x, 7.695, -2.097, 0.232, 0.127)
    bolt(g, x, 7.807, -2.095, 0.132, 'y', M.steel)
  }
  for (let n = 1; n <= 4; n++) {
    const x = centerX(n)
    disc(g, lightAlloy, x - 0.71, 7.974, -0.511, 0.226, 0.139)
  }
  for (const s of [-1, 1]) {
    box(g, alloy, s * 5.829, 7.188, -1.031, 0.445, 1.831, 2.031, 0.137)
    cylinder(g, lightAlloy, 5.991 * s, 7.24, -1.119, 0.533, 0.238, 'x')
  }
}
export function coil(g) {
  cylinder(g, alloy, 0, 7.436, 0, 0.38, 1.004)
  ring(g, M.rubber, 0, 7.953, 0, 0.401, 0.27, 0.12)
  cylinder(g, M.rubber, 0, 7.63, 0, 0.256, 1.1)
  ring(g, M.shadow, 0, 8.094, 0, 0.38, 0.194, 0.214)
  box(g, nylon, 0, 8.3, 0, 0.922, 0.515, 0.924, 0.135)
  box(g, M.enamel, 0, 8.562, 0, 0.685, 0.058, 0.695, 0.022)
  box(g, nylon, -0.536, 8.214, -0.237, 0.528, 0.165, 0.372, 0.059)
  bolt(g, -0.69, 8.307, -0.238, 0.124, 'y')
  box(g, M.plate, 0.352, 8.339, 0.491, 0.525, 0.38, 0.557, 0.069)
  box(g, M.rim, 0.351, 8.522, 0.537, 0.277, 0.076, 0.336, 0.021)
}
// Crown of the moulded shroud follows the cam housings and slopes down over the fuel rail.
export function cover(g) {
  const cross = [
    [7.06, -2.715],
    [7.25, -2.731],
    [7.566, -2.622],
    [8.264, -2.214],
    [8.694, -1.659],
    [8.823, -1.19],
    [8.84, 1.978],
    [8.749, 2.32],
    [8.479, 2.421],
    [7.875, 2.426],
    [7.875, 2.279],
    [8.392, 2.22],
    [8.584, 2.054],
    [8.606, -1.09],
    [8.484, -1.55],
    [8.109, -2.045],
    [7.448, -2.494],
    [7.061, -2.54],
  ]
  profile(g, polymer, cross, -6.134, 6.278, 0.076)
  const ends = [...cross.slice(0, 10), [7.779, 1.33], [7.56, -1.852], [7.04, -2.547]]
  for (const x of [-6.19, 6.276]) profile(g, polymer, ends, x - 0.064, x + 0.064, 0.089)
  box(g, polymer, 0.07, 8.879, 1.388, 10.461, 0.704, 1.264, 0.344)
  for (const x of [-3.321, 3.321]) {
    box(g, polymer, x, 8.962, 2.036, 0.716, 0.421, 0.773, 0.132)
    for (const z of [-0.47, 2.121]) {
      disc(g, nylon, x, 8.943, z, 0.215, 0.055)
      bolt(g, x, 8.97, z, 0.117, 'y', M.plate)
    }
  }
  for (const z of [-1.394, -1.748, -2.081]) {
    const y = z === -1.394 ? 8.806 : z === -1.748 ? 8.615 : 8.331
    const crease = box(g, nylon, 0.57, y + 0.062, z - 0.069, 8.352, 0.129, 0.143, 0.062)
    crease.rotation.x = -0.69
  }
  for (const x of [-6.25, 6.36])
    for (let i = 0; i < 5; i++) box(g, nylon, x, 8.126, -1.325 + i * 0.356, 0.066, 0.511, 0.047, 0.015)
  // Solid raised lettering, readable at a grazing angle and when zooming.
  const letters = {
    V: [
      [
        [0, 1],
        [0.34, 0],
        [0.71, 1],
      ],
    ],
    T: [
      [
        [0, 1],
        [0.72, 1],
      ],
      [
        [0.36, 1],
        [0.36, 0],
      ],
    ],
    '-': [
      [
        [0.07, 0.42],
        [0.55, 0.42],
      ],
    ],
    i: [
      [
        [0.12, 0],
        [0.12, 0.65],
      ],
      [
        [0.12, 0.88],
        [0.12, 1],
      ],
    ],
    1: [
      [
        [0, 0.78],
        [0.27, 1],
        [0.27, 0],
      ],
    ],
    6: [
      [
        [0.57, 1],
        [0.25, 1],
        [0, 0.66],
        [0, 0.18],
        [0.16, 0],
        [0.56, 0],
        [0.71, 0.19],
        [0.71, 0.42],
        [0.57, 0.54],
        [0, 0.54],
      ],
    ],
    A: [
      [
        [0, 0],
        [0.33, 1],
        [0.43, 1],
        [0.76, 0],
      ],
      [
        [0.18, 0.36],
        [0.61, 0.36],
      ],
    ],
    L: [
      [
        [0, 1],
        [0, 0],
        [0.62, 0],
      ],
    ],
    E: [
      [
        [0.67, 1],
        [0, 1],
        [0, 0],
        [0.67, 0],
      ],
      [
        [0, 0.51],
        [0.55, 0.51],
      ],
    ],
  }
  function stamp(word, start, z, h) {
    for (const c of word) {
      if (c !== ' ')
        for (const stroke of letters[c])
          for (let j = 1; j < stroke.length; j++) {
            const point = ([a, b]) => [start - (a + 0.15 * b) * h, 8.933, z + b * h]
            const p = point(stroke[j - 1]),
              q = point(stroke[j])
            const node = box(
              g,
              M.ceramic,
              (p[0] + q[0]) / 2,
              p[1],
              (p[2] + q[2]) / 2,
              h * 0.151,
              0.034,
              Math.hypot(p[0] - q[0], p[2] - q[2]) + h * 0.076,
              0.009,
            )
            node.rotation.y = Math.atan2(q[0] - p[0], q[2] - p[2])
          }
      start -= h * (c === ' ' ? 0.55 : c === '1' ? 0.61 : c === '-' ? 0.79 : 0.96)
    }
  }
  stamp('VVT-i', 1.64, 0.034, 0.728)
  stamp('16 VALVE', 1.496, -0.536, 0.409)
}
export function oilCap(g) {
  disc(g, nylon, -4.794, 8.532, -0.59, 0.66, 1.04)
  disc(g, M.shadow, -4.794, 9.034, -0.59, 0.718, 0.223)
  disc(g, polymer, -4.794, 9.213, -0.59, 0.61, 0.173)
  const h = box(g, nylon, -4.794, 9.358, -0.59, 1.23, 0.246, 0.298, 0.091)
  h.rotation.y = 0.27
  for (let i = 0; i < 18; i++) {
    const a = group(g, -4.794, 9.225, -0.59)
    a.rotation.y = (TAU * i) / 18
    box(a, M.rubber, 0, 0, 0.606, 0.098, 0.158, 0.059, 0.019)
  }
}
export function rail(g) {
  box(g, lightAlloy, 0, 7.078, -2.587, 10.338, 0.361, 0.371, 0.095)
  box(g, M.rim, 0, 7.141, -2.785, 10.237, 0.094, 0.069, 0.026)
  for (let n = 1; n <= 4; n++) {
    const x = centerX(n)
    disc(g, alloy, x, 6.92, -2.567, 0.234, 0.278)
    disc(g, M.copper, x, 6.816, -2.568, 0.185, 0.054)
  }
  for (const x of [-2.856, 2.856]) {
    box(g, M.rim, x, 7.173, -2.439, 0.496, 0.192, 0.931, 0.077)
    bolt(g, x, 7.282, -2.51, 0.144, 'y', M.steel)
  }
  disc(g, M.bright, -5.24, 7.077, -2.59, 0.2, 0.29, 'x')
  path(
    g,
    M.rim,
    [
      [-5.19, 7.077, -2.59],
      [-5.838, 7.077, -2.59],
      [-6.232, 6.76, -2.361],
      [-6.262, 5.682, -2.348],
    ],
    0.093,
  )
}
export function intake(g) {
  // Four runners turn back into a plenum behind the lower bend. Section goes from oval to rounded rectangle.
  for (let n = 1; n <= 4; n++) {
    const x = centerX(n),
      end = x * 0.802 - 0.54
    const spine = new T.CatmullRomCurve3([
      V(x, 5.82, -1.844),
      V(x, 5.833, -2.569),
      V(x * 0.949, 5.976, -3.491),
      V(x * 0.918 - 0.109, 6.052, -4.301),
      V(x * 0.881 - 0.184, 5.86, -5.226),
      V(x * 0.849 - 0.331, 5.32, -5.913),
      V(end + 0.176, 4.378, -6.11),
      V(end, 3.225, -5.761),
      V(end, 2.709, -4.874),
      V(end, 2.712, -3.91),
    ])
    function duct(offset, material) {
      const n = 44,
        m = 32,
        vs = [],
        uv = [],
        indices = []
      for (let i = 0; i <= n; i++) {
        const t = i / n,
          o = spine.getPointAt(t),
          axis = spine.getTangentAt(t)
        const across = V(1, 0, 0).projectOnPlane(axis).normalize(),
          up = V().crossVectors(across, axis)
        const f = T.MathUtils.smoothstep(t, 0, 0.36),
          fat = 0.723 + 0.229 * f,
          rad = 0.475 + 0.217 * f
        for (let j = 0; j <= m; j++) {
          const a = (TAU * j) / m,
            oval = (k) => Math.sign(k) * Math.pow(Math.abs(k), 0.8 - 0.13 * f)
          const point = o
            .clone()
            .addScaledVector(across, oval(Math.cos(a)) * (fat + offset))
            .addScaledVector(up, oval(Math.sin(a)) * (rad + offset))
          vs.push(...point.toArray())
          uv.push(j / m, 3 * t)
          if (i < n && j < m) {
            const k = i * (m + 1) + j
            indices.push(k, k + m + 1, k + 1, k + 1, k + m + 1, k + m + 2)
          }
        }
      }
      const geo = new T.BufferGeometry()
      geo.setAttribute('position', new T.Float32BufferAttribute(vs, 3))
      geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
      geo.setIndex(indices)
      geo.computeVertexNormals()
      mesh(g, geo, material)
    }
    duct(0, polymer)
    for (const q of [-1, 1]) {
      const pts = Array.from({ length: 29 }, (_, i) => {
        const t = i / 28
        return spine
          .getPointAt(t)
          .addScaledVector(
            V(1, 0, 0).projectOnPlane(spine.getTangentAt(t)).normalize(),
            q * (0.752 + 0.226 * T.MathUtils.smoothstep(t, 0, 0.36)),
          )
          .toArray()
      })
      path(g, nylon, pts, 0.062, 34, 8)
    }
    for (const [t, h] of [
      [0.105, 0.133],
      [0.265, 0.096],
      [0.285, 0.051],
      [0.826, 0.091],
    ]) {
      const p = spine.getPointAt(t),
        b = oriented(g, p.toArray(), spine.getTangentAt(t).toArray())
      const f = T.MathUtils.smoothstep(t, 0, 0.36)
      const o = cylinder(b, nylon, 0, 0, 0, 1, h, 'z', 32)
      o.scale.set(0.823 + 0.225 * f, 1, 0.571 + 0.184 * f)
    }
    box(g, nylon, x, 5.858, -2.08, 2.364, 1.264, 0.327, 0.145)
    for (const q of [-1, 1]) behind(g, x + q * 0.987, 5.827, -2.261, 0.12)
  }
  box(g, nylon, -0.54, 3.461, -3.831, 9.685, 2.418, 2.642, 1.033)
  for (let i = 0; i < 7; i++) box(g, polymer, -0.523, 2.658, -4.966 + i * 0.225, 8.974, 0.15, 0.116, 0.048)
  for (const x of [-4.855, -2.751, -0.521, 1.731, 3.483]) {
    box(g, nylon, x, 3.755, -4.135, 0.142, 2.678, 2.446, 0.07)
    behind(g, x, 2.616, -5.204, 0.113)
  }
  cylinder(g, nylon, -5.18, 3.974, -3.845, 1.074, 1.562, 'x', 48)
  disc(g, nylon, -5.78, 3.974, -3.845, 1.245, 0.203, 'x')
}
export function throttle(g) {
  const h = group(g, -6.307, 3.974, -3.845)
  ring(h, lightAlloy, 0, 0, 0, 1.019, 0.847, 0.951, 'x')
  ring(h, M.rim, -0.49, 0, 0, 1.063, 0.847, 0.141, 'x')
  ring(h, alloy, 0.392, 0, 0, 1.127, 0.84, 0.12, 'x')
  const plate = cylinder(h, M.bronze, -0.12, 0, 0, 0.843, 0.045, 'x', 44)
  plate.rotation.z += 0.34
  cylinder(h, M.rim, -0.129, 0, 0, 0.083, 2.383, 'z', 18)
  for (const y of [-0.848, 0.848])
    for (const z of [-0.781, 0.781]) {
      box(h, alloy, 0.218, y, z, 0.462, 0.421, 0.496, 0.112)
      const c = group(h, -0.037, y, z)
      c.rotation.y = -PI / 2
      bolt(c, 0, 0, 0, 0.115)
    }
  box(h, alloy, -0.04, 0.131, -1.16, 0.83, 1.982, 0.761, 0.238)
  box(h, M.rubber, -0.04, 0.111, -1.567, 0.828, 1.997, 0.188, 0.08)
  for (const y of [-0.692, 0.875]) behind(h, 0, y, -1.672, 0.106)
  disc(h, nylon, -0.101, 0.954, -1.119, 0.401, 1.069, 'y')
}
export function airDuct(g) {
  const curve = hose(
    g,
    [
      [-6.847, 3.974, -3.845],
      [-7.45, 3.974, -3.845],
      [-8.093, 4.34, -3.694],
      [-8.482, 5.194, -3.081],
      [-8.65, 5.768, -2.421],
    ],
    0.892,
    0,
    nylon,
  )
  for (let i = 0; i < 10; i++) {
    const u = 0.246 + i * 0.066
    const c = oriented(g, curve.getPointAt(u).toArray(), curve.getTangentAt(u).toArray())
    disc(c, M.rubber, 0, 0, 0, 0.993, 0.147, 'z', 0.048, 32)
  }
  band(g, curve, 0.081, 0.906, 0.21)
  band(g, curve, 0.923, 0.906, 0.158)
  const t = oriented(g, curve.getPointAt(1).toArray(), curve.getTangentAt(1).toArray())
  ring(t, M.rubber, 0, 0, 0.139, 0.904, 0.765, 0.386, 'z')
  disc(t, M.oil, 0, 0, -0.08, 0.765, 0.03, 'z')
}
export function dipstick(g) {
  const pts = [
    [2.128, 0.345, -2.14],
    [2.198, 1.39, -2.532],
    [2.376, 2.104, -3.608],
    [2.013, 3.54, -5.31],
    [2.177, 5.394, -5.154],
    [2.229, 6.214, -5.217],
    [2.254, 6.854, -5.18],
  ]
  path(g, M.steel, pts, 0.105, 32, 12)
  const grip = group(g, 2.254, 6.832, -5.18)
  grip.rotation.y = -0.32
  grip.rotation.z = 0.173
  disc(grip, M.rubber, 0, 0.063, 0, 0.176, 0.269)
  disc(grip, yellow, 0, 0.258, 0, 0.145, 0.308)
  const t = mesh(grip, new T.TorusGeometry(0.343, 0.102, 11, 40), yellow, 0, 0.674, 0)
  t.scale.y = 1.145
}
export function harness(g) {
  hose(
    g,
    [
      [-5.773, 8.226, 0.819],
      [-3.04, 8.267, 0.829],
      [2.15, 8.262, 0.836],
      [5.396, 8.263, 0.84],
      [5.586, 7.752, 1.042],
    ],
    0.166,
  )
  for (let n = 1; n <= 4; n++) {
    const x = centerX(n)
    hose(
      g,
      [
        [x + 0.366, 8.334, 0.576],
        [x + 0.43, 8.333, 0.877],
        [x + 0.768, 8.264, 0.83],
      ],
      0.08,
    )
    box(g, M.plate, x, 6.399, -2.793, 0.381, 0.269, 0.405, 0.047)
    path(
      g,
      M.rubber,
      [
        [x, 6.465, -2.944],
        [x + 0.121, 6.721, -3.133],
        [x + 0.512, 6.867, -3.253],
      ],
      0.083,
      13,
      9,
    )
  }
  const c = hose(
    g,
    [
      [-6.405, 4.633, -5.577],
      [-6.461, 5.768, -5.131],
      [-6.11, 6.693, -3.27],
      [-3.74, 6.835, -3.306],
      [0.301, 6.791, -3.26],
      [3.231, 6.946, -3.183],
      [5.376, 6.862, -2.983],
      [5.843, 6.483, -3.39],
      [5.777, 5.542, -4.025],
      [4.424, 4.905, -4.424],
    ],
    0.145,
    130,
  )
  for (const u of [0.047, 0.21, 0.4, 0.55, 0.72, 0.871]) band(g, c, u, 0.163, 0.182)
  for (const x of [-4.25, -1.34, 1.516, 4.369]) {
    box(g, nylon, x, 6.812, -3.25, 0.408, 0.411, 0.436, 0.061)
    box(g, M.steel, x, 6.821, -2.97, 0.284, 0.121, 0.537, 0.037)
  }
  const wire = hose(
    g,
    [
      [-6.423, 7.029, 0.106],
      [-6.86, 7.733, -0.5],
      [-6.9, 6.872, -2.162],
      [-6.66, 6.324, -2.91],
      [-6.312, 6.232, -3.664],
    ],
    0.129,
    42,
  )
  band(g, wire, 0.63, 0.142)
}
export function vent(g) {
  const c = hose(
    g,
    [
      [-3.871, 7.376, -2.045],
      [-3.878, 7.774, -2.831],
      [-4.643, 7.865, -3.298],
      [-6.512, 7.662, -3.397],
      [-7.103, 7.195, -3.578],
      [-7.469, 4.832, -3.741],
    ],
    0.192,
  )
  band(g, c, 0.085, 0.202)
  band(g, c, 0.921, 0.203)
  const b = hose(
    g,
    [
      [-5.03, 7.216, 1.984],
      [-6.124, 7.417, 2.448],
      [-7.421, 7.177, 1.284],
      [-7.47, 6.943, -0.663],
      [-7.241, 5.64, -1.184],
      [-6.929, 5.094, -1.734],
      [-6.385, 4.913, -2.046],
      [-5.696, 4.829, -2.273],
      [-5.265, 4.529, -2.951],
      [-5.01, 4.431, -3.494],
    ],
    0.17,
  )
  band(g, b, 0.06, 0.19)
  band(g, b, 0.928, 0.19)
}
// Rear mounting flange is part of the block. The bore, the ring gear
// and the crank flange are concentric, with separate axial envelopes.
export function coolant(g) {
  // Upper radiator connection on the cylinder head, above the gearbox.
  const outlet = oriented(g, [-6.08, 5.685, 0.341], [-1, 0, 0])
  box(outlet, alloy, 0, 0, 0.016, 1.88, 0.938, 0.356, 0.166)
  for (const s of [-1, 1]) bolt(outlet, 0.75 * s, 0, 0.21, 0.122, 'z', M.steel)
  disc(outlet, alloy, 0, 0, 0.477, 0.539, 0.967, 'z', 0.123)
  disc(outlet, lightAlloy, 0, 0, 0.991, 0.432, 0.401, 'z')
  cylinder(outlet, M.bronze, 0.11, 0.467, 0.642, 0.206, 0.282, 'y', 6)
  box(outlet, nylon, 0.103, 0.743, 0.64, 0.321, 0.381, 0.36, 0.078)
  const end = (c, r, m = nylon) => {
    const a = oriented(g, c.getPointAt(1).toArray(), c.getTangentAt(1).toArray())
    ring(a, m, 0, 0, -0.037, r + 0.012, r * 0.81, 0.095, 'z', 0.01, 36)
    disc(a, M.shadow, 0, 0, -0.085, 0.84 * r, 0.018, 'z')
  }
  const top = hose(
    g,
    [
      [-7.16, 5.685, 0.341],
      [-7.843, 5.695, 0.347],
      [-8.542, 5.724, 0.205],
      [-8.932, 5.802, -0.062],
      [-9.142, 5.871, -0.408],
      [-9.25, 5.94, -0.734],
    ],
    0.444,
  )
  band(g, top, 0.097, 0.45, 0.178)
  end(top, 0.444)
  // Heater supply and return. Free stubs point towards the firewall.
  const feed = hose(
    g,
    [
      [-6.56, 5.64, 0.681],
      [-6.56, 5.46, 1.275],
      [-6.62, 5.24, 1.932],
      [-6.634, 5.17, 2.588],
    ],
    0.214,
    0,
    alloy,
  )
  const ret = hose(
    g,
    [
      [-5.46, 4.205, -1.729],
      [-5.8, 4.221, -2.349],
      [-6.31, 4.241, -2.281],
      [-6.583, 4.262, -1.634],
      [-6.615, 4.33, 0.293],
      [-6.618, 4.456, 1.21],
      [-6.632, 4.457, 2.623],
    ],
    0.205,
    0,
    alloy,
  )
  for (const c of [feed, ret]) {
    const p = c.getPointAt(0.91)
    const h = hose(
      g,
      [p.toArray(), [p.x, p.y, 2.91], [p.x - 0.092, p.y + 0.1, 3.457], [p.x - 0.269, p.y + 0.113, 3.962]],
      0.242,
    )
    band(g, h, 0.117, 0.248, 0.135)
    end(h, 0.242)
  }
  // Lower radiator return connects separately at the thermostat.
  disc(g, alloy, 3.12, 0.716, -2.369, 0.567, 0.694, 'z')
  const bottom = hose(
    g,
    [
      [3.12, 0.716, -2.647],
      [3.12, 0.665, -3.292],
      [3.032, 0.5, -3.919],
      [2.789, 0.391, -4.533],
      [2.665, 0.372, -5.441],
    ],
    0.397,
  )
  band(g, bottom, 0.084, 0.404, 0.179)
  end(bottom, 0.397)
}
export function oilFilter(g) {
  const h = group(g, 0.965, 0.161, -2.74)
  h.rotation.z = 0.238
  h.rotation.x = 0.242
  disc(h, alloy, 0, 0.084, 0.368, 0.738, 0.927, 'z')
  disc(h, M.plate, 0, -0.353, 0, 0.772, 0.167)
  disc(h, M.blue, 0, -1.038, 0, 0.681, 1.31, 'y', 0.145)
  ring(h, M.steel, 0, -0.483, 0, 0.697, 0.636, 0.08)
  for (let i = 0; i < 13; i++) {
    const c = group(h)
    c.rotation.y = (i * TAU) / 13
    box(c, M.blue, 0, -1.459, 0.652, 0.165, 0.316, 0.073, 0.035)
  }
  for (let i = 0; i < 3; i++) box(h, M.rim, 0, -0.815 - i * 0.102, -0.681, 0.69 - i * 0.077, 0.037, 0.018)
}
export const wheels = {
  pulley: [0, 0, 1.254],
  power: [3.146, 3.249, 1.045],
  tension: [0.314, 3.15, -0.836],
  water: [-1.815, 1.625, -1.0032],
  alternator: [-4.596, 3.758, 0.627],
  ac: [-4.039, -0.97, 1.254],
}
export function timingCover(g) {
  profile(
    g,
    alloy,
    [
      [-1.95, -1.95],
      [-1.95, 1.992],
      [-0.834, 2.173],
      [2.927, 1.946],
      [4.529, 2.121],
      [6.71, 2.408],
      [7.849, 2.349],
      [8.156, 1.852],
      [8.156, -1.796],
      [7.755, -2.329],
      [6.622, -2.351],
      [5.36, -2.094],
      [2.856, -2.396],
      [1.045, -2.323],
    ],
    5.966,
    6.565,
    0.065,
  )
  for (const z of [-1.12, 1.12]) {
    disc(g, lightAlloy, 6.558, 7.204, z, 1.177, 0.231, 'x', 0.082)
    disc(g, alloy, 6.681, 7.204, z, 1.018, 0.066, 'x')
    for (const s of [-1, 1]) {
      strut(
        g,
        lightAlloy,
        [6.612, 6.952, z + s * 0.868],
        [6.595, 4.006, z * 0.677 + s * 0.551],
        0.105,
        0.121,
      )
    }
    for (const y of [-1.238, 1.055, 3.082, 5.38, 6.305, 7.898]) {
      const p = z * (y > 5.99 ? 1.61 : 1.415)
      disc(g, lightAlloy, 6.599, y, p, 0.225, 0.133, 'x')
      bolt(g, 6.676, y, p, 0.122, 'x', M.steel)
    }
  }
  for (const y of [-1.319, 1.47, 2.889, 4.599, 5.222]) {
    box(g, alloy, 6.568, y, 0, 0.136, 0.107, 3.438, 0.036)
  }
  for (const s of [-1, 1])
    strut(g, lightAlloy, [6.631, 1.153, -1.835 * s], [6.631, 5.415, 1.667 * s], 0.119, 0.126)
  box(g, alloy, 6.624, 5.035, 0, 0.396, 1.048, 2.327, 0.153)
  for (const side of [-1, 1]) {
    for (const z of [0.63, 1.126, 1.622])
      strut(g, alloy, [6.705, 6.522, z * side], [6.688, 7.762, z * side], 0.074, 0.095)
    for (const [a, b] of [
      [
        [7.85, 1.8],
        [5.41, 1.41],
      ],
      [
        [7.453, 2.084],
        [6.251, 1.686],
      ],
      [
        [5.31, 1.72],
        [2.431, 1.65],
      ],
      [
        [2.39, 1.698],
        [0.45, 1.66],
      ],
    ]) {
      strut(g, lightAlloy, [6.619, a[0], a[1] * side], [6.619, b[0], b[1] * side], 0.117, 0.106)
    }
  }
  box(g, alloy, 6.651, 5.967, 0, 0.145, 0.57, 1.32, 0.081)
  for (let i = 0; i < 17; i++)
    box(g, nylon, 6.726, 5.959, -0.54 + i * 0.063, 0.01, 0.217, 0.024 * (1 + (i % 2)))
  for (const z of [-0.725, 0.725]) {
    disc(g, lightAlloy, 6.78, 5.098, z, 0.34, 0.316, 'x')
    bolt(g, 6.959, 5.098, z, 0.179, 'x')
  }
}
export function flange(a, z) {
  const outline = new T.Shape()
  outline.moveTo(-1.102, 0.242)
  outline.quadraticCurveTo(-1.415, 0, -1.102, -0.242)
  outline.lineTo(-0.369, -0.719)
  outline.quadraticCurveTo(0, -0.871, 0.369, -0.719)
  outline.lineTo(1.102, -0.242)
  outline.quadraticCurveTo(1.415, 0, 1.102, 0.242)
  outline.lineTo(0.369, 0.719)
  outline.quadraticCurveTo(0, 0.871, -0.369, 0.719)
  outline.closePath()
  for (const x of [-1.002, 0, 1.002]) {
    const h = new T.Path()
    h.absarc(x, 0, x === 0 ? 0.545 : 0.106, 0, TAU, true)
    outline.holes.push(h)
  }
  extrusion(a, alloy, outline, 0.143, 0, 0, z, 0.016)
}
export function pipe(g) {
  const a = oriented(g, station(joint).toArray(), slope.toArray())
  flange(a, 0.173)
  for (const x of [-1.002, 1.002]) {
    cylinder(a, M.plate, x, 0, 0.159, 0.094, 1.08, 'z', 18)
    cylinder(a, M.steel, x, 0, -0.309, 0.162, 0.148, 'z', 6)
    path(
      a,
      M.steel,
      Array.from({ length: 94 }, (_, i) => [
        x + 0.144 * Math.cos((i * TAU) / 18),
        0.144 * Math.sin((i * TAU) / 18),
        0.259 + (0.423 * i) / 93,
      ]),
      0.032,
      110,
      7,
    )
    bolt(a, x, 0, 0.71, 0.158, 'z', M.plate)
  }
  const route = pipePoints()
  path(g, heated, route, 0.546, 58, 36)
  // Front three-way catalyst in the descending part of the pipe.
  cylinder(a, heated, 0, 0, 0.72, 0.947, 0.695, 'z', 56, 0.55)
  disc(a, nickel, 0, 0, 1.934, 0.964, 1.877, 'z', 0.087, 60)
  cylinder(a, heated, 0, 0, 3.17, 0.554, 0.718, 'z', 56, 0.936)
  for (const s of [1.029, 1.212, 2.674, 2.838]) ring(a, heated, 0, 0, s, 0.981, 0.91, 0.068, 'z', 0.015)
  for (const s of [0.377, 3.553]) ring(a, nickel, 0, 0, s, 0.579, 0.522, 0.066, 'z', 0.015)
  for (const x of [-0.955, 0.955]) box(a, alloy, x, 0, 1.933, 0.13, 0.083, 1.789, 0.036)
  // The model ends at an open cross section, before the rest of the underfloor line.
  const h = oriented(g, tail.toArray(), jet.toArray())
  ring(h, heated, 0, 0, -0.326, 0.546, 0.494, 0.661, 'z', 0.012)
  ring(h, M.rim, 0, 0, -0.012, 0.548, 0.498, 0.037, 'z', 0.008)
  ring(h, M.shadow, 0, 0, -0.344, 0.496, 0.478, 0.616, 'z')
}
export function shield(g) {
  // Cross sections in the inclined collector frame. The formed sheet sweeps
  // over the four primaries and follows the offset of the outlet.
  const rows = [
    [6.369, 2.072, 5.625, 0.008],
    [6.399, 2.89, 5.535, 0.022],
    [6.066, 3.622, 5.299, 0.15],
    [5.326, 4.018, 4.835, 0.41],
    [4.626, 4.19, 4.139, 0.686],
    [3.893, 4.444, 3.204, 0.981],
    [3.397, 4.792, 2.318, 1.177],
    [2.904, 5.158, 1.562, 1.248],
    [2.553, 5.258, 1.208, 1.25],
  ]
  const curve = new T.CatmullRomCurve3(rows.map(([y, z, w]) => V(y, z, w)))
  const surface = (u, t) => {
    const p = curve.getPoint(t),
      q = Math.abs(u),
      f = Math.min(7, t * 8),
      j = Math.floor(f),
      tau = t >= 1 ? 1 : t * 8 - j
    const shift = T.MathUtils.lerp(rows[j][3], rows[j + 1][3], tau)
    const a = T.MathUtils.smoothstep(t, 0.12, 0.43)
    const ribs = [-0.48, -0.008, 0.468].reduce((r, x) => r + Math.exp(-((u - x) ** 2) * 215), 0)
    const rise =
      (1 - q * q) * 0.185 +
      0.107 * ribs * T.MathUtils.smoothstep(t, 0.181, 0.254) * (1 - T.MathUtils.smoothstep(t, 0.57, 0.694))
    return [u * p.z - shift, p.x + rise * (1 - a), p.y + rise * a - 0.739 * Math.pow(q, 7)]
  }
  const vs = [],
    idx = [],
    uv = [],
    n = 100
  const sensor = station(probe)
  function opening(u, t) {
    if (t > 0.208 && t < 0.261 && Math.abs(Math.abs(u) - 0.282) < 0.188) return true
    const [x, y, z] = surface(u, t)
    return (
      t > 0.534 && (x - sensor.x) ** 2 + (0.8 * (y - sensor.y) - 0.6 * (z - sensor.z)) ** 2 < 0.461 ** 2
    )
  }
  for (let i = 0; i <= n; i++)
    for (let j = 0; j <= n; j++) {
      vs.push(...surface((j / n) * 2 - 1, i / n))
      uv.push(j / n, i / n)
      const k = i * (n + 1) + j
      if (i < n && j < n && !opening(((j + 0.5) / n) * 2 - 1, (i + 0.5) / n))
        idx.push(k, k + n + 1, k + 1, k + 1, k + n + 1, k + n + 2)
    }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(vs, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  const shield = nickel.clone()
  shield.color.set(0x9c988e)
  shield.roughness = 0.552
  shield.side = T.DoubleSide
  mesh(g, geo, shield)
  for (const s of [-1, 1]) {
    path(
      g,
      alloy,
      Array.from({ length: 45 }, (_, i) => surface(s, i / 44)),
      0.048,
      50,
      8,
    )
    for (const t of [0.051, 0.651]) {
      const u = s * (t < 0.2 ? 0.692 : 0.697)
      const mount = oriented(g, surface(u, t), t < 0.2 ? [0, 1, 0.122] : normal.toArray())
      disc(mount, alloy, 0, 0, -0.119, 0.303, 0.288, 'z')
      bolt(mount, 0, 0, 0.026, 0.148, 'z', M.steel)
    }
  }
  const collar = oriented(g, station(probe, 1.081).toArray(), normal.toArray())
  ring(collar, alloy, 0, 0, 0, 0.518, 0.437, 0.131, 'z', 0.023)
}
export function sensor(g) {
  const h = oriented(g, station(probe, 0.706).toArray(), normal.toArray())
  disc(h, M.steel, 0, 0, -0.168, 0.147, 0.634, 'z')
  ring(h, M.bronze, 0, 0, 0.082, 0.226, 0.139, 0.095, 'z')
  cylinder(h, nickel, 0, 0, 0.267, 0.26, 0.283, 'z', 6)
  disc(h, M.steel, 0, 0, 0.704, 0.164, 0.634, 'z')
  for (let i = 0; i < 5; i++) cylinder(h, nickel, 0, 0, 0.484 + i * 0.089, 0.177, 0.04, 'z')
  path(
    g,
    M.rubber,
    [
      station(probe, 1.68).toArray(),
      station(probe, 1.991).toArray(),
      [-1.641, 4.456, 5.682],
      [-2.47, 5.373, 4.69],
      [-2.878, 6.569, 4.241],
      [-3.241, 7.303, 2.209],
    ],
    0.071,
    42,
  )
  box(g, nylon, -3.165, 7.326, 2.348, 0.485, 0.335, 0.47, 0.069)
  box(g, M.plate, -3.218, 7.333, 2.545, 0.302, 0.35, 0.17, 0.04)
}
