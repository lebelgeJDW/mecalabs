import { V } from '../core/metal.js'
import { centerX } from './catalog.js'

export const y = 4.32,
  z = 5.39,
  hotX = -1.38,
  coldX = 1.38
const mouth = [hotX, 5.51, 4.78]
export function exhaustPoints(n) {
  const x = centerX(n) + 0.55
  return [
    [x, 7.23, 1.96],
    [x, 7.23, 2.38],
    [x, 6.83, 3.02],
    [x * 0.87 - 0.2, 6.24, 3.52],
    [x * 0.58 - 0.49, 5.83, 3.82],
    [hotX, 5.63, 4.17],
    mouth,
  ]
}
export const downpipe = [
  [-2.42, y, z],
  [-3.61, y, z],
  [-5.29, 3.84, z],
  [-6.43, 2.33, z],
  [-7.41, -0.49, z],
  [-8.75, -1.45, z],
  [-10.12, -1.51, z],
]
export const tail = V(-10.68, -1.51, z)
export function branch() {
  return {
    tail,
    jet: V(-1, 0, 0),
    offset: 0,
    passage: (n) => {
      const x = centerX(n) + 0.55
      return [[x, 7, 0], [x, 7.08, 0.76], [x, 7.23, 1.39], exhaustPoints(n)[0]]
    },
    inlet: () => [
      [hotX, 5.49, 5.42],
      [hotX, 5, 6.24],
      [hotX, 4.2, 6.21],
    ],
    junction: [hotX, y, z],
    mid: [-2, y, z],
    main: downpipe,
  }
}
