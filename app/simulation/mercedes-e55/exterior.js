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
import { cycle, bankAngle } from './catalog.js'
import { top, dimensions, moving, rockers } from './dimensions.js'
import { banks } from './fixed.js'
import { blowerY, superClutchRadius, rotor, shaftZ } from './blower.js'
export * from './exhaust.js'
export { cooler, intake, throttle } from './blower.js'
export const rotors = { screws: rotor, rockers }
const sides = [-1, 1]
const silver = M.bright.clone()
silver.color.set(0xd8dbdf)
silver.roughness = 0.38

function emblem(g) {
  const badge = group(g, 3.407, 9.638, 0)
  disc(badge, nylon, 0, 0, 0, 0.91, 0.08)
  ring(badge, M.polished, 0, 0.069, 0, 0.847, 0.791, 0.077)
  for (let i = 0; i < 3; i++) {
    const spoke = group(badge)
    spoke.rotation.y = (i * TAU) / 3
    cylinder(spoke, M.polished, -0.407, 0.085, 0, 0.038, 0.86, 'x', 4, 0.139)
  }
}

function airbox(g, s) {
  const b = group(g, -0.217, 8.394, 4.783 * s)
  b.rotation.x = 0.175 * s
  box(b, nylon, 0, -0.214, 0, 10.05, 1.263, 4.033, 0.495)
  box(b, M.enamel, 0, 0.232, 0, 10.186, 0.18, 4.216, 0.081)
  box(b, silver, 0, 0.495, 0, 9.976, 0.731, 4.059, 0.339)
  for (const d of sides) {
    for (let j = 0; j < 3; j++)
      box(b, M.steel, -0.081, 0.872, (1.098 + j * 0.184) * d, 8.941, 0.091, 0.077, 0.034)
    for (let i = -2; i <= 2; i++) {
      const x = i * 2.186
      box(b, nylon, x, 0.279, d * 2.038, 0.293, 0.48, 0.156, 0.051)
      box(b, M.rim, x, 0.296, d * 2.113, 0.185, 0.294, 0.069, 0.023)
    }
  }
  box(b, M.rim, 0, 0.847, 0, 8.533, 0.139, 1.78, 0.063)
  box(b, nylon, 0, 0.913, 0, 8.446, 0.122, 1.677, 0.056)
  const plaque = group(b, 0, 0.988, 0)
  plaque.rotation.x = -PI / 2
  if (s < 0) plaque.rotateZ(PI)
  lettering(group(plaque, 0.836, 0, 0), 'AMG', 8.151, 1.32, 'italic 900 193px Arial, sans-serif')
  for (let j = 0; j < 5; j++) {
    const bar = box(plaque, silver, -1.875 - j * 0.329, 0, 0, 0.097 + j * 0.038, 1.031, 0.04)
    bar.rotation.z = -0.42
  }
  const inlet = hose(
    g,
    [
      [4.162, 8.154, 4.888 * s],
      [5.273, 8.107, 4.82 * s],
      [6.06, 7.835, 4.619 * s],
      [7.058, 7.433, 4.338 * s],
    ],
    0.793,
    12,
  )
  for (const t of [0.18, 0.872]) band(g, inlet, t, 0.911, 0.139)
  const mouth = group(g, 7.096, 7.42, 4.337 * s)
  mouth.rotation.z = -0.344
  mouth.rotation.y = s * 0.248
  disc(mouth, M.shadow, 0.072, 0, 0, 0.815, 0.076, 'x')
  ring(mouth, nylon, 0.103, 0, 0, 0.941, 0.756, 0.377, 'x')
}
export function cover(g) {
  for (const s of sides) airbox(g, s)
  box(g, silver, 3.41, 9.454, 0, 2.185, 0.334, 5.977, 0.151)
  for (const s of sides) {
    const panel = group(g, 3.409, 9.37, 2.839 * s)
    panel.rotation.x = 0.265 * s
    box(panel, silver, 0, 0, 0, 2.189, 0.343, 1.831, 0.148)
    for (let i = -2; i <= 2; i++) box(panel, nylon, 0.328 * i, 0.171, 0, 0.12, 0.028, 1.152, 0.012)
  }
  emblem(g)
}

