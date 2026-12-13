import { M, PI, TAU, group, disc, box, bolt, ring, cylinder, path } from '../core/metal.js'
import {
  alloy,
  lightAlloy,
  nylon,
  polymer,
  profile,
  accessory as pulley,
  belt as driveBelt,
  hose,
  band,
} from '../core/hardware.js'
import { lettering } from '../core/lettering.js'
import { cycle, centerX, sign, world, bankAngle, mm } from './catalog.js'
import { top, dimensions, moving, station, ancillary } from './dimensions.js'
import { banks } from './fixed.js'
export * from './exhaust.js'
export const rotors = { ancillary }
const sides = [-1, 1]
const red = M.red.clone()
red.color.set(0xcd1724)
red.roughness = 0.385
const casting = lightAlloy.clone()
casting.color.set(0xb9bec1)
casting.roughness = 0.49

// One sand-cast plenum feeds four short runners on each side.
export function intake(g) {
  box(g, alloy, 0, 8.52, 0, 10.43, 2.44, 4.81, 0.84)
  box(g, casting, 0.05, 9.78, 0, 10.37, 1.14, 4.17, 0.54)
  for (let n = 1; n <= 8; n++) {
    const s = sign(n),
      x = centerX(n)
    const foot = world(n, x, top + 0.78, -1.98 * s)
    const start = group(g, ...foot)
    start.rotation.x = bankAngle(n)
    box(start, lightAlloy, 0, 0, -0.12 * s, 1.83, 1.33, 0.291, 0.122)
    ring(start, alloy, 0, 0, -0.32 * s, 0.65, 0.51, 0.28, 'z')
    for (const d of sides) bolt(start, d * 0.757, d * 0.392, -0.296 * s, 0.099, 'z')
    const pts = [
      foot,
      world(n, x, top + 0.78, -2.36 * s),
      [x, 8.42, 3.54 * s],
      [x, 9.36, 3.46 * s],
      [x, 9.89, 2.99 * s],
      [x, 10.04, 2.28 * s],
      [x, 9.92, 1.28 * s],
    ]
    const runner = group(g, x)
    runner.scale.x = 1.485
    path(
      runner,
      casting,
      pts.map(([, y, z]) => [0, y, z]),
      0.679,
      38,
      26,
    )
    for (const q of sides) {
      const rib = pts
        .slice(2)
        .map(([, y, z], i) => [
          x + q * 0.219,
          y + [0, 0.24, 0.53, 0.607, 0.602][i],
          z + s * [0.679, 0.635, 0.42, 0.13, 0][i],
        ])
      path(g, lightAlloy, rib, 0.07, 21, 10)
    }
    for (const d of sides) {
      disc(g, alloy, x + d * 0.852, 9.35, 2.976 * s, 0.148, 0.499)
      bolt(g, x + d * 0.852, 9.68, 2.976 * s, 0.101, 'y')
    }
  }
  for (const s of sides) {
    box(g, M.plate, 0, 9.83, s * 1.83, 10.25, 0.182, 0.101, 0.031)
    cylinder(g, casting, 5.16, 9.04, s * 1.59, 0.396, 0.443, 'x')
    bolt(g, 5.408, 9.04, s * 1.59, 0.192, 'x')
  }
  cylinder(g, alloy, 5.08, 8.81, 0, 0.957, 0.573, 'x')
  ring(g, lightAlloy, 5.32, 8.81, 0, 0.992, 0.717, 0.196, 'x')
  disc(g, M.deep, 5.393, 8.81, 0, 0.618, 0.13, 'x')
  for (let j = 0; j < 4; j++)
    bolt(g, 5.446, 8.81 + 0.827 * Math.cos((j * PI) / 2), 0.827 * Math.sin((j * PI) / 2), 0.091, 'x')
}
export function cover(g) {
  box(g, nylon, 0, 10.362, 0, 10.11, 0.45, 3.69, 0.211)
  box(g, polymer, -0.02, 10.584, 0, 9.68, 0.112, 3.363, 0.051)
  for (const s of sides) {
    box(g, M.polished, 0, 10.611, 1.783 * s, 9.51, 0.062, 0.059, 0.022)
    for (const d of sides) bolt(g, d * 4.563, 10.665, 1.393 * s, 0.094, 'y')
  }
  for (let i = 0; i < 4; i++)
    ring(g, M.polished, -2.06, 10.689 + i * 0.006, (1.5 - i) * 0.746, 0.509, 0.421, 0.069)
  const flag = box(g, red, 0.595, 10.696, 0.968, 0.779, 0.076, 0.984, 0.046)
  flag.rotation.y = 0.217
  for (const [x, z, txt, w, h] of [
    [0.67, -0.434, 'RS 4', 2.165, 1.21],
    [2.67, 0, 'V8 FSI', 3.13, 0.778],
  ]) {
    const face = group(g, x, 10.751, z)
    face.rotation.order = 'YXZ'
    face.rotation.y = PI / 2
    face.rotation.x = -PI / 2
    lettering(face, txt, w, h, 'italic 900 194px Arial, sans-serif')
  }
  for (let i = 0; i < 6; i++) box(g, M.deep, 3.557 + 0.134 * i, 10.653, 0, 0.068, 0.084, 2.803, 0.027)
}
export function throttle(g) {
  const y = 9.11,
    z = 0.68,
    r = 45 * mm
  ring(g, alloy, -5.585, y, z, r + 0.181, r, 1.316, 'x')
  for (const d of sides) ring(g, M.rim, -5.585 + 0.537 * d, y, z, r + 0.243, r, 0.156, 'x')
  disc(g, M.bronze, -5.546, y, z, r - 0.009, 0.056, 'x').rotation.z = 0.514
  cylinder(g, M.steel, -5.546, y, z, 0.089, 2 * r + 0.35, 'z')
  box(g, polymer, -5.61, y, z - 1.837, 1.111, 1.826, 1.165, 0.34)
  cylinder(g, nylon, -5.56, y - 0.53, z - 1.95, 0.449, 0.982, 'x')
  box(g, M.iron, -5.54, y + 0.524, z - 2.565, 0.715, 0.544, 0.477, 0.051)
}
export function airDuct(g) {
  const line = hose(
    g,
    [
      [-6.22, 9.11, 0.68],
      [-6.88, 9.11, 0.68],
      [-7.38, 9, 1.352],
      [-7.48, 8.71, 2.99],
      [-7.12, 8.48, 5.38],
      [-6.62, 8.59, 6.76],
    ],
    1.269,
    15,
  )
  for (const t of [0.034, 0.33, 0.79, 0.973]) band(g, line, t, 1.341, 0.179)
  const end = group(g, -6.62, 8.59, 6.76)
  end.rotation.y = 0.318
  ring(end, polymer, 0, 0, 0.48, 1.37, 1.184, 1.07, 'z')
  ring(end, alloy, 0, 0, 0.934, 1.402, 1.209, 0.072, 'z')
  disc(end, M.shadow, 0, 0, 0.571, 1.204, 0.038, 'z')
  box(end, nylon, 0, 1.326, 0.483, 0.547, 0.428, 0.571, 0.091)
}
export function flaps(g) {
  for (const s of sides) {
    const z = s * 3.535
    cylinder(g, M.bronze, 0, 7.408, z, 0.084, 10.12, 'x')
    for (let n = s > 0 ? 1 : 5; n <= (s > 0 ? 4 : 8); n++) {
      box(g, M.steel, centerX(n), 7.408, z, 1.241, 0.074, 0.865, 0.031).rotation.x = 0.817 * s
    }
    disc(g, nylon, 4.99, 7.52, z, 0.601, 0.633, 'x')
    ring(g, M.rim, 5.15, 7.52, z, 0.648, 0.56, 0.11, 'x')
    cylinder(g, nylon, 5.468, 7.52, z, 0.152, 0.396, 'x')
  }
}
export function rail(g) {
  for (const s of sides) {
    const n = s > 0 ? 1 : 5
    const [, y, z] = world(n, 0, top + 0.018 + 1.23 * Math.cos(1.19), -s * (0.973 + 1.23 * Math.sin(1.19)))
    cylinder(g, M.rim, 0, y, z, 0.157, 9.69, 'x')
    for (let j = n; j < n + 4; j++) {
      const x = centerX(j)
      disc(g, M.bronze, x, y, z, 0.247, 0.302, 'x')
      for (const q of sides) ring(g, M.steel, x + q * 0.197, y, z, 0.213, 0.133, 0.071, 'x')
    }
    path(
      g,
      M.rim,
      [
        [-4.8, y, z],
        [-5.21, 6.63, 3.64 * s],
        [-5.04, 7.71, 4.73 * s],
        [-4.73, 8.45, 5.24 * s],
      ],
      0.094,
    )
  }
}
export function pumps(g) {
  for (const s of sides) {
    const m = group(g, -4.73, 8.445, s * 5.59)
    cylinder(m, alloy, 0, -0.52, 0, 0.572, 1.41)
    disc(m, M.rim, 0, 0.157, 0, 0.662, 0.193)
    disc(m, alloy, 0, 0.488, 0, 0.471, 0.512)
    box(m, polymer, 0, 0.851, 0, 0.509, 0.318, 0.598, 0.041)
    disc(m, M.bronze, 0, 0, -0.503 * s, 0.188, 0.444, 'z', 0.015, 6)
  }
}
export function harness(g) {
  banks(g, (b, s) => {
    cylinder(b, nylon, 0, top + 3.01, 0.724 * s, 0.114, 9.816, 'x')
    for (let i = 0; i < 4; i++) {
      const x = (1.5 - i) * cycle.pitch
      path(
        b,
        M.rubber,
        [
          [x - 0.687, top + 2.831, 0],
          [x - 0.906, top + 2.933, 0.203 * s],
          [x - 0.914, top + 3.011, 0.722 * s],
        ],
        0.089,
      )
    }
  })
}
export function lid(g) {
  banks(g, (b, s) => {
    box(b, red, 0, top + 2.06, 0, 10.56, 1.23, 3.91, 0.307)
    box(b, M.iron, 0, top + 1.6, 0, 10.62, 0.14, 4.09, 0.051)
    for (const d of sides) {
      box(b, red, 0, top + 2.46, 1.28 * d, 10.45, 0.696, 1.279, 0.27)
      for (let j = 0; j < 5; j++) {
        const x = (j - 2) * cycle.pitch
        disc(b, alloy, x, top + 2.708, 1.361 * d, 0.196, 0.275)
        bolt(b, x, top + 2.886, 1.361 * d, 0.111, 'y')
        for (const z of [0.99, 1.69]) box(b, M.deep, x, top + 2.686, z * d, 0.071, 0.213, 0.325, 0.025)
      }
    }
    if (s < 0) {
      disc(b, M.rubber, 4.34, top + 2.914, 1.296, 0.522, 0.324)
      box(b, polymer, 4.34, top + 3.145, 1.296, 0.875, 0.17, 0.242, 0.062)
    }
  })
}
export function coil(g) {
  const y = top + 2.68
  disc(g, M.rubber, 0, y - 0.478, 0, 0.233, 1.081)
  ring(g, nylon, 0, y - 0.116, 0, 0.356, 0.226, 0.223)
  box(g, M.iron, 0, y + 0.142, 0, 0.649, 0.461, 0.68, 0.131)
  box(g, M.rubber, -0.479, y + 0.148, 0, 0.44, 0.276, 0.416, 0.076)
  box(g, red, -0.521, y + 0.294, 0, 0.133, 0.066, 0.307, 0.021)
}

