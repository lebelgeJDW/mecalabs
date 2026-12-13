import { M, TAU, group, disc, box, ring, cylinder, bolt } from '../core/metal.js'
import {
  alloy,
  lightAlloy,
  polymer,
  nylon,
  yellow,
  nickel,
  profile,
  band,
  hose,
  strut,
  oriented,
  accessory as buildAccessory,
  belt as buildBelt,
  starter as motor,
} from '../core/hardware.js'
import { centerX } from './catalog.js'
import { camY, camZ, dimensions } from './dimensions.js'
import { oilPump } from './timing.js'
import { rotor } from './turbo.js'
import { wheelY, wheelZ, coldX } from './routing.js'
export {
  turbo,
  compressor,
  exhaust,
  shield,
  cat,
  gpf,
  sensor,
  post,
  wastegate,
  turboOil,
  pipe,
} from './turbo.js'
export { guides, timingCover } from './timing.js'
export { rearPlate } from './casting.js'
export const rotors = { rotor, oilPump }

export const wheels = {
  pulley: [0, 0, 1.254],
  water: [-1.42, 2.7, -0.99],
  alternator: [-4.533, 3.546, 0.622],
  tension: [-3.278, 1.437, -0.572],
  ac: [-4.43, -0.612, 1.126],
}
const drive = { station: dimensions.pulleyX, depth: 1.886, acMount: 1.23 }
export function accessory(g, id) {
  if (id === 'alternator') {
    box(g, alloy, 5.02, 2.077, -2.678, 1.021, 3.977, 0.756, 0.162)
    for (const [a, b] of [
      [4.369, 5.196],
      [2.617, 2.084],
      [1.829, 0.483],
    ]) {
      strut(g, alloy, [5.093, a, -3.96], [5.047, b, -1.908], 0.491, 0.389)
      bolt(g, 5.625, b, -2.61, 0.163, 'x')
    }
  }
  if (id === 'water') disc(g, alloy, 6.6, 2.7, -1.42, 0.825, 1.01, 'x')
  return buildAccessory(g, id, wheels, drive)
}
export const belt = (g) => buildBelt(g, wheels, Object.keys(wheels), drive.station)
export const starter = (g) => motor(g, [0.268, 0.218, -0.52])

