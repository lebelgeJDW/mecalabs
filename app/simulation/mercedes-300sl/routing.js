import { V } from '../core/metal.js'
import { centerX } from './catalog.js'
import { dimensions } from './dimensions.js'
const junction = [-3.6, -0.86, 4.51]
export const downpipe = [
  [-5.3, -1.34, 4.58],
  [-7.62, -1.55, 4.78],
  [-9.65, -1.59, 4.81],
]
export const tail = V(-10.56, -1.59, 4.81)
export function exhaustPoints(n) {
  const x = centerX(n) + 0.55,
    target = n <= 3 ? 2.45 : -3.24,
    z = n <= 3 ? 4.84 : 4.03
  return [
    [x, 7.27, 1.94],
    [x, 7.27, 2.63],
    [x, 6.58, 3.54],
    [x * 0.74 + target * 0.26, 4.87, z],
    [x * 0.33 + target * 0.67, 2.36, z],
    [target, 1.13, z],
  ]
}
export function collector(n) {
  return n <= 3
    ? [
        [1.63, 0.38, 4.84],
        [-0.41, -0.21, 4.84],
        [-2.65, -0.43, 4.84],
      ]
    : [
        [-3.24, 0.24, 4.05],
        [-3.29, -0.46, 4.16],
      ]
}
export function branch() {
  return {
    tail,
    jet: V(-1, 0, 0),
    offset: 0,
    passage(n) {
      const x = centerX(n) + 0.55
      return [[x, dimensions.seatY, 0], [x, 6.92, 0.87], [x, 7.25, 1.45], exhaustPoints(n)[0]]
    },
    inlet: collector,
    junction,
    mid: [-4.1, -1.07, 4.54],
    main: downpipe,
  }
}
