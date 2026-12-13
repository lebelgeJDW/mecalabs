import { V } from '../core/metal.js'
import { world, cycle, centerX, sign } from './catalog.js'
import { moving, top } from './dimensions.js'

// The turbine face points to the flywheel. Both manifolds turn up below it.
export const hot = -6.93,
  cold = -4.53,
  axis = 3.14,
  offset = 8.52
export function exhaustPoints(n) {
  const x = centerX(n),
    s = sign(n),
    i = (n - 1) % 4
  const h = i < 2 ? 1.06 : 1.88,
    w = i % 2 ? 7.34 : 8.12
  return [
    world(n, x, top + 0.78, 1.98 * s),
    world(n, x, top + 0.78, 2.54 * s),
    [x - 0.31, 2.54, (w - 0.19) * s],
    [x - 0.54, h + 0.29, w * s],
    [x - 1.11, h, w * s],
    [-5.64, h - 0.12, (w - 0.15) * s],
    [-6.32, 0.84 + 0.43 * (i % 2), (i < 2 ? 7.58 : 8.16) * s],
  ]
}
export function branch(b) {
  const s = b ? -1 : 1
  return {
    tail: V(-12.64, 4.59, 1.64 * s),
    jet: V(-1, 0, 0),
    mergeAngle: 42,
    offset: cycle.phaseOffset(b ? 5 : 1) + 540,
    passage(n, side) {
      const x = centerX(n)
      return [
        world(n, x + side * 0.496, moving.seatY, s * moving.seatZ),
        world(n, x + side * 0.43, top + 0.48, s * 1.08),
        world(n, x + side * 0.2, top + 0.71, s * 1.54),
        exhaustPoints(n)[0],
      ]
    },
    junction: [hot, 1.17, (offset - 0.93) * s],
    mid: [hot, 1.971, offset * s],
    main: [
      [hot, 2.81, (offset + 0.72) * s],
      [hot, axis, offset * s],
      [-7.84, axis, offset * s],
      [-8.37, axis, offset * s],
      [-9.32, 3.54, 7.44 * s],
      [-9.88, 4.15, 5.15 * s],
      [-10.87, 4.59, 2.12 * s],
      [-11.46, 4.59, 1.64 * s],
      [-12.22, 4.59, 1.64 * s],
    ],
  }
}
