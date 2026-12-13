import { V } from '../core/metal.js'
import { centerX, sign, world, cycle } from './catalog.js'
import { moving, top } from './dimensions.js'

export function exhaustPoints(n) {
  const x = centerX(n),
    s = sign(n),
    i = (n - 1) % 6
  const front = i < 3,
    joint = front ? 2.54 : -4.65,
    z = (front ? 6.78 : 5.74) * s
  return [
    world(n, x, top + 0.64, s * 1.95),
    world(n, x, top + 0.64, s * 2.39),
    [x, 4.05, (6.028 + 0.174 * (i % 3)) * s],
    [0.87 * x + 0.13 * joint, 3.126, z + ((i % 3) - 1) * 0.236 * s],
    [0.62 * x + 0.38 * joint, 2.38, z],
    [joint, front ? 1.54 : 1.26, z],
  ]
}
export function branch(b) {
  const s = b ? -1 : 1
  return {
    tail: V(-11.66, -0.21, 5.55 * s),
    jet: V(-1, 0, 0),
    mergeAngle: 54,
    offset: cycle.phaseOffset(1 + b * 6) + 540,
    passage(n, side) {
      const x = centerX(n)
      return [
        world(n, x + side * 0.496, moving.seatY, s * moving.seatZ),
        world(n, x + side * 0.43, top + 0.26, s * 1.08),
        world(n, x + side * 0.2, top + 0.56, s * 1.54),
        exhaustPoints(n)[0],
      ]
    },
    inlet(n) {
      return (n - 1) % 6 < 3
        ? [
            [1.41, 0.96, 6.78 * s],
            [-2.25, 0.67, 6.78 * s],
            [-4.67, 0.57, 6.71 * s],
          ]
        : [[-5.06, 0.73, 5.74 * s]]
    },
    junction: [-5.57, 0.43, 6.19 * s],
    mid: [-6.49, -0.13, 5.92 * s],
    main: [
      [-7.16, -0.21, 5.92 * s],
      [-9.08, -0.21, 5.92 * s],
      [-10.58, -0.21, 5.55 * s],
    ],
  }
}
