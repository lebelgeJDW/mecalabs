import { V } from '../core/metal.js'
import { centerX, sign, world, cycle } from './catalog.js'
import { moving } from './dimensions.js'

export function exhaustPoints(n) {
  const x = centerX(n),
    s = sign(n),
    i = (n - 1) % 6
  const track = (i % 3) - 1,
    h = i < 3 ? 2.45 : 3.58
  return [
    world(n, x, 5.996, s * 1.95),
    world(n, x, 5.996, s * 2.39),
    [x + 0.1, 3.36, (6.25 + track * 0.44) * s],
    [x + (i === 5 ? 0.24 : -0.2), h + 0.24, (7.08 + track * 0.62) * s],
    [x + (i === 5 ? 0.96 : i === 4 ? 0.18 : -1.07), h, (7.47 + track * 0.62) * s],
    [(x - 4.16) / 2, h, (7.47 + track * 0.5) * s],
    [-4.16, h, (7.47 + track * 0.23) * s],
  ]
}
export function branch(b) {
  const s = b ? -1 : 1
  return {
    tail: V(-10.56, 3.32, 7.15 * s),
    jet: V(-1, 0, 0),
    mergeAngle: 72,
    offset: cycle.phaseOffset(1 + b * 6) + 540,
    passage(n, side) {
      const x = centerX(n)
      return [
        world(n, x + side * 0.496, moving.seatY, s * moving.seatZ),
        world(n, x + side * 0.43, 5.84, s * 1.08),
        world(n, x + side * 0.2, 5.96, s * 1.54),
        exhaustPoints(n)[0],
      ]
    },
    // Keep each pulse in its own three-into-one branch until the two outlets meet.
    inlet(n) {
      const y = (n - 1) % 6 < 3 ? 2.45 : 3.58
      return [
        [-4.77, y, 7.47 * s],
        [-6.94, y, 7.47 * s],
        [-7.55, y, 7.47 * s],
      ]
    },
    junction: [-8.059, 3.133, 7.36 * s],
    mid: [-8.37, 3.25, 7.26 * s],
    main: [
      [-9.22, 3.32, 7.15 * s],
      [-10.17, 3.32, 7.15 * s],
    ],
  }
}
