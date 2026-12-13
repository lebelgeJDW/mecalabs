import { M, PI, TAU, group, disc, box, bolt, ring, cylinder, path, extrusion } from '../core/metal.js'
import { alloy, lightAlloy, nylon, polymer } from '../core/hardware.js'
import { lettering } from '../core/lettering.js'
import { Shape } from 'three'
import { journalX, centerX, world, sign } from './catalog.js'
import { banks } from './fixed.js'
import { top, moving } from './dimensions.js'

const portHeight = top + 0.64
const lidHeight = moving.camY + 0.71

export function intake(g) {
  for (const s of [-1, 1]) {
    const b = group(g, 0, 8.85, s * 3.06)
    box(b, alloy, 0, 0, 0, 15.26, 1.52, 1.63, 0.6)
    box(b, lightAlloy, 0, -0.23, 0, 15.38, 0.097, 1.716, 0.047)
    for (const z of [-0.29, 0, 0.29]) box(b, lightAlloy, 0, 0.755, z, 14.18, 0.084, 0.124, 0.041)
    for (let i = 0; i < 6; i++) {
      const x = journalX(i + 1) - 0.58 * s
      box(b, lightAlloy, x, 0.012, 0, 1.32, 1.61, 1.702, 0.51)
      bolt(b, x, 0.442, 0.723 * s, 0.104, 'z')
    }
    for (const end of [-1, 1]) {
      disc(b, alloy, end * 7.419, 0, 0, 0.606, 0.452, 'x')
      ring(b, M.rim, end * 7.655, 0, 0, 0.54, 0.429, 0.082, 'x')
      disc(b, M.plate, end * 7.694, 0, 0, 0.392, 0.082, 'x')
    }
  }
}

export function runners(g) {
  for (let n = 1; n <= 12; n++) {
    const s = sign(n),
      x = centerX(n),
      u = journalX(n) + s * 0.58
    const points = [
      world(n, x, portHeight, -1.92 * s),
      world(n, x, portHeight, -2.36 * s),
      [u, 7.92, 1.21 * s],
      [u, 9.25, 1.32 * s],
      [u, 9.57, 0.62 * s],
      [u, 9.61, -0.9 * s],
      [u, 9.42, -1.85 * s],
      [u, 8.87, -2.77 * s],
    ]
    path(g, lightAlloy, points, 0.512, 46, 24)
    path(g, alloy, points.slice(0, 2), 0.556, 12, 24)
    path(g, M.rim, points.slice(-2), 0.535, 12, 24)
    ring(g, M.steel, u, 8.12, 1.24 * s, 0.545, 0.442, 0.148)
  }
}
export function rail(g) {
  banks(g, (b, s) => {
    const y = top + 1.285,
      z = -2.36 * s
    cylinder(b, M.rim, 0, y, z, 0.178, 14.7, 'x')
    for (let i = 1; i <= 6; i++) {
      const x = journalX(i)
      ring(b, M.bronze, x, y, z, 0.219, 0.157, 0.291, 'x')
      disc(b, M.deep, x, y - 0.017, z, 0.189, 0.317)
    }
    for (const end of [-1, 1]) {
      disc(b, M.bronze, end * 7.37, y, z, 0.203, 0.213, 'x', 0.02, 6)
      cylinder(b, M.steel, end * 7.6, y, z, 0.116, 0.294, 'x')
    }
  })
}

