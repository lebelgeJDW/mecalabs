import * as T from 'three'
import { M, PI, group, disc } from '../core/metal.js'
import { createMoving } from '../core/moving.js'
import { cycle } from './catalog.js'
function camGears(g, side, gear) {
  disc(g, M.deep, 6, 0, 0, 0.398, 0.342, 'x')
  gear(group(g, 6.283), 0.97, 32, 0.246, 7)
}
function chainPath(camZ, camY, upper) {
  const p = new T.Shape()
  p.moveTo(-camZ, camY + 0.992)
  p.lineTo(camZ, camY + 0.992)
  p.absarc(camZ, camY, 0.992, PI / 2, -0.223, true)
  p.lineTo(0.484, -0.11)
  p.absarc(0, 0, 0.497, -0.223, -PI + 0.223, true)
  p.lineTo(-camZ - 0.967, camY - 0.22)
  p.absarc(-camZ, camY, 0.992, PI + 0.223, PI / 2, true)
  return { path: p, links: 116, station: 6.28 }
}
export const dimensions = {
  camGears,
  chainPath,
  seatY: 5.39,
  pinRadius: 0.217,
  pinBore: 0.134,
  eyeRadius: 0.32,
  pinHalfWidth: 1.145,
  boss: [0.273, 0.292, 0.221, 0.325],
  graphite: false,
  flangeX: -6.301,
  camLength: 12.34,
  shaft: [6.53, 1.46],
  dualMass: false,
  secondaryPulley: false,
  gearOffset: -0.49,
  headOffset: 0,
  pistonScale: [1, 1, 1],
  injector: [0, 6.102, -2.393],
  flyX: -6.71,
  flyScale: 1,
  pulleyX: 6.77,
  gasRadius: 1.174,
  crown: 0.697,
  ceiling: 5.427,
  portY: [5.654, 5.805],
  portRadius: 0.27,
  pipeRadius: 0.4,
  cutExtras: ['oilFilter'],
}
export const moving = createMoving(cycle, dimensions)
export const { camY, camZ } = moving
