import { V } from '../core/metal.js'
import { centerX } from './catalog.js'

export const junction = [-5.8, -0.25, 4.76]
export const tail = V(-10.56, -0.44, 4.76)
export function exhaustPoints(n) {
  const x = centerX(n)
  const outer = n === 1 || n === 4
  const z = outer ? 4.8 : 3.55
  const y = outer ? 5.7 : 5.18
  return [
    [x, 5.93, 1.97],
    [x, 5.93, 2.38],
    [x, y + 0.05, z - 0.38],
    [x - 0.4, y - 0.72, z],
    [x * 0.66 - 1.42, 3.37, z + 0.21],
    [-3.73, 1.43, z + 0.19],
    [-5, 0.11, z + 0.43],
  ]
}
export function branch() {
  return {
    tail,
    offset: 0,
    jet: V(-1, 0, 0),
    junction,
    mid: [-6.1, -0.38, 4.76],
    main: [
      [-6.74, -0.62, 4.04],
      [-8.37, -0.62, 4.04],
      [-9.5, -0.44, 4.76],
    ],
  }
}
