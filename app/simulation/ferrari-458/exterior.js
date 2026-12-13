import { M, PI, TAU, group, disc, box, bolt, ring, cylinder, path } from '../core/metal.js'
import {
  alloy,
  lightAlloy,
  nylon,
  nickel,
  profile,
  accessory as pulley,
  belt as driveBelt,
  hose,
  band,
} from '../core/hardware.js'
import { lettering } from '../core/lettering.js'
import { cycle, centerX, world, bankAngle, stagger, journalX, sign } from './catalog.js'
import { top, dimensions, moving, station } from './dimensions.js'
import { banks } from './fixed.js'
export * from './exhaust.js'

const red = M.red.clone()
red.color.set(0xc81815)
red.roughness = 0.53
red.bumpMap = M.cast.bumpMap
red.bumpScale = 0.012
const sides = [-1, 1]
const plugs = top + 3.066

export function lid(g) {
  banks(g, (b, s) => {
    const y = top + 2.013
    box(b, nylon, 0, y - 0.503, 0, 11.51, 0.154, 3.98, 0.065)
    for (const d of sides) {
      const t = group(b, 0, y, 1.08 * d)
      box(t, M.plate, 0, 0, 0, 11.44, 1.142, 1.802, 0.382)
      disc(t, M.plate, -5.7, 0, 0, 0.546, 0.264, 'x')
      ring(t, M.deep, -5.856, 0, 0, 0.452, 0.32, 0.115, 'x')
      for (let j = 0; j < 5; j++) {
        const x = (2 - j) * cycle.pitch
        box(t, M.cast, x, 0.208, 0, 0.164, 0.804, 1.467, 0.08)
        for (const k of sides) bolt(t, x, 0.563, 0.646 * k, 0.106, 'y')
      }
      for (let j = 0; j < 2; j++) box(t, M.rim, 0, 0.553, (j - 0.5) * 0.46, 10.703, 0.076, 0.061, 0.022)
    }
    for (let i = 1; i <= 4; i++) {
      const x = journalX(i)
      ring(b, M.cast, x, y + 0.125, 0, 0.44, 0.242, 0.786)
      box(b, M.plate, x, y + 0.265, 1.77 * s, 1.3, 0.205, 0.618, 0.085)
    }
    disc(b, M.deep, 4.27, y + 0.644, s * 1.08, 0.377, 0.19)
    bolt(b, 4.27, y + 0.746, s * 1.08, 0.157, 'y')
  })
}

export function coil(g) {
  disc(g, M.rubber, 0, plugs - 0.546, 0, 0.235, 0.973)
  ring(g, nylon, 0, plugs - 0.46, 0, 0.403, 0.208, 0.148)
  box(g, M.enamel, 0, plugs - 0.158, 0, 0.628, 0.504, 0.617, 0.155)
  box(g, nylon, 0.362, plugs - 0.129, 0, 0.416, 0.29, 0.31, 0.057)
  box(g, M.gasket, 0.454, plugs + 0.018, 0, 0.141, 0.041, 0.182, 0.009)
}

export function harness(g) {
  banks(g, (b, s) => {
    const z = 1.016 * s
    path(
      b,
      M.rubber,
      [
        [-5.79, plugs - 0.22, z],
        [-4.34, plugs - 0.19, z],
        [4.67, plugs - 0.19, z],
        [5.3, plugs - 0.2, z],
      ],
      0.128,
    )
    for (let n = 1; n <= 4; n++) {
      const x = journalX(n)
      path(
        b,
        M.rubber,
        [
          [x + 0.44, plugs - 0.103, 0],
          [x + 0.737, plugs - 0.089, 0.191 * s],
          [x + 0.72, plugs - 0.19, 0.81 * s],
          [x + 0.59, plugs - 0.19, z],
        ],
        0.086,
      )
      ring(b, M.deep, x - 0.31, plugs - 0.19, z, 0.17, 0.123, 0.197, 'x')
    }
    box(b, nylon, -5.72, plugs - 0.22, z, 0.74, 0.536, 0.618, 0.076)
  })
}

