import { M, PI, TAU, group, disc, box, bolt, ring, cylinder, path } from '../core/metal.js'
import { alloy, lightAlloy, nylon, polymer, hose, band } from '../core/hardware.js'
import { lettering } from '../core/lettering.js'
import { cycle, centerX, world, sign } from './catalog.js'
import { dimensions, top } from './dimensions.js'
import { banks } from './fixed.js'

const sides = [-1, 1]
const magnesium = lightAlloy.clone()
magnesium.color.set(0xb7b9ba)
magnesium.roughness = 0.56
const satin = M.bright.clone()
satin.color.set(0xd4d8db)

function star(g) {
  const h = group(g, 4.38, 9.95, 0)
  disc(h, nylon, 0, 0, 0, 1.116, 0.12)
  ring(h, M.polished, 0, 0.069, 0, 1.035, 0.975, 0.085)
  for (let i = 0; i < 3; i++) {
    const spike = group(h)
    spike.rotation.y = (i * TAU) / 3
    cylinder(spike, M.polished, -0.493, 0.103, 0, 0.028, 1.011, 'x', 4, 0.165)
  }
}
export function intake(g) {
  // Split casting and perimeter fasteners, with a crowned, ribbed upper shell.
  box(g, alloy, 0, 7.99, 0, 9.12, 1.78, 4.34, 0.765)
  box(g, M.iron, 0, 8.52, 0, 9.39, 0.14, 4.71, 0.063)
  box(g, magnesium, 0, 8.64, 0, 9.44, 0.18, 4.78, 0.074)
  box(g, magnesium, 0, 9.145, 0, 9.16, 1.17, 4.588, 0.574)
  for (const s of sides) {
    for (let i = -4; i <= 4; i++) {
      const x = i * 1.058
      disc(g, magnesium, x, 8.773, 2.284 * s, 0.18, 0.39)
      bolt(g, x, 9.032, 2.284 * s, 0.104, 'y')
    }
    for (let i = 0; i < 5; i++) {
      const z = s * (0.699 + 0.261 * i)
      box(g, satin, -0.335, 9.752, z, 7.96, 0.176, 0.117, 0.056)
    }
  }
  // The central plate is intentionally unsigned.
  box(g, M.plate, -0.739, 9.764, 0, 2.948, 0.103, 1.37, 0.048)
  box(g, satin, -0.739, 9.823, 0, 2.873, 0.057, 1.294, 0.025)
  box(g, nylon, -0.739, 9.852, 0, 2.722, 0.03, 1.137, 0.013)
  const plate = group(g, -0.739, 9.874, 0)
  plate.rotation.x = -PI / 2
  plate.rotateZ(PI)
  lettering(plate, '6.3 V8', 3.3, 0.84, 'italic 700 168px Arial, sans-serif')
  for (const d of sides)
    for (const e of sides) disc(g, M.rim, -0.739 + d * 1.21, 9.884, e * 0.431, 0.05, 0.045)
  box(g, nylon, 4.39, 9.503, 0, 2.592, 0.91, 5.742, 0.416)
  for (const s of sides) {
    const shoulder = group(g, 4.4, 9.317, s * 2.99)
    shoulder.rotation.x = s * 0.276
    box(shoulder, polymer, 0, 0, 0, 2.46, 0.719, 2.64, 0.331)
    for (let j = -2; j <= 2; j++) box(shoulder, nylon, j * 0.342, 0.347, 0, 0.197, 0.091, 1.97, 0.038)
  }
  star(g)
}
export function runners(g) {
  for (let n = 1; n <= 8; n++) {
    const s = sign(n),
      x = centerX(n)
    const start = world(n, x, top + 0.78, -1.98 * s)
    const neck = world(n, x, top + 0.78, -2.36 * s)
    const curve = [start, neck, [x, 6.65, 2.74 * s], [x, 7.26, 2.57 * s], [x, 7.72, 1.83 * s]]
    path(g, magnesium, curve, 0.54, 36, 22)
    for (const d of sides)
      path(
        g,
        lightAlloy,
        curve.map(([x, y, z]) => [x + 0.48 * d, y, z]),
        0.112,
        32,
        12,
      )
    const joint = group(g, ...start)
    joint.rotation.x = (s * PI) / 4
    ring(joint, alloy, 0, 0, -0.16 * s, 0.635, 0.411, 0.183, 'z')
  }
}
export function rail(g) {
  const [, y, z] = dimensions.injector
  const tilt = dimensions.injectorTilt
  banks(g, (b, s) => {
    const h = y + 1.031 * Math.cos(tilt),
      w = s * (z + 1.031 * Math.sin(tilt))
    cylinder(b, M.rim, 0, h, w, 0.151, 9.1, 'x')
    for (let j = 0; j < 4; j++) disc(b, M.bright, (1.5 - j) * cycle.pitch, h, w, 0.236, 0.321, 'x')
    for (const d of sides) bolt(b, 4.61 * d, h, w, 0.144, 'x', M.bronze)
  })
}
export function throttle(g) {
  for (const s of sides) {
    const z = 1.07 * s
    ring(g, alloy, -4.36, 8.32, z, 1.005, 0.881, 1.17, 'x')
    for (const x of [-4.94, -3.78]) ring(g, M.rim, x, 8.32, z, 1.061, 0.872, 0.095, 'x')
    const blade = group(g, -4.37, 8.32, z)
    blade.rotation.z = -0.59
    disc(blade, M.bronze, 0, 0, 0, 0.865, 0.051, 'x')
    cylinder(g, M.steel, -4.37, 8.32, z, 0.082, 2.041, 'z')
    box(g, nylon, -4.32, 8.42, 2.13 * s, 0.936, 1.27, 0.464, 0.149)
  }
}
export function flaps(g) {
  for (const s of sides) {
    const z = s * 1.07
    cylinder(g, M.polished, 0, 8.06, z, 0.111, 8.17, 'x')
    const plate = group(g, 0, 8.06, z)
    plate.rotation.x = 0.44 * s
    box(plate, polymer, 0, 0, 0, 7.78, 0.092, 1.731, 0.041)
    for (let i = -3; i <= 3; i++) box(plate, M.bright, i * 1.097, 0, 0, 0.111, 0.126, 1.682, 0.032)
    disc(g, nylon, 4.29, 8.06, z, 0.481, 0.629, 'x')
    bolt(g, 4.649, 8.06, z, 0.135, 'x')
  }
}
export function airDuct(g) {
  for (const s of sides) {
    const pipe = hose(
      g,
      [
        [-4.92, 8.32, s * 1.07],
        [-5.65, 8.32, s * 1.07],
        [-6.06, 8.38, s * 1.98],
        [-5.96, 8.4, s * 3.724],
        [-5.27, 8.43, s * 4.477],
        [-4.04, 8.44, s * 4.699],
      ],
      0.789,
      16,
    )
    for (const t of [0.062, 0.885]) band(g, pipe, t, 0.914, 0.158)
  }
}
export function cover(g) {
  for (const s of sides) {
    const filter = group(g, 0.176, 8.514, 4.973 * s)
    filter.rotation.x = 0.176 * s
    box(filter, nylon, 0, -0.283, 0, 9.811, 1.158, 4.109, 0.543)
    box(filter, M.iron, 0, 0.123, 0, 9.929, 0.177, 4.276, 0.081)
    box(filter, polymer, 0, 0.496, 0, 9.809, 0.791, 4.109, 0.378)
    for (const d of sides) {
      for (let i = 0; i < 4; i++)
        box(filter, i === 1 ? satin : nylon, 0, 0.903, d * (0.993 + i * 0.213), 8.712, 0.103, 0.108, 0.048)
      for (let j = -2; j <= 2; j++) {
        box(filter, nylon, j * 2.12, 0.116, d * 2.086, 0.365, 0.463, 0.18, 0.058)
        box(filter, M.plate, j * 2.12, 0.114, d * 2.168, 0.243, 0.293, 0.078, 0.022)
      }
    }
    box(filter, nylon, -0.205, 0.893, 0, 8.531, 0.092, 1.687, 0.045)
    const badge = group(filter, -0.205, 0.952, 0)
    badge.rotation.x = -PI / 2
    if (s < 0) badge.rotateZ(PI)
    lettering(group(badge, 0.96, 0, 0), 'AMG', 9.181, 1.466, 'italic 900 196px Arial, sans-serif')
    for (let k = 0; k < 5; k++)
      box(badge, satin, -1.976 - 0.385 * k, 0, 0, 0.115 + k * 0.043, 1.151, 0.062).rotation.z = -0.414
    const air = group(g, 5.26, 8.19, s * 5.069)
    air.rotation.z = -0.176
    air.rotation.y = s * 0.203
    box(air, nylon, 0.56, 0, 0, 3.54, 1.68, 2.781, 0.473)
    for (let k = 0; k < 6; k++) box(air, M.rubber, 0.42 + k * 0.224, 0, 0, 0.126, 1.755, 2.861, 0.063)
    box(air, polymer, 2.25, 0, 0, 0.292, 1.738, 2.963, 0.14)
    box(air, M.shadow, 2.388, 0, 0, 0.047, 1.386, 2.579, 0.022)
  }
}
