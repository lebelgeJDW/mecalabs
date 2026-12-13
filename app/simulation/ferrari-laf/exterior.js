import * as T from 'three'
import { M, PI, group, disc, box, bolt, ring, cylinder, extrusion, path } from '../core/metal.js'
import {
  strut,
  nylon,
  lightAlloy,
  alloy,
  polymer,
  hose,
  nickel,
  heated,
  oriented,
} from '../core/hardware.js'
import { exhaustPoints, branch } from './routing.js'
import { moving } from './dimensions.js'
import { bankAngle } from './catalog.js'
export { intake, cover, runners, rail, coil, throttle, harness, lid } from './admission.js'
export const wheels = {}
export function timingCover(g) {
  for (const n of [1, 7]) {
    const b = group(g)
    b.rotation.x = bankAngle(n)
    const profile = new T.Shape()
    profile.moveTo(-1.26, -0.648)
    profile.lineTo(-2.342, 7.593)
    profile.quadraticCurveTo(-2.234, 8.796, -1.03, 8.809)
    profile.lineTo(1.03, 8.809)
    profile.quadraticCurveTo(2.234, 8.796, 2.342, 7.593)
    profile.lineTo(1.26, -0.648)
    profile.closePath()
    const shell = extrusion(b, alloy, profile, 1.235, 0, 0, 0, 0.047)
    shell.rotation.y = PI / 2
    shell.position.set(8.381, 0, 0)
    for (const s of [-1, 1]) {
      const z = s * moving.camZ,
        y = moving.camY
      disc(b, lightAlloy, 9.697, y, z, 1.125, 0.347, 'x')
      disc(b, M.iron, 9.865, y, z, 0.865, 0.114, 'x')
      ring(b, M.rim, 9.946, y, z, 0.799, 0.573, 0.082, 'x')
      disc(b, nylon, 9.948, y, z, 0.469, 0.262, 'x')
      for (let j = 0; j < 6; j++) {
        const a = (j * PI * 2) / 6
        bolt(b, 9.904, y + 0.975 * Math.cos(a), z + 0.975 * Math.sin(a), 0.089, 'x')
      }
      strut(b, lightAlloy, [9.686, 1.345, 0.705 * s], [9.686, 6.886, 2.147 * s], 0.154, 0.218)
      for (let j = 2; j <= 6; j++) bolt(b, 9.766, j, s * (0.432 + 0.239 * j), 0.137, 'x')
    }
    for (let j = 2; j <= 6; j++) box(b, M.cast, 9.692, j + 0.34, 0, 0.158, 0.173, j * 0.32 + 0.87, 0.041)
  }
  disc(g, alloy, 9.102, 0, 0, 1.79, 1.324, 'x')
  ring(g, M.rim, 9.728, 0, 0, 1.583, 1.272, 0.183, 'x')
}
export function oilPump(g) {
  box(g, alloy, 5.55, -1.431, 2.967, 4.413, 1.281, 1.025, 0.221)
  for (let i = 0; i < 4; i++) {
    const x = 4.05 + i * 0.955
    disc(g, lightAlloy, x, -1.419, 3.546, 0.478, 0.421, 'z')
    disc(g, M.plate, x, -1.419, 3.76, 0.363, 0.07, 'z')
    bolt(g, x, -1.419, 3.812, 0.15)
  }
  hose(
    g,
    [
      [3.49, -1.456, 3.23],
      [2.28, -1.51, 3.42],
      [-2.44, -1.544, 3.55],
      [-6.49, -1.288, 3.414],
      [-6.962, -0.351, 2.85],
    ],
    0.167,
  )
}
export function water(g) {
  disc(g, lightAlloy, 9.636, 2.572, -2.59, 0.861, 0.683, 'x')
  disc(g, M.plate, 9.988, 2.572, -2.59, 0.643, 0.157, 'x')
  for (let i = 0; i < 6; i++)
    bolt(
      g,
      9.994,
      2.572 + 0.742 * Math.cos((i * PI) / 3),
      -2.59 + 0.742 * Math.sin((i * PI) / 3),
      0.084,
      'x',
    )
  cylinder(g, alloy, 9.471, 2.32, -3.645, 0.39, 1.364, 'z')
}
export function oilFilter(g) {
  disc(g, alloy, 3.46, -0.361, -3.165, 0.86, 0.83, 'z')
  disc(g, nylon, 3.46, -0.361, -4.052, 0.68, 1.086, 'z', 0.093)
  disc(g, M.plate, 3.46, -0.361, -4.613, 0.331, 0.146, 'z', 0.03, 6)
  for (let i = 0; i < 14; i++) {
    const b = group(g, 3.46, -0.361, -4.052)
    b.rotation.z = (i * PI) / 7
    box(b, polymer, 0, 0.676, 0, 0.081, 0.061, 0.799, 0.022)
  }
}
export function coolant(g) {
  hose(
    g,
    [
      [9.47, 2.33, -4.103],
      [9.075, 1.357, -4.432],
      [6.68, 0.81, -4.469],
      [-4.2, 0.722, -4.51],
      [-7.69, 1.21, -4.496],
      [-8.305, 2.52, -4.365],
    ],
    0.257,
  )
  for (const x of [-4.2, -2.5, 2.4, 6.67])
    ring(g, M.rim, x, x > 0 ? 0.81 : 0.723, -4.47, 0.278, 0.222, 0.135, 'x')
  hose(
    g,
    [
      [9.675, 2.58, -2.57],
      [10.124, 2.476, -1.42],
      [10.088, 2.312, 2.186],
      [9.953, 2.251, 3.749],
      [8.152, 2.389, 4.123],
      [7.667, 3.11, 4.213],
    ],
    0.167,
  )
}
const shield = new T.MeshStandardMaterial({
  color: 0xc8c1ad,
  metalness: 0.83,
  roughness: 0.36,
  roughnessMap: M.cast.roughnessMap,
  bumpMap: M.cast.bumpMap,
  bumpScale: 0.061,
})
function manifold(g, b) {
  for (let i = 1; i <= 6; i++) {
    const pts = exhaustPoints(i + b * 6)
    path(g, i % 2 ? nickel : heated, pts, 0.371, 48, 20)
    path(g, shield, pts.slice(0, 3), 0.387, 20, 18)
    const curve = new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p)))
    for (const t of [0.09, 0.42, 0.61, 0.96]) {
      const a = oriented(g, curve.getPoint(t).toArray(), curve.getTangent(t).toArray())
      ring(a, nickel, 0, 0, 0, 0.412, 0.362, 0.063, 'z', 0.009, 24)
    }
  }
}
function catalysts(g, s) {
  for (const y of [2.45, 3.58]) {
    const z = 7.47 * s
    cylinder(g, heated, -4.614, y, z, 0.621, 1.128, 'x', 40, 0.761)
    disc(g, shield, -5.785, y, z, 0.653, 2.344, 'x', 0.138)
    for (const x of [-4.848, -6.654]) ring(g, M.steel, x, y, z, 0.672, 0.568, 0.12, 'x')
    for (let i = 0; i < 12; i++)
      ring(g, nickel, -5.23 - i * 0.105, y, z, 0.658, 0.563, 0.031, 'x', 0.007, 28)
    cylinder(g, nickel, -7.118, y, z, 0.466, 0.748, 'x', 40, 0.633)
    path(
      g,
      heated,
      [
        [-7.198, y, z],
        [-7.55, y, z],
        [-8.059, 3.133 + 0.27 * (y - 3), 7.36 * s],
      ],
      0.391,
    )
  }
}
function sensors(g, s) {
  for (const [x, y] of [
    [-5.06, 3.59],
    [-6.578, 2.45],
  ]) {
    const p = oriented(g, [x, y, 7.47 * s], [0.211, 0.613, s])
    disc(p, nickel, 0, 0, 0.714, 0.217, 0.279, 'z')
    disc(p, M.bronze, 0, 0, 0.864, 0.165, 0.196, 'z', 0.03, 6)
    disc(p, M.steel, 0, 0, 1.143, 0.103, 0.431, 'z')
    path(
      p,
      nylon,
      [
        [0, 0, 1.347],
        [0, 0, 1.51],
        [0.297, 0.213, 1.663],
        [1.556, 0.326, 1.467],
        [2.653, 0.229, 0.781],
      ],
      0.046,
    )
  }
}
function outlet(g, b) {
  const route = branch(b),
    s = b ? -1 : 1
  path(g, nickel, [route.junction, route.mid, ...route.main], 0.56, 36, 32)
  for (const x of [-9.03, -9.327, -9.441]) ring(g, M.steel, x, 3.32, 7.15 * s, 0.606, 0.54, 0.093, 'x')
  ring(g, M.rim, -10.07, 3.32, 7.15 * s, 0.57, 0.48, 0.992, 'x')
  ring(g, heated, -10.534, 3.32, 7.15 * s, 0.624, 0.482, 0.191, 'x')
  disc(g, M.shadow, -10.181, 3.32, 7.15 * s, 0.493, 0.046, 'x')
}
export const exhaust = (g) => manifold(g, 0),
  exhaustB = (g) => manifold(g, 1)
export const cat = (g) => catalysts(g, 1),
  catB = (g) => catalysts(g, -1)
export const sensor = (g) => sensors(g, 1),
  sensorB = (g) => sensors(g, -1)
export const pipe = (g) => outlet(g, 0),
  pipeB = (g) => outlet(g, 1)
