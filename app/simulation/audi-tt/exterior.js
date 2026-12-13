import { M, TAU, group, disc, box, ring, bolt, bake } from '../core/metal.js'
import {
  alloy,
  lightAlloy,
  nylon,
  polymer,
  accessory as buildAccessory,
  belt as buildBelt,
  profile,
  hose,
  band,
  behind,
  oriented,
} from '../core/hardware.js'
import { centerX } from './catalog.js'
import { moving, primary, secondary, transferY, pumpY, pumpZ, teeth, pitchRadius } from './dimensions.js'
import { rotor } from './turbo.js'
export * from './admission.js'
export * from './turbo.js'

const drive = { station: 7.54, depth: 1.518, acMount: 1.23 }
const pitch = 1.254 / 161
export const wheels = {
  pulley: [0, 0, 161 * pitch],
  water: [1.62, 3.16, 113 * pitch],
  tension: [-2.47, 2.64, -65 * pitch],
  alternator: [-3.72, 5.39, 65 * pitch],
  ac: [-4.56, 0.1, 122 * pitch],
  idler: [-2.27, -1.13, -70 * pitch],
}
export const accessory = (g, id) => buildAccessory(g, id, wheels, drive)
export const belt = (g) => buildBelt(g, wheels, Object.keys(wheels), drive.station)

