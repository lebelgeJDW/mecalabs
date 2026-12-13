import { V } from '../core/metal.js'
import { centerX } from './catalog.js'

export const wheelY = 7.487,
  wheelZ = 4.624,
  hotX = 1.289,
  coldX = -1.289
// One compact outlet. The first stretch of each runner is inside the head.
export const throat = [hotX, 6.328, wheelZ]
export function exhaustPoints(n) {
  const x = centerX(n)
  return [
    [x, 7.143, 1.52],
    [0.943 * x, 7.144, 1.911],
    [x * 0.741 + 0.22, 7.065, 2.284],
    [x * 0.454 + 0.591, 6.728, 2.677],
    [0.208 * x + 0.864, 6.523, 3.019],
    [hotX, 6.341, 3.654],
    throat,
  ]
}
export const catTop = [3.78, 5.416, 5.47],
  catBottom = [3.78, 0.114, 5.47]
export const elbow = [
  [2.29, wheelY, wheelZ],
  [3.065, 7.458, 4.777],
  [3.666, 7.013, 5.196],
  [3.78, 6.352, 5.47],
  catTop,
]
export const downpipe = [
  catBottom,
  [3.733, -0.656, 5.47],
  [3.144, -1.364, 5.621],
  [1.566, -2.116, 6.459],
  [0.989, -2.491, 7.735],
  [0.921, -2.491, 9.041],
  [0.921, -2.491, 9.881],
]
export const tail = V(0.921, -2.491, 10.288)
export function branch() {
  return {
    tail,
    jet: V(0, 0, 1),
    offset: 0,
    inlet: () => [
      [hotX, 6.626, 5.388],
      [hotX, 7.514, 5.669],
      [hotX, 8.277, 5.19],
    ],
    junction: [hotX, wheelY, wheelZ],
    mid: [1.915, wheelY, wheelZ],
    main: [...elbow, ...downpipe],
  }
}
