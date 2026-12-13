import { V } from '../core/metal.js'
import { world, sign, cycle, centerX, top } from './catalog.js'
import { moving } from './dimensions.js'
const level = (n) => ((n - 1) % 6 < 3 ? 1.36 : 2.72)
export function exhaustPoints(n) {
  const s = sign(n),
    x = centerX(n),
    i = (n - 1) % 3,
    lane = (i - 1) * 0.856,
    y = level(n)
  return [
    world(n, x, top + 0.79, s * 2.021),
    world(n, x, top + 0.79, s * 2.36),
    [x, 3.74, (6.81 + lane * 0.56) * s],
    [x - 0.34, y + 0.18, (7.24 + lane) * s],
    [x - 1.11, y, (7.26 + lane) * s],
    [(x - 9.75) / 2, y, (7.26 + lane * 0.74) * s],
    [-8.12, y, (7.24 + lane * 0.43) * s],
  ]
}
export function branch(b) {
  const s = b ? -1 : 1
  return {
    tail: V(-11.63, 1.86, s * 7.23),
    jet: V(-1, 0, 0),
    offset: cycle.phaseOffset(1 + 6 * b) + 540,
    mergeAngle: 65,
    passage(n) {
      const x = centerX(n)
      return [
        world(n, x, moving.seatY, s * moving.seatZ),
        world(n, x, top + 0.4, s * 1.09),
        world(n, x, top + 0.69, s * 1.52),
        exhaustPoints(n)[0],
      ]
    },
    inlet: (n) => [
      [-8.68, level(n), 7.23 * s],
      [-9.15, level(n), 7.23 * s],
    ],
    junction: [-9.86, 1.86, 7.23 * s],
    mid: [-10.22, 1.86, 7.23 * s],
    main: [
      [-10.56, 1.86, 7.23 * s],
      [-11.26, 1.86, 7.23 * s],
    ],
  }
}
