import { lettering } from '../core/lettering.js'
import * as T from 'three'
import { M, PI, group, disc, box, bolt, ring, cylinder, extrusion, path } from '../core/metal.js'
import { strut, nylon, lightAlloy, alloy, polymer, hose } from '../core/hardware.js'
import { banks } from './fixed.js'
import { cycle, centerX, journalX, world, sign } from './catalog.js'

const graphite = new T.MeshStandardMaterial({
  color: 0x26272a,
  metalness: 0.27,
  roughness: 0.6,
  bumpMap: M.cast.bumpMap,
  bumpScale: 0.009,
  roughnessMap: M.cast.roughnessMap,
})
const silver = new T.MeshStandardMaterial({ color: 0xf5f6f7, roughness: 0.26, metalness: 0.57 })
const verde = new T.MeshStandardMaterial({ color: 0x098449 })
// Rasterise only the lettering. The plenum, ribs and tricolour are separate solids.
function signature(g) {
  const badge = lettering(
    g,
    'Lamborghini',
    5.81,
    1.203,
    '206px "Brush Script MT", "URW Chancery L", cursive',
  )
  if (badge) badge.rotation.x = -PI / 2
}
function cap(g, points, y, h, bevel, material) {
  const p = new T.Shape(points.map(([x, z]) => new T.Vector2(x, -z)))
  p.closePath()
  const a = extrusion(g, material, p, h, 0, 0, 0, bevel, 3)
  a.rotation.x = -PI / 2
  a.position.set(0, y, 0)
}
export function intake(g) {
  for (const s of [-1, 1]) {
    const b = group(g)
    if (s < 0) b.rotation.y = PI
    const outline = [
      [-7.81, 1.52],
      [-7.14, 0.91],
      [6.82, 0.91],
      [7.81, 1.53],
      [7.81, 2.38],
      [6.6, 3.98],
      [-6.58, 3.98],
      [-7.81, 2.41],
    ]
    cap(b, outline, 9.34, 1.518, 0.19, graphite)
    cap(b, outline, 8.589, 0.184, 0.236, nylon)
    cap(
      b,
      [
        [-7.32, 1.7],
        [-6.624, 1.17],
        [6.08, 1.17],
        [7.37, 1.825],
        [6.236, 2.742],
        [-6.16, 2.742],
      ],
      10.87,
      0.246,
      0.105,
      graphite,
    )
    for (let j = 0; j < 6; j++) {
      const x = (j - 2.5) * 2.258
      cap(
        b,
        [
          [x - 1.026, 2.55],
          [x + 0.99, 2.55],
          [x + 0.84, 3.71],
          [x + 0.432, 4.039],
          [x - 0.576, 4.039],
          [x - 1.026, 3.66],
        ],
        10.642,
        0.436,
        0.116,
        graphite,
      )
    }
    const mark = group(b, 0, 11.242, 1.847)
    signature(mark)
    for (let i = 0; i < 3; i++)
      for (const d of [-1, 1])
        box(
          b,
          silver,
          d * (4.94 - i * 0.175),
          11.256,
          1.48 + i * 0.319,
          3.49 - i * 0.358,
          0.078,
          0.091,
          0.03,
        )
    for (const x of [-4.85, 4.85]) {
      box(b, graphite, x, 9.742, 4.482, 2.252, 1.927, 1.96, 0.307)
      disc(b, graphite, x, 9.741, 5.376, 1.001, 0.462, 'z')
    }
  }
}
export function cover(g) {
  box(g, polymer, 0, 9.432, 0, 15.486, 1.94, 1.802, 0.211)
  for (const z of [-0.54, 0, 0.54]) box(g, graphite, 0, 10.42, z, 14.564, 0.142, 0.112, 0.053)
  for (const x of [-4.63, -1.47, 1.47, 4.63]) {
    disc(g, graphite, x, 10.49, 0, 0.381, 0.235)
    disc(g, M.shadow, x, 10.609, 0, 0.284, 0.012)
    bolt(g, x, 10.614, 0, 0.119, 'y', M.plate)
  }
  const badge = group(g, -7.75, 9.985, 0)
  badge.rotation.y = -PI / 2
  badge.rotation.x = 0
  const p = group(badge)
  p.rotation.x = -0.48
  box(p, M.deep, 0, 0, 0, 1.91, 1.228, 0.12, 0.143)
  box(p, nylon, 0, 0, 0.061, 1.812, 1.117, 0.089, 0.092)
  for (const [i, m] of [verde, silver, M.red].entries())
    box(p, m, (i - 1) * 0.52, -0.088, 0.118, 0.518, 0.067, 0.039, 0.012)
  const sequence = group(p, 0, -0.351, 0.128)
  lettering(sequence, cycle.firingOrder.join(' '), 1.668, 0.201, 'bold italic 147px sans-serif')
  const letters = [
    [-0.703, 0.423, -0.543, 0.038],
    [-0.543, 0.038, -0.16, 0.423],
    [0.023, 0.423, -0.097, 0.038],
    [0.322, 0.423, 0.765, 0.423],
    [0.765, 0.423, 0.717, 0.256],
    [0.717, 0.256, 0.269, 0.211],
    [0.269, 0.211, 0.211, 0.038],
    [0.211, 0.038, 0.677, 0.038],
  ]
  for (const [a, b, c, d] of letters) strut(p, silver, [a, b, 0.131], [c, d, 0.131], 0.079, 0.059)
}
export function throttle(g) {
  for (const s of [-1, 1])
    for (const x of [-4.85, 4.85]) {
      const b = group(g, x, 9.742, s * 5.413)
      if (s < 0) b.rotation.y = PI
      ring(b, lightAlloy, 0, 0, 0.408, 1.012, 0.829, 0.8, 'z')
      ring(b, M.bright, 0, 0, 0.897, 0.936, 0.826, 0.271, 'z')
      ring(b, M.steel, 0, 0, 1.044, 0.965, 0.826, 0.071, 'z')
      disc(b, M.shadow, 0, 0, 0.072, 0.84, 0.05, 'z')
      disc(b, M.bronze, 0, 0, 0.543, 0.821, 0.056, 'z').rotation.x = 0.487
      cylinder(b, M.steel, 0, 0, 0.545, 0.063, 1.81, 'x')
      for (const d of [-1, 1])
        for (const t of [-1, 1]) {
          disc(b, alloy, d * 0.806, t * 0.714, 0.228, 0.199, 0.33, 'z')
          bolt(b, d * 0.806, t * 0.714, 0.412, 0.11)
        }
      disc(b, alloy, 0, -1.06, 0.273, 0.48, 0.965, 'x')
      box(b, nylon, 0.733, -0.656, 0.315, 0.486, 1.831, 0.994, 0.209)
      disc(b, polymer, 0.763, -1.048, 0.334, 0.588, 0.591, 'x')
    }
}
export function runners(g) {
  for (let n = 1; n <= 12; n++) {
    const x = centerX(n),
      s = sign(n)
    const pts = [
      world(n, x, 6.025, -1.87 * s),
      world(n, x, 6.08, -2.44 * s),
      [x, 6.92, 0.914 * s],
      [x, 7.752, 1.227 * s],
      [x, 8.18, 2.144 * s],
      [x, 8.7, 2.37 * s],
    ]
    path(g, graphite, pts, 0.563, 32, 24)
    disc(g, nylon, x, 8.373, 2.327 * s, 0.706, 0.243)
    for (const d of [-1, 1]) bolt(g, x + d * 0.626, 8.414, 2.804 * s, 0.104, 'y')
  }
}
export function rail(g) {
  banks(g, (b, s) => {
    cylinder(b, M.rim, 0, 7.06, -2.17 * s, 0.207, 15.442, 'x')
    for (let j = 1; j <= 6; j++) {
      const x = journalX(j)
      disc(b, M.steel, x, 7.053, -2.17 * s, 0.233, 0.424, 'x')
      box(b, M.cast, x, 6.99, -1.94 * s, 0.282, 0.242, 0.663, 0.048)
    }
    for (const x of [-7.624, 7.624]) disc(b, M.bronze, x, 7.056, -2.165 * s, 0.234, 0.214, 'x', 0.024, 6)
  })
}
export function coil(g) {
  disc(g, nylon, 0, 7.686, 0, 0.209, 1.338)
  box(g, polymer, 0, 8.474, 0, 0.799, 0.511, 0.728, 0.136)
  box(g, nylon, 0, 8.436, 0.477, 0.581, 0.277, 0.436, 0.061)
  box(g, M.red, 0, 8.545, 0.548, 0.349, 0.112, 0.139, 0.032)
  bolt(g, 0.512, 8.256, 0, 0.105, 'y')
}
export function harness(g) {
  banks(g, (b, s) => {
    hose(
      b,
      [
        [-7.922, 7.92, 1.579 * s],
        [-6.99, 8.291, 1.173 * s],
        [5.49, 8.354, 1.173 * s],
        [7.36, 8.182, 1.364 * s],
        [7.938, 7.44, 2 * s],
      ],
      0.112,
      58,
    )
    for (let i = 1; i <= 6; i++) {
      const x = journalX(i)
      path(
        b,
        nylon,
        [
          [x, 8.436, 0.539],
          [x, 8.489, 0.92 * s],
          [x + 0.312, 8.381, 1.173 * s],
        ],
        0.069,
        13,
      )
    }
  })
}
export function lid(g) {
  banks(g, (b, s) => {
    box(b, alloy, 0, 7.326, 0, 16.205, 0.881, 3.947, 0.186)
    for (const d of [-1, 1]) {
      box(b, M.cast, 0, 7.791, d * 1.092, 16.14, 0.771, 1.436, 0.32)
      for (const z of [0.799, 1.014, 1.22]) box(b, lightAlloy, 0, 8.164, d * z, 15.818, 0.086, 0.117, 0.037)
      for (let i = -3; i <= 3; i++) bolt(b, i * 2.569, 7.737, d * 1.853, 0.12, 'y')
    }
    for (let i = 1; i <= 6; i++) {
      const x = journalX(i)
      ring(b, alloy, x, 7.988, 0, 0.492, 0.306, 0.552)
      ring(b, M.steel, x, 8.212, 0, 0.398, 0.333, 0.127)
    }
    disc(b, nylon, 6.542, 8.246, s * 1.14, 0.477, 0.27)
    box(b, M.deep, 6.542, 8.412, s * 1.14, 0.712, 0.1, 0.152, 0.04)
  })
}
