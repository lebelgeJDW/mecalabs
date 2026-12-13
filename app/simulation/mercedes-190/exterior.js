import { M, PI, TAU, group, disc, cylinder, ring, bolt, path, box } from '../core/metal.js'
import {
  alloy,
  lightAlloy,
  heated,
  polymer,
  nylon,
  nickel,
  accessory as buildAccessory,
  belt as buildBelt,
  starter as buildStarter,
  hose,
  band,
} from '../core/hardware.js'
import { flange, endPlate } from '../core/casting.js'
import { lettering } from '../core/lettering.js'
import { centerX } from './catalog.js'
import { dimensions } from './dimensions.js'
import { exhaustPoints, junction, tail } from './routing.js'
const cylinders = [1, 2, 3, 4]
export const wheels = {
  pulley: [0, 0, 1.259],
  alternator: [-3.78, 1.16, 0.684],
  water: [0, 3.47, 1.135],
  power: [3.74, 1.57, 0.96],
}
export const belt = (g) =>
  buildBelt(g, wheels, ['pulley', 'power', 'water', 'alternator'], dimensions.pulleyX)
export function accessory(g, id) {
  const rotor = buildAccessory(g, id, wheels, {
    station: dimensions.pulleyX,
    depth: 1.75,
    fan: true,
    pumpMount: -1.55,
    hydraulics: [
      [-0.61, 1.74, 0.043],
      [-0.85, 1.58, -0.54],
      [-0.85, 1.41, -1.34],
    ],
  })
  if (id === 'water') {
    disc(g, alloy, 5.84, 3.47, 0, 1.071, 1.02, 'x')
    for (let i = 0; i < 8; i++) {
      const blade = group(rotor, 1.09)
      blade.rotation.x = (TAU * i) / 8
      box(blade, nylon, 0, 2.196, 0, 0.137, 2.751, 1.105, 0.067).rotation.y = 0.52
      bolt(blade, 0.19, 0.67, 0, 0.094, 'x')
    }
    disc(rotor, M.plate, 1.019, 0, 0, 0.875, 0.54, 'x')
    disc(rotor, alloy, 1.303, 0, 0, 0.763, 0.1, 'x')
    for (let i = 0; i < 32; i++) {
      const rib = group(rotor, 1.36)
      rib.rotation.x = (i * TAU) / 32
      box(rib, lightAlloy, 0, 0.533, 0, 0.141, 0.472, 0.062, 0.025)
    }
  }
  return rotor
}
export const starter = (g) => buildStarter(g, [0.49, 0, 0])
export const rearPlate = (g) =>
  flange(
    g,
    M.iron,
    -5.398,
    0.458,
    [
      [-3.56, 0.31],
      [-2.65, 2.17],
      [-1.85, 2.74],
      [1.84, 2.74],
      [3.16, 2.01],
      [3.63, 0.69],
      [3, -1.83],
      [-3.17, -1.83],
    ],
    null,
    [
      [2.71, 1.99],
      [-1.71, 2.41],
      [-3.11, 0.65],
      [3.29, 0.17],
    ],
  )
