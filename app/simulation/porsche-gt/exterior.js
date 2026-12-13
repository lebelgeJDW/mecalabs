import { CatmullRomCurve3, Vector3 } from 'three'
import { M, PI, TAU, group, disc, box, bolt, ring, cylinder, path } from '../core/metal.js'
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
  accessory as pulley,
  belt as driveBelt,
} from '../core/hardware.js'
import { endPlate } from '../core/casting.js'
import { exhaustPoints, branch } from './routing.js'
import { moving, dimensions } from './dimensions.js'
import { bankAngle, bankSize } from './catalog.js'
export { intake, cover, runners, rail, coil, throttle, harness, lid } from './admission.js'

const drive = {
  station: dimensions.pulleyX,
  acStation: dimensions.pulleyX + 0.53,
  acMount: 1.26,
  pumpMount: 1.13,
  depth: 1.72,
  hydraulics: [
    [0, 1.68, 0],
    [-0.58, 1.81, -0.23],
    [-1.95, 1.68, -0.79],
    [-2.43, 0.94, -0.86],
  ],
}
export const wheels = {
  pulley: [0, 0, 1.25],
  water: [3.32, 0.12, 1.176],
  alternator: [5.28, 3.27, 0.696],
  tension: [1.77, 3.94, 0.865],
  ac: [-4.32, 0, 1.15],
  power: [-5.45, 3.35, 0.925],
  acTension: [-1.77, 3.94, 0.865],
}
export function accessory(g, id) {
  const spec = id === 'power' ? { ...drive, station: drive.acStation } : drive
  const rotor = pulley(g, id, wheels, spec)
  if (id === 'water') disc(g, alloy, 7.54, 0.12, 3.32, 0.78, 1.22, 'x')
  return rotor
}
export const belt = (g) => driveBelt(g, wheels, ['pulley', 'water', 'alternator', 'tension'], drive.station)
export const acBelt = (g) => driveBelt(g, wheels, ['pulley', 'acTension', 'power', 'ac'], drive.acStation)

