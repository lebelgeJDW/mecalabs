import * as T from 'three'
import { M, TAU, group, disc, cylinder } from '../core/metal.js'
import { createMoving } from '../core/moving.js'
import { cycle } from './catalog.js'
function camGears(g, side, gear) {
  disc(g, M.deep, 8.82, 0, 0, 0.398, 0.342, 'x')
  if (side > 0) gear(group(g, 9.12), 0.97, 32, 0.216, 6)
  cylinder(g, M.steel, 9.28, 0, 0, 0.26, 0.59, 'x')
  gear(group(g, 9.58), 0.97, 32, 0.22, 6)
}
function chainPath(camZ, camY, upper) {
  const p = new T.Shape()
  const [z, y, r] = upper ? [-camZ, camY, 0.99] : [0, 0, 0.495]
  const d = Math.hypot(camZ - z, camY - y),
    beta = Math.atan2(camY - y, camZ - z),
    alpha = Math.acos((r - 0.99) / d)
  const a = beta - alpha,
    b = beta + alpha
  p.moveTo(z + Math.cos(a) * r, y + Math.sin(a) * r)
  p.lineTo(camZ + Math.cos(a) * 0.99, camY + Math.sin(a) * 0.99)
  p.absarc(camZ, camY, 0.99, a, b, false)
  p.lineTo(z + Math.cos(b) * r, y + Math.sin(b) * r)
  p.absarc(z, y, r, b, a + TAU, false)
  return { path: p, links: upper ? 56 : 114, station: upper ? 9.58 : 9.12 }
}
export const dimensions = {
  camGears,
  chainPath,
  seatY: 6.79,
  pinRadius: 0.343,
  pinBore: 0.21,
  eyeRadius: 0.46,
  pinHalfWidth: 1.265,
  boss: [0.332, 0.363, 0.303, 0.411],
  graphite: true,
  flangeX: -9.101,
  camLength: 18.5,
  shaft: [9.68, 2.37],
  dualMass: true,
  secondaryPulley: true,
  gearOffset: -1.32,
  headOffset: 1.35,
  pistonScale: [1.11, 1.264, 1.11],
  injector: [0, 7.877, -2.52],
  flyX: -9.717,
  flyScale: 1.4,
  pulleyX: 10.44,
  gasRadius: 1.287,
  crown: 0.882,
  ceiling: 6.795,
  portY: [7.015, 7.129],
  portRadius: 0.364,
  pipeRadius: 0.597,
  cutExtras: ['disa'],
}
export const moving = createMoving(cycle, dimensions)
export const { camY, camZ } = moving
