import { V } from '../core/metal.js'
import { centerX } from './catalog.js'

// The crankshaft runs along X. +Z points towards the vehicle's firewall.
// Shared centreline for the metalwork, section, sensor and flowing gas.
export const slope = V(0, -0.8, 0.6),
  normal = V(0, 0.6, 0.8)
export const station = (s, h = 0, dx = 0) =>
  V(-1.25 + dx, 3.54, 3.55)
    .addScaledVector(slope, s)
    .addScaledVector(normal, h)
export const joint = 2.36
export const probe = 1.09
export const junction = station(0.48).toArray()
export function exhaustPoints(n) {
  const x = centerX(n)
  const i = 2.5 - n
  const a = i * 0.637
  return [
    [x, 5.815, 1.977],
    [x, 5.8, 2.52],
    [x * 0.944 - 0.127, 5.548, 3.026],
    [x * 0.764 - 0.56, 4.976, 3.341],
    [x * 0.469 - 0.936, 4.175, 3.43],
    station(0, 0, a).toArray(),
    station(0.24, 0, a * 0.81).toArray(),
  ]
}
export const tail = V(-1.25, -2.445, 10.36),
  jet = V(0, 0, 1)
export function pipePoints() {
  return [
    station(joint).toArray(),
    station(3.12).toArray(),
    station(5.43).toArray(),
    station(6.51).toArray(),
    [-1.25, -2.133, 7.99],
    [-1.25, -2.427, 8.805],
    [-1.25, -2.445, 9.78],
  ]
}

export const branch = () => ({
  tail,
  jet,
  junction,
  mid: station(1.38).toArray(),
  main: pipePoints(),
  offset: 0,
})
