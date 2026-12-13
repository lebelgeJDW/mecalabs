import { M, PI, TAU, group, cylinder, disc, box, ring, bolt, lathe, path } from '../core/metal.js'
import { lightAlloy, alloy, strut } from '../core/hardware.js'
import { lettering } from '../core/lettering.js'
import { world, sign, centerX, journalX, top } from './catalog.js'
import { plugFrame, plugTilt } from './dimensions.js'
import { banks, bores, webs, half } from './fixed.js'

const sides = [-1, 1]
const spacing = 1.148
const wrinkle = M.enamel.clone()
wrinkle.color.set(0x171719)
wrinkle.roughness = 0.66
wrinkle.bumpMap = M.cast.bumpMap
wrinkle.bumpScale = 0.023
const wire = M.rubber.clone()
wire.color.set(0xb72316)
const brass = M.bronze.clone()
brass.color.set(0xd79c4f)
export function intake(g) {
  for (const x of bores)
    for (const d of sides) {
      const t = group(g, x, 9.56, d * spacing)
      lathe(
        t,
        M.polished,
        0,
        0,
        0,
        [
          [0.566, 0],
          [0.647, 0],
          [0.648, 0.456],
          [0.687, 0.877],
          [0.741, 1.09],
          [0.835, 1.28],
          [0.956, 1.39],
          [1.01, 1.405],
          [1.028, 1.449],
          [1.007, 1.487],
          [0.96, 1.493],
          [0.863, 1.45],
          [0.781, 1.349],
          [0.677, 1.141],
          [0.611, 0.873],
          [0.579, 0.456],
          [0.566, 0],
        ],
        'y',
        56,
      )
      ring(t, M.steel, 0, 0.118, 0, 0.707, 0.625, 0.116)
      ring(t, M.bright, 0, 0.24, 0, 0.656, 0.624, 0.053)
    }
}
export function carburetors(g) {
  for (const x of bores) {
    const t = group(g, x, 0, 0)
    box(t, alloy, -0.758, 8.925, 0, 0.699, 1.089, 3.157, 0.164)
    box(t, lightAlloy, -0.768, 9.378, 0, 0.759, 0.148, 3.234, 0.064)
    box(t, alloy, 0.445, 8.894, 0, 0.841, 1.015, 1.251, 0.116)
    for (const d of sides) {
      const z = spacing * d
      ring(t, alloy, 0, 8.902, z, 0.789, 0.579, 1.405)
      ring(t, lightAlloy, 0, 9.536, z, 0.884, 0.598, 0.122)
      ring(t, M.shadow, 0, 8.922, z, 0.598, 0.489, 0.614)
      ring(t, brass, 0, 9.046, z, 0.513, 0.461, 0.074)
      cylinder(t, M.bronze, 0, 9.173, z, 0.063, 1.096, 'x', 18)
      ring(t, M.rim, 0, 9.194, z, 0.169, 0.113, 0.286, 'y', 0.015, 22)
      for (const q of sides) {
        bolt(t, q * 0.925, 9.512, z, 0.105, 'y', M.steel)
        disc(t, brass, 0.347 * q, 9.417, d * 0.189, 0.133, 0.224, 'y', 0.013, 6)
      }
      cylinder(t, brass, 0.243, 8.93, 1.953 * d, 0.144, 0.344, 'z', 6)
      disc(t, M.rim, -0.529, 8.544, 1.798 * d, 0.115, 0.221, 'z')
    }
  }
}
export function throttle(g) {
  cylinder(g, M.steel, 0, 8.681, 0, 0.095, 16.98, 'x')
  for (const x of bores) {
    cylinder(g, M.bright, x, 8.356, 0, 0.063, 3.752, 'z')
    for (const d of sides) {
      const z = d * spacing
      const valve = disc(g, brass, x, 8.356, z, 0.554, 0.047)
      valve.rotation.z = -0.41
      cylinder(g, M.steel, x, 8.356, 1.946 * d, 0.166, 0.208, 'z', 6)
      ring(g, M.rim, x, 8.356, 1.863 * d, 0.21, 0.091, 0.09, 'z')
    }
    strut(g, brass, [x - 0.42, 8.699, 0], [x, 8.357, 0], 0.136, 0.128)
    disc(g, brass, x - 0.421, 8.681, 0, 0.203, 0.117, 'x')
  }
}
export function rail(g) {
  cylinder(g, M.rim, 0, 9.015, -2.163, 0.082, 15.731, 'x')
  for (const x of bores) {
    const p = x + 0.243
    disc(g, brass, p, 9.016, -2.142, 0.183, 0.256, 'z')
    for (const d of sides) cylinder(g, brass, p + d * 0.202, 9.015, -2.163, 0.141, 0.119, 'x', 6)
    bolt(g, p, 9.028, -2.276, 0.154, 'z', M.bronze).rotation.y = PI
  }
  path(
    g,
    M.rubber,
    [
      [-7.73, 9.015, -2.163],
      [-8.318, 8.817, -2.163],
      [-8.212, 7.454, -1.62],
      [-8.84, 5.27, -1.09],
    ],
    0.116,
  )
}
export function runners(g) {
  for (let n = 1; n <= 12; n++) {
    const x = centerX(n),
      t = journalX(n),
      s = sign(n)
    const points = [
      world(n, x, top + 0.79, -s * 1.95),
      world(n, x, top + 0.83, -s * 2.169),
      [t, 7.514, 1.189 * s],
      [t, 7.837, spacing * s],
      [t, 8.206, spacing * s],
    ]
    path(g, lightAlloy, points, 0.544, 27, 22)
    ring(g, M.plate, t, 7.97, spacing * s, 0.641, 0.498, 0.137)
    box(g, alloy, t, 8.112, spacing * s, 1.67, 0.168, 1.534, 0.082)
    for (const k of sides) bolt(g, t + k * 0.713, 8.224, spacing * s, 0.095, 'y', M.steel)
  }
}
export function lid(g) {
  banks(g, (b, s) => {
    const cap = group(b, 0, top + 1.592)
    box(cap, wrinkle, 0, 0.076, 0, 2 * half + 0.19, 0.229, 3.459, 0.092)
    box(cap, wrinkle, 0, 0.614, 0, 2 * half + 0.038, 1.243, 3.082, 0.411)
    for (const z of [-1.12, -0.871, -0.622, 0.622, 0.871, 1.12]) {
      box(cap, wrinkle, 0, 1.199, z, 2 * half - 0.841, 0.164, 0.126, 0.057)
      box(cap, M.rim, 0, 1.278, z, 2 * half - 0.903, 0.039, 0.094, 0.012)
    }
    for (const x of webs) for (const d of sides) bolt(cap, x * 0.966, 0.234, 1.54 * d, 0.109, 'y')
    const word = lettering(cap, 'Ferrari', 4.3, 1.112, 'italic bold 189px Georgia, serif')
    if (word) {
      word.position.y = 1.258
      word.rotation.x = -PI / 2
      if (s < 0) word.rotateZ(PI)
    }
    for (const d of sides)
      for (const i of [1, 2, 3]) {
        const x = d * (3.092 + i * 1.103)
        bolt(cap, x, 1.249, 0, 0.108, 'y', M.bright)
      }
  })
}
export function oilCap(g) {
  const socket = group(g, 6.51)
  socket.rotation.x = -PI / 6
  disc(socket, M.cast, 0, top + 2.937, 0, 0.523, 0.307)
  disc(socket, M.polished, 0, top + 3.161, 0, 0.611, 0.244)
  ring(socket, M.bronze, 0, top + 3.287, 0, 0.431, 0.35, 0.029)
  box(socket, M.rim, 0, top + 3.336, 0, 1.04, 0.152, 0.107, 0.04)
}
export function coil(g) {
  const cap = plugFrame(g, top)
  disc(cap, M.rubber, 0, 3.006, 0, 0.248, 0.719)
  disc(cap, wire, 0, 3.343, 0, 0.187, 0.237)
  for (const y of [2.77, 2.906, 3.053]) ring(cap, M.dark, 0, y, 0, 0.279, 0.228, 0.073)
}
function socket(s, i) {
  return [-9.483 + 0.553 * Math.cos((i * TAU) / 6), 7.573, s * (4.023 + 0.553 * Math.sin((i * TAU) / 6))]
}
export function distributor(g) {
  for (const s of sides) {
    disc(g, alloy, -8.768, 6.529, 4.023 * s, 0.514, 1.366, 'x')
    disc(g, lightAlloy, -9.483, 6.139, 4.023 * s, 0.693, 1.445)
    disc(g, M.gasket, -9.483, 6.902, 4.023 * s, 0.892, 0.895)
    ring(g, M.rim, -9.483, 6.569, 4.023 * s, 0.932, 0.857, 0.097)
    for (let i = 0; i < 6; i++) disc(g, wrinkle, ...socket(s, i), 0.142, 0.544)
    disc(g, wrinkle, -9.483, 7.526, 4.023 * s, 0.158, 0.552)
  }
}
export function coils(g) {
  for (const s of sides) {
    disc(g, M.shadow, -9.133, 6.315, s * 1.812, 0.411, 1.48)
    ring(g, lightAlloy, -9.133, 6.244, s * 1.812, 0.456, 0.406, 0.257)
    box(g, M.plate, -8.803, 6.234, s * 1.812, 0.882, 0.213, 0.264, 0.076)
    disc(g, brass, -9.133, 7.162, s * 1.812, 0.172, 0.199)
    path(
      g,
      wire,
      [
        [-9.133, 7.171, s * 1.812],
        [-9.172, 7.922, s * 2.404],
        [-9.421, 8.214, s * 3.757],
        [-9.483, 7.722, 4.023 * s],
      ],
      0.087,
    )
  }
}
export function harness(g) {
  for (let n = 1; n <= 12; n++) {
    const s = sign(n),
      i = (n - 1) % 6,
      x = centerX(n) + 0.715
    const tip = world(n, x, top + 3.408 * Math.cos(plugTilt), s * (0.17 + 3.408 * Math.sin(plugTilt)))
    const z = (6.489 + 0.139 * (i % 3)) * s,
      y = 5.81 + 0.148 * Math.floor(i / 3)
    const [u, v, w] = socket(s, i)
    path(
      g,
      wire,
      [
        [u, v, w],
        [u, 8.164, w],
        [-8.513, 7.613, s * 5.734],
        [-7.971, y, z],
        [(x - 8.227) / 2, y, z],
        [x - 0.52, y, z],
        [x, tip[1] + 0.709, tip[2] + s * 0.306],
        tip,
      ],
      0.061,
      44,
      10,
    )
  }
  for (const s of sides)
    for (const x of [-6.9, -1.23, 2.896]) box(g, wrinkle, x, 5.89, s * 6.616, 0.184, 0.37, 0.57, 0.053)
}
