import { V } from '../core/metal.js'
import { world, cycle, centerX, sign } from './catalog.js'
import { moving, top } from './dimensions.js'

// Keep the four primaries on separate paths until the collector.
export function exhaustPoints(n) {
  const x = centerX(n),
    s = sign(n),
    i = (n - 1) % 4
  const y = i < 2 ? 0.971 : 1.849
  const z = i % 2 ? 7.063 : 7.964
  return [
    world(n, x, top + 0.78, 1.98 * s),
    world(n, x, top + 0.78, 2.58 * s),
    [x + 0.193, 2.678, (z - 0.276) * s],
    [x - 0.181, y + 0.391, z * s],
    [x - 0.97, y, z * s],
    [-5.48, y, z * s],
    [-6.01, y * 0.68 + 0.444, (0.68 * z + 2.42) * s],
  ]
}
export function branch(b) {
  const s = b ? -1 : 1
  return {
    tail: V(-13.33, -0.31, 5.94 * s),
    jet: V(-1, 0, 0),
    mergeAngle: 42,
    offset: cycle.phaseOffset(b ? 5 : 1) + 540,
    passage(n, side) {
      const x = centerX(n)
      return [
        world(n, x + 0.496 * side, moving.seatY, s * moving.seatZ),
        world(n, x + 0.43 * side, top + 0.48, s * 1.08),
        world(n, x + 0.2 * side, top + 0.71, s * 1.54),
        exhaustPoints(n)[0],
      ]
    },
    junction: [-6.37, 1.37, 7.58 * s],
    mid: [-6.72, 1.37, 7.58 * s],
    main: [
      [-7.91, 1.37, 7.58 * s],
      [-9.11, 1.37, 7.58 * s],
      [-9.94, 0.97, 7.24 * s],
      [-11.26, -0.31, 5.94 * s],
      [-12.48, -0.31, 5.94 * s],
    ],
  }
}