export function rail(g) {
  const [, y, z] = dimensions.injector
  const t = dimensions.injectorTilt
  banks(g, (b, s) => {
    const h = y + 1.031 * Math.cos(t),
      w = s * (z + 1.031 * Math.sin(t))
    cylinder(b, M.rim, 0, h, w, 0.171, 9.04, 'x')
    for (let i = 0; i < 4; i++) {
      const x = (1.5 - i) * cycle.pitch
      disc(b, M.plate, x, h, w, 0.242, 0.34, 'x')
    }
    for (const d of sides) bolt(b, d * 4.578, h, w, 0.139, 'x', M.bronze)
  })
}
export function lid(g) {
  banks(g, (b, s) => {
    box(b, M.iron, 0, top + 1.548, 0, 10.71, 0.19, 4.017, 0.067)
    box(b, M.plate, 0, top + 2.031, 0, 10.662, 1.122, 3.904, 0.311)
    box(b, alloy, 0, top + 2.469, 0, 10.418, 0.628, 1.543, 0.302)
    for (const d of sides) {
      for (let i = -2; i <= 2; i++) {
        disc(b, alloy, i * cycle.pitch, top + 2.382, d * 1.63, 0.197, 0.438)
        bolt(b, i * cycle.pitch, top + 2.69, d * 1.63, 0.121, 'y')
      }
      for (let i = 0; i < 3; i++)
        box(b, M.rim, 0, top + 2.581, d * (0.86 + 0.194 * i), 9.829, 0.085, 0.083, 0.034)
    }
    if (s < 0) {
      disc(b, nylon, 4.399, top + 2.8, -1.053, 0.428, 0.357)
      box(b, M.rubber, 4.399, top + 3.038, -1.053, 0.74, 0.168, 0.192, 0.068)
    }
  })
}
export function coil(g) {
  const y = top + 2.813
  box(g, nylon, 0, y, 1.217, 1.188, 0.538, 1.05, 0.157)
  box(g, M.plate, 0, y + 0.254, 1.217, 0.986, 0.165, 0.798, 0.074)
  bolt(g, 0, y + 0.362, 1.217, 0.123, 'y')
  for (const d of sides) {
    const x = d * dimensions.plugSpacing
    const socket = group(g, x, top, dimensions.plugZ)
    socket.rotation.x = dimensions.plugTilt
    disc(socket, M.rubber, 0, 2.694, 0, 0.215, 1.072)
    ring(socket, M.plate, 0, 2.379, 0, 0.247, 0.188, 0.14)
    path(
      g,
      M.rubber,
      [
        [x, top + 2.51, 2.155],
        [x, top + 2.809, 2.336],
        [x * 0.69, y + 0.129, 1.936],
        [x * 0.43, y, 1.599],
      ],
      0.101,
      16,
    )
  }
}
export function timingCover(g) {
  // A common upper return for the two rows of the chain.
  const returnY = moving.camY / Math.SQRT2 + 1.4
  box(g, alloy, 5.836, returnY, 0, 1.139, 0.623, 10.032, 0.101)
  box(g, lightAlloy, 6.359, returnY, 0, 0.148, 0.765, 9.738, 0.07)
  for (let i = -4; i <= 4; i++) bolt(g, 6.469, returnY, i * 1.041, 0.094, 'x')

  for (const s of sides) {
    const b = group(g)
    b.rotation.x = bankAngle(s > 0 ? 1 : 5)
    profile(
      b,
      alloy,
      [
        [-1.95, 0.772],
        [1.13, 1.982],
        [7.72, 1.946],
        [8.97, 1.668],
        [9.661, 0.803],
        [9.661, -0.803],
        [8.97, -1.668],
        [7.72, -1.946],
        [1.13, -1.982],
        [-1.95, -0.772],
      ],
      5.28,
      6.32,
      0.08,
    )
    disc(b, lightAlloy, 6.36, moving.camY, 0, 1.507, 0.239, 'x')
    ring(b, M.rim, 6.494, moving.camY, 0, 1.342, 1.252, 0.087, 'x')
    disc(b, M.plate, 6.55, moving.camY, 0, 0.583, 0.142, 'x')
    for (let i = 0; i < 8; i++) {
      const a = (i * TAU) / 8
      bolt(b, 6.532, moving.camY + 1.123 * Math.cos(a), 1.123 * Math.sin(a), 0.11, 'x')
    }
    for (const d of sides) {
      box(b, lightAlloy, 6.403, 4.487, d * 1.731, 0.14, 4.24, 0.146, 0.039)
      for (const y of [2.4, 4.52, 6.6]) bolt(b, 6.512, y, d * 1.731, 0.127, 'x')
    }
  }
}
export const wheels = {
  pulley: [0, 0, 1.25],
  alternator: [-4.01, 1.23, 0.796],
  water: [0, 3.8, 1.089],
  tension: [3.97, 1.46, 0.677],
  superClutch: [shaftZ, blowerY, superClutchRadius],
  idler: [-2.33, 4.05, 0.792],
}
const secondary = dimensions.pulleyX + 0.529
export function accessory(g, id) {
  const station = id === 'superClutch' || id === 'idler' ? secondary : dimensions.pulleyX
  const rotor = pulley(g, id, wheels, { station, depth: 1.591 })
  if (id === 'superClutch') {
    ring(rotor, M.polished, 0.362, 0, 0, 0.702, 0.549, 0.062, 'x')
    for (let i = 0; i < 3; i++) {
      const hub = group(rotor)
      hub.rotation.x = (i * TAU) / 3
      bolt(hub, 0.415, 0.46, 0, 0.093, 'x')
    }
  }
  return rotor
}
export const belt = (g) =>
  driveBelt(g, wheels, ['pulley', 'tension', 'water', 'alternator'], dimensions.pulleyX, 0.392)
export const superBelt = (g) => driveBelt(g, wheels, ['pulley', 'superClutch', 'idler'], secondary, 0.396)
