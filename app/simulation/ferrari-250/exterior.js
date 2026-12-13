import { M, PI, TAU, group, cylinder, disc, box, ring, bolt, path, bake } from '../core/metal.js'
import {
  lightAlloy,
  alloy,
  nickel,
  heated,
  strut,
  hose,
  band,
  belt as driveBelt,
} from '../core/hardware.js'
import { endPlate } from '../core/casting.js'
import { top, bankAngle, sign, cycle, centerX } from './catalog.js'
import { dimensions } from './dimensions.js'
import { exhaustPoints, branch } from './routing.js'
export {
  intake,
  carburetors,
  throttle,
  rail,
  runners,
  lid,
  oilCap,
  coil,
  coils,
  distributor,
  harness,
} from './admission.js'

const sides = [-1, 1]
export const wheels = { pulley: [0, 0, 1.255], water: [0, 3.257, 1.134], generator: [-5.052, 2.01, 0.806] }
export function belt(g) {
  driveBelt(g, wheels, ['pulley', 'water', 'generator'], dimensions.pulleyX, 0.184, 0.048)
}
export function accessory(g, id) {
  const [z, y, r] = wheels[id]
  const hub = group(g, dimensions.pulleyX, y, z)
  disc(hub, M.plate, 0, 0, 0, r - 0.058, 0.264, 'x')
  for (const d of sides) disc(hub, M.steel, d * 0.153, 0, 0, r + 0.036, 0.083, 'x')
  disc(hub, M.rim, 0.217, 0, 0, 0.393, 0.139, 'x')
  bolt(hub, 0.31, 0, 0, 0.196, 'x', M.steel)
  cylinder(hub, M.steel, -0.51, 0, 0, 0.232, 0.87, 'x')
  if (id === 'water') {
    disc(g, alloy, 9.643, y, z, 1.031, 0.726, 'x')
    for (let i = 0; i < 8; i++)
      bolt(g, 10.03, y + 0.894 * Math.cos((i * PI) / 4), z + 0.894 * Math.sin((i * PI) / 4), 0.103, 'x')
  } else {
    disc(g, M.enamel, 8.729, y, z, 0.929, 2.632, 'x', 0.121)
    for (const x of [7.481, 8.391, 9.547, 9.969]) disc(g, lightAlloy, x, y, z, 0.977, 0.139, 'x')
    for (let j = 0; j < 16; j++) {
      const window = group(g, 9.743, y, z)
      window.rotation.x = (TAU * j) / 16
      box(window, M.copper, 0, 0.916, 0, 0.285, 0.044, 0.12, 0.02)
      box(window, alloy, -0.018, 0.932, 0.163, 0.369, 0.092, 0.086, 0.041)
    }
    strut(g, alloy, [8.416, 1.159, -2.712], [8.416, 2.089, -4.508], 0.328, 0.469)
  }
  return hub
}
export function timingCover(g) {
  const face = [
    [-1.32, -1.058],
    [1.32, -1.058],
    [4.834, 5.833],
    [4.893, 7.088],
    [4.138, 7.719],
    [-4.138, 7.719],
    [-4.893, 7.088],
    [-4.834, 5.833],
  ]
  endPlate(g, alloy, face, 9.067, 1.258, [], 0.093)
  disc(g, M.cast, 9.573, 0, 0, 1.676, 0.726, 'x')
  ring(g, lightAlloy, 9.984, 0, 0, 1.419, 0.763, 0.152, 'x')
  for (const d of sides) {
    const y = (top + 1.89) * Math.cos(PI / 6),
      z = ((top + 1.89) * d) / 2
    disc(g, lightAlloy, 9.684, y, z, 1.231, 0.283, 'x')
    disc(g, M.cast, 9.852, y, z, 0.956, 0.154, 'x')
    disc(g, M.plate, 9.946, y, z, 0.666, 0.142, 'x')
    ring(g, M.rim, 10.015, y, z, 0.549, 0.484, 0.047, 'x')
    for (let i = 0; i < 8; i++)
      bolt(g, 9.832, y + 1.094 * Math.cos((i * PI) / 4), z + 1.094 * Math.sin((i * PI) / 4), 0.087, 'x')
    strut(g, lightAlloy, [9.758, 0, 1.36 * d], [9.758, 5.891, 4.355 * d], 0.144, 0.206)
    for (let i = 1; i <= 5; i++) bolt(g, 9.821, i, d * (1.344 + i * 0.502), 0.116, 'x')
  }
}
export function coolant(g) {
  for (const d of sides) {
    const c = hose(
      g,
      [
        [6.52, 6.12, d * 1.911],
        [7.38, 7.933, d * 1.777],
        [8.519, 8.071, d * 1.211],
        [9.394, 7.988, d * 0.763],
        [9.588, 7.842, 0],
      ],
      0.296,
    )
    for (const a of [0.26, 0.7]) band(g, c, a, 0.317, 0.177)
    path(
      g,
      alloy,
      [
        [9.652, 3.537, d * 0.69],
        [9.641, 3.531, d * 1.732],
        [8.624, 2.662, d * 2.381],
        [7.657, 2.593, d * 2.924],
      ],
      0.264,
    )
  }
  cylinder(g, lightAlloy, 10.163, 7.849, 0, 0.427, 1.662, 'x')
  ring(g, M.rim, 11.01, 7.849, 0, 0.449, 0.315, 0.114, 'x')
  disc(g, M.shadow, 11.029, 7.849, 0, 0.327, 0.05, 'x')
}
export function oilPump(g) {
  box(g, alloy, 5.712, -0.911, 2.991, 3.886, 1.22, 0.92, 0.187)
  for (const x of [4.582, 5.712, 6.842]) {
    disc(g, M.cast, x, -0.911, 3.451, 0.56, 0.357, 'z')
    disc(g, lightAlloy, x, -0.911, 3.638, 0.476, 0.092, 'z')
    bolt(g, x, -0.911, 3.699, 0.169, 'z', M.bronze)
  }
  for (const k of [0, 1]) {
    const y = -1.426 - 0.369 * k
    hose(
      g,
      [
        [4.167, -0.853, 2.979],
        [3.455, y, 3.366],
        [1.229, y, 3.454],
        [-4.372, y, 3.397],
        [-6.93, y, 3.124],
        [-7.798, -0.73, 2.646],
      ],
      0.139,
    )
    for (const x of [-4.3, 1.42]) cylinder(g, M.bronze, x, y, 3.413, 0.206, 0.144, 'x', 6)
  }
}
// The rocker pivot is offset from the cam. A positive angle lowers the tip at +Z.
function rockers(g) {
  const followers = []
  for (let n = 1; n <= 12; n++) {
    const bank = group(g, centerX(n))
    bank.rotation.x = bankAngle(n)
    for (const k of sides) {
      const s = k * sign(n),
        z = 0.631 * s
      const rocker = group(bank, 0, top + 2.035, z)
      disc(rocker, M.rim, 0, 0, 0, 0.146, 0.46, 'x')
      bolt(rocker, 0.253, 0, 0, 0.082, 'x', M.bronze)
      strut(rocker, M.plate, [k * 0.239, 0.201, -s * 0.448], [0, 0, 0], 0.148, 0.13)
      strut(rocker, M.steel, [0, 0, 0], [0, -0.291, s * 0.412], 0.19, 0.142)
      disc(rocker, M.bright, k * 0.239, 0.201, -s * 0.448, 0.127, 0.207, 'x')
      disc(rocker, M.bright, 0, -0.29, s * 0.415, 0.133, 0.121)
      bake(rocker)
      followers.push({ rocker, n, s, index: k < 0 ? 0 : 1 })
    }
  }
  return (r) => {
    const angle = (r * 180) / PI / cycle.rotation
    for (const { rocker, n, s, index } of followers) {
      const lift = cycle.mechanism(cycle.localAngle(angle, n)).lifts[index]
      rocker.rotation.x = s * Math.asin(lift / 0.53)
    }
  }
}
export const rotors = { rockers }
function manifold(g, b) {
  const route = branch(b)
  for (let n = b * 6 + 1; n <= b * 6 + 6; n++) {
    const pts = exhaustPoints(n)
    const curve = hose(g, [...pts, ...route.inlet(n)], 0.336, 0, n % 2 ? nickel : heated)
    for (const t of [0.03, 0.91]) band(g, curve, t, 0.336, 0.055)
  }
  for (const n of [6 * b + 1, 6 * b + 4]) {
    const [start, neck] = route.inlet(n)
    cylinder(g, heated, start[0] + 0.24, start[1], start[2], 0.807, 0.922, 'x', 36, 0.449)
    path(g, nickel, [start, neck, route.junction], 0.476, 21, 18)
  }
}
function outlet(g, b) {
  const r = branch(b),
    { y, z } = r.tail
  path(g, nickel, [r.junction, r.mid, ...r.main], 0.574, 22, 22)
  for (const x of [-10.223, -10.492]) ring(g, M.rim, x, y, z, 0.606, 0.541, 0.086, 'x')
  ring(g, M.steel, -11.212, y, z, 0.579, 0.493, 0.851, 'x')
  disc(g, M.shadow, -11.282, y, z, 0.504, 0.032, 'x')
  ring(g, M.polished, -11.598, y, z, 0.591, 0.49, 0.117, 'x')
}
export const exhaust = (g) => manifold(g, 0),
  exhaustB = (g) => manifold(g, 1)
export const pipe = (g) => outlet(g, 0),
  pipeB = (g) => outlet(g, 1)