// The three tapered spokes are solids, so the emblem remains visible edge-on.
function emblem(parent, x, y) {
  const g = group(parent, x, y, 0)
  g.rotation.x = -PI / 2
  ring(g, M.polished, 0, 0, 0, 1.117, 1.016, 0.113, 'z')
  for (let i = 0; i < 3; i++) {
    const b = group(g)
    b.rotation.z = (i * TAU) / 3 - PI / 2
    const arm = new Shape()
    arm.moveTo(-0.141, -0.081)
    arm.lineTo(0, 1.058)
    arm.lineTo(0.141, -0.081)
    arm.closePath()
    extrusion(b, M.bright, arm, 0.101, 0, 0, -0.037, 0.014)
  }
}
export function cover(g) {
  const b = group(g, 0, 10.23, 0)
  b.rotation.y = PI
  box(b, polymer, 0, 0, 0, 15.61, 0.54, 3.55, 0.26)
  box(b, nylon, 0, 0.237, 0, 15.17, 0.13, 3.24, 0.062)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++)
      box(b, M.iron, -0.12, 0.326, (1.13 + 0.151 * i) * s, 14.52, 0.07, 0.073, 0.03)
    for (const x of [-7.14, 7.14]) bolt(b, x, 0.334, 0.846 * s, 0.101, 'y')
  }
  emblem(b, 5.62, 0.396)
  const badge = group(b, -5.12, 0.319, 0)
  badge.rotation.x = -PI / 2
  lettering(badge, 'V12', 2.93, 1.24, 'bold 206px Arial, sans-serif')
  for (const s of [-1, 1]) box(b, M.plate, 0.279, 0.31, s * 0.93, 6.826, 0.066, 0.069, 0.029)
  const logo = group(b, 0.279, 0.321, 0)
  logo.rotation.x = -PI / 2
  lettering(logo, 'Mercedes-Benz', 6.82, 1.35, '159px Georgia, serif')
}

export function throttle(g) {
  for (const s of [-1, 1]) {
    const p = group(g, -5.58, 8.71, 4.217 * s)
    disc(p, alloy, 0, 0, 0, 0.947, 1.528, 'z')
    box(p, M.cast, 0, 0, 0, 1.89, 1.88, 0.66, 0.18)
    disc(p, M.plate, 1.12, -0.193, 0, 0.545, 0.96, 'x')
    for (const x of [-0.759, 0.759]) for (const y of [-0.759, 0.759]) bolt(p, x, y, 0.378 * s, 0.102, 'z')
    ring(p, M.rim, 0, 0, 0.649 * s, 0.975, 0.786, 0.192, 'z')
  }
}

export function airDuct(g) {
  for (const s of [-1, 1]) {
    path(
      g,
      M.rubber,
      [
        [-5.58, 8.71, 4.86 * s],
        [-5.58, 8.71, 5.88 * s],
        [-5.16, 8.58, 6.59 * s],
        [-4.52, 8.39, 6.76 * s],
        [-2.72, 8.39, 6.76 * s],
      ],
      0.829,
      30,
      30,
    )
    const b = group(g, -1.8, 8.39, 6.76 * s)
    for (let i = 0; i < 8; i++) ring(b, nylon, -2.381 + i * 0.159, 0, 0, 0.893, 0.71, 0.112, 'x', 0.044, 30)
    ring(b, alloy, 0, 0, 0, 0.967, 0.752, 2.52, 'x')
    for (const x of [-1.23, 1.23]) ring(b, M.rim, x, 0, 0, 1.027, 0.824, 0.161, 'x')
    box(b, polymer, 0, 0.997, 0, 1.713, 0.568, 1.19, 0.105)
    box(b, M.enamel, 0, 1.296, 0, 1.448, 0.102, 0.953, 0.046)
    for (const x of [-0.628, 0.628]) for (const z of [-0.39, 0.39]) bolt(b, x, 1.365, z, 0.062, 'y')
    ring(b, M.rubber, 1.974, 0, 0, 0.898, 0.758, 1.477, 'x')
    for (let i = 0; i < 6; i++) ring(b, nylon, 1.579 + 0.18 * i, 0, 0, 0.958, 0.802, 0.121, 'x', 0.039, 30)
    ring(b, M.steel, 2.73, 0, 0, 0.971, 0.746, 0.116, 'x')
    for (let j = -4; j <= 4; j++)
      for (const r of [0, PI / 2]) {
        const grille = group(b, 1.09, 0, 0)
        grille.rotation.x = r
        cylinder(grille, M.iron, 0, 0, j * 0.16, 0.021, 2 * Math.sqrt(0.576 - (j * 0.16) ** 2), 'y', 8)
      }
  }
}
export function lid(g) {
  banks(g, (b, s) => {
    const y = lidHeight
    box(b, M.iron, 0, y - 1.159, 0, 16.42, 0.163, 3.92, 0.067)
    box(b, M.enamel, 0, y - 0.603, 0, 16.19, 1.207, 3.792, 0.382)
    box(b, nylon, 0, y - 0.02, 0, 15.844, 0.158, 0.94, 0.074)
    for (const side of [-1, 1]) {
      for (let i = 0; i < 4; i++)
        box(b, M.iron, 0, y, side * (0.667 + 0.226 * i), 15.285, 0.113, 0.088, 0.042)
      for (let j = -3; j <= 3; j++) {
        const x = 2.536 * j
        disc(b, M.plate, x, y - 0.076, side * 1.562, 0.218, 0.146)
        bolt(b, x, y + 0.014, side * 1.562, 0.128, 'y')
      }
    }
    if (s === 1) {
      disc(b, M.enamel, 5.434, y + 0.135, 1.046, 0.667, 0.363)
      disc(b, nylon, 5.434, y + 0.382, 1.046, 0.625, 0.268, 'y', 0.043, 12)
      box(b, M.deep, 5.434, y + 0.57, 1.046, 1.115, 0.152, 0.257, 0.06)
    }
  })
}