export function rail(g) {
  const [, , startZ] = dimensions.injector
  for (const s of sides) {
    const [, y, z] = world(
      s > 0 ? 1 : 5,
      0,
      dimensions.injector[1] + 1.883 * Math.cos(dimensions.injectorTilt),
      s * (startZ + 1.883 * Math.sin(dimensions.injectorTilt)),
    )
    const f = group(g, s * stagger, y, z)
    cylinder(f, M.rim, 0, 0, 0, 0.166, 10.234, 'x')
    for (let i = 1; i <= 4; i++) ring(f, nickel, journalX(i), 0, 0, 0.219, 0.14, 0.36, 'x')
    for (const d of sides) disc(f, M.bronze, d * 5.14, 0, 0, 0.219, 0.268, 'x', 0.016, 6)
    path(
      f,
      M.bright,
      [
        [5.17, 0, 0],
        [5.53, 0.108, -0.149 * s],
        [5.57, 0.66, -0.33 * s],
        [5.14, 1.02, -0.49 * s],
        [4.15, 1.02, -0.49 * s],
      ],
      0.096,
    )
    disc(f, lightAlloy, 4.14, 1.07, -0.49 * s, 0.497, 0.96)
    ring(f, M.rim, 4.14, 1.445, -0.49 * s, 0.537, 0.431, 0.11)
    bolt(f, 4.14, 1.578, -0.49 * s, 0.21, 'y')
  }
}

const height = 9.194,
  offset = 2.375
export function runners(g) {
  for (let n = 1; n <= 8; n++) {
    const s = sign(n),
      x = centerX(n)
    const p = world(n, x, top + 0.78, -1.98 * s)
    const t = group(g, ...p)
    t.rotation.x = bankAngle(n)
    ring(t, lightAlloy, 0, 0, -0.14 * s, 0.578, 0.33, 0.287, 'z')
    const line = path(
      g,
      lightAlloy,
      [p, [x, 6.42, 2.733 * s], [x, 7.53, 2.462 * s], [x, 8.48, offset * s]],
      0.511,
      25,
      24,
    )
    band(g, line.geometry.parameters.path, 0.36, 0.527, 0.155)
    ring(g, alloy, x, 8.084, offset * s, 0.668, 0.456, 0.387)
    ring(g, nickel, x, 7.917, offset * s, 0.713, 0.49, 0.127)
  }
}
export function intake(g) {
  for (const s of sides) {
    const t = group(g, 0, height, offset * s)
    box(t, red, 0, 0, 0, 10.824, 2.321, 3.392, 0.883)
    box(t, red, 0, -0.443, 0, 10.984, 0.233, 3.486, 0.109)
    box(t, M.deep, 0, -0.54, 0, 10.98, 0.056, 3.45, 0.022)
    ring(t, red, -5.277, 0, 0, 1.045, 0.814, 0.521, 'x')
    for (const d of sides) {
      for (let i = -2; i <= 2; i++) {
        const f = group(t, i * 2.369, -0.46, d * 1.688)
        disc(f, red, 0, 0, 0, 0.195, 0.286)
        bolt(f, 0, 0.16, 0, 0.101, 'y')
      }
      for (let j = 0; j < 2; j++) {
        const z = d * (0.662 + j * 0.197)
        box(t, M.bright, 0, 1.155, z, 9.12 - j * 0.296, 0.082, 0.073, 0.033)
      }
    }
    const label = group(t, 0, 1.176)
    label.rotation.x = -PI / 2
    if (s < 0) label.rotation.z = PI
    lettering(label, 'Ferrari', 5.38, 1.276, 'bold 192px Georgia, serif')
  }
}
export function bridge(g) {
  for (const x of [-2.814, 0, 2.814]) {
    const f = group(g, x, height, 0)
    ring(f, lightAlloy, 0, 0, 0, 0.641, 0.539, 1.74, 'z')
    const shaft = group(f)
    shaft.rotation.y = 1.056
    disc(shaft, M.bronze, 0, 0, 0, 0.529, 0.071, 'z')
    cylinder(f, M.steel, 0, 0.106, 0, 0.096, 1.459)
    disc(f, nylon, 0, 0.828, 0, 0.464, 0.374)
    ring(f, M.rim, 0, 0.846, 0, 0.485, 0.427, 0.067)
    bolt(f, 0, 1.025, 0, 0.109, 'y')
  }
  cylinder(g, M.deep, 0, height + 0.754, 0, 0.09, 7.847, 'x')
}

