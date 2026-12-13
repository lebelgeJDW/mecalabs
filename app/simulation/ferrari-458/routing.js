import { V } from '../core/metal.js'
import { world, cycle, centerX, sign } from './catalog.js'
import { moving, top } from './dimensions.js'

// Keep the four primaries on separate paths until the collector.
export function exhaustPoints(n) {
  const x = centerX(n),
    s = sign(n),
    i = (n - 1) % 4
  const y = i < 2 ? 0.96 : 1.77
  const z = i % 2 ? 7.16 : 8.0
  return [
    world(n, x, top + 0.78, 1.98 * s),
    world(n, x, top + 0.78, 2.58 * s),
    [x + 0.12, 2.52, (z - 0.18) * s],
    [x - 0.08, y + 0.46, z * s],
    [x - 0.74, y, z * s],
    [-5.64, y, z * s],
    [-6.01, y * 0.68 + 0.444, (0.68 * z + 2.42) * s],
  ]
}
export function branch(b) {
  const s = b ? -1 : 1
  return {
    tail: V(-12.72, 4.52, 1.57 * s),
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
    junction: [-6.37, 1.37, 7.58 * s],
    mid: [-6.72, 1.37, 7.58 * s],
    main: [
      [-7.93, 1.37, 7.58 * s],
      [-8.81, 1.37, 7.58 * s],
      [-9.36, 1.83, 7.34 * s],
      [-9.94, 3.54, 6.4 * s],
      [-10.4, 4.35, 4.44 * s],
      [-11.0, 4.52, 2.07 * s],
      [-11.63, 4.52, 1.57 * s],
      [-12.27, 4.52, 1.57 * s],
    ],
  }
}