export function lid(g) {
  profile(
    g,
    alloy,
    [
      [camY - 0.23, -1.972],
      [camY + 0.271, -1.915],
      [10.207, -1.435],
      [10.424, -0.639],
      [10.448, 0],
      [10.161, 0],
      [10.022, -1.07],
      [camY + 0.145, -1.72],
      [camY - 0.23, -1.77],
    ],
    -5.704,
    5.704,
    0.042,
  )
  // Cast bosses run along the sloping cover and extend down onto the head.
  for (const x of [-4.84, -3.288, -1.404, 0.209, 1.779, 3.669, 4.708]) {
    disc(g, lightAlloy, x, 10.272, -1.202, 0.237, 0.323)
    ring(g, M.rim, x, 10.454, -1.202, 0.192, 0.098, 0.061)
    disc(g, M.shadow, x, 10.468, -1.202, 0.097, 0.022)
    strut(g, alloy, [x, 10.362, -1.125], [x + 0.312, 9.622, -1.935], 0.123, 0.133)
  }
  box(g, M.plate, 0, camY - 0.183, -1.95, 11.347, 0.133, 0.195, 0.057)
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * 2.691
    disc(g, lightAlloy, x, 9.713, -1.77, 0.222, 0.506)
    bolt(g, x, 10.003, -1.77, 0.127, 'y')
    strut(g, lightAlloy, [x, 10.415, -0.387], [x, 9.818, -1.89], 0.153, 0.125)
  }
  for (let n = 1; n <= 4; n++) {
    const x = centerX(n)
    box(g, alloy, x, 10.341, -0.242, 1.312, 0.321, 0.485, 0.127)
    cylinder(g, lightAlloy, x, camY, -camZ, 0.377, 0.554, 'x')
  }
}
export function coil(g) {
  cylinder(g, M.rubber, 0, 9.733, 0.182, 0.239, 1.648)
  disc(g, M.deep, 0, 10.516, 0.181, 0.467, 0.172)
  box(g, polymer, 0, 10.815, 0.228, 1.177, 0.528, 0.834, 0.137)
  box(g, nylon, 0.061, 10.987, 0.22, 0.889, 0.258, 0.66, 0.088)
  box(g, nylon, 0.008, 10.843, 0.826, 0.552, 0.377, 0.599, 0.063)
  box(g, M.rubber, 0.008, 10.876, 1.16, 0.411, 0.283, 0.193, 0.025)
  bolt(g, 0.493, 11.041, 0.194, 0.118, 'y')
  for (let j = 0; j < 3; j++) box(g, M.dark, -0.243 + j * 0.18, 11.118, 0.241, 0.077, 0.037, 0.459, 0.011)
}
export function oilCap(g) {
  const a = group(g, 4.866, 10.314, -1.516)
  a.rotation.x = -0.222
  disc(a, polymer, 0, -0.183, 0, 0.796, 0.713)
  ring(a, nylon, 0, 0.159, 0, 0.819, 0.666, 0.141)
  disc(a, yellow, 0, 0.34, 0, 0.764, 0.273, 'y', 0.078)
  for (let j = 0; j < 16; j++) {
    const r = group(a)
    r.rotation.y = (TAU * j) / 16
    box(r, yellow, 0, 0.348, 0.742, 0.143, 0.261, 0.084, 0.025)
  }
  box(a, yellow, 0, 0.527, 0, 1.384, 0.168, 0.248, 0.055)
}
export function dipstick(g) {
  const pts = [
    [0.411, -2.027, -2.013],
    [0.559, 1.226, -2.683],
    [0.821, 3.91, -4.499],
    [1.648, 5.485, -5.061],
    [2.178, 8.634, -4.827],
  ]
  const c = hose(g, pts, 0.086, 0, M.bright)
  band(g, c, 0.644, 0.159, 0.306)
  disc(g, nylon, 2.178, 8.677, -4.827, 0.189, 0.281)
  disc(g, yellow, 2.178, 8.957, -4.827, 0.163, 0.349)
  ring(g, yellow, 2.178, 9.373, -4.827, 0.424, 0.289, 0.218, 'z', 0.041)
}
export function rail(g) {
  disc(g, M.bright, 0, 10.868, -0.991, 0.189, 9.808, 'x')
  for (let n = 1; n <= 4; n++) {
    const x = centerX(n)
    cylinder(g, M.steel, x, 10.756, -0.949, 0.239, 0.237, 'y', 6)
    disc(g, M.steel, x, 10.868, -0.991, 0.274, 0.446, 'x')
    cylinder(g, M.rim, x, 10.454, -0.909, 0.192, 0.814, 'y', 6)
    box(g, M.bronze, x, 11.13, -1.009, 0.373, 0.068, 0.271, 0.022)
  }
  for (const s of [-1, 1]) {
    cylinder(g, M.steel, s * 4.942, 10.868, -0.991, 0.229, 0.253, 'x', 6)
    strut(g, alloy, [s * 2.7, 10.899, -0.999], [s * 2.7, 9.801, -1.722], 0.31, 0.327)
    bolt(g, s * 2.7, 10.802, -1.22, 0.117, 'y')
  }
}
export function pumps(g) {
  const a = group(g, -5.048, 9.991, 1.473)
  a.rotation.x = 0.248
  disc(a, alloy, 0, 0.097, 0, 0.642, 1.107)
  cylinder(a, M.plate, 0, 0.793, 0, 0.506, 0.681)
  ring(a, M.rim, 0, 1.126, 0, 0.548, 0.415, 0.098)
  disc(a, polymer, 0, 1.271, 0, 0.381, 0.258)
  box(a, nylon, -0.428, 1.237, 0, 0.416, 0.281, 0.393, 0.039)
  cylinder(a, M.bronze, -0.528, 0.672, 0, 0.206, 0.401, 'x', 6)
  const c = hose(
    g,
    [
      [-5.673, 10.644, 1.643],
      [-5.969, 10.867, 1.52],
      [-6.181, 10.973, 0.698],
      [-6.149, 10.705, -0.676],
      [-5.616, 10.84, -0.991],
      [-4.993, 10.868, -0.991],
    ],
    0.084,
    0,
    M.rim,
  )
  band(g, c, 0.89, 0.147, 0.289)
}
export function harness(g) {
  const cable = hose(
    g,
    [
      [-5.787, 8.52, -2.116],
      [-4.377, 9.937, -2.212],
      [-2.625, 10.01, -2.065],
      [-0.724, 9.899, -2.171],
      [1.624, 9.293, -2.943],
      [3.177, 8.856, -3.643],
      [5.481, 8.993, -2.397],
      [5.863, 8.048, -1.795],
    ],
    0.157,
    62,
  )
  for (const u of [0.097, 0.273, 0.612, 0.898]) band(g, cable, u, 0.191, 0.179)
  for (const x of [-4.3, -1.467, 1.582, 4.384]) {
    box(g, polymer, x, 9.324, -2.316, 0.556, 0.541, 0.731, 0.066)
    box(g, M.plate, x, 9.374, -2.722, 0.377, 0.264, 0.141, 0.04)
    hose(
      g,
      [
        [x, 9.304, -2.498],
        [x + 0.244, 9.873, -2.286],
        [x + 0.383, 10.403, -1.492],
      ],
      0.095,
      7,
    )
  }
  const loom = hose(
    g,
    [
      [-5.842, 10.175, 1.078],
      [-3.091, 10.528, 1.286],
      [0.113, 10.596, 1.261],
      [4.161, 10.571, 1.264],
      [5.543, 10.203, 0.947],
      [5.732, 8.757, -1.085],
    ],
    0.138,
    39,
  )
  for (const u of [0.067, 0.343, 0.556, 0.761]) band(g, loom, u, 0.179, 0.162)
  for (let n = 1; n <= 4; n++) {
    const x = centerX(n)
    hose(
      g,
      [
        [x, 10.88, 1.07],
        [x + 0.146, 10.883, 1.391],
        [x + 0.653, 10.598, 1.294],
      ],
      0.081,
    )
    hose(
      g,
      [
        [x + 0.293, 9.177, -0.874],
        [x + 0.671, 9.741, -1.37],
        [x + 0.91, 10.321, -0.491],
        [x + 0.956, 10.619, 1.23],
      ],
      0.069,
    )
  }
}
export function intake(g) {
  disc(g, nylon, -0.441, 7.994, -3.504, 0.827, 9.796, 'x', 0.154)
  box(g, polymer, -0.217, 7.911, -3.104, 9.984, 0.982, 1.031, 0.22)
  for (let n = 1; n <= 4; n++) {
    const x = centerX(n)
    const c = hose(
      g,
      [
        [x, 7.247, -1.834],
        [x, 7.196, -2.384],
        [x, 6.484, -3.305],
        [x - 0.211, 6.488, -4.057],
        [x - 0.384, 7.346, -4.193],
        [x - 0.397, 7.891, -3.745],
      ],
      0.48,
      0,
      polymer,
    )
    for (const t of [0.203, 0.56, 0.694, 0.796]) band(g, c, t, 0.516, 0.064)
    box(g, nylon, x, 7.222, -2.22, 1.754, 1.334, 0.31, 0.141)
    for (const q of [-1, 1]) bolt(g, x + q * 0.711, 7.329, -2.436, 0.117, 'z', M.steel)
    ring(g, polymer, x - 0.461, 7.994, -3.504, 0.875, 0.761, 0.143, 'x')
  }
  for (let i = 0; i < 12; i++) {
    const x = i * 0.787 - 4.875
    box(g, polymer, x, 8.487, -3.792, 0.084, 0.566, 0.768, 0.041)
  }
  for (let n = 0; n < 3; n++) box(g, polymer, -0.31, 7.608 + n * 0.251, -4.334, 9.167, 0.092, 0.095, 0.044)
  disc(g, nylon, -2.966, 8.127, -4.467, 0.524, 0.387, 'z')
  ring(g, polymer, -2.966, 8.127, -4.664, 0.491, 0.367, 0.121, 'z')
  disc(g, M.plate, -2.966, 8.127, -4.667, 0.178, 0.08, 'z')
  box(g, nylon, -0.819, 8.893, -3.526, 1.303, 0.251, 0.639, 0.044)
  disc(g, M.steel, -0.846, 9.032, -3.516, 0.186, 0.114)
}
export function throttle(g) {
  const a = group(g, -4.876, 8.594, -3.958)
  a.rotation.x = -0.674
  ring(a, lightAlloy, 0, 0, 0, 0.859, 0.649, 1.254)
  disc(a, M.bronze, 0, 0.119, 0, 0.648, 0.061).rotation.z = 0.34
  cylinder(a, M.rim, 0, 0.15, 0, 0.063, 1.433, 'x')
  box(a, nylon, -0.943, 0.078, 0, 0.646, 1.056, 1.313, 0.176)
  for (const d of [-1, 1])
    for (const s of [-1, 1]) {
      disc(a, alloy, d * 0.632, 0.058, s * 0.599, 0.166, 0.79)
      bolt(a, d * 0.632, 0.478, s * 0.599, 0.111, 'y')
    }
}
function duct(g, pts, r, ribs = 0, m = nylon) {
  const c = hose(g, pts, r, ribs, m)
  for (const t of [0.042, 0.951]) band(g, c, t, r + 0.054, 0.169)
  const p = oriented(g, pts.at(-1), c.getTangentAt(1).toArray())
  ring(p, polymer, 0, 0, 0.06, r + 0.043, r - 0.058, 0.164, 'z')
  disc(p, M.shadow, 0, 0, 0.013, r - 0.054, 0.028, 'z')
  return c
}
export function filterHose(g) {
  duct(
    g,
    [
      [-2.542, wheelY, wheelZ],
      [-3.245, 7.582, 4.636],
      [-4.804, 8.318, 4.234],
      [-6.247, 8.76, 3.819],
      [-7.502, 8.812, 3.673],
    ],
    0.626,
    19,
  )
}
export function charge(g) {
  const c = duct(
    g,
    [
      [coldX, wheelY + 1.159, wheelZ],
      [-1.36, 9.703, 4.5],
      [-1.587, 11.226, 3.919],
      [-1.691, 11.827, 2.943],
      [-1.813, 11.961, 0.621],
      [-1.912, 11.831, -1.913],
      [-1.573, 11.61, -3.574],
      [-0.338, 10.586, -5.097],
      [0.524, 9.488, -6.116],
    ],
    0.542,
  )
  for (const u of [0.31, 0.327, 0.664, 0.683, 0.699, 0.873]) band(g, c, u, 0.601, 0.087)
  box(g, polymer, -1.297, 11.492, 0.843, 0.709, 0.454, 0.538, 0.101)
  bolt(g, -0.94, 11.737, 0.833, 0.104, 'y')
}
export function airDuct(g) {
  const c = duct(
    g,
    [
      [-4.876, 9.051, -4.331],
      [-4.888, 9.619, -4.921],
      [-4.911, 9.738, -5.979],
      [-4.856, 8.818, -6.725],
      [-4.342, 7.084, -6.897],
      [-3.461, 6.275, -6.959],
      [-1.368, 6.04, -7.171],
    ],
    0.677,
    0,
    M.rubber,
  )
  for (let i = 0; i < 9; i++) band(g, c, 0.499 + i * 0.021, 0.702, 0.069)
}
export function vent(g) {
  disc(g, nylon, 2.281, 10.176, -1.795, 0.576, 0.501)
  const c = hose(
    g,
    [
      [2.28, 10.37, -1.788],
      [2.929, 10.613, -1.502],
      [3.063, 11.917, -0.781],
      [2.671, 12.077, 0.715],
      [1.633, 11.39, 1.496],
      [1.493, 10.287, 1.603],
    ],
    0.107,
    0,
    M.rim,
  )
  for (const u of [0.153, 0.663, 0.823]) band(g, c, u, 0.154, 0.118)
  hose(
    g,
    [
      [2.406, 10.18, -1.761],
      [2.068, 10.835, -1.521],
      [1.424, 11.16, -1.325],
      [0.568, 10.943, -1.412],
      [-1.668, 9.887, -2.093],
    ],
    0.154,
    0,
    polymer,
  )
  hose(
    g,
    [
      [2.429, 10.129, -1.716],
      [1.912, 10.476, -1.803],
      [1.311, 11.641, -0.637],
      [0.933, 11.853, 0.498],
      [0.197, 11.367, 1.608],
      [0.184, 10.234, 1.666],
    ],
    0.09,
    0,
    nickel,
  )

  disc(g, polymer, -3.107, 10.194, 1.417, 0.617, 0.342)
  hose(
    g,
    [
      [-3.216, 10.273, 1.604],
      [-3.018, 10.614, 2.337],
      [-3.362, 10.468, 3.027],
      [-4.197, 8.118, 4.281],
    ],
    0.151,
    13,
  )
}
export function coolant(g) {
  box(g, alloy, -5.944, 6.713, 0.143, 0.804, 1.682, 2.239, 0.184)
  disc(g, nylon, -6.491, 6.776, 0.237, 0.673, 0.593, 'x')
  duct(
    g,
    [
      [-6.014, 6.45, -0.462],
      [-6.74, 5.335, -1.515],
      [-6.612, 4.51, -3.05],
      [-6.227, 3.483, -4.486],
      [-4.412, 3.049, -5.4],
    ],
    0.389,
    0,
    M.rubber,
  )
  duct(
    g,
    [
      [-5.959, 6.194, 1.01],
      [-6.275, 6.077, 2.369],
      [-6.683, 5.364, 3.299],
      [-7.389, 5.418, 3.653],
    ],
    0.255,
  )
  hose(
    g,
    [
      [-5.673, 6.622, -0.973],
      [-5.474, 4.623, -2.323],
      [-3.911, 3.027, -3.476],
      [0.818, 3.236, -2.814],
      [4.338, 3.187, -2.614],
    ],
    0.209,
    0,
    polymer,
  )
}
export function oilFilter(g) {
  const a = group(g, 0.856, -0.642, -2.536)
  a.rotation.x = 0.371
  disc(a, alloy, 0, 0.288, 0, 0.76, 1.132)
  disc(a, polymer, 0, -0.993, 0, 0.759, 1.55)
  for (let j = 0; j < 12; j++) {
    const p = group(a)
    p.rotation.y = (TAU * j) / 12
    box(p, nylon, 0, -1.279, 0.742, 0.093, 0.753, 0.077, 0.028)
  }
  cylinder(a, M.dark, 0, -1.801, 0, 0.329, 0.232, 'y', 6)
}
