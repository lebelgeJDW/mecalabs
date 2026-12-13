import { oilPan, oilSensor, endPlate } from '../core/casting.js'
import { M, PI, TAU, group, box, bolt, disc, ring, cylinder, path, bake } from '../core/metal.js'
import * as H from '../core/hardware.js'
import { alloy, lightAlloy, nylon, polymer } from '../core/hardware.js'
import { oilStation, pumpY } from './dimensions.js'
import { turbines } from './turbo.js'
export * from './admission.js'
export * from './turbo.js'

const drive = {
  station: 10,
  depth: 1.55,
  acMount: 1.33,
  route: ['pulley', 'water', 'tension', 'alternator', 'ac', 'idler'],
}
export const wheels = {
  pulley: [0, 0, 1.254],
  tension: [-2.27, 3.54, -0.54],
  ac: [-4.21, 0.64, 1.075],
  water: [-1.42, 2.14, -1.03],
  idler: [-2.39, -1.13, -0.579],
  alternator: [-3.57, 5.08, 0.61],
}
export const accessory = (g, id) => H.accessory(g, id, wheels, drive)
export const belt = (g) => H.belt(g, wheels, drive.route, drive.station)
export { rearPlate } from './casting.js'
export function lid(parent) {
  const g = group(parent, 0, 0.49)
  box(g, alloy, 0, 8.06, -1.91, 17.69, 1.12, 0.29, 0.12)
  box(g, polymer, 0, 8.69, -1.12, 17.69, 0.2, 2.24, 0.08)
  box(g, nylon, 0, 9.21, -1.155, 17.53, 1.06, 2.31, 0.27)
  box(g, M.rubber, 0, 8.54, -1.11, 17.78, 0.086, 2.22, 0.02)
  for (let i = 0; i < 7; i++) {
    const x = (i - 3) * 2.84375
    box(g, alloy, x, 8, -2.05, 0.42, 0.99, 0.31, 0.116)
    box(g, nylon, x, 9.14, -2.218, 0.425, 0.915, 0.42, 0.138)
    disc(g, polymer, x, 9.64, -2.16, 0.22, 0.094)
    bolt(g, x, 9.71, -2.16, 0.131, 'y', M.steel)
    for (const z of [-1.76, -0.77]) box(g, polymer, x, 9.722, z, 0.148, 0.104, 0.75, 0.035)
  }
  for (let i = 0; i < 4; i++) box(g, nylon, 0, 8.92 + i * 0.175, -2.292, 17.11, 0.062, 0.105, 0.024)
}
export function coil(parent) {
  const g = group(parent, 0, 0.49)
  cylinder(g, M.rubber, 0, 9.17, 0, 0.33, 1.23)
  box(g, polymer, 0, 9.926, 0, 1.45, 0.42, 1.08, 0.14)
  box(g, nylon, 0.061, 10.13, 0.061, 0.942, 0.16, 0.891, 0.07)
  box(g, M.deep, 0, 9.976, 0.86, 0.687, 0.41, 0.671, 0.09)
  for (const d of [-1, 1]) bolt(g, d * 0.581, 10.13, -0.29, 0.109, 'y', M.steel)
}

export function sump(g) {
  // S58 RWD. Scalloped rear reservoir, raised bridge and forward pickup pocket.
  const stations = [
    [-8.81, -3.944, 2.25],
    [-8.61, -4.124, 2.387],
  ]
  for (let i = 0; i < 7; i++) {
    const x = -8.432 + 1.43 * i
    stations.push(
      [x, -4.179, 2.361],
      [x + 0.28, -4.21, 2.581],
      [x + 0.688, -4.21, 2.713],
      [x + 1.081, -4.16, 2.586],
    )
  }
  stations.push(
    [1.414, -4.018, 2.338],
    [1.895, -3.567, 2.27],
    [2.281, -2.935, 2.15],
    [2.698, -2.831, 2.127],
    [3.62, -2.825, 2.16],
    [4.155, -3.231, 2.223],
    [5.342, -3.414, 2.264],
    [8.129, -3.437, 2.286],
    [8.71, -3.361, 2.203],
    [9.103, -3.243, 2.075],
    [9.282, -3.125, 2.029],
  )
  oilPan(g, lightAlloy, 2.485, stations)
  endPlate(
    g,
    alloy,
    [
      [-1.973, -2.231],
      [-0.591, -2.738],
      [0.07, -2.722],
      [0.421, -2.465],
      [2.024, -2.173],
      [2.1, -3.251],
      [-2.093, -3.251],
    ],
    4.953,
    0.152,
  )
  for (const d of [-1, 1]) {
    for (let i = 0; i < 13; i++) {
      const x = -8.432 + i * 1.43
      cylinder(g, alloy, x, -2.27, d * 2.433, 0.216, 0.692, 'y', 22, 0.187)
      bolt(g, x, -2.609, d * 2.433, 0.103, 'y', M.steel).rotation.x = PI
    }
    for (let i = 0; i < 3; i++)
      box(g, alloy, -3.637, -4.218, d * (0.891 + i * 0.366), 9.33, 0.135, 0.093, 0.041)
  }
  for (let i = 0; i < 6; i++) box(g, alloy, 5.08 + i * 0.605, -3.396, 0, 0.106, 0.183, 3.717, 0.042)
  disc(g, alloy, -7.172, -4.187, 1.176, 0.413, 0.18)
  bolt(g, -7.172, -4.29, 1.176, 0.23, 'y', M.bronze).rotation.x = PI
  oilSensor(g, polymer, -1.531, -4.221, -0.22)
}

