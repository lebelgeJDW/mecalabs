import { M, PI, TAU, group, disc, box, bolt, ring, cylinder } from '../core/metal.js'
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
  yellow,
} from '../core/hardware.js'
import { lettering } from '../core/lettering.js'
import { bankAngle } from './catalog.js'
import { dimensions, moving } from './dimensions.js'
export * from './intake.js'
export * from './turbo.js'

const sides = [-1, 1]
const anthracite = M.enamel.clone()
anthracite.color.set(0x282c30)
anthracite.roughness = 0.38
function stripe(g, mat, points, base, height) {
  const b = group(g)
  b.rotation.z = PI / 2
  profile(
    b,
    mat,
    points.map(([x, z]) => [-x, z]),
    base,
    base + height,
    0.057,
  )
}
function emblem(g) {
  const badge = group(g, 3.54, 11.86, 0)
  disc(badge, nylon, 0, 0, 0, 1.367, 0.175)
  ring(badge, M.polished, 0, 0.129, 0, 1.278, 1.167, 0.107)
  for (let i = 0; i < 3; i++) {
    const ray = group(badge)
    ray.rotation.y = (TAU * i) / 3
    stripe(
      ray,
      M.bright,
      [
        [0.114, 0.176],
        [-1.184, 0],
        [0.114, -0.176],
      ],
      0.102,
      0.067,
    )
  }
}
export function cover(g) {
  const frame = group(g)
  frame.rotation.z = PI / 2
  profile(
    frame,
    polymer,
    [
      [-5.66, -2.36],
      [-4.18, -3.96],
      [1.22, -4.41],
      [5.16, -3.22],
      [5.66, -2.58],
      [5.66, 2.58],
      [5.16, 3.22],
      [1.22, 4.41],
      [-4.18, 3.96],
      [-5.66, 2.36],
    ],
    10.86,
    11.39,
    0.16,
  )
  stripe(
    g,
    anthracite,
    [
      [-5.32, -1.47],
      [-4.32, -2.51],
      [2.12, -2.48],
      [5.27, -1.81],
      [5.27, 1.81],
      [2.12, 2.48],
      [-4.32, 2.51],
      [-5.32, 1.47],
    ],
    11.43,
    0.322,
  )
  for (const s of sides) {
    const trim = (z) => [
      [-4.65, s * (2.49 + z)],
      [-0.94, s * (2.98 + z)],
      [3.89, s * (2.94 + z)],
      [4.92, s * (2.52 + z)],
    ]
    stripe(g, lightAlloy, [...trim(0), ...trim(0.286).reverse()], 11.5, 0.105)
    for (let i = 0; i < 8; i++) {
      const x = -2.73 + i * 0.69
      const slot = box(g, nylon, x, 11.548, s * (3.52 - 0.031 * x), 0.391, 0.12, 0.527, 0.053)
      slot.rotation.y = s * 0.22
    }
    for (const x of [-3.89, 3.74]) {
      cylinder(g, M.iron, x, 9.52, s * 4.09, 0.129, 3.15)
      ring(g, M.rubber, x, 10.44, 4.09 * s, 0.385, 0.169, 0.241)
    }
    for (let i = 0; i < 3; i++)
      box(g, M.plate, -0.6, 11.839, (1.998 + 0.139 * i) * s, 4.86, 0.047, 0.061, 0.018)
  }
  const face = group(g, 0.575, 11.828, -0.47)
  face.rotation.order = 'YXZ'
  face.rotation.y = PI / 2
  face.rotation.x = -PI / 2
  lettering(face, 'AMG', 3.65, 1.78, 'italic 950 207px Arial, sans-serif')
  for (let j = 0; j < 5; j++)
    box(g, M.bright, 0.575, 11.848, 0.902 + j * 0.252, 1.004, 0.074, 0.081 + j * 0.038, 0.015).rotation.y =
      -0.328
  const v8 = group(g, -0.71, 11.823, 0)
  v8.rotation.order = 'YXZ'
  v8.rotation.y = PI / 2
  v8.rotation.x = -PI / 2
  lettering(v8, 'V8 BITURBO', 3.78, 0.818, 'bold 175px Arial, sans-serif')
  // A miniature build plaque identifies the engine family, without a fictitious signature.
  box(g, M.steel, -3.29, 11.85, 0, 2.11, 0.139, 1.93, 0.057)
  box(g, M.iron, -3.29, 11.928, 0, 1.76, 0.051, 1.667, 0.02)
  const plaque = group(g, -3.25, 11.988, 0)
  plaque.rotation.order = 'YXZ'
  plaque.rotation.y = PI / 2
  plaque.rotation.x = -PI / 2
  lettering(plaque, 'M 178', 1.45, 0.511, 'bold 204px Arial, sans-serif')
  for (const d of sides) for (const e of sides) bolt(g, -3.29 + 0.87 * d, 11.95, 0.784 * e, 0.062, 'y')
  emblem(g)
}
export const wheels = {
  pulley: [0, 0, 1.25],
  alternator: [-4.29, 1.46, 0.795],
  idler: [-1.23, 3.46, 0.718],
  ac: [4.18, 1.61, 0.952],
}
export const belt = (g) =>
  driveBelt(g, wheels, ['pulley', 'ac', 'idler', 'alternator'], dimensions.pulleyX, 0.341)
