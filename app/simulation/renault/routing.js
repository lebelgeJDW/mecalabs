import { V } from '../core/metal.js'
import { centerX } from './catalog.js'

// +Z is the firewall. The two scrolls stay separate to the turbine wheel.
export const wheelY = 6.86,
  wheelZ = 5.28,
  hotX = 1.38,
  coldX = -1.38
export const scroll = (n) => (n === 1 || n === 4 ? 0 : 1)
export const mouths = [
  [1.155, 5.57, 4.943],
  [1.605, 5.57, 4.943],
]
export function exhaustPoints(n) {
  const x = centerX(n),
    s = scroll(n),
    [u] = mouths[s]
  const y = s ? 6.26 : 5.22
  return [
    [x, 6.91, 1.98],
    [x, 6.91, 2.4],
    [x * 0.91 + 0.13, y + 0.22, 2.944],
    [x * 0.65 + u * 0.35, y, 3.407],
    [x * 0.28 + u * 0.72, y, 3.824],
    [u, y, 4.242],
    [u, 5.63, 4.613],
    mouths[s],
  ]
}
export const catTop = [3.78, 4.62, 5.81],
  catBottom = [3.78, 1.04, 5.81]
export const outlet = [2.45, wheelY, wheelZ]
export const elbow = [outlet, [3.19, 6.79, 5.33], [3.67, 6.23, 5.654], [3.78, 5.31, 5.81], catTop]
export const tail = V(2.16, -2.36, 10.22)
export const downpipe = [
  catBottom,
  [3.78, 0.43, 5.81],
  [3.65, -0.59, 6.03],
  [3.01, -1.7, 6.87],
  [2.25, -2.28, 7.92],
  [2.16, -2.36, 9.21],
  [2.16, -2.36, 9.76],
]
export function branch() {
  return {
    tail,
    jet: V(0, 0, 1),
    offset: 0,
    inlet(n) {
      const x = mouths[scroll(n)][0]
      return [
        [x, 5.814, 5.92],
        [x, 6.711, 6.312],
        [x, 7.451, 5.956],
      ]
    },
    junction: [hotX, wheelY, wheelZ],
    mid: [1.939, wheelY, wheelZ],
    main: [...elbow, ...downpipe],
  }
}
