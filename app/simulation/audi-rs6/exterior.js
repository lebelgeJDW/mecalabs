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
import { cycle, centerX, sign, world, bankAngle, stagger } from './catalog.js'
import { top, dimensions, moving, station } from './dimensions.js'
import { banks } from './fixed.js'
import { axis, cold, offset } from './routing.js'
export * from './turbo.js'
const sides = [-1, 1]
const red = M.red.clone()
red.color.set(0xd41023)
red.roughness = 0.365
const carbon = M.enamel.clone()
carbon.color.set(0x282b30)
carbon.roughness = 0.395

// Coordinates on the top cover are measured rearward from the accessory drive.
function badge(g, text, x, z, w, h) {
  const face = group(g, x, 11.548, z)
  face.rotation.order = 'YXZ'
  face.rotation.y = PI / 2
  face.rotation.x = -PI / 2
  lettering(face, text, w, h, 'italic 900 194px Arial, sans-serif')
}
export function cover(g) {
  const deck = group(g)
  deck.rotation.z = PI / 2
  profile(
    deck,
    polymer,
    [
      [-5.25, -2.36],
      [-4.37, -3.18],
      [-0.54, -3.57],
      [3.58, -3.32],
      [5.35, -2.81],
      [5.6, -1.47],
      [5.6, 1.47],
      [5.35, 2.81],
      [3.58, 3.32],
      [-0.54, 3.57],
      [-4.37, 3.18],
      [-5.25, 2.36],
    ],
    10.86,
    11.22,
    0.13,
  )
  profile(
    deck,
    carbon,
    [
      [-4.8, -1.62],
      [-3.74, -2.51],
      [3.64, -2.17],
      [4.99, -1.57],
      [4.99, 1.57],
      [3.64, 2.17],
      [-3.74, 2.51],
      [-4.8, 1.62],
    ],
    11.22,
    11.43,
    0.101,
  )
  for (const s of sides) {
    const wing = group(g, 0, 10.96, s * 2.35)
    wing.rotation.x = -s * 0.346
    const base = group(wing)
    base.rotation.z = PI / 2
    const panel = (m, points, a, b, bev) =>
      profile(
        base,
        m,
        points.map(([x, z]) => [x, z * s]),
        a,
        b,
        bev,
      )
    panel(
      polymer,
      [
        [-4.41, 0],
        [-4.19, 2.33],
        [-2.8, 3.58],
        [3.65, 3.35],
        [4.55, 2.32],
        [4.14, 0.26],
      ],
      -0.39,
      0.12,
      0.121,
    )
    panel(
      red,
      [
        [-4.29, 0.75],
        [-4.06, 2.07],
        [-2.73, 2.79],
        [2.98, 2.63],
        [4.31, 1.97],
        [4.04, 1.04],
      ],
      0.12,
      0.29,
      0.097,
    )
    panel(
      carbon,
      [
        [-3.59, 1.92],
        [-2.53, 2.37],
        [2.77, 2.23],
        [3.37, 1.95],
        [1.84, 1.63],
        [-2.72, 1.53],
      ],
      0.29,
      0.333,
      0.079,
    )
    for (let i = 0; i < 12; i++) {
      const rib = box(
        wing,
        M.deep,
        -2.51 + i * 0.458,
        0.434,
        (1.947 + i * 0.009) * s,
        0.132,
        0.089,
        0.51,
        0.035,
      )
      rib.rotation.y = s * 0.37
    }
    for (const x of [-3.48, 3.31]) {
      cylinder(g, M.iron, x, 9.21, s * 4.62, 0.192, 2.52)
      ring(g, M.rubber, x, 10.09, s * 4.62, 0.36, 0.19, 0.431)
    }
    for (let i = 0; i < 4; i++)
      box(g, M.dark, -3.22 + i * 0.276, 11.529, 1.535 * s, 0.127, 0.065, 1.107, 0.023)
    path(
      g,
      M.rim,
      [
        [-3.67, 11.48, 2.47 * s],
        [-0.3, 11.485, 2.35 * s],
        [3.67, 11.485, 2.14 * s],
        [4.85, 11.48, 1.64 * s],
      ],
      0.046,
    )
  }
  for (let i = 0; i < 4; i++)
    ring(g, M.polished, -1.69, 11.568 + i * 0.002, (1.5 - i) * 0.746, 0.509, 0.421, 0.069)
  badge(g, 'V8 TFSI', 0.15, 0, 3.31, 1.03)
  const flag = box(g, red, 2.87, 11.54, 0.99, 0.827, 0.076, 1.03, 0.047)
  flag.rotation.y = 0.217
  badge(g, 'RS', 2.94, -0.273, 2.21, 1.298)
}
export function lid(g) {
  banks(g, (b, s) => {
    box(b, polymer, 0, top + 2.06, 0, 11.14, 1.23, 3.91, 0.307)
    box(b, M.iron, 0, top + 1.6, 0, 11.24, 0.14, 4.09, 0.051)
    for (const d of sides) {
      box(b, nylon, 0, top + 2.46, 1.28 * d, 10.94, 0.696, 1.279, 0.27)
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
export function rail(g) {
  banks(g, (b, s) => {
    const z = 0.528 * s
    cylinder(b, M.rim, 0, top + 3.11, z, 0.163, 10.15, 'x')
    for (let i = 0; i < 4; i++) {
      const x = (1.5 - i) * cycle.pitch + 0.409
      cylinder(b, M.bronze, x, top + 3.063, 0.427 * s, 0.126, 0.41, 'z')
      for (const q of [-1, 1]) ring(b, M.steel, x + q * 0.244, top + 3.11, z, 0.213, 0.133, 0.132, 'x')
    }
    for (const q of [-1, 1]) disc(b, M.bronze, q * 5.06, top + 3.11, z, 0.22, 0.21, 'x', 0.02, 6)
  })
}
export function intake(g) {
  for (const s of sides) {
    const f = group(g, s * stagger, 3.52, s * 8.01)
    box(f, polymer, 0, 0, 0, 10.46, 2.13, 1.736, 0.65)
    box(f, nylon, 0, -0.413, 0, 10.531, 0.173, 1.703, 0.063)
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * cycle.pitch
      for (const d of sides) {
        box(f, nylon, x + 0.93 * d, 0, 0.15 * s, 0.163, 2.194, 1.732, 0.077)
        bolt(f, x + 0.93 * d, 0.233, 1.062 * s, 0.122, 'z')
      }
      for (let j = -2; j <= 2; j++)
        box(f, M.enamel, x, 0.48 + j * 0.121, 0.82 * s, 1.551, 0.063, 0.17, 0.022)
    }
    for (const d of sides) {
      disc(f, M.dark, 5.199 * d, 0, 0, 0.759, 0.19, 'x')
      ring(f, M.iron, 5.311 * d, 0, 0, 0.63, 0.521, 0.086, 'x')
    }
  }
  for (let n = 1; n <= 8; n++) {
    const s = sign(n),
      x = centerX(n)
    const points = [
      world(n, x, top + 0.78, 1.98 * s),
      world(n, x, top + 0.78, 2.45 * s),
      [x, 2.95, s * 7.04],
      [x, 3.33, s * 7.61],
    ]
    hose(g, points, 0.548, 0, nylon)
  }
}
export function throttle(g) {
  for (const s of sides) {
    const f = group(g, -1.59, 5.61, 8.52 * s)
    ring(f, alloy, 0, 0, 0, 0.818, 0.611, 1.267)
    cylinder(f, M.bronze, 0, 0, 0, 0.594, 0.062).rotation.x = 0.59
    for (const d of sides) ring(f, M.rim, 0, d * 0.579, 0, 0.887, 0.614, 0.107)
    cylinder(f, M.steel, 0, 0, 0, 0.088, 1.942, 'x')
    box(f, polymer, -1.12, -0.11, 0, 0.72, 0.926, 1.478, 0.197)
    const line = hose(
      f,
      [
        [0, -0.625, 0],
        [0, -1.051, 0],
        [0, -1.53, -s * 0.348],
      ],
      0.682,
    )
    band(f, line, 0.17, 0.697)
  }
}
export function airDuct(g) {
  for (const s of sides) {
    const z = offset * s
    const line = hose(
      g,
      [
        [1.956, axis, z],
        [3.77, axis, z],
        [5.45, 8.33, 2.53 * s],
        [6.88, 8.22, 2.99 * s],
      ],
      0.774,
      22,
    )
    for (const v of [0.043, 0.532, 0.94]) band(g, line, v, 0.863, 0.18)
    ring(g, nylon, 7, 8.22, 2.999 * s, 0.916, 0.675, 0.893, 'x')
    disc(g, M.shadow, 7.154, 8.22, 2.999 * s, 0.678, 0.057, 'x')
    ring(g, alloy, 7.42, 8.22, 2.999 * s, 0.913, 0.69, 0.095, 'x')
  }
}
export function charge(g) {
  const start = offset + 1.169
  for (const s of sides) {
    const line = hose(
      g,
      [
        [cold, axis + 0.774, start * s],
        [1.51, 10.027, 3.61 * s],
        [2.89, 9.731, 5.17 * s],
        [3.99, 8.32, 7.28 * s],
        [4.617, 6.628, 8.49 * s],
        [4.167, 6.107, 8.51 * s],
      ],
      0.496,
      0,
      M.enamel,
    )
    for (const v of [0.043, 0.282, 0.818, 0.941]) band(g, line, v, 0.51, 0.142)
    const bend = hose(
      g,
      [
        [0.131, 6.12, 8.52 * s],
        [-0.828, 6.56, 8.52 * s],
        [-1.42, 6.51, 8.52 * s],
        [-1.59, 6.12, 8.52 * s],
      ],
      0.586,
    )
    for (const v of [0.091, 0.884]) band(g, bend, v, 0.608, 0.15)
  }
  path(
    g,
    M.rubber,
    [
      [cold, axis + 0.774, -start],
      [1.69, 10.31, -2.12],
      [1.73, 10.31, 2.12],
      [cold, axis + 0.774, start],
    ],
    0.148,
  )
}
export function cooler(g) {
  for (const s of sides) {
    const f = group(g, 2.17, 6.12, 8.52 * s)
    box(f, M.iron, 0, 0, 0, 3.79, 1.827, 1.643, 0.121)
    for (const d of sides) {
      box(f, M.cast, d * 1.831, 0, 0, 0.598, 1.929, 1.784, 0.19)
      box(f, M.rim, d * 1.53, 0, 0, 0.153, 2.026, 1.867, 0.055)
      for (const k of sides) bolt(f, d * 1.781, 0.701 * k, 0.921 * s, 0.109, 'z')
      for (let i = -6; i <= 6; i++) box(f, lightAlloy, 0, i * 0.133, d * 0.851, 3.091, 0.066, 0.103, 0.015)
    }
    for (let i = -6; i <= 6; i++) box(f, alloy, i * 0.22, 0.917, 0, 0.118, 0.089, 1.471, 0.019)
    box(f, M.plate, 0, 0, 0.922 * s, 0.27, 1.856, 0.085, 0.017)
  }
}
export const wheels = {
  pulley: [0, 0, 1.25],
  alternator: [-4.07, 2.13, 0.804],
  water: [0, 4.35, 1.11],
  ac: [4.14, 1.39, 0.94],
}
export function accessory(g, id) {
  if (id === 'water') disc(g, alloy, 5.887, 4.35, 0, 1.13, 1.813, 'x')
  return pulley(g, id, wheels, { station: dimensions.pulleyX, depth: 1.591 })
}
export const belt = (g) =>
  driveBelt(g, wheels, ['pulley', 'ac', 'water', 'alternator'], dimensions.pulleyX, 0.298)
export function timingCover(g) {
  for (const s of sides) {
    const f = group(g)
    f.rotation.x = bankAngle(s > 0 ? 1 : 5)
    const x = station(s)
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
      -5.51,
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
