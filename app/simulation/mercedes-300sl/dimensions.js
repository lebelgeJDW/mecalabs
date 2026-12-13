import * as T from 'three'
import { M, PI, TAU, group, disc, ring, cylinder, extrusion, lathe } from '../core/metal.js'
import { beltTrack } from '../core/hardware.js'
import { createMoving } from '../core/moving.js'
import { mm, bore, stroke, compression, cycle, centerX } from './catalog.js'

const crown = 36 * mm
export const station = 8.69
export const top = cycle.length + cycle.radius + crown
const ceiling = top + stroke / (compression - 1)
const camY = ceiling + 3.11
const wheelRadius = 0.735
const width = 0.65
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
  flangeX: -8.28,
  shaft: [8.7, 2.14],
  gearOffset: station - 9.68,
  crankGear: [wheelRadius - 0.06, 16, width, 6],
  headOffset: top - 5.237,
  plugOffset: ceiling,
  pistonScale: [(bore / 2 - 0.002) / 1.18, crown / 0.7, (bore / 2 - 0.002) / 1.18],
  injector: [0, ceiling - 0.18, -1.15],
  injectorTilt: 0,
  flyX: -8.75,
  flyScale: 1.19,
  pulleyX: 9.68,
  gasRadius: bore / 2 - 0.009,
  crown,
  ceiling,
  portY: [7.08, 7.19],
  portRadius: 0.24,
  pipeRadius: 0.52,
  inclination: -PI / 4,
  cutParts: ['sump', 'rockers'],
  chainPath() {
    const points = beltTrack(
      [
        [0, 0, wheelRadius],
        [0, camY, wheelRadius * 2],
      ],
      [0, 1],
    )
    const path = new T.Path(points.map(([z, y]) => new T.Vector2(z, y)))
    path.closePath()
    const links = 2 * Math.round((path.getLength() * 8) / (TAU * wheelRadius))
    return { station, path, links }
  },
}
const base = createMoving(cycle, dimensions)
// A single camshaft, two lobes per cylinder and four plain bearings.
function cam(g) {
  cylinder(g, M.steel, 0.28, 0, 0, 0.222, 17.1, 'x')
  for (let n = 1; n <= 6; n++) {
    for (const side of [-1, 1]) {
      const arm = group(g, centerX(n) + side * dimensions.inlineValveOffset)

      const peak = cycle.phaseOffset(n) + (side < 0 ? 90 : 630)
      arm.rotation.x = (peak * PI) / 360
      const lift = cycle.maxLift[side < 0 ? 0 : 1]
      const shape = new T.Shape()
      // The lobe passes the rocker over a quarter of one cam revolution.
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
  for (let i = 0; i <= 6; i += 2) {
    const x = (i - 3) * cycle.pitch
    disc(g, M.bright, x, 0, 0, 0.288, 0.55, 'x')
    ring(g, M.bronze, x, 0, 0, 0.315, 0.291, 0.37, 'x')
  }
  base.gear(group(g, station), 2 * wheelRadius - 0.075, 32, width, 6)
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
  disc(g, M.polished, 0, 2.4, 0, 0.172, 0.12)
}
function spark(g) {
  const a = group(g, 0, -0.042, -0.61)
  a.rotation.x = -1.074
  base.spark(group(a, 0, -5.24))
}

function chain(g) {
  const update = [-1, 1].map((side) => base.chain(group(g, side * 0.207)))
  return (angle) => {
    for (const turn of update) turn(angle)
  }
}
export const moving = {
  ...base,
  camY,
  camZ: 0,
  seatZ: 0,
  cams: [{ id: 'camL', bank: 0, side: 0, build: cam, y: camY, z: 0 }],
  inlet: (g) => valve(g, 38),
  outlet: (g) => valve(g, 34),
  spark,
  chain,
}
