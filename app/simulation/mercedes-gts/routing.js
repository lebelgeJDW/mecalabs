import { V } from '../core/metal.js'
import { world, cycle, centerX, sign } from './catalog.js'
import { moving, top } from './dimensions.js'

export const hot = -1.27,
  cold = 1.13,
  axis = 8.86,
  offset = 1.89

// The four runners of one bank merge at the single turbine inlet.
export function exhaustPoints(n) {
  const x = centerX(n),
    s = sign(n),
    i = (n - 1) % 4
  const side = i < 2 ? 1 : -1
  const inletZ = offset + (i % 2 ? 0.235 : -0.235) * side
  return [
    world(n, x, top + 0.78, -1.98 * s),
    world(n, x, top + 0.78, -2.36 * s),
    [x - 0.23 * side, 6.98, 2.77 * s],
    [x - 0.3 * side, 6.92, (i % 2 ? 2.36 : 1.55) * s],
    [hot + 0.72 * side, 6.89, inletZ * s],
    [hot + 0.28 * side, 7.19, inletZ * s],
    [hot, 7.39, s * offset],
  ]
}
export function branch(b) {
  const s = b ? -1 : 1
  return {
    tail: V(-11.58, 3.54, 4.59 * s),
    jet: V(-1, 0, 0),
    mergeAngle: 35,
    offset: cycle.phaseOffset(b ? 5 : 1) + 540,
    passage(n, side) {
      const x = centerX(n)
      return [
        world(n, x + side * 0.496, moving.seatY, -s * moving.seatZ),
        world(n, x + side * 0.44, top + 0.52, -1.07 * s),
        world(n, x + side * 0.19, top + 0.76, -1.57 * s),
        exhaustPoints(n)[0],
      ]
    },
    junction: [hot, 7.39, s * offset],
    mid: [hot, 7.72, s * offset],
    main: [
      [hot, 8.35, 2.54 * s],
      [hot, axis, offset * s],
      [-2.04, axis, offset * s],
      [-3.77, axis, offset * s],
      [-6.58, axis, offset * s],
      [-7.67, 8.82, 2.47 * s],
      [-8.37, 7.91, 3.74 * s],
      [-8.65, 5.94, 4.38 * s],
      [-9.34, 4.01, 4.59 * s],
      [-10.35, 3.54, 4.59 * s],
      [-11.26, 3.54, 4.59 * s],
    ],
  }
}
