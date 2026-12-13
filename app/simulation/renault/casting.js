import * as T from 'three'
import { M, disc, ring, cylinder, box } from '../core/metal.js'
import {
  flange,
  flank,
  cylinders,
  face,
  port,
  fin,
  boss,
  skirt,
  saddles,
  rail,
  sidePad,
} from '../core/casting.js'
import { cycle } from './catalog.js'
import { headOffset } from './dimensions.js'

const { bores, webs, half, section, shell } = cylinders(4, cycle.pitch, 1.249)
const top = 5.237 + headOffset
const iron = new T.MeshStandardMaterial({
  color: 0x514b47,
  metalness: 0.63,
  roughness: 0.72,
  bumpMap: M.cast.bumpMap,
  bumpScale: 0.043,
})
// Cast-iron F4R family. The straight deck overhangs the pinched centre of
// the block. The core plugs sit between the cylinder axes.
export function barrel(parent, side) {
  const g = flank(parent, side)
  shell(g, iron, [
    [1.868, 2.096, 2.023, 0.087, 0.363],
    [2.114, 1.898, 1.779, 0.082, 0.256],
    [3.23, 1.621, 1.435, 0.088, 0.128],
    [3.62, 1.62, 1.448, 0.1, 0.132],
    [4.29, 1.88, 1.797, 0.066, 0.235],
    [5.66, 1.888, 1.812, 0.055, 0.276],
    [top - 0.21, 1.95, 1.868, 0.044, 0.4],
  ])
  const holes = webs.map((x) => port(x, 1.39, 0.151))
  for (const x of bores) {
    holes.push(port(x + 0.432, 1.426, 0.078, 0.37, -0.31))
    holes.push(port(x - 0.528, 1.407, 0.077, 0.456, 0.34))
  }
  holes.push(port(-5.189, 0.593, 0.171, 0.457, Math.PI / 2), port(5.176, 0.731, 0.167, 0.355, Math.PI / 2))
  face(g, M.plate, section(1.995, 1.952, 0.032, 0.445), top - 0.094, 0.187, [], 0.022)
  face(g, M.rim, section(2.013, 1.998, 0.029, 0.462), top, 0.132, holes)
  fin(g, iron, [-5.296, 3.349, 1.868], [5.278, 3.349, 1.868], 0.156, 0.521)
  for (const x of [-4.629, -3.39, -1.53, 0.81, 2.02, 4.14]) {
    box(g, iron, x, 5.855, 1.861, 0.208, 0.635, 0.21, 0.062)
  }
  if (side === 1) {
    for (const [i, x] of webs.slice(1, 4).entries()) {
      const r = 0.532
      cylinder(g, iron, x, 4.898, 1.956, r + 0.113, 0.482, 'z', 36, r + 0.164)
      ring(g, M.iron, x, 4.898, 2.229, r + 0.121, r, 0.2, 'z')
      ring(g, M.bronze, x, 4.898, 2.236, r - 0.011, r - 0.089, 0.068, 'z')
      disc(g, M.steel, x, 4.898, 2.19, r - 0.071, 0.062, 'z')
      const dx = i === 1 ? 0 : Math.sign(x) * 0.723
      fin(g, iron, [x + dx, 4.955, 2.216], [x - dx * 0.365, 3.352, 1.987], 0.179, 0.576)
    }
    cylinder(g, iron, 0, 4.868, 1.922, 0.212, 9.805, 'x', 22)
    for (const [x, y] of [
      [-1.11, 4.21],
      [1.22, 4.489],
      [4.73, 3.784],
      [4.12, 2.866],
    ]) {
      boss(g, iron, x, y, 2.247, 0.233, 0.761)
    }
  } else {
    const deck = [
      [-5.15, 5.289],
      [-4.23, 5.568],
      [-3.538, 4.359],
      [-3.963, 3.701],
      [-4.942, 3.678],
    ]
    sidePad(g, iron, deck, 2.014, 0.614, [port(-4.451, 4.619, 0.486)])
    for (const x of [-2.276, 0.335, 3.267]) {
      boss(g, iron, x, 4.59, 2.074, 0.34, 0.534, 0.67)
      fin(g, iron, [x, 4.453, 2.027], [x - 0.58, 3.322, 1.835], 0.178, 0.463)
    }
    for (const x of [-2.356, 1.126, 4.279]) boss(g, iron, x, 2.625, 2.23, 0.231, 0.75)
  }
  for (const s of [-1, 1]) {
    const x = s * 5.037
    fin(g, iron, [x, 5.386, 2.034], [x * 0.808, 2.061, 2.084], 0.19, 0.649)
    fin(g, iron, [x * 0.658, 4.845, 2.075], [x, 4.845, 2.075], 0.232, 0.373)
  }
}
export function casing(parent, side) {
  const g = flank(parent, side)
  skirt(g, iron, half, [
    [-1.85, 2.075, 1.738, 0.362],
    [-1.442, 1.973, 1.704, 0.314],
    [-0.214, 1.864, 1.659, 0.293],
    [0.42, 1.931, 1.698, 0.281],
    [1.87, 2.127, 1.804, 0.367],
  ])
  saddles(g, iron, webs, { top: 1.923, base: -1.786, span: 1.914, cap: 0.917, thick: 0.388 })
  rail(g, M.iron, half + 0.426, -1.944, 2.2, [...webs, ...bores])
  const end = side * 5.19
  fin(g, iron, [-end, 0.42, 2.255], [end, 1.352, 2.347], 0.17, 0.588)
  fin(g, iron, [-end, -1.29, 2.143], [end, -1.062, 2.272], 0.136, 0.465)
  for (const [i, x] of webs.entries()) {
    const dx = (2 - i) * 0.179
    fin(g, iron, [x, -1.763, 2.253], [x + dx, 1.76, 2.315], 0.171, 0.526)
    if (i < 4) boss(g, iron, x + 0.207, 0.833 + x * 0.084 * side, 2.541, 0.236, 0.74)
  }
  for (const [x, y] of [
    [-3.68, -0.871],
    [0.378, -0.144],
    [3.524, -0.572],
    [4.81, -1.036],
  ]) {
    boss(g, iron, x * side, y, 2.45, 0.235, 0.71)
    fin(g, iron, [x * side, y, 2.339], [x * side - 0.375, -1.73, 2.218], 0.144, 0.447)
  }
  if (side === 1) {
    disc(g, M.bronze, -2.16, -0.402, 2.044, 0.362, 0.341, 'z')
    cylinder(g, M.steel, -2.16, -0.402, 2.245, 0.164, 0.147, 'z', 6)
  }
}

export const rearPlate = (g) =>
  flange(
    g,
    iron,
    -5.772,
    0.934,
    [
      [-4.698, 0.897],
      [-4.646, 1.834],
      [-4.23, 2.324],
      [-3.316, 2.422],
      [-2.916, 3.027],
      [0.312, 3.017],
      [2.541, 2.728],
      [3.891, 1.713],
      [3.984, 0.194],
      [3.627, -1.381],
      [2.279, -1.943],
      [-2.859, -1.919],
      [-3.713, -0.89],
    ],
    [-3.86, 1.319, 0.67],
    [
      [-4.231, 0.627],
      [-2.657, 2.806],
      [0.293, 2.93],
      [2.376, 2.507],
      [3.675, 1.631],
      [3.53, -1.247],
      [-2.742, -1.805],
    ],
  )
