import { MeshStandardMaterial, Shape } from 'three'
import {
  M,
  PI,
  TAU,
  group,
  disc,
  box,
  bolt,
  ring,
  cylinder,
  path,
  lathe,
  bake,
  extrusion,
} from '../core/metal.js'
import { alloy, lightAlloy } from '../core/hardware.js'
import { centerX, sign } from './catalog.js'
import { dimensions, portZ, capZ } from './dimensions.js'

const resin = new MeshStandardMaterial({
  color: 0xca8734,
  roughness: 0.36,
  metalness: 0.09,
  roughnessMap: M.cast.roughnessMap,
})
const glassFibre = new MeshStandardMaterial({
  color: 0xe6ca8b,
  roughness: 0.5,
  metalness: 0.037,
  bumpMap: M.cast.bumpMap,
  bumpScale: 0.007,
})
const ignition = new MeshStandardMaterial({ color: 0xab2414, metalness: 0.09, roughness: 0.47 })

export function intake(g) {
  for (let n = 1; n <= 12; n++) {
    const x = centerX(n),
      z = portZ * sign(n)
    const b = group(g, x, 0, z)
    disc(b, M.plate, 0, 2.095, 0, 0.665, 0.151)
    cylinder(b, alloy, 0, 2.413, 0, 0.579, 0.53)
    ring(b, lightAlloy, 0, 2.699, 0, 0.683, 0.433, 0.138)
    ring(b, M.rubber, 0, 3.126, 0, 0.6, 0.44, 0.302)
    for (const y of [3.031, 3.226]) ring(b, M.polished, 0, y, 0, 0.626, 0.592, 0.068)
    lathe(
      b,
      resin,
      0,
      0,
      0,
      [
        [0.47, 3.23],
        [0.594, 3.23],
        [0.62, 3.58],
        [0.756, 5.63],
        [0.833, 6.03],
        [0.936, 6.2],
        [1.084, 6.284],
        [1.12, 6.332],
        [1.088, 6.382],
        [0.977, 6.382],
        [0.857, 6.321],
        [0.745, 6.156],
        [0.676, 5.892],
        [0.476, 3.63],
        [0.47, 3.23],
      ],
      'y',
      40,
    )
    ring(b, glassFibre, 0, 6.344, 0, 1.116, 1.045, 0.071, 'y', 0.023, 44)
    cylinder(b, M.oil, 0, 3.285, 0, 0.513, 0.031)
    // The throttle spindle is visible down each open trumpet.
    cylinder(b, M.bronze, 0, 3.484, 0, 0.041, 0.978, 'x', 12)
  }
}
export function throttle(g) {
  for (const s of [-1, 1]) {
    const z = portZ * s
    cylinder(g, M.steel, 0, 2.844, z + 0.766 * s, 0.066, 18.52, 'x', 16)
    for (let i = 1; i <= 6; i++) {
      const x = centerX(s > 0 ? i : i + 6)
      cylinder(g, alloy, x, 2.844, z, 0.614, 0.289)
      box(g, M.bronze, x, 2.844, z + 0.525 * s, 0.162, 0.231, 0.693, 0.048)
      bolt(g, x, 2.964, z + 0.764 * s, 0.107, 'y')
    }
    path(
      g,
      M.rim,
      [
        [8.93, 2.844, z + 0.766 * s],
        [9.36, 3.1, z + 0.766 * s],
        [9.55, 3.12, z],
        [9.55, 3.12, 0],
      ],
      0.064,
      24,
    )
  }
}
export function cover(g) {
  // A profiled central bell and a pair of aprons channel air around the finned barrels.
  lathe(
    g,
    glassFibre,
    0,
    0,
    0,
    [
      [3.19, 2.45],
      [4.32, 2.45],
      [4.11, 3.24],
      [3.85, 4.35],
      [3.83, 5.294],
      [3.93, 5.42],
      [3.93, 5.56],
      [3.72, 5.56],
      [3.625, 5.383],
      [3.625, 4.35],
      [3.19, 2.45],
    ],
    'y',
    80,
  )
  ring(g, M.rim, 0, 4.52, 0, 3.908, 3.752, 0.123, 'y', 0.016, 80)
  for (const s of [-1, 1]) {
    const panel = group(g, 0, 2.365, s * 3.085)
    panel.rotation.x = s * 0.328
    box(panel, glassFibre, 0, 0, 0, 18.82, 0.324, 3.64, 0.148)
    box(panel, resin, 0, -0.239, s * 1.729, 18.94, 0.352, 0.148, 0.072)
    for (let i = -3; i <= 3; i++) {
      const x = i * 2.995
      box(panel, glassFibre, x, 0.188, 0, 0.123, 0.126, 3.49, 0.042)
      bolt(panel, x, 0.256, s * 1.486, 0.109, 'y')
    }
    box(g, glassFibre, 6.43 * s, 2.426, 0, 5.98, 0.655, 4.88, 0.292)
  }
  for (let j = 0; j < 12; j++) {
    const rib = group(g)
    rib.rotation.y = (TAU * j) / 12
    box(rib, alloy, 2.05, 4.068, 0, 3.18, 0.217, 0.092, 0.021)
    bolt(rib, 3.82, 5.57, 0, 0.077, 'y')
  }
}
function fan(g) {
  const rotor = group(g)
  cylinder(rotor, M.steel, 0, 3.111, 0, 0.241, 2.94)
  lathe(rotor, M.rim, 0, 0, 0, [
    [0, 4.24],
    [1.096, 4.24],
    [1.096, 4.75],
    [0.98, 5.17],
    [0.73, 5.382],
    [0, 5.382],
  ])
  const blade = new Shape()
  blade.moveTo(0.843, -0.453)
  blade.bezierCurveTo(1.47, -0.414, 2.779, -0.12, 3.452, 0.273)
  blade.lineTo(3.432, 0.413)
  blade.bezierCurveTo(2.56, 0.019, 1.556, -0.295, 0.843, -0.288)
  blade.closePath()
  for (let i = 0; i < 16; i++) {
    const a = group(rotor, 0, 4.883, 0)
    a.rotation.y = (TAU * i) / 16
    extrusion(a, resin, blade, 1.046, 0, 0, 0, 0.042).rotation.x = 0.974
    if (i % 2 === 0) bolt(a, 0.599, 0.509, 0, 0.092, 'y')
  }
  ring(rotor, M.polished, 0, 5.361, 0, 0.811, 0.456, 0.07)
  cylinder(rotor, M.deep, 0, 5.463, 0, 0.38, 0.2, 'y', 6)
  bolt(rotor, 0, 5.573, 0, 0.188, 'y')
  bake(rotor)
  return (angle) => {
    rotor.rotation.y = -angle
  }
}
export const rotors = { fan }

