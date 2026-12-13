import { V } from '../core/metal.js'
import { centerX } from './catalog.js'
import { hotX, y, z } from '../audi-quattro/routing.js'
export function exhaustPoints(n) {
  const x = centerX(n)
  return [
    [x, 7.127, 1.951],
    [x, 7.127, 2.38],
    [x, 6.865, 2.968],
    [x * 0.86 - 0.31, 6.243, 3.546],
    [x * 0.53 - 0.621, 5.921, 3.745],
    [hotX, 5.632, 4.217],
    [hotX, 5.51, 4.78],
  ]
}
export const downpipe = [
  [-2.42, y, z],
  [-3.61, y, z],
  [-5.29, 3.84, z],
  [-6.43, 2.33, z],
  [-7.41, -0.49, z],
  [-8.37, -1.45, z],
]
export const tail = V(-12.605, -1.45, z)
export function branch() {
  return {
    tail,
    jet: V(-1, 0, 0),
    offset: 0,
    inlet: () => [
      [hotX, 5.49, 5.42],
      [hotX, 5, 6.24],
      [hotX, 4.2, 6.21],
    ],
    junction: [hotX, y, z],
    mid: [-2, y, z],
    main: [...downpipe, [-9.32, -1.45, z - 0.82], [-10.96, -1.45, z - 0.82], [-12.09, -1.45, z]],
  }
}