export function guides(g) {
  for (const s of [-1, 1]) {
    const a = group(g, -9.5)
    a.rotation.x = s * 0.176
    box(a, M.plate, 0, 4.44, s * 0.991, 0.486, 6.47, 0.389, 0.132)
    box(a, M.bronze, 0, 4.39, s * 0.764, 0.34, 6.55, 0.091, 0.035)
    for (const height of [1.73, 5.9]) bolt(a, -0.267, height, s * 0.975, 0.136, 'x')
  }
  box(g, nylon, -9.5, 10.43, 0, 0.56, 0.241, 2.52, 0.099)
  cylinder(g, M.steel, -9.5, 6.35, 2.28, 0.25, 1.11, 'z')
}
export function timingCover(g) {
  H.profile(
    g,
    alloy,
    [
      [-1.88, 2],
      [-1.88, -1.96],
      [3, -1.83],
      [8, -2.79],
      [10.61, -2.52],
      [10.7, 2.39],
      [9.89, 2.98],
      [6.62, 2.95],
      [3.3, 1.9],
    ],
    -10.19,
    -8.71,
    0.067,
  )
  for (const s of [-1, 1]) {
    const z = s * 1.13
    disc(g, lightAlloy, -10.25, 9.34, z, 1.036, 0.37, 'x')
    ring(g, M.rim, -10.47, 9.34, z, 0.79, 0.53, 0.115, 'x')
    disc(g, nylon, -10.54, 9.34, z, 0.476, 0.37, 'x')
    for (let j = 0; j < 6; j++) {
      const y = 2 + j * 1.52
      box(g, M.cast, -10.16, y, 0, 0.229, 0.145, 3.6, 0.062)
      bolt(g, -10.31, y, 1.62 * s, 0.157, 'x')
    }
  }
}
export function oilFilter(g) {
  const a = group(g, -6.3, 3.38, -3.49)
  box(a, alloy, 0, 0, 0.696, 2.172, 2.8, 2.11, 0.28)
  disc(a, M.cast, 0, 0.2, 0, 1.017, 2.58)
  disc(a, nylon, 0, 1.63, 0, 1.065, 0.51)
  cylinder(a, polymer, 0, 1.977, 0, 0.456, 0.317, 'y', 6)
  for (let i = 0; i < 6; i++) box(a, M.rim, 0, -0.96 + i * 0.389, -0.427, 1.989, 0.091, 1.086, 0.034)
}
function oilPump(g) {
  const p = group(g, -8.97, pumpY)
  disc(p, alloy, 0, 0, 0, 0.762, 1.46, 'x')
  box(p, alloy, 0.419, 0.178, 0.416, 1.55, 1.05, 1.17, 0.179)
  path(
    p,
    M.rim,
    [
      [0, 0, 0],
      [1, 0.25, 0],
      [1, 1.19, 0],
    ],
    0.155,
  )
  bake(p)
  const wheel = group(g, oilStation, pumpY)
  disc(wheel, M.deep, 0, 0, 0, 0.52, 0.202, 'x')
  ring(wheel, M.steel, 0, 0, 0, 0.58, 0.406, 0.209, 'x')
  bolt(wheel, -0.135, 0, 0, 0.145, 'x')
  for (let j = 0; j < 24; j++) {
    const a = group(wheel)
    a.rotation.x = (j * TAU) / 24
    box(a, M.bright, 0, 0.576, 0, 0.197, 0.096, 0.071)
  }
  bake(wheel)
  return (radians) => {
    wheel.rotation.x = (radians * 16) / 24
  }
}
export const rotors = { ...turbines, oilPump }
