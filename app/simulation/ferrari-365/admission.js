import { Shape, Path } from 'three'
import { M, PI, TAU, group, disc, box, ring, bolt, path, extrusion } from '../core/metal.js'
import { lightAlloy, alloy } from '../core/hardware.js'
import { lettering } from '../core/lettering.js'
import { world, sign, centerX, journalX, top } from './catalog.js'
import { moving } from './dimensions.js'
import { banks, bores, webs, half } from './fixed.js'

export { carburetors, throttle, rail, coils, distributor } from '../ferrari-250/admission.js'

const sides = [-1, 1]
const spacing = 1.148
const wrinkle = M.enamel.clone()
wrinkle.color.set(0x171719)
wrinkle.roughness = 0.66
wrinkle.bumpMap = M.cast.bumpMap
wrinkle.bumpScale = 0.023
const wire = M.rubber.clone()
wire.color.set(0xb72316)
const paper = M.ceramic.clone()
paper.color.set(0xd6ac6c)
paper.roughness = 0.85

// Rounded pressed-steel shell surrounding a removable pair of pleated elements.
function profile(w, d, r) {
  const shape = new Shape()
  shape.moveTo(-w + r, -d)
  shape.lineTo(w - r, -d)
  shape.quadraticCurveTo(w, -d, w, -d + r)
  shape.lineTo(w, d - r)
  shape.quadraticCurveTo(w, d, w - r, d)
  shape.lineTo(-w + r, d)
  shape.quadraticCurveTo(-w, d, -w, d - r)
  shape.lineTo(-w, -d + r)
  shape.quadraticCurveTo(-w, -d, -w + r, -d)
  return shape
}
function plate(g, material, shape, y, depth, bevel) {
  const p = group(g, 0, y, 0)
  p.rotation.x = -PI / 2
  extrusion(p, material, shape, depth, 0, 0, 0, bevel)
}
export function intake(g) {
  const tray = profile(8.13, 3.16, 1.14)
  for (const x of bores)
    for (const d of sides) {
      const hole = new Path()
      hole.absarc(x, d * spacing, 0.598, 0, TAU, true)
      tray.holes.push(hole)
      ring(g, M.rim, x, 9.78, d * spacing, 0.683, 0.59, 0.37)
    }
  plate(g, wrinkle, tray, 9.68, 0.14, 0.06)
  const walls = profile(8.09, 3.08, 1.12)
  walls.holes.push(profile(7.96, 2.95, 1.04))
  plate(g, wrinkle, walls, 10.38, 1.33, 0.037)
  plate(g, M.rubber, profile(8.17, 3.16, 1.18), 11.04, 0.085, 0.027)
  plate(g, wrinkle, profile(8.1, 3.09, 1.11), 11.195, 0.14, 0.116)
  for (const d of sides) {
    const z = d * 1.577
    ring(g, wrinkle, 9.15, 10.39, z, 0.721, 0.642, 2.367, 'x')
    ring(g, M.rim, 10.342, 10.39, z, 0.735, 0.619, 0.103, 'x')
    disc(g, M.deep, 8.15, 10.39, z, 0.641, 0.046, 'x')
    for (const x of [-6.72, -2.36, 2.36, 6.72]) {
      ring(g, M.plate, x, 11.419, 2.375 * d, 0.205, 0.1, 0.074)
      bolt(g, x, 11.475, 2.375 * d, 0.128, 'y', M.bright)
      box(g, M.plate, x, 10.958, 3.17 * d, 0.235, 0.478, 0.119, 0.039)
      box(g, M.rim, x, 10.94, 3.217 * d, 0.13, 0.354, 0.089, 0.033)
    }
    for (const z of [0.98, 1.255, 1.53]) box(g, wrinkle, 0, 11.396, d * z, 14.48, 0.089, 0.104, 0.042)
  }
  const word = lettering(g, 'Ferrari', 6.44, 1.654, 'italic bold 189px Georgia, serif')
  if (word) {
    word.position.y = 11.4
    word.rotation.x = -PI / 2
    word.rotateZ(PI)
  }
}
export function filters(g) {
  for (const d of sides) {
    const z = 2.466 * d
    for (const y of [9.854, 10.911]) box(g, M.rubber, 0, y, z, 14.887, 0.144, 0.656, 0.071)
    for (let i = -48; i <= 48; i++) {
      const strip = box(g, paper, i * 0.152, 10.387, z, 0.055, 0.991, 0.577)
      strip.rotation.y = (i % 2 ? 1 : -1) * 0.244
    }
    for (const y of [10.163, 10.574]) box(g, M.rim, 0, y, d * 2.761, 14.713, 0.043, 0.03)
  }
}
export function runners(g) {
  for (let n = 1; n <= 12; n++) {
    const x = centerX(n),
      t = journalX(n),
      s = sign(n)
    const points = [
      world(n, x, top + 0.79, -s * 2.021),
      world(n, x, top + 0.847, -s * 2.222),
      [t, 7.563, 1.189 * s],
      [t, 7.867, spacing * s],
      [t, 8.206, spacing * s],
    ]
    path(g, lightAlloy, points, 0.571, 27, 22)
    ring(g, M.plate, t, 7.97, spacing * s, 0.641, 0.498, 0.137)
    box(g, alloy, t, 8.112, spacing * s, 1.67, 0.168, 1.534, 0.082)
    for (const k of sides) bolt(g, t + k * 0.713, 8.224, spacing * s, 0.095, 'y', M.steel)
  }
}
export function lid(g) {
  banks(g, (b) => {
    const cap = group(b, 0, top + 1.592)
    box(cap, wrinkle, 0, 0.076, 0, 2 * half + 0.19, 0.229, 4.081, 0.092)
    for (const d of sides) {
      const z = d * moving.camZ
      box(cap, wrinkle, 0, 0.626, z, 2 * half + 0.038, 1.187, 1.585, 0.388)
      for (const delta of [-0.268, 0, 0.268]) {
        box(cap, wrinkle, 0, 1.199, z + delta, 2 * half - 0.751, 0.169, 0.131, 0.056)
        box(cap, M.rim, 0, 1.282, z + delta, 2 * half - 0.812, 0.041, 0.088, 0.012)
      }
      for (const x of webs) bolt(cap, 0.969 * x, 0.242, 1.931 * d, 0.111, 'y')
    }
    for (const x of bores) ring(cap, M.plate, x, 0.422, 0, 0.373, 0.261, 0.551)
  })
}
export function coil(g) {
  disc(g, M.rubber, 0, top + 2.818, 0, 0.248, 1.203)
  disc(g, wire, 0, top + 3.343, 0, 0.187, 0.237)
  for (const y of [2.77, 2.906, 3.053]) ring(g, M.dark, 0, top + y, 0, 0.279, 0.228, 0.073)
}
export function harness(g) {
  for (let n = 1; n <= 12; n++) {
    const s = sign(n),
      i = (n - 1) % 6,
      x = centerX(n)
    const cable = (x) => world(n, x, top + 3.031 + 0.146 * Math.floor(i / 3), (0.117 + 0.143 * (i % 3)) * s)
    const a = (TAU * i) / 6
    const u = -9.483 + 0.553 * Math.cos(a)
    const w = s * (4.023 + 0.553 * Math.sin(a))
    path(
      g,
      wire,
      [
        [u, 7.573, w],
        [u, 8.164, w],
        [-8.52, 8.37, 4.37 * s],
        cable(-7.97),
        cable((x - 8.227) / 2),
        cable(x - 0.52),
        world(n, x, top + 3.692, s * 0.052),
        world(n, x, top + 3.352, 0),
      ],
      0.061,
      44,
      10,
    )
  }
  banks(g, (b, s) => {
    for (const x of webs.slice(1, -1)) box(b, wrinkle, x, top + 3.11, s * 0.244, 0.184, 0.361, 0.609, 0.053)
  })
}