export function throttle(g) {
  for (const s of sides) {
    const f = group(g, -6.171, height, s * offset)
    ring(f, lightAlloy, 0, 0, 0, 1.027, 0.841, 1.346, 'x')
    const valve = group(f)
    valve.rotation.y = 0.88 * s
    disc(valve, M.bronze, 0, 0, 0, 0.836, 0.064, 'x')
    cylinder(f, M.steel, 0, 0, 0, 0.083, 2.046)
    for (const d of sides) ring(f, nickel, d * 0.568, 0, 0, 1.123, 0.844, 0.138, 'x')
    box(f, nylon, 0, 0.18, s * 1.137, 0.942, 1.066, 0.63, 0.235)
    disc(f, M.cast, 0, 0.441, s * 1.461, 0.358, 0.202, 'z')
    for (let i = 0; i < 4; i++) {
      const a = (i * PI) / 2 + PI / 4
      bolt(f, 0.651, 1.007 * Math.cos(a), 1.007 * Math.sin(a), 0.098, 'x')
    }
  }
}

export function airDuct(g) {
  for (const s of sides) {
    const c = hose(
      g,
      [
        [-6.82, height, offset * s],
        [-7.44, height, offset * s],
        [-8.37, 8.92, 2.87 * s],
        [-8.67, 8.34, 3.77 * s],
        [-8.68, 8.26, 4.34 * s],
      ],
      0.947,
      11,
    )
    for (const u of [0.048, 0.937]) band(g, c, u, 1.105, 0.181)
    ring(g, M.enamel, -8.68, 8.26, s * 4.426, 1.094, 0.86, 0.433, 'z')
    disc(g, M.oil, -8.68, 8.26, s * 4.342, 0.864, 0.093, 'z')
  }
}
export const wheels = { pulley: [0, 0, 1.25], alternator: [4.04, 1.52, 0.854], water: [0, 3.91, 1.17] }
export function accessory(g, id) {
  if (id === 'water') disc(g, alloy, 6.04, 3.91, 0, 1.11, 2.46, 'x')
  return pulley(g, id, wheels, { station: dimensions.pulleyX, depth: 1.75 })
}
export const belt = (g) =>
  driveBelt(g, wheels, ['pulley', 'alternator', 'water'], dimensions.pulleyX, 0.276)
export function coolant(g) {
  for (const s of sides) {
    const line = hose(
      g,
      [
        [6.01, 3.91, 0],
        [6.02, 4.39, 1.33 * s],
        [5.41, 4.04, 2.1 * s],
        [3.07, 3.85, 1.79 * s],
        [0.44, 3.68, 1.48 * s],
      ],
      0.259,
    )
    for (const v of [0.2, 0.81]) band(g, line, v, 0.289)
  }
}
export function oilPump(g) {
  box(g, alloy, 0, -1.08, 3.02, 5.24, 1.24, 1.258, 0.146)
  for (let i = -2; i <= 2; i++) {
    disc(g, lightAlloy, 1.042 * i, -1.08, 3.674, 0.471, 0.398, 'z')
    bolt(g, 1.042 * i, -1.08, 3.91, 0.176)
  }
  hose(
    g,
    [
      [-2, -1.04, 3.17],
      [-2.72, -1.12, 3.06],
      [-3.4, -1.63, 2.26],
      [-3.43, -1.73, 1.48],
    ],
    0.202,
  )
}
export function timingCover(g) {
  for (const s of sides) {
    const f = group(g)
    f.rotation.x = bankAngle(s > 0 ? 1 : 5)
    const base = station(s)
    profile(
      f,
      lightAlloy,
      [
        [-0.62, 0.61],
        [4.4, 1.43],
        [7.81, 2.25],
        [8.93, 2.04],
        [9.16, 1.74],
        [9.16, -1.74],
        [8.93, -2.04],
        [7.81, -2.25],
        [4.42, -1.43],
        [-0.62, -0.61],
      ],
      base - 0.452,
      base + 0.413,
      0.072,
    )
    for (const d of sides) {
      const y = moving.camY,
        z = d * moving.camZ
      disc(f, alloy, base + 0.48, y, z, 1.035, 0.211, 'x')
      ring(f, M.cast, base + 0.591, y, z, 0.826, 0.769, 0.044, 'x')
      for (let j = 0; j < 6; j++)
        bolt(
          f,
          base + 0.599,
          y + 0.914 * Math.cos((j * TAU) / 6),
          z + 0.914 * Math.sin((j * TAU) / 6),
          0.091,
          'x',
        )
      for (let j = 2; j < 7; j++) bolt(f, base + 0.511, j, d * (0.39 + j * 0.163), 0.111, 'x')
    }
  }
}
