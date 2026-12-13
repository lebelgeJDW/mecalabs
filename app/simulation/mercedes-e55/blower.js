import { CylinderGeometry } from 'three'
import { M, PI, TAU, group, disc, box, bolt, ring, cylinder, path, mesh, bake } from '../core/metal.js'
import { alloy, lightAlloy, nylon, polymer, hose, band } from '../core/hardware.js'
import { cycle, centerX, sign, world, bankAngle } from './catalog.js'
import { top, moving } from './dimensions.js'

export const blowerY = 8.23
export const shaftZ = -0.56
export const superClutchRadius = 1.25 / 1.5
const halfLength = 3.96
const casing = lightAlloy.clone()
casing.color.set(0xa6a6a2)
const sides = [-1, 1]

// Illustrative intermeshing screws. The same number of helical waves travels the length
// of both rotors, despite the different number of lobes per revolution.
function screw(g, lobes, side) {
  const geo = new CylinderGeometry(1, 1, halfLength * 2, 90, 80).rotateZ(-PI / 2)
  const xyz = geo.attributes.position
  for (let i = 0; i < xyz.count; i++) {
    const x = xyz.getX(i),
      y = xyz.getY(i),
      z = xyz.getZ(i)
    const theta = Math.atan2(z, y) + (side * PI) / 2
    const wave = Math.cos(lobes * theta + ((side * x) / halfLength) * 2 * PI)
    const radius = lobes * 0.14 - 0.029 + side * 0.119 * wave
    xyz.setXYZ(i, x, y * radius, z * radius)
  }
  geo.computeVertexNormals()
  mesh(g, geo, side > 0 ? M.deep : M.bright)
  cylinder(g, M.steel, 0.12, 0, 0, 0.187, 8.94, 'x')
  for (const d of sides) {
    disc(g, M.rim, d * (halfLength + 0.041), 0, 0, 0.238, 0.082, 'x')
    ring(g, M.bronze, d * (halfLength + 0.13), 0, 0, 0.261, 0.183, 0.095, 'x')
  }
  moving.gear(group(g, 4.267), lobes * 0.14 - 0.036, lobes * 6, 0.221, 5)
  bolt(g, 4.48, 0, 0, 0.19, 'x')
  bake(g)
}

export function rotor(g) {
  const driven = group(g, 0, blowerY, shaftZ),
    follower = group(g, 0, blowerY, -shaftZ)
  screw(driven, 5, -1)
  screw(follower, 3, 1)
  return (r) => {
    driven.rotation.x = 1.5 * r
    follower.rotation.x = -2.5 * r
  }
}

export function intake(g) {
  const b = group(g, 0, blowerY)
  box(b, alloy, 0.056, 0, 0, 9.43, 1.959, 3.366, 0.53)
  box(b, casing, -0.09, 0.689, 0, 9.28, 0.678, 3.527, 0.249)
  box(b, alloy, 0, -0.897, 0, 9.38, 0.246, 3.57, 0.097)
  for (const s of sides) {
    for (let i = 0; i < 5; i++)
      box(b, casing, -0.13, -0.54 + i * 0.192, s * 1.686, 8.69, 0.062, 0.157, 0.028)
    for (let i = -4; i <= 4; i++) {
      disc(b, lightAlloy, i, 0.927, 1.603 * s, 0.169, 0.294)
      bolt(b, i, 1.114, 1.603 * s, 0.099, 'y')
    }
  }
  for (let i = -4; i <= 4; i++) box(b, M.rim, -0.11, 1.052, i * 0.265, 8.77, 0.144, 0.086, 0.04)
  for (const x of [-4.6, 4.57]) box(b, casing, x, 0.046, 0, 0.383, 2.104, 3.68, 0.176)
  for (const z of [-1.25, 1.25]) {
    for (const y of [-0.67, 0.67]) bolt(b, 4.829, y, z, 0.135, 'x')
  }
  cylinder(b, alloy, 5.646, 0, shaftZ, 0.47, 1.785, 'x')
  for (const x of [4.946, 6.41]) disc(b, M.rim, x, 0, shaftZ, 0.57, 0.203, 'x')
  for (let i = 0; i < 6; i++) {
    const boss = group(b, 5.617, 0, shaftZ)
    boss.rotation.x = (TAU * i) / 6
    box(boss, lightAlloy, 0, 0.467, 0, 1.389, 0.127, 0.088, 0.034)
  }
  disc(b, M.deep, 6.671, 0, shaftZ, 0.772, 0.388, 'x')
}

export function cooler(g) {
  box(g, alloy, 0, 6.58, 0, 9.65, 1.22, 3.63, 0.213)
  for (let i = -21; i <= 21; i++) box(g, M.bright, i * 0.214, 6.56, 0, 0.081, 1.07, 3.96, 0.032)
  for (const s of sides) {
    for (const y of [6.033, 7.079]) box(g, M.rim, 0, y, 1.98 * s, 9.6, 0.096, 0.192, 0.041)
    disc(g, M.steel, 4.94, 6.58, s * 0.745, 0.235, 0.46, 'x')
    path(
      g,
      M.rubber,
      [
        [5.08, 6.58, s * 0.745],
        [5.49, 6.66, s * 0.748],
        [5.84, 6.87, s * 1.35],
        [5.94, 6.88, s * 2.99],
        [5.97, 6.17, s * 3.48],
      ],
      0.18,
    )
  }
  for (let n = 1; n <= cycle.count; n++) {
    const s = sign(n),
      x = centerX(n)
    const port = world(n, x, top + 0.78, -1.98 * s)
    const flange = group(g, ...port)
    flange.rotation.x = bankAngle(n)
    box(flange, lightAlloy, 0, 0, -0.125 * s, 1.714, 1.182, 0.23, 0.09)
    ring(flange, alloy, 0, 0, -0.32 * s, 0.613, 0.488, 0.31, 'z')
    for (const d of sides) bolt(flange, d * 0.71, d * 0.31, -0.27 * s, 0.101, 'z')
    path(
      g,
      casing,
      [[x, 6.21, 1.03 * s], [x, 5.71, 1.843 * s], [x, 5.731, 2.59 * s], [x, 6.05, 2.994 * s], port],
      0.47,
    )
  }
}

export function throttle(g) {
  const b = group(g, -5.24, blowerY)
  ring(b, lightAlloy, 0, 0, 0, 1.01, 0.818, 1.175, 'x')
  ring(b, M.rim, -0.563, 0, 0, 1.097, 0.836, 0.17, 'x')
  disc(b, M.bronze, 0, 0, 0, 0.803, 0.066, 'x').rotation.z = 1.176
  cylinder(b, M.steel, 0, 0, 0, 0.091, 2.315, 'z')
  box(b, nylon, 0, -0.153, 1.15, 0.88, 1.069, 0.549, 0.154)
  for (const s of sides) {
    const duct = hose(
      g,
      [
        [-5.883, blowerY, 0],
        [-6.431, blowerY, s * 0.618],
        [-6.63, 8.19, s * 2.807],
        [-6.19, 8.24, s * 4.38],
        [-4.5, 8.33, s * 4.876],
      ],
      0.716,
      18,
      polymer,
    )
    for (const at of [0.202, 0.806, 0.964]) band(g, duct, at, 0.813, 0.176)
  }
}