export const accessory = (g, id) =>
  pulley(g, id, wheels, { station: dimensions.pulleyX, depth: 1.591, acMount: -1.11 })
export function water(g) {
  const f = group(g, 6.99, 2.19, 2.19)
  disc(f, lightAlloy, 0, 0, 0, 0.836, 0.8, 'x')
  ring(f, M.rim, 0.422, 0, 0, 0.641, 0.528, 0.088, 'x')
  disc(f, M.steel, 0.464, 0, 0, 0.457, 0.09, 'x')
  for (let i = 0; i < 6; i++)
    bolt(f, 0.431, 0.719 * Math.cos((i * PI) / 3), 0.719 * Math.sin((i * PI) / 3), 0.088, 'x')
  const hoseLine = hose(
    g,
    [
      [6.99, 2.59, 2.56],
      [7.04, 3.38, 3.31],
      [7.12, 3.93, 4.62],
      [6.62, 3.94, 5.5],
      [5.31, 3.67, 6.46],
    ],
    0.298,
  )
  for (const v of [0.176, 0.316, 0.817]) band(g, hoseLine, v, 0.324, 0.152)
}
export function timingCover(g) {
  profile(
    g,
    alloy,
    [
      [-1.97, -1.82],
      [-1.97, 1.82],
      [2.83, 3.46],
      [3.63, 2.72],
      [4.27, 0],
      [3.63, -2.72],
      [2.83, -3.46],
    ],
    5.32,
    6.785,
    0.086,
  )
  for (const n of [1, 5]) {
    const f = group(g)
    f.rotation.x = bankAngle(n)
    profile(
      f,
      alloy,
      [
        [2.15, 1.36],
        [6.2, 2.08],
        [9.09, 2.27],
        [9.87, 1.61],
        [9.87, -1.61],
        [9.09, -2.27],
        [6.2, -2.08],
        [2.15, -1.36],
      ],
      5.31,
      6.93,
      0.071,
    )
    for (const d of sides) {
      const y = moving.camY,
        z = d * moving.camZ
      disc(f, M.plate, 7.035, y, z, 1.014, 0.193, 'x')
      ring(f, lightAlloy, 7.144, y, z, 0.807, 0.711, 0.069, 'x')
      disc(f, nylon, 7.217, y, z, 0.465, 0.225, 'x')
      box(f, polymer, 7.22, y + 0.436, z, 0.332, 0.563, 0.358, 0.094)
      for (let i = 0; i < 6; i++)
        bolt(f, 7.163, y + 0.892 * Math.cos((i * TAU) / 6), z + 0.892 * Math.sin((i * TAU) / 6), 0.097, 'x')
      for (let j = 0; j < 4; j++) bolt(f, 7.067, 4.239 + 0.95 * j, d * (1.465 + 0.156 * j), 0.137, 'x')
      box(f, lightAlloy, 7.056, 5.71, d * 0.754, 0.124, 3.22, 0.118, 0.049)
    }
  }
}
export function oilPump(g) {
  const p = group(g, 3.26, -1.35, -3.12)
  box(p, alloy, 0, 0, 0, 3.816, 1.417, 0.79, 0.242)
  for (let i = -1; i <= 1; i++) {
    const x = i * 1.164
    disc(p, lightAlloy, x, 0, -0.441, 0.531, 0.352, 'z')
    ring(p, M.plate, x, 0, -0.657, 0.462, 0.326, 0.153, 'z')
    bolt(p, x, 0, -0.753, 0.172, 'z')
  }
}
export function oilTank(g) {
  const t = group(g, 6.74, 0.39, -7.72)
  box(t, nylon, 0, 0, 0, 2.58, 5.58, 2.99, 0.693)
  for (const y of [-1.57, 0.428, 2.03]) box(t, polymer, 0, y, 0, 2.73, 0.182, 3.08, 0.089)
  for (let i = 0; i < 6; i++) box(t, polymer, 1.28, -0.536, -0.869 + i * 0.343, 0.106, 1.74, 0.069, 0.023)
  disc(t, polymer, 0, 2.86, 0, 0.707, 0.685)
  ring(t, yellow, 0, 3.152, 0, 0.735, 0.57, 0.102)
  disc(t, M.rubber, 0, 3.298, 0, 0.756, 0.218)
  box(t, nylon, 0, 3.488, 0, 1.23, 0.246, 0.368, 0.103)
  for (const s of sides) {
    const line = hose(
      g,
      [
        [3.26 + s * 1.166, -1.35, -3.74],
        [3.26 + s * 1.166, -1.33, -4.46],
        [3.51 + s * 0.73, -1.52, -5.78],
        [4.16 + s * 0.65, -1.13, -6.61],
        [4.83, -0.122 + s * 0.593, -7.18],
        [5.59, 0.252 + s * 0.49, -7.55],
      ],
      0.165,
    )
    for (const v of [0.041, 0.132, 0.793, 0.879]) band(g, line, v, 0.189, 0.151)
  }
}
