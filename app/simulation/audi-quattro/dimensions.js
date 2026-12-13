import * as T from 'three'
import {
  M,
  PI,
  TAU,
  group,
  disc,
  ring,
  cylinder,
  box,
  bolt,
  extrusion,
  bake,
  lathe,
} from '../core/metal.js'
import { beltTrack, belt, alloy } from '../core/hardware.js'
import { createMoving } from '../core/moving.js'
import { mm, bore, stroke, compression, cycle, centerX } from './catalog.js'

const crown = 40.3 * mm
export const station = 7.49
export const top = cycle.length + cycle.radius + crown
const ceiling = top + stroke / (compression - 1)
const camY = ceiling + 3.09
const wheelRadius = 0.915
const width = 0.53
export const dimensions = {
  seatY: ceiling + 0.042,
  valveTilt: 0,
  inlineValveOffset: 0.55,
  springBase: 1.04,
  springLength: 1.29,
  pinRadius: 11 * mm,
  pinBore: 0.17,
  eyeRadius: 0.428,
  pinHalfWidth: 1.136,
  boss: [0.316, 0.371, 0.305, 0.389],
  flangeX: -7.19,
  shaft: [7.35, 2.1],
  gearOffset: station - 8.37,
  crankGear: [wheelRadius - 0.06, 20, width, 6],
  headOffset: top - 5.237,
  plugOffset: ceiling,
  pistonScale: [(bore / 2 - 0.002) / 1.18, crown / 0.7, (bore / 2 - 0.002) / 1.18],
  injector: [-0.55, 7.99, 2.1],
  injectorTilt: 0,
  flyX: -7.72,
  flyScale: 1.19,
  pulleyX: 8.37,
  gasRadius: bore / 2 - 0.009,
  crown,
  ceiling,
  portY: [7.08, 7.19],
  portRadius: 0.24,
  pipeRadius: 0.52,
  cutParts: ['water', 'sump', 'rotor', 'compressor', 'oilFilter'],
  cutWithExhaust: ['compressor'],
  exhaustRotors: ['rotor'],
}
const base = createMoving(cycle, dimensions)
// The ten tappets form a single line above the parallel valves.
function cam(g) {
  cylinder(g, M.steel, 0.28, 0, 0, 0.222, 14.56, 'x')
  for (let n = 1; n <= 5; n++) {
    for (const side of [-1, 1]) {
      const arm = group(g, centerX(n) + side * dimensions.inlineValveOffset)
      const peak = cycle.phaseOffset(n) + (side < 0 ? 90 : 630)
      arm.rotation.x = (peak * PI) / 360
      const lift = cycle.maxLift[side < 0 ? 0 : 1]
      const shape = new T.Shape()
      // The lobe passes the bucket over a quarter of one cam revolution.
      for (let i = 0; i < 96; i++) {
        const a = (i * TAU) / 96
        const reach = 0.372 + (Math.cos(a) > Math.SQRT1_2 ? lift * Math.cos(2 * a) ** 2 : 0)
        const x = reach * Math.sin(a),
          y = -reach * Math.cos(a)
        if (i) shape.lineTo(x, y)
        else shape.moveTo(x, y)
      }
      shape.closePath()
      extrusion(arm, M.polished, shape, 0.42, 0, 0, 0, 0.009).rotation.y = PI / 2
    }
  }
  for (let i = 0; i <= 5; i++) {
    const x = (i - 2.5) * cycle.pitch
    disc(g, M.bright, x, 0, 0, 0.288, 0.55, 'x')
    ring(g, M.bronze, x, 0, 0, 0.315, 0.291, 0.37, 'x')
  }
  base.gear(group(g, station), 2 * wheelRadius - 0.075, 40, width, 6)
}
function valve(g, size) {
  const r = (size * mm) / 2
  lathe(g, M.bright, 0, 0, 0, [
    [0, -0.08],
    [r - 0.06, -0.08],
    [r, -0.025],
    [r, 0.024],
    [r - 0.05, 0.07],
    [0.23, 0.12],
    [0.123, 0.24],
    [0.107, 0.4],
    [0.107, 2.34],
    [0, 2.34],
  ])
  disc(g, M.steel, 0, -0.081, 0, r * 0.8, 0.012)
  disc(g, M.deep, 0, 2.32, 0, 0.29, 0.118)
  disc(g, M.polished, 0, 2.45, 0, 0.4, 0.36)
  disc(g, M.steel, 0, 2.65, 0, 0.356, 0.049)
}
function spark(g) {
  const a = group(g, 0, -0.042, -0.61)
  a.rotation.x = -1.074
  base.spark(group(a, 0, -5.24))
}

const wheels = {
  crank: [0, 0, wheelRadius],
  cam: [0, camY, wheelRadius * 2],
  water: [-2.64, 4.81, wheelRadius * 1.3],
}
function timingBelt(g) {
  const route = Object.keys(wheels)
  belt(g, wheels, route, station, width, 0.049)
  const points = beltTrack(wheels, route)
  const lengths = [0]
  for (const [i, [z, y]] of points.entries()) {
    const [u, v] = points[(i + 1) % points.length]
    lengths.push(lengths.at(-1) + Math.hypot(u - z, v - y))
  }
  const total = lengths.at(-1)
  const count = Math.round((total / (TAU * wheelRadius)) * 20)
  const teeth = new T.InstancedMesh(new T.BoxGeometry(width * 0.97, 0.084, 0.127), M.rubber, count)
  g.add(teeth)
  teeth.instanceMatrix.setUsage(T.DynamicDrawUsage)
  const matrix = new T.Matrix4()
  return (angle) => {
    const f = (((angle / 18) % 1) + 1) % 1
    let j = 0
    for (let i = 0; i < count; i++) {
      const d = ((i + f) * total) / count
      while (lengths[j + 1] < d) j++
      const [z, y] = points[j],
        [u, v] = points[(j + 1) % points.length]
      const len = lengths[j + 1] - lengths[j],
        t = (d - lengths[j]) / len
      const nz = (v - y) / len,
        ny = -(u - z) / len
      matrix.makeRotationX(Math.atan2(nz, ny))
      matrix.setPosition(station, y + (v - y) * t - ny * 0.078, z + (u - z) * t - nz * 0.078)
      teeth.setMatrixAt(i, matrix)
    }
    teeth.instanceMatrix.needsUpdate = true
  }
}
export function water(g) {
  const [z, y, r] = wheels.water
  disc(g, alloy, 6.52, y, z, 1.22, 1.28, 'x')
  disc(g, M.plate, 7.16, y, z, 1.06, 0.12, 'x')
  box(g, alloy, 6.07, y, -1.69, 1.26, 1.96, 1.88, 0.27)
  const h = group(g, station, y, z)
  disc(h, M.steel, 0, 0, 0, r - 0.132, width, 'x')
  ring(h, M.rim, 0.28, 0, 0, r - 0.16, 0.52, 0.044, 'x')
  bolt(h, 0.32, 0, 0, 0.219, 'x')
  for (let i = 0; i < 26; i++) {
    const t = group(h)
    t.rotation.x = (i * TAU) / 26
    box(t, M.rim, 0, r - 0.102, 0, width, 0.12, 0.136, 0.01)
  }
  bake(h)
  return (angle) => {
    h.rotation.x = (angle * wheelRadius) / r
  }
}
export const moving = {
  ...base,
  camY,
  camZ: 0,
  seatZ: 0,
  cams: [{ id: 'camL', bank: 0, side: 0, build: cam, y: camY, z: 0 }],
  inlet: (g) => valve(g, 38),
  outlet: (g) => valve(g, 33),
  spark,
  timingBelt,
}