const pumpX = (i) => -7.94 + i * 0.586
export function pumps(g) {
  box(g, M.iron, -6.47, 3.025, 0, 4.33, 0.642, 2.63, 0.139)
  box(g, alloy, -6.47, 3.57, 0, 3.84, 0.678, 1.935, 0.119)
  disc(g, M.steel, -8.633, 3.42, 0, 0.687, 0.638, 'x')
  for (const s of [-1, 1]) {
    box(g, M.plate, -6.47, 3.902, 0.591 * s, 3.85, 0.224, 0.544, 0.061)
    for (let i = 0; i < 6; i++) {
      const x = pumpX(i)
      cylinder(g, M.bronze, x, 4.119, s * 0.591, 0.187, 0.364, 'y', 6)
      cylinder(g, M.rim, x, 4.317, s * 0.591, 0.127, 0.172, 'y', 16)
      bolt(g, x, 3.356, s * 1.116, 0.094, 'y')
    }
  }
}
export function rail(g) {
  for (let n = 1; n <= 12; n++) {
    const s = sign(n),
      i = 5 - ((n - 1) % 6),
      x = pumpX(i),
      endX = centerX(n)
    const [, z, y] = dimensions.injector
    const endY = -y - 0.77 * Math.sin(dimensions.injectorTilt)
    const endZ = z + 0.77 * Math.cos(dimensions.injectorTilt)
    const high = 4.64 + i * 0.083
    path(
      g,
      M.gold,
      [
        [x, 4.327, s * 0.591],
        [x, high, s * 1.01],
        [x + 0.3, high, 2.74 * s],
        [Math.min(x + 1.6, endX), high, (4.98 - 0.159 * i) * s],
        [endX - 0.28, 4.019, (endZ - 0.274) * s],
        [endX, endY + 0.33, (endZ - 0.319) * s],
        [endX, endY, endZ * s],
      ],
      0.054,
      36,
      9,
    )
  }
}
function terminal(n, circuit) {
  const angle = ((n - 1) * TAU) / 12
  return [6.97 + 0.909 * Math.cos(angle), 4.63, 1.631 * circuit + 0.909 * Math.sin(angle)]
}
export function distributors(g) {
  for (const s of [-1, 1]) {
    const z = 1.631 * s
    cylinder(g, M.steel, 6.97, 3.116, z, 0.788, 1.11)
    disc(g, M.plate, 6.97, 3.599, z, 1.256, 0.253)
    disc(g, M.gasket, 6.97, 3.929, z, 1.155, 0.519)
    ring(g, M.bronze, 6.97, 3.843, z, 1.175, 1.09, 0.096)
    for (let n = 1; n <= 12; n++) {
      const [x, y, z] = terminal(n, s)
      cylinder(g, M.gasket, x, y - 0.369, z, 0.193, 0.362, 'y', 16)
      cylinder(g, M.rubber, x, y - 0.148, z, 0.166, 0.318, 'y', 16)
    }
    disc(g, M.rubber, 6.97, 4.37, z, 0.217, 0.453)
  }
}
export function coil(g) {
  for (const x of [-0.59, 0.59]) {
    disc(g, M.rubber, x, capZ - 0.063, 0, 0.236, 0.726)
    ring(g, ignition, x, capZ + 0.254, 0, 0.239, 0.197, 0.063)
  }
}
export function harness(g) {
  for (let n = 1; n <= 12; n++) {
    const s = sign(n),
      i = (n - 1) % 6
    for (const circuit of [-1, 1]) {
      const [x, y, z] = terminal(n, circuit)
      const endX = centerX(n) + circuit * 0.59
      const lane = capZ + 0.651 + 0.082 * i
      path(
        g,
        circuit > 0 ? ignition : M.rubber,
        [
          [x, y, z],
          [x, y + 0.38, z + 0.25 * s],
          [8.65 + i * 0.189, 4.65 + i * 0.153, 3.9 * s],
          [9.58 + i * 0.116, 4.026, 7 * s],
          [9.452, 2.69 + circuit * 0.092, lane * s],
          [endX + 0.694, 2.286 + circuit * 0.092, lane * s],
          [endX, 1.683, lane * s],
          [endX, 0.31, (capZ + 0.645) * s],
          [endX, 0, (capZ + 0.265) * s],
        ],
        0.067,
        60,
        8,
      )
    }
  }
}
