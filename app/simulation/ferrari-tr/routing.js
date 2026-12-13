import { V } from '../core/metal.js'
import { centerX, cycle, sign } from './catalog.js'
import { moving, portZ } from './dimensions.js'

function outletZ(b) {
  return (b % 2 ? 5.36 : 7) * (b < 2 ? 1 : -1)
}

export function exhaustPoints(n) {
  const b = Math.floor((n - 1) / 3),
    s = sign(n)
  const i = (n - 1) % 3
  const x = centerX(n),
    z = outletZ(b),
    track = z + (i - 1) * 0.653 * s
  const y = -3.423 - (2 - i) * 0.31
  return [
    [x, -2.064, s * portZ],
    [x, -2.622, s * portZ],
    [x - 0.058, y + 0.261, (track + s * portZ) * 0.5],
    [x - 0.493, y, track],
    [x - 1.11, y, track],
    [Math.min(x - 1.39, -8.19), y, track],
    [-9.068, -3.66 + (i - 1) * 0.135, z + (i - 1) * 0.341 * s],
  ]
}
export function branch(b) {
  const s = b < 2 ? 1 : -1,
    z = outletZ(b)
  return {
    tail: V(-13.129, -2.26, z),
    jet: V(-1, 0, 0),
    offset: cycle.phaseOffset(1 + b * 3) + 540,
    mergeAngle: 64,
    passage(n, side) {
      const x = centerX(n)
      return [
        [x + side * 0.496, -moving.seatZ, s * moving.seatY],
        [x + side * 0.418, -1.035, s * (moving.seatY + 0.31)],
        [x + side * 0.205, -1.475, s * (portZ - 0.011)],
        exhaustPoints(n)[0],
      ]
    },
    junction: [-9.653, -3.611, z],
    mid: [-10.115, -3.437, z],
    main: [
      [-10.65, -2.696, z],
      [-11.153, -2.379, z],
      [-11.912, -2.26, z],
      [-12.825, -2.26, z],
    ],
  }
}