export function coil(g) {
  disc(g, M.rubber, 0, lidHeight - 0.174, 0, 0.248, 0.938)
  disc(g, M.deep, 0, lidHeight + 0.152, 0, 0.329, 0.193)
  disc(g, nylon, 0, lidHeight + 0.304, 0, 0.183, 0.224)
}
export function distributor(g) {
  banks(g, (b, s) => {
    const x = 10.379 - s * 0.294,
      y = moving.camY,
      z = s * moving.camZ
    disc(b, M.iron, x - 0.32, y, z, 1.231, 0.355, 'x')
    disc(b, polymer, x, y, z, 1.203, 0.524, 'x', 0.158)
    ring(b, nylon, x + 0.19, y, z, 1.189, 1.055, 0.238, 'x')
    for (let j = 0; j < 6; j++) {
      const a = (TAU * j) / 6
      const u = y + 0.796 * Math.cos(a),
        v = z + 0.796 * Math.sin(a)
      disc(b, M.rubber, x + 0.402, u, v, 0.225, 0.447, 'x')
      ring(b, M.iron, x + 0.616, u, v, 0.203, 0.123, 0.105, 'x')
    }
    disc(b, nylon, x + 0.428, y, z, 0.286, 0.606, 'x')
    disc(b, M.bronze, x + 0.752, y, z, 0.154, 0.122, 'x')
  })
}
export function harness(g) {
  banks(g, (b, s) => {
    for (let j = 0; j < 6; j++) {
      const a = (TAU * j) / 6,
        y = moving.camY,
        z = s * moving.camZ
      const u = y + 0.796 * Math.cos(a),
        v = z + 0.796 * Math.sin(a)
      const lane = s * (j - 2.5) * 0.146,
        h = lidHeight + 0.39
      path(
        b,
        M.rubber,
        [
          [10.969 - s * 0.294, u, v],
          [11.367 - s * 0.294, u, v],
          [11.514 - s * 0.294, h + 0.125 + j * 0.132, v],
          [10.97, h + 0.43 + j * 0.09, lane],
          [9.264, h + 0.116, lane],
          [8, h, lane],
          [journalX(j + 1) + 0.484, h, lane],
          [journalX(j + 1), h - 0.058, 0],
        ],
        0.07,
        56,
        10,
      )
    }
    for (const x of [7.651, 5.277, 2.625, 0, -2.625, -5.277])
      box(b, M.enamel, x, lidHeight + 0.342, 0, 0.209, 0.314, 1.094, 0.081)
  })
}
