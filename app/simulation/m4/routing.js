import { V } from '../core/metal.js'
import { centerX } from './catalog.js'
export const axis = (b) => (b ? -4.3 : 4.3)
export const hot = (b) => axis(b) - 1.38,
  cold = (b) => axis(b) + 1.38
export const y = 5,
  z = 5.23
const entry = (b) => [hot(b), y + 1.169, z]
export function exhaustPoints(n) {
  const b = n > 3 ? 1 : 0,
    x = centerX(n),
    d = 2 + 3 * b - n
  return [
    [x, 7.665, 1.96],
    [x, 7.665, 2.52],
    [x - 0.16, 7.46, 3.05],
    [hot(b) + d * 0.96, 6.91, 3.56],
    [hot(b) + d * 0.47, 6.27, 4.13],
    [hot(b), 6.17, 4.7],
  ]
}
export const catX = (b) => axis(b) - 3.92
export const tail = (b) => V(-13, -3.55, b ? 5.76 : 7.5)
export function branch(b) {
  const x = catX(b),
    t = tail(b)
  return {
    junction: entry(b),
    mid: [hot(b), y, z + 0.67],
    offset: 540 + 120 * b,
    jet: V(-1, 0, 0),
    tail: t,
    main: [
      [hot(b), y, z],
      [hot(b) - 1.27, y, z],
      [x + 0.44, 4.77, z + 0.17],
      [x, 4.08, z + 0.54],
      [x, 3.42, z + 0.65],
      [x, 0.16, z + 0.48],
      [x, -0.74, z + 0.48],
      [x - 0.33, -2.36, t.z - 0.12],
      [x - 1.42, t.y, t.z],
      [-12.6, t.y, t.z],
    ],
  }
}