export function timingCover(g) {
  const outline = [
    [-2.13, -1.96],
    [-2.13, 1.14],
    [-1.619, 2.38],
    [-2.419, 7.387],
    [-2.248, 8.094],
    [-1.707, 8.594],
    [1.707, 8.594],
    [2.248, 8.094],
    [2.419, 7.387],
    [1.619, 2.38],
    [2.13, 1.14],
    [2.13, -1.96],
  ]
  endPlate(g, alloy, outline, 5.725, 0.659)
  endPlate(g, M.rim, outline, 6.097, 0.092)
  for (const [z, y] of outline) bolt(g, 6.182, 0.961 * y, 0.92 * z, 0.088, 'x', M.steel)
  for (const s of [-1, 1]) {
    disc(g, M.enamel, 6.153, 7.407, 1.187 * s, 1.105, 0.181, 'x')
    ring(g, M.dark, 6.227, 7.407, 1.187 * s, 0.98, 0.853, 0.099, 'x')
    box(g, alloy, 6.167, 4.09, 0.872 * s, 0.132, 4.531, 0.142, 0.065)
  }
  box(g, M.enamel, 5.8, 8.437, 0, 0.812, 0.348, 3.354, 0.134)
}
// The core duplicates the second half about the vertical axis for the cutaway.
export function lid(g) {
  box(g, M.gasket, 0, 6.41, -1.016, 10.947, 0.07, 2.032, 0.034)
  box(g, M.enamel, 0, 6.543, -1, 10.989, 0.219, 2.137, 0.085)
  box(g, nylon, 0, 7.275, -1.819, 10.76, 1.711, 0.369, 0.174)
  box(g, polymer, 0, 8.117, -1.309, 10.958, 0.967, 1.659, 0.293)
  box(g, M.shadow, 0, 7.277, -0.468, 10.898, 1.996, 0.261, 0.118)
  for (const z of [-1.212, -1.378, -1.544, -1.71]) {
    box(g, M.rim, 0, 8.595, z, 10.47, 0.062, 0.073, 0.03)
  }
  for (const x of [-5.11, -2.595, 0, 2.595, 5.11]) {
    disc(g, M.shadow, x, 8.553, -0.855, 0.223, 0.122)
    ring(g, M.plate, x, 8.616, -0.855, 0.174, 0.091, 0.053)
    bolt(g, x, 8.637, -0.855, 0.134, 'y', M.rim)
    bolt(g, x, 6.66, -1.997, 0.117, 'y', M.rim)
  }
}
function text(g, x, z, label, w, h) {
  const plane = group(g, x, 8.882, z)
  // Orient the printed side upwards and the baseline towards the inlet.
  plane.rotation.set(PI / 2, PI, 0)
  lettering(plane, label, w, h, '600 162px Arial')
}
export function cover(g) {
  box(g, M.dark, 0.085, 8.598, 0, 10.971, 0.541, 1.187, 0.105)
  box(g, nylon, 0.085, 8.859, 0, 10.77, 0.032, 1.054, 0.015)
  for (const s of [-1, 1]) box(g, M.polished, 0.08, 8.883, s * 0.496, 10.68, 0.041, 0.046, 0.017)
  text(g, 0.73, 0, 'MERCEDES-BENZ', 6.751, 0.833)
  text(g, -3.695, 0, '2.5-16', 2.409, 0.877)
  const star = group(g, 4.797, 8.894, 0)
  ring(star, M.polished, 0, 0, 0, 0.448, 0.401, 0.047)
  for (let i = 0; i < 3; i++) {
    const spoke = group(star)
    spoke.rotation.y = (i * TAU) / 3
    box(spoke, M.polished, 0, 0.009, 0.197, 0.059, 0.046, 0.451, 0.023)
  }
}
export function oilCap(g) {
  disc(g, M.steel, 4.151, 8.647, 1.334, 0.699, 0.17)
  disc(g, polymer, 4.151, 8.816, 1.334, 0.671, 0.224)
  ring(g, M.rim, 4.151, 8.934, 1.334, 0.575, 0.541, 0.026)
  box(g, M.shadow, 4.151, 8.993, 1.334, 1.068, 0.176, 0.277, 0.079)
}
export function coil(g) {
  disc(g, M.rubber, 0, 8.028, 0, 0.256, 0.894)
  disc(g, polymer, 0, 8.349, 0, 0.317, 0.123)
}
const post = (n) => [5.387 + 0.475 * Math.cos((n * PI) / 2), 5.769, -2.958 + 0.475 * Math.sin((n * PI) / 2)]
export function distributor(g) {
  box(g, alloy, 5.35, 4.691, -2.263, 1.38, 0.67, 2.043, 0.171)
  disc(g, M.steel, 5.387, 4.711, -2.958, 0.747, 0.708)
  disc(g, M.red, 5.387, 5.123, -2.958, 0.762, 0.36)
  ring(g, nylon, 5.387, 5.272, -2.958, 0.799, 0.632, 0.149)
  for (const n of cylinders) {
    const [x, y, z] = post(n)
    disc(g, M.red, x, y - 0.38, z, 0.184, 0.284)
    disc(g, M.rubber, x, y - 0.152, z, 0.178, 0.391)
  }
  disc(g, M.rubber, 5.387, 5.61, -2.958, 0.186, 0.682)
}
export function harness(g) {
  for (const n of cylinders) {
    const [x, y, z] = post(n)
    const lane = (n - 2.5) * 0.135
    path(
      g,
      M.rubber,
      [
        [x, y, z],
        [x, 6.45, z],
        [5.87 + lane, 6.94, -2.596],
        [6.342 + lane, 8.26, -1.81],
        [6.132 + lane, 8.819, -0.437],
        [5.583, 8.384, lane],
        [centerX(n) + 0.391, 8.429, lane],
        [centerX(n), 8.36, 0],
      ],
      0.064,
      65,
    )
  }
}
export function intake(g) {
  box(g, alloy, -0.39, 3.627, -4.829, 8.261, 1.567, 1.741, 0.483)
  for (const n of cylinders) {
    const x = centerX(n)
    path(
      g,
      lightAlloy,
      [
        [x, 5.926, -1.974],
        [x, 5.941, -2.689],
        [x * 0.962, 5.632, -3.628],
        [x * 0.925, 4.944, -4.371],
        [0.841 * x - 0.077, 3.785, -4.85],
      ],
      0.478,
      36,
      32,
    )
    ring(g, alloy, x, 5.936, -2.177, 0.572, 0.458, 0.348, 'z')
    for (const s of [-1, 1]) bolt(g, x + s * 0.718, 5.871, -2.101, 0.145, 'z', M.steel)
  }
  for (let n = 0; n < 9; n++) box(g, alloy, n * 0.87 - 3.89, 3.661, -4.834, 0.124, 1.703, 1.861, 0.056)
}
export function throttle(g) {
  disc(g, alloy, -1.947, 3.615, -5.345, 0.727, 1.639, 'z')
  ring(g, lightAlloy, -1.947, 4.342, -6.137, 0.877, 0.691, 1.471)
  disc(g, M.bronze, -1.947, 4.18, -6.137, 0.686, 0.078).rotation.z = 0.624
  disc(g, M.steel, -1.947, 4.172, -6.137, 0.078, 2.244, 'z')
  ring(g, M.iron, -1.947, 4.172, -7.244, 0.433, 0.159, 0.219, 'z')
}
export function meter(g) {
  box(g, alloy, -1.098, 5.354, -6.058, 4.775, 0.878, 2.638, 0.258)
  ring(g, alloy, -1.947, 5.931, -6.137, 1.174, 0.998, 0.521)
  disc(g, M.bronze, -1.947, 6.053, -6.137, 0.979, 0.095)
  bolt(g, -1.947, 6.106, -6.137, 0.136, 'y')
  for (const s of [-1, 1]) bolt(g, -1.947 + s * 1.16, 5.826, -6.992, 0.123, 'y')
}
export function rail(g) {
  disc(g, M.plate, 1.117, 5.812, -5.464, 0.82, 0.778)
  box(g, nylon, 1.144, 5.827, -6.234, 0.885, 0.592, 0.552, 0.125)
  ring(g, M.iron, 1.117, 6.144, -5.464, 0.889, 0.514, 0.237)
  for (const n of cylinders) {
    const x = centerX(n),
      u = 1.117 + 0.569 * Math.sin((n * PI) / 2),
      v = -5.464 + 0.569 * Math.cos((n * PI) / 2)
    cylinder(g, M.gold, u, 6.353, v, 0.155, 0.368, 'y', 6)
    const y = 6.862 + (n - 1) * 0.153
    path(
      g,
      M.gold,
      [
        [u, 6.478, v],
        [u, 6.69, v],
        [0.93 * u, y + 0.067, v + 0.281],
        [0.766 * x + 0.323, y + 0.217, -4.02],
        [x, y + 0.159, -3.074],
        [x, 6.864, -2.796],
      ],
      0.069,
      38,
      12,
    )
    ring(g, nickel, x, 6.891, -2.801, 0.113, 0.074, 0.125)
  }
}
export function airDuct(g) {
  const x = -1.961,
    z = -6.538
  box(g, nylon, x, 6.551, z, 5.664, 0.694, 2.773, 0.245)
  box(g, M.deep, x, 6.927, z, 5.793, 0.193, 2.885, 0.087)
  box(g, polymer, x, 7.197, z, 5.654, 0.548, 2.771, 0.245)
  for (let i = 0; i < 8; i++) box(g, nylon, x, 7.468, z + (i - 3.5) * 0.275, 4.937, 0.077, 0.118, 0.037)
  for (const sign of [-1, 1])
    for (const offset of [-1.994, 1.994]) {
      box(g, M.steel, x + offset, 6.94, z + sign * 1.445, 0.304, 0.473, 0.061, 0.029)
      box(g, M.rim, x + offset, 7.141, z + sign * 1.439, 0.368, 0.104, 0.114, 0.032)
    }
  const neck = hose(
    g,
    [
      [0.731, 6.914, -6.774],
      [1.614, 6.914, -6.812],
      [2.114, 6.442, -6.881],
      [3.337, 5.526, -6.91],
      [4.449, 5.258, -6.95],
    ],
    0.677,
    15,
  )
  band(g, neck, 0.08, 0.723)
  band(g, neck, 0.956, 0.723)
  ring(g, nylon, 4.874, 5.258, -6.947, 0.791, 0.623, 1.037, 'x')
  disc(g, M.shadow, 4.556, 5.258, -6.947, 0.632, 0.041, 'x')
}
export function exhaust(g) {
  for (const n of cylinders) {
    const x = centerX(n)
    path(g, heated, [...exhaustPoints(n), junction], 0.367, 46, 24)
    ring(g, M.rim, x, 5.93, 2.132, 0.419, 0.361, 0.127, 'z')
  }
  disc(g, heated, -5.769, -0.219, 4.76, 0.576, 0.713, 'x')
}
export function cat(g) {
  for (const s of [-1, 1]) {
    const y = -0.44 + s * 0.19,
      z = 4.76 + s * 0.718
    path(g, heated, [junction, [-6.102, -0.38, 4.76], [-6.8, y, z], [-7.5, y, z]], 0.382)
    disc(g, nickel, -7.62, y, z, 0.692, 1.721, 'x', 0.166)
    for (const x of [-8.412, -6.847]) ring(g, M.rim, x, y, z, 0.704, 0.621, 0.097, 'x')
    for (let i = 0; i < 12; i++) {
      const rib = group(g, -7.62, y, z)
      rib.rotation.x = (TAU * i) / 12
      box(rib, nickel, 0, 0.699, 0, 1.334, 0.051, 0.056, 0.025)
    }
    path(
      g,
      heated,
      [
        [-8.242, y, z],
        [-8.643, y, z],
        [-9.5, -0.44, 4.76],
      ],
      0.382,
    )
  }
}
export function pipe(g) {
  ring(g, M.steel, tail.x + 0.539, tail.y, tail.z, 0.489, 0.413, 1.138, 'x')
  ring(g, M.bright, tail.x, tail.y, tail.z, 0.502, 0.394, 0.109, 'x')
  ring(g, M.shadow, tail.x + 0.57, tail.y, tail.z, 0.415, 0.387, 1.108, 'x')
}
