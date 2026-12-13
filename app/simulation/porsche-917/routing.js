import { V } from '../core/metal.js'
import { centerX, sign, cycle } from './catalog.js'
import { moving, portZ } from './dimensions.js'

export function exhaustPoints(n) {
  const x = centerX(n)
  const s = sign(n)
  const i = (n - 1) % 6
  const track = portZ + (i - 2.5) * 0.708
  const height = -3.49 + Math.abs(i - 2.5) * 0.163
  return [
    [x, -1.936, portZ * s],
    [x, -2.433, portZ * s],
    [x - 0.034, -2.842, ((track + portZ) / 2) * s],
    [x - 0.397, height + 0.086, track * s],
    [x - 1.228, height, track * s],
    [Math.min(x - 1.429, -7.715), height, track * s],
    [-9.212, height + 0.166, (5.87 + 0.304 * (i - 2.5)) * s],
  ]
}
export function branch(b) {
  const s = b ? -1 : 1
  return {
    tail: V(-12.2, -2.71, 5.65 * s),
    jet: V(-1, 0, 0),
    mergeAngle: 72,
    offset: cycle.phaseOffset(1 + b * 6) + 540,
    passage(n) {
      const x = centerX(n)
      return [
        [x, -moving.seatZ, s * moving.seatY],
        [x, -0.971, s * (moving.seatY + 0.359)],
        [x, -1.417, s * (portZ - 0.042)],
        exhaustPoints(n)[0],
      ]
    },
    junction: [-9.78, -2.945, 5.77 * s],
    mid: [-10.43, -2.795, 5.65 * s],
    main: [
      [-10.99, -2.71, 5.65 * s],
      [-11.804, -2.71, 5.65 * s],
    ],
  }
}
