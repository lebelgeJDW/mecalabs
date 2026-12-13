import { V } from '../core/metal.js'
import { centerX } from './catalog.js'

export const y = 5.28,
  z = 5.45,
  hot = 1.35,
  cold = -1.35
export const elbow = [
  [2.31, y, z],
  [3.32, y, z],
  [4.12, 4.96, 5.575],
  [4.32, 4.28, 5.82],
]
export const tail = V(-1.32, -2.61, 8.52)
export const downpipe = [
  [4.32, 0.19, 5.82],
  [4.16, -1.05, 5.87],
  [3.51, -2.28, 6.17],
  [2.12, -2.62, 6.291],
  [0.14, -2.64, 6.38],
  [-1.27, -2.6, 7.02],
  [-1.32, -2.61, 8.14],
]
export function exhaustPoints(n) {
  const x = centerX(n)
  return [
    [x, 7.186, 1.937],
    [x, 7.186, 2.573],
    [x * 0.86 + 0.27, 7.177, 3.257],
    [x * 0.41 + 0.83, 6.53, 3.877],
    [x * 0.145 + 1.11, 6.454, 4.525],
    [hot, y + 1.169, z],
  ]
}
export function branch() {
  return {
    tail,
    jet: V(0, 0, 1),
    offset: 0,
    inlet: () => [
      [hot, 6.17, 6.22],
      [hot, 5.33, 6.44],
      [hot, 4.69, 6.19],
    ],
    junction: [hot, y, z],
    mid: [1.822, y, z],
    main: [...elbow, ...downpipe],
  }
}
