import { M, PI, TAU, group, disc, box, bolt, ring, cylinder } from '../core/metal.js'
import {
  alloy,
  lightAlloy,
  nylon,
  polymer,
  profile,
  accessory as pulley,
  belt as driveBelt,
} from '../core/hardware.js'
import { cycle, bankAngle } from './catalog.js'
import { dimensions, top, moving, intermediate, relayHeight } from './dimensions.js'
import { banks } from './fixed.js'
export * from './exhaust.js'
export * from './intake.js'
export const rotors = { intermediate }
const sides = [-1, 1]
const graphite = M.plate.clone()
graphite.color.set(0x45494e)
export function lid(g) {
  banks(g, (b, s) => {
    box(b, M.iron, 0, top + 1.528, 0, 10.56, 0.187, 4.007, 0.076)
    box(b, graphite, 0, top + 1.971, 0, 10.51, 0.926, 3.951, 0.341)
    for (const d of sides) {
      box(b, graphite, 0, top + 2.276, d * 1.04, 10.387, 0.779, 1.495, 0.366)
      for (let i = -2; i <= 2; i++) {
        disc(b, alloy, i * cycle.pitch, top + 2.291, 1.713 * d, 0.163, 0.423)
        bolt(b, i * cycle.pitch, top + 2.552, 1.713 * d, 0.101, 'y')
      }
      for (let j = 0; j < 3; j++)
        box(b, M.rim, 0, top + 2.655, d * (0.813 + j * 0.238), 9.78, 0.077, 0.092, 0.033)
    }
    if (s < 0) {
      disc(b, nylon, 4.21, top + 2.76, -1.053, 0.447, 0.374)
      box(b, polymer, 4.21, top + 3.066, -1.053, 0.797, 0.242, 0.217, 0.083)
    }
  })
}
export function coil(g) {
  const y = top + 2.874
  cylinder(g, M.rubber, 0, y - 0.626, 0, 0.253, 1.113)
  box(g, nylon, 0, y, 0, 1.01, 0.61, 1.042, 0.157)
  box(g, M.plate, 0, y + 0.268, 0, 0.906, 0.184, 0.887, 0.079)
  box(g, nylon, 0, y, 0.652, 0.61, 0.362, 0.504, 0.128)
  bolt(g, 0, y + 0.382, 0, 0.137, 'y')
}
export function timingCover(g) {
  const returnY = relayHeight / Math.SQRT2 + 1.145
  box(g, alloy, 5.878, returnY, 0, 1.244, 0.783, 8.678, 0.166)
  box(g, lightAlloy, 6.463, returnY, 0, 0.219, 0.672, 8.425, 0.107)
  for (let i = -3; i <= 3; i++) bolt(g, 6.626, returnY, i * 1.103, 0.099, 'x')
  for (const s of sides) {
    const b = group(g)
    b.rotation.x = bankAngle(s > 0 ? 1 : 5)
    profile(
      b,
      alloy,
      [
        [-1.95, 0.816],
        [1.098, 1.946],
        [7.885, 2.073],
        [8.938, 1.765],
        [9.065, 0],
        [8.938, -1.765],
        [7.885, -2.073],
        [1.098, -1.946],
        [-1.95, -0.816],
      ],
      5.202,
      6.967,
      0.071,
    )
    disc(b, lightAlloy, 6.991, relayHeight, 0, 0.742, 0.143, 'x')
    bolt(b, 7.088, relayHeight, 0, 0.194, 'x')
    for (const d of sides) {
      const z = moving.camZ * d,
        y = moving.camY
      disc(b, lightAlloy, 7.027, y, z, 0.942, 0.211, 'x')
      ring(b, M.rim, 7.155, y, z, 0.824, 0.738, 0.092, 'x')
      disc(b, M.plate, 7.224, y, z, 0.483, 0.316, 'x')
      disc(b, nylon, 7.384, y, z, 0.373, 0.13, 'x')
      for (let j = 0; j < 4; j++) {
        const a = (TAU * (j + 0.5)) / 4
        bolt(b, 7.196, y + 0.652 * Math.cos(a), z + 0.652 * Math.sin(a), 0.103, 'x')
      }
      box(b, lightAlloy, 6.976, 4.363, d * 1.738, 0.145, 4.45, 0.161, 0.038)
      for (let i = 0; i < 3; i++) {
        const rib = box(b, lightAlloy, 5.981, 6.64 + i * 0.52, d * 2.038, 1.617, 0.12, 0.184, 0.046)
        rib.rotation.z = 0.16
      }
      const brace = box(b, lightAlloy, 6.985, 4.386, 0.663 * d, 0.151, 3.711, 0.127, 0.04)
      brace.rotation.x = -0.335 * d
      for (const h of [2.4, 4.52, 6.39]) bolt(b, 7.098, h, d * 1.738, 0.145, 'x')
    }
  }
}
export const wheels = {
  pulley: [0, 0, 1.25],
  alternator: [-3.789, 1.28, 0.773],
  water: [0, 3.35, 1.045],
  tension: [3.447, 1.584, 0.672],
}
export const accessory = (g, id) => pulley(g, id, wheels, { station: dimensions.pulleyX, depth: 1.824 })
export const belt = (g) =>
  driveBelt(g, wheels, ['pulley', 'tension', 'water', 'alternator'], dimensions.pulleyX, 0.39)
