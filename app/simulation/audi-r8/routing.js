import { V, TAU } from '../core/metal.js'
import { centerX, sign, world, cycle, bankSize } from './catalog.js'
import { moving, top } from './dimensions.js'

// The five primaries converge in a pentagon ahead of a single converter.
export function exhaustPoints(n) {
  const x = centerX(n),
    s = sign(n),
    i = (n - 1) % bankSize
  const a = (TAU * (i + 0.25)) / bankSize
  const dy = Math.sin(a),
    dz = Math.cos(a)
  return [
    world(n, x, top + 0.78, 1.95 * s),
    world(n, x, top + 0.78, 2.52 * s),
    [x + 0.14, 3.52, (7.62 + 0.11 * i) * s],
    [x + 0.36, 2.83 + 0.71 * dy, (8.48 + 0.91 * dz) * s],
    [x - 0.44, 2.8 + 0.97 * dy, (8.34 + 0.94 * dz) * s],
    [-6.74, 2.99 + 0.57 * dy, (7.63 + 0.57 * dz) * s],
    [-7.13, 3.03 + 0.38 * dy, (7.57 + 0.38 * dz) * s],
  ]
}
export function branch(b) {
  const s = b ? -1 : 1
  return {
    tail: V(-11.33, 3.32, 7.15 * s),
    jet: V(-1, 0, 0),
    mergeAngle: 58,
    offset: cycle.phaseOffset(1 + b * bankSize) + 540,
    passage(n, side) {
      const x = centerX(n)
      return [
        world(n, x + side * 0.496, moving.seatY, s * moving.seatZ),
        world(n, x + side * 0.43, top + 0.485, s * 1.08),
        world(n, x + side * 0.2, top + 0.772, s * 1.54),
        exhaustPoints(n)[0],
      ]
    },
    junction: [-7.44, 3.05, 7.5 * s],
    mid: [-8.93, 3.05, 7.5 * s],
    main: [
      [-9.65, 3.09, 7.47 * s],
      [-10.33, 3.32, 7.15 * s],
      [-10.88, 3.32, 7.15 * s],
    ],
  }
}