export function timingCover(g) {
  for (const n of [1, bankSize + 1]) {
    const b = group(g)
    b.rotation.x = bankAngle(n)
    endPlate(
      b,
      alloy,
      [
        [-1, -0.45],
        [1, -0.45],
        [1.32, 4.92],
        [2.04, 6.44],
        [2.04, 7.76],
        [1.5, 8.35],
        [-1.5, 8.35],
        [-2.04, 7.76],
        [-2.04, 6.44],
        [-1.32, 4.92],
      ],
      7.77,
      1.44,
      [],
      0.066,
    )
    for (const s of [-1, 1]) {
      const z = s * moving.camZ,
        y = moving.camY
      disc(b, lightAlloy, 8.47, y, z, 0.898, 0.246, 'x')
      ring(b, M.rim, 8.6, y, z, 0.746, 0.553, 0.063, 'x')
      disc(b, nylon, 8.61, y, z, 0.476, 0.207, 'x')
      for (let j = 0; j < 6; j++) {
        const a = (j * TAU) / 6
        bolt(b, 8.598, y + 0.803 * Math.cos(a), z + 0.803 * Math.sin(a), 0.077, 'x')
      }
      strut(b, lightAlloy, [8.49, 1.33, 0.917 * s], [8.49, 5.94, 1.49 * s], 0.158, 0.209)
      for (let j = 2; j <= 5; j++) bolt(b, 8.536, j, s * (0.62 + 0.112 * j), 0.122, 'x')
    }
    for (let j = 2; j <= 5; j++) box(b, M.cast, 8.51, j + 0.36, 0, 0.152, 0.148, j * 0.23 + 1.08, 0.041)
  }
  disc(g, alloy, 7.82, 0, 0, 1.63, 1.373, 'x')
  ring(g, M.rim, 8.55, 0, 0, 1.537, 1.285, 0.171, 'x')
}
export function oilPump(g) {
  box(g, alloy, -0.8, -1.03, 2.95, 7.35, 1.39, 1.04, 0.2)
  for (let i = 0; i < 6; i++) {
    const x = 2.19 - 1.2 * i
    disc(g, lightAlloy, x, -1.03, 3.54, 0.532, 0.421, 'z')
    disc(g, M.plate, x, -1.03, 3.76, 0.381, 0.071, 'z')
    bolt(g, x, -1.03, 3.81, 0.15)
  }
  hose(
    g,
    [
      [2.87, -1.05, 3.16],
      [3.68, -1.43, 3.41],
      [1.69, -1.84, 3.49],
      [-4.8, -1.78, 3.38],
      [-6.57, -1.06, 2.77],
    ],
    0.174,
  )
}
export function oilFilter(g) {
  const b = group(g, 1.5, -0.4, -3.18)
  disc(b, alloy, 0, 0, 0, 0.86, 0.93, 'z')
  disc(b, nylon, 0, 0, -0.9, 0.68, 1.086, 'z', 0.093)
  disc(b, M.plate, 0, 0, -1.47, 0.331, 0.146, 'z', 0.03, 6)
  for (let i = 0; i < 14; i++) {
    const p = group(b)
    p.rotation.z = (i * PI) / 7
    box(p, polymer, 0, 0.676, -0.9, 0.081, 0.061, 0.799, 0.022)
  }
}
export function coolant(g) {
  hose(
    g,
    [
      [7.48, 0.12, 3.32],
      [6.68, 0.48, 4.08],
      [4.2, 0.72, 4.31],
      [-4.25, 0.72, 4.31],
      [-6.57, 1.19, 4.36],
      [-7.74, 2.15, 4.6],
    ],
    0.251,
  )
  for (const x of [-4.16, -2.61, 2.56, 4.2]) ring(g, M.rim, x, 0.72, 4.31, 0.279, 0.22, 0.141, 'x')
}
function manifold(g, b) {
  for (let i = 1; i <= bankSize; i++) {
    const pts = exhaustPoints(i + b * bankSize)
    path(g, i % 2 ? nickel : heated, pts, 0.335, 52, 18)
    const curve = new CatmullRomCurve3(pts.map((p) => new Vector3(...p)))
    for (const t of [0.09, 0.62, 0.93]) {
      const a = oriented(g, curve.getPoint(t).toArray(), curve.getTangent(t).toArray())
      ring(a, nickel, 0, 0, 0, 0.363, 0.31, 0.064, 'z', 0.009, 24)
    }
  }
}
function catalyst(g, s) {
  const b = group(g, -8.32, 3.05, 7.5 * s)
  cylinder(b, heated, 1.1, 0, 0, 0.809, 0.84, 'x', 40, 0.912)
  disc(b, lightAlloy, 0, 0, 0, 0.912, 1.714, 'x', 0.14)
  for (const x of [-0.69, 0.69]) ring(b, M.steel, x, 0, 0, 0.95, 0.874, 0.123, 'x')
  for (let i = -4; i <= 4; i++) ring(b, nickel, i * 0.132, 0, 0, 0.942, 0.889, 0.039, 'x', 0.007, 28)
  cylinder(b, nickel, -1.04, 0, 0, 0.869, 0.83, 'x', 40, 0.546)
}
function sensors(g, s) {
  for (const [x, r] of [
    [-7.22, 0.78],
    [-9.68, 0.5],
  ]) {
    const p = oriented(g, [x, 3.05, 7.5 * s], [0.12, 0.748, s])
    disc(p, nickel, 0, 0, r, 0.221, 0.33, 'z')
    disc(p, M.bronze, 0, 0, r + 0.196, 0.166, 0.192, 'z', 0.03, 6)
    disc(p, M.steel, 0, 0, r + 0.48, 0.104, 0.43, 'z')
    path(
      p,
      nylon,
      [
        [0, 0, r + 0.67],
        [0, 0, r + 0.82],
        [0.3, 0.32, r + 0.99],
        [1.52, 0.54, r + 0.8],
        [2.11, 0.56, r + 0.27],
      ],
      0.048,
    )
  }
}
function outlet(g, b) {
  const route = branch(b),
    s = b ? -1 : 1
  path(g, nickel, [route.mid, ...route.main], 0.54, 34, 32)
  for (const x of [-10.35, -10.51, -10.78]) ring(g, M.steel, x, 3.32, 7.15 * s, 0.591, 0.51, 0.089, 'x')
  ring(g, M.rim, -11.03, 3.32, 7.15 * s, 0.561, 0.48, 0.655, 'x')
  ring(g, heated, -11.32, 3.32, 7.15 * s, 0.626, 0.482, 0.183, 'x')
  disc(g, M.shadow, -10.9, 3.32, 7.15 * s, 0.497, 0.053, 'x')
}
export const exhaust = (g) => manifold(g, 0),
  exhaustB = (g) => manifold(g, 1)
export const cat = (g) => catalyst(g, 1),
  catB = (g) => catalyst(g, -1)
export const sensor = (g) => sensors(g, 1),
  sensorB = (g) => sensors(g, -1)
export const pipe = (g) => outlet(g, 0),
  pipeB = (g) => outlet(g, 1)