export const wheels = {
  pulley: [0, 0, 1.25],
  alternator: [-3.93, 1.25, 0.798],
  tension: [-1.23, 3.29, 0.666],
}
export function accessory(g, id) {
  return pulley(g, id, wheels, { station: dimensions.pulleyX, depth: 1.591 })
}
export const belt = (g) =>
  driveBelt(g, wheels, ['pulley', 'tension', 'alternator'], dimensions.pulleyX, 0.307)
export function timingCover(g) {
  for (const s of sides) {
    const f = group(g)
    f.rotation.x = bankAngle(s > 0 ? 1 : 5)
    const x = station
    profile(
      f,
      alloy,
      [
        [-1.8, 0.93],
        [1.45, 1.92],
        [6.2, 2.08],
        [8.93, 2.288],
        [9.65, 1.651],
        [9.65, -1.651],
        [8.93, -2.288],
        [6.2, -2.08],
        [1.45, -1.92],
        [-1.8, -0.93],
      ],
      x - 0.476,
      -5.22,
      0.079,
    )
    for (const d of sides) {
      const y = moving.camY,
        z = d * moving.camZ
      disc(f, M.dark, x - 0.54, y, z, 1.016, 0.203, 'x')
      ring(f, M.rim, x - 0.629, y, z, 0.807, 0.711, 0.048, 'x')
      for (let j = 0; j < 6; j++)
        bolt(
          f,
          x - 0.668,
          y + 0.893 * Math.cos((j * TAU) / 6),
          z + 0.893 * Math.sin((j * TAU) / 6),
          0.089,
          'x',
        )
    }
  }
}
