import { V } from '../core/metal.js'
import { centerX } from './catalog.js'
// +X toward the radiator, +Z on the exhaust side. Two complete, separate paths.
export const slope = [V(-0.394, -0.907, 0.154).normalize(), V(-0.168, -0.985, 0.044).normalize()]
export const station = (b, t) =>
  [V(3.887, 5.057, 4.729), V(-4.478, 5.057, 4.233)][b].addScaledVector(slope[b], t)
export function exhaustPoints(n) {
  const b = n > 3 ? 1 : 0,
    x = centerX(n),
    d = 2 + 3 * b - n
  return [
    [x, 7.144, 1.959],
    [x, 7.121, 2.564],
    [x - 0.099, 6.835, 3.257],
    [x - 0.122 - d * 0.55, 6.385, 3.85],
    [station(b, 0).x + d * 1.04 + 0.22, 5.703, station(b, 0).z - 0.229],
    station(b, 0.047)
      .add(V(d * 0.659, 0, 0))
      .toArray(),
  ]
}
export const tail = [V(-11.92, -3.817, 6.894), V(-11.92, -3.817, 4.877)],
  jet = V(-1, 0, 0)
export function pipePoints(b) {
  const elbow = b
    ? [
        [-5.758, -2.202, 4.626],
        [-6.294, -3.15, 4.79],
        [-7.286, -3.703, 4.861],
        [-8.756, -3.817, 4.877],
      ]
    : [
        [0.87, -1.882, 6.106],
        [0.106, -3.162, 6.5],
        [-1.42, -3.764, 6.894],
        [-4.346, -3.817, 6.894],
      ]
  return [
    station(b, 5.953).toArray(),
    station(b, 6.576).toArray(),
    ...elbow,
    [-10.676, -3.817, tail[b].z],
    [-11.594, -3.817, tail[b].z],
  ]
}

export const branch = (b) => ({
  tail: tail[b],
  jet,
  junction: station(b, 0.425).toArray(),
  mid: station(b, 3.35).toArray(),
  main: pipePoints(b),
  offset: 540 + 120 * b,
})
