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
import { centerX, sign, world, bankAngle, stagger } from './catalog.js'
import { top, dimensions, moving } from './dimensions.js'
import { banks } from './fixed.js'
export * from './turbo.js'
const red = M.red.clone()
red.color.set(0xbe1a14)
red.roughness = 0.56
const sides = [-1, 1]
const plugs = top + 3.26
function text(g, label, x, y, z, width, height) {
  const f = group(g, x, y, z)
  f.rotation.x = -PI / 2
  lettering(f, label, width, height, 'bold 192px Georgia, serif')
}
export function lid(g) {
  banks(g, (b, s) => {
    for (const d of sides) {
      const t = group(b, 0, top + 2.013, 1.08 * d)
      box(t, red, 0, 0, 0, 11.44, 1.142, 1.802, 0.368)
      for (let i = -2; i <= 2; i++) box(t, lightAlloy, 0, 0.564, 0.221 * i, 10.53, 0.146, 0.076, 0.033)
      for (let j = 0; j <= 4; j++)
        for (const k of sides) bolt(t, 2.724 * (j - 2), 0.501, 0.653 * k, 0.121, 'y')
      disc(t, red, -5.7, 0, 0, 0.546, 0.264, 'x')
      ring(t, M.plate, -5.856, 0, 0, 0.452, 0.32, 0.115, 'x')
      box(t, red, 0, 0.614, 0, 3.8, 0.13, 0.858, 0.059)
      text(t, 'Ferrari', 0, 0.692, 0, 3.34, 0.786)
    }
    for (let n = 0; n < 4; n++) ring(b, red, ((1.5 - n) * 96) / 34.55, top + 2.11, 0, 0.39, 0.248, 0.738)
  })
}
export function coil(g) {
  disc(g, M.rubber, 0, plugs - 0.418, 0, 0.237, 1.063)
  ring(g, nylon, 0, plugs - 0.61, 0, 0.431, 0.201, 0.148)
  for (let i = 0; i < 5; i++) ring(g, M.deep, 0, plugs - 0.446 + 0.099 * i, 0, 0.269, 0.22, 0.051)
}
export function harness(g) {
  for (let n = 1; n <= 8; n++) {
    const s = sign(n),
      x = centerX(n),
      i = (n - 1) % 4
    const p = world(n, x, plugs, 0),
      z = (5.18 + i * 0.536) * s
    const lead = [
      p,
      [x, p[1] + 0.202, p[2] + s * 0.23],
      [x - 0.44, 7.23, s * (6.62 + 0.126 * i)],
      [-4.75, 7.34, s * (6.62 + 0.126 * i)],
      [-5.64, 7.27, z],
      [-6.14, 6.43, z],
    ]
    path(g, M.rubber, lead, 0.081, 32)
    if (i % 2 === 0) box(g, M.dark, -6.14, 5.88, z + s * 0.271, 1.26, 0.962, 1.022, 0.16)
    cylinder(g, M.enamel, -6.14, 6.38, z, 0.167, 0.398)
  }
}
export function runners(g) {
  for (let n = 1; n <= 8; n++) {
    const s = sign(n),
      x = centerX(n)
    const p = world(n, x, top + 0.78, -1.98 * s)
    path(
      g,
      lightAlloy,
      [p, [x, 6.89, 2.954 * s], [x, 7.627, 2.417 * s], [x, 8.52, 2.226 * s]],
      0.551,
      25,
      26,
    )
    ring(g, alloy, x, 7.94, 2.226 * s, 0.656, 0.472, 0.171)
  }
}
export function throttle(g) {
  for (let n = 1; n <= 8; n++) {
    const s = sign(n),
      x = centerX(n)
    ring(g, alloy, x, 8.42, 2.226 * s, 0.72, 0.579, 0.825)
    cylinder(g, M.bronze, x, 8.42, 2.226 * s, 0.561, 0.066).rotation.x = 0.59
    for (const d of sides) ring(g, nickel, x, 8.42 + d * 0.384, 2.226 * s, 0.768, 0.579, 0.092)
  }
  for (const s of sides) cylinder(g, M.steel, s * stagger, 8.42, 2.226 * s, 0.089, 10.413, 'x')
}
export function rail(g) {
  for (const s of sides) {
    const [_, y, z] = world(s > 0 ? 1 : 5, 0, top + 0.78 + Math.cos(0.18), -s * (1.98 + Math.sin(0.18)))
    cylinder(g, M.rim, s * stagger, y, z, 0.167, 10.35, 'x')
    for (const d of sides) disc(g, M.bronze, s * stagger + 5.192 * d, y, z, 0.226, 0.238, 'x', 0.016, 6)
  }
}
export function intake(g) {
  for (const s of sides) {
    const plenum = group(g, 0, 9.467, s * 1.786)
    box(plenum, lightAlloy, 0, 0, 0, 10.557, 1.626, 2.88, 0.651)
    box(plenum, alloy, 0, -0.45, 0, 10.6, 0.173, 2.96, 0.072)
    for (let i = -3; i <= 3; i++) box(plenum, M.cast, 0, 0.794, 0.26 * i, 9.25, 0.132, 0.088, 0.038)
    for (let j = -2; j <= 2; j++) {
      box(plenum, M.rim, j * 2.35, 0, 0, 0.142, 1.719, 2.831, 0.07)
      for (const d of sides) bolt(plenum, j * 2.35, 0.808, d * 1.001, 0.113, 'y')
    }
  }
}
export function cover(g) {
  box(g, M.iron, 0, 10.317, 0, 7.15, 0.33, 1.58, 0.127)
  text(g, 'Ferrari', 0, 10.506, 0, 4.77, 1.25)
  for (const d of sides) for (const e of sides) bolt(g, 3.24 * d, 10.49, e * 0.492, 0.12, 'y')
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
  box(g, alloy, 0, -1.08, 3.02, 4.14, 1.24, 1.258, 0.146)
  for (let i = -1; i <= 1; i++) {
    disc(g, lightAlloy, 1.3 * i, -1.08, 3.674, 0.521, 0.398, 'z')
    bolt(g, 1.3 * i, -1.08, 3.91, 0.176)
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
    const base = s > 0 ? 6.62 : 6.16
    profile(
      f,
      nylon,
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
      disc(f, M.enamel, base + 0.48, y, z, 1.035, 0.211, 'x')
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