function shaft(g, name, y, z, ratio, draw) {
  const axle = group(g, 0, y, z)
  axle.name = name
  draw(axle)
  bake(axle)
  return (r) => (axle.rotation.x = ratio * r)
}
export const rotors = {
  rotor,
  intermediate: (g) =>
    shaft(g, 'intermediate-shaft', transferY, 0, teeth.crank / teeth.first, (a) => {
      disc(a, M.steel, -7.42, 0, 0, 0.389, 1.589, 'x')
      moving.gear(group(a, primary), pitchRadius(teeth.first), teeth.first, 0.233)
      moving.gear(group(a, secondary), pitchRadius(teeth.second), teeth.second, 0.224)
      for (let i = 0; i < 3; i++) {
        const lobe = group(a, -8.19)
        lobe.rotation.x = (TAU * i) / 3
        disc(lobe, M.bright, 0, 0.292, 0, 0.28, 0.291, 'x')
      }
    }),
  oilPump(g) {
    const housing = group(g)
    disc(housing, alloy, -6.32, pumpY, pumpZ, 0.99, 1.178, 'x')
    disc(housing, M.steel, -6.92, pumpY, pumpZ, 0.27, 0.711, 'x')
    bake(housing)
    return shaft(g, 'oil-pump-shaft', pumpY, pumpZ, teeth.crank / teeth.oil, (a) => {
      moving.gear(group(a, primary), pitchRadius(teeth.oil), teeth.oil, 0.212)
    })
  },
}
export function lid(g) {
  box(g, alloy, 0, 8.39, -1.896, 13.89, 1.521, 0.287, 0.117)
  box(g, nylon, 0, 9.522, -1.172, 13.959, 0.532, 2.344, 0.172)
  box(g, M.rubber, 0, 9.303, -2.14, 13.803, 0.132, 0.332, 0.05)
  for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * 2.667
    bolt(g, x, 9.84, -1.976, 0.105, 'y')
    box(g, polymer, x, 9.729, -1.142, 0.177, 0.235, 2.031, 0.076)
  }
}
export function coil(g) {
  disc(g, M.rubber, 0, 8.874, 0, 0.303, 1.435)
  disc(g, M.enamel, 0, 9.548, 0, 0.424, 0.584)
  box(g, M.rubber, 0, 9.942, 0, 1.21, 0.426, 0.95, 0.146)
  box(g, nylon, 0, 9.95, 0.602, 0.729, 0.293, 0.516, 0.062)
  bolt(g, 0.431, 10.151, 0.066, 0.094, 'y')
}
export function harness(g) {
  disc(g, M.rubber, 0, 9.98, 0.986, 0.153, 12.25, 'x')
  for (let n = 1; n <= 5; n++) box(g, polymer, centerX(n), 9.94, 0.936, 0.713, 0.392, 0.492, 0.057)
}
export function avs(g) {
  for (let n = 1; n <= 5; n++) {
    const x = centerX(n)
    disc(g, alloy, x, 9.644, 1.691, 0.293, 0.714)
    box(g, M.enamel, x, 9.931, 1.738, 0.632, 0.418, 0.788, 0.081)
    box(g, polymer, x, 9.944, 2.163, 0.463, 0.278, 0.476, 0.042)
  }
}
export function oilCap(g) {
  disc(g, M.deep, 5.37, 10.048, -1.352, 0.727, 0.894)
  disc(g, polymer, 5.37, 10.571, -1.352, 0.752, 0.264)
  box(g, nylon, 5.37, 10.795, -1.352, 1.206, 0.336, 0.338, 0.106)
  for (let i = 0; i < 16; i++) {
    const t = group(g, 5.37, 10.599, -1.352)
    t.rotation.y = (TAU * i) / 16
    box(t, nylon, 0, 0, 0.743, 0.098, 0.189, 0.111, 0.023)
  }
}
export function timingCover(g) {
  profile(
    g,
    alloy,
    [
      [-2.81, -2.21],
      [-2.81, 2.47],
      [-0.81, 2.49],
      [3.56, 1.97],
      [6.68, 1.994],
      [8.49, 2.66],
      [9.67, 2.447],
      [10.01, 1.791],
      [10.01, -1.791],
      [9.67, -2.447],
      [8.49, -2.66],
      [5.29, -1.957],
      [1.078, -1.939],
    ],
    -8.28,
    -7.968,
    0.067,
  )
  for (const d of [-1, 1]) {
    box(g, alloy, -7.46, 4.59, d * 1.958, 1.069, 6.12, 0.17, 0.072)
    ring(g, M.rim, -8.341, moving.camY, d * moving.camZ, 1.16, 0.838, 0.21, 'x')
    for (let i = 0; i < 5; i++) bolt(g, -8.339, 1.17 + i * 1.69, d * 1.714, 0.123, 'x')
  }
}
export function rearPlate(g) {
  ring(g, lightAlloy, -7.76, 0, 0, 3.831, 3.148, 0.376, 'x')
  for (let i = 0; i < 10; i++) {
    const lug = group(g, -7.8)
    lug.rotation.x = (i * TAU) / 10
    ring(lug, alloy, 0, 3.718, 0, 0.256, 0.122, 0.476, 'x')
  }
}
export function oilFilter(g) {
  // Coolant and oil share the filter housing. The corrugated sleeve protects the sensor loom.
  const feed = hose(
    g,
    [
      [4.81, 3.54, -1.48],
      [4.14, 3.42, -2.61],
      [3.173, 2.636, -3.467],
      [1.624, 1.466, -3.693],
      [0.809, 1.266, -3.421],
      [0.078, 1.295, -2.914],
    ],
    0.287,
  )
  for (const u of [0.253, 0.62, 0.879]) band(g, feed, u, 0.303, 0.146)
  const back = hose(
    g,
    [
      [-0.82, 1.547, -2.813],
      [-1.435, 2.584, -3.474],
      [-2.85, 2.515, -3.53],
      [-4.288, 1.351, -3.14],
      [-5.644, 0.791, -2.316],
    ],
    0.281,
  )
  for (const u of [0.173, 0.692, 0.825]) band(g, back, u, 0.286, 0.148)
  const loom = hose(
    g,
    [
      [-2.718, 1.36, -3.284],
      [-2.912, 1.921, -3.799],
      [-3.997, 3.31, -3.623],
      [-5.53, 4.282, -3.149],
      [-6.71, 4.57, -1.31],
    ],
    0.117,
    34,
  )
  band(g, loom, 0.127, 0.148)
  for (const k of [0.41, 0.57]) {
    const b = oriented(g, loom.getPointAt(k).toArray(), loom.getTangentAt(k).toArray())
    disc(b, polymer, 0, 0, 0, 0.188, 0.23, 'z')
  }
  box(g, nylon, -2.677, 1.326, -3.461, 0.369, 0.482, 0.724, 0.082)
  for (const x of [-2.633, -1.187]) behind(g, x, 1.633, -3.614, 0.144, M.steel)
  ring(g, nylon, -1.948, 0.735, -3.488, 0.887, 0.751, 0.145)
  for (const x of [-0.947, 0.256]) for (const y of [0.935, 1.481]) behind(g, x, y, -3.082, 0.109, M.steel)
  // Water outlet near the bell housing.
  box(g, alloy, -5.415, 0.354, -2.873, 1.937, 1.763, 1.209, 0.281)
  disc(g, nylon, -5.521, 0.31, -3.577, 0.672, 0.572, 'z')
  ring(g, M.steel, -5.521, 0.31, -3.866, 0.618, 0.566, 0.076, 'z')
  for (const d of [-1, 1])
    for (const s of [-1, 1]) behind(g, -5.415 + d * 0.727, 0.354 + s * 0.634, -3.529, 0.139, M.steel)
  hose(
    g,
    [
      [-5.521, 0.31, -3.81],
      [-5.142, 0.497, -4.292],
      [-4.27, 0.298, -4.478],
      [-3.362, -0.199, -4.208],
      [-2.638, -0.047, -3.481],
    ],
    0.181,
  )

  box(g, alloy, -1.948, 0.967, -2.859, 2.164, 1.842, 1.508, 0.293)
  for (let i = 0; i < 8; i++) box(g, M.plate, -0.389, 0.728 + i * 0.176, -2.56, 1.62, 0.108, 1.071, 0.051)
  disc(g, polymer, -1.948, -0.122, -3.488, 0.817, 2.579)
  ring(g, nylon, -1.948, 0.678, -3.488, 0.917, 0.741, 0.229)
  for (let i = 0; i < 12; i++) {
    const t = group(g, -1.948, -0.526, -3.488)
    t.rotation.y = (i * TAU) / 12
    box(t, nylon, 0, 0, 0.802, 0.125, 1.562, 0.148, 0.04)
  }
}
export function sump(g) {
  box(g, lightAlloy, -0.19, -2.069, 0, 14.567, 0.311, 5.422, 0.144)
  box(g, alloy, -0.327, -2.532, 0, 14.209, 0.806, 5.066, 0.267)
  box(g, M.enamel, -1.079, -3.072, 0, 11.917, 0.632, 4.912, 0.21)
  box(g, polymer, -2.316, -3.537, 0.467, 8.812, 0.953, 3.896, 0.417)
  for (const d of [-1, 1])
    for (let i = 0; i <= 10; i++) {
      const x = -6.684 + i * 1.304
      disc(g, M.rim, x, -2.333, 2.449 * d, 0.179, 0.479)
      bolt(g, x, -2.579, 2.449 * d, 0.118, 'y')
      box(g, lightAlloy, x, -2.538, 2.452 * d, 0.106, 0.714, 0.234, 0.039)
    }
}
