import * as T from 'three'
import { M, PI, group, disc, box, bolt, ring, cylinder, extrusion, path } from '../core/metal.js'
import {
  strut,
  accessory as hardware,
  belt as beltDrive,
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
export {
  intake,
  cover,
  runners,
  rail,
  coil,
  throttle,
  harness,
  lid,
  distributor,
  airDuct,
} from './admission.js'
export const wheels = {
  pulley: [0, 0, 1.255],
  alternator: [4.67, 1.36, 0.773],
  water: [0, 3.43, 1.12],
  tension: [-3.44, 1.66, 0.735],
}
const drive = { station: 10.21, depth: 1.665, fan: true }
export const belt = (g) => beltDrive(g, wheels, Object.keys(wheels), drive.station)
export function accessory(g, id) {
  if (id === 'water') {
    disc(g, alloy, 9.264, 3.43, 0, 1.295, 1.102, 'x')
    for (let i = 0; i < 8; i++)
      bolt(g, 9.821, 3.43 + 1.201 * Math.cos((i * PI) / 4), 1.201 * Math.sin((i * PI) / 4), 0.105, 'x')
  }
  if (id === 'alternator') strut(g, alloy, [8.73, 1.54, 2.09], [8.73, 1.63, 3.96], 1.186, 0.456)
  return hardware(g, id, wheels, drive)
}
export function timingCover(g) {
  for (const n of [1, 7]) {
    const b = group(g)
    b.rotation.x = bankAngle(n)
    const profile = new T.Shape()
    profile.moveTo(-1.26, -0.648)
    profile.lineTo(-2.342, 7.891)
    profile.quadraticCurveTo(-2.307, 9.137, -1.03, 9.157)
    profile.lineTo(1.03, 9.157)
    profile.quadraticCurveTo(2.307, 9.137, 2.342, 7.891)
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
  box(g, alloy, 8.997, 4.975, 0, 1.244, 4.994, 5.339, 0.416)
  box(g, lightAlloy, 9.58, 7.041, 0, 0.218, 0.471, 4.891, 0.094)
  for (const z of [-1.77, -0.86, 0, 0.86, 1.77]) bolt(g, 9.71, 7.05, z, 0.153, 'x')
  disc(g, alloy, 9.102, 0, 0, 1.79, 1.324, 'x')
  ring(g, M.rim, 9.728, 0, 0, 1.583, 1.272, 0.183, 'x')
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
      [9.47, 3.42, -1.014],
      [9.47, 2.33, -3.482],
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
      [9.675, 3.42, 1.134],
      [9.354, 2.98, 1.53],
      [10.088, 2.312, 2.186],
      [9.953, 2.251, 3.749],
      [8.152, 2.389, 4.123],
      [7.667, 3.11, 4.213],
    ],
    0.167,
  )
}
function manifold(g, b) {
  const route = branch(b)
  for (let i = 1; i <= 6; i++) {
    const n = i + b * 6
    const points = exhaustPoints(n)
    path(g, heated, points, 0.372, 28, 18)
    path(g, M.cast, points.slice(0, 2), 0.443, 10, 20)
    if (i === 2 || i === 5) {
      const shared = [points.at(-1), ...route.inlet(n), route.junction]
      path(g, nickel, shared, 0.428, 28, 22)
      const curve = new T.CatmullRomCurve3(shared.map((p) => new T.Vector3(...p)))
      for (const t of [0.12, 0.35, 0.85]) {
        const hub = oriented(g, curve.getPoint(t).toArray(), curve.getTangent(t).toArray())
        ring(hub, M.rim, 0, 0, 0, 0.504, 0.384, 0.111, 'z')
      }
    }
  }
}

function catalysts(g, b) {
  const s = b ? -1 : 1,
    z = 5.92 * s
  const { junction, mid, main } = branch(b)
  path(g, nickel, [junction, mid, main[0]], 0.523, 18, 24)
  cylinder(g, heated, -6.985, -0.21, z, 0.548, 0.964, 'x', 40, 0.821)
  disc(g, M.rim, -8.179, -0.21, z, 0.83, 1.92, 'x', 0.114)
  for (const x of [-7.376, -8.998]) ring(g, M.plate, x, -0.21, z, 0.876, 0.737, 0.116, 'x')
  for (let i = 0; i < 11; i++)
    ring(g, nickel, -7.56 - i * 0.128, -0.21, z, 0.849, 0.783, 0.056, 'x', 0.009, 28)
  cylinder(g, heated, -9.261, -0.21, z, 0.82, 0.746, 'x', 40, 0.538)
}
function sensorBody(g, b) {
  const s = b ? -1 : 1
  const p = oriented(g, branch(b).junction, [0.19, 0.93, 0.52 * s])
  disc(p, nickel, 0, 0, 0.51, 0.215, 0.263, 'z')
  disc(p, M.bronze, 0, 0, 0.728, 0.195, 0.259, 'z', 0.03, 6)
  disc(p, M.steel, 0, 0, 1.06, 0.117, 0.495, 'z')
  path(
    p,
    nylon,
    [
      [0, 0, 1.27],
      [0, 0, 1.51],
      [0.36, 0.24, 1.73],
      [1.596, 0.326, 1.91],
      [2.614, 0.228, 2.148],
    ],
    0.053,
  )
}
function outlet(g, b) {
  const s = b ? -1 : 1
  const { main, tail } = branch(b)
  path(g, nickel, [main[1], [-9.61, -0.21, 5.92 * s], main[2], [-11.26, -0.21, 5.55 * s]], 0.521, 26, 24)
  const { x, y, z } = tail
  ring(g, M.plate, x + 0.69, y, z, 0.574, 0.467, 0.843, 'x')
  ring(g, M.rim, x + 0.27, y, z, 0.553, 0.454, 0.56, 'x')
  ring(g, M.steel, x, y, z, 0.574, 0.438, 0.089, 'x')
  disc(g, M.shadow, x + 0.38, y, z, 0.461, 0.034, 'x')
}
export const exhaust = (g) => manifold(g, 0),
  exhaustB = (g) => manifold(g, 1)
export const cat = (g) => catalysts(g, 0),
  catB = (g) => catalysts(g, 1)
export const sensor = (g) => sensorBody(g, 0),
  sensorB = (g) => sensorBody(g, 1)
export const pipe = (g) => outlet(g, 0),
  pipeB = (g) => outlet(g, 1)
