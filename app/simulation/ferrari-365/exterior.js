import { M, PI, cylinder, disc, box, ring, bolt, path } from '../core/metal.js'
import { lightAlloy, alloy, nickel, heated, strut, hose, band } from '../core/hardware.js'
import { endPlate } from '../core/casting.js'
import { sprockets } from './dimensions.js'
import { exhaustPoints, branch } from './routing.js'
export * from './admission.js'
export { wheels, belt, accessory, coolant, oilPump } from '../ferrari-250/exterior.js'
const sides = [-1, 1]
const enamel = M.enamel.clone()
enamel.color.set(0xed541b)
export function oilFilters(g) {
  box(g, alloy, 9.957, 4.972, 0, 1.393, 0.49, 3.734, 0.156)
  for (const d of sides) {
    const z = d * 0.944
    disc(g, M.plate, 10.171, 5.291, z, 0.764, 0.319)
    disc(g, enamel, 10.171, 6.189, z, 0.709, 1.745, 'y', 0.118)
    ring(g, M.rim, 10.171, 5.397, z, 0.744, 0.667, 0.106)
    ring(g, enamel, 10.171, 7.015, z, 0.577, 0.533, 0.14)
    for (const y of [6.141, 6.383]) ring(g, M.ceramic, 10.171, y, z, 0.718, 0.698, 0.071)
  }
}
export function timingCover(g) {
  const face = [
    [-1.32, -1.058],
    [1.32, -1.058],
    [6.021, 5.488],
    [6.033, 6.813],
    [3.391, 8.561],
    [-3.391, 8.561],
    [-6.033, 6.813],
    [-6.021, 5.488],
  ]
  endPlate(g, alloy, face, 9.067, 1.258, [], 0.093)
  disc(g, M.cast, 9.573, 0, 0, 1.676, 0.726, 'x')
  ring(g, lightAlloy, 9.984, 0, 0, 1.419, 0.763, 0.152, 'x')
  for (const [z, y] of sprockets) {
    disc(g, lightAlloy, 9.684, y, z, 1.093, 0.283, 'x')
    disc(g, M.cast, 9.852, y, z, 0.793, 0.154, 'x')
    disc(g, M.plate, 9.946, y, z, 0.596, 0.142, 'x')
    ring(g, M.rim, 10.015, y, z, 0.514, 0.442, 0.047, 'x')
    for (let i = 0; i < 8; i++)
      bolt(g, 9.833, y + 0.948 * Math.cos((i * PI) / 4), z + 0.948 * Math.sin((i * PI) / 4), 0.087, 'x')
  }
  for (const d of sides) {
    strut(g, lightAlloy, [9.758, 0, 1.36 * d], [9.758, 5.491, 5.145 * d], 0.144, 0.206)
    for (let i = 1; i <= 5; i++) bolt(g, 9.821, i, d * (1.344 + i * 0.659), 0.116, 'x')
  }
}
function manifold(g, b) {
  const route = branch(b)
  for (let n = b * 6 + 1; n <= b * 6 + 6; n++) {
    const pts = exhaustPoints(n)
    const curve = hose(g, [...pts, ...route.inlet(n)], 0.336, 0, n % 2 ? nickel : heated)
    for (const t of [0.03, 0.91]) band(g, curve, t, 0.336, 0.055)
  }
  for (const n of [6 * b + 1, 6 * b + 4]) {
    const [start, neck] = route.inlet(n)
    cylinder(g, heated, start[0] + 0.24, start[1], start[2], 0.807, 0.922, 'x', 36, 0.449)
    path(g, nickel, [start, neck, route.junction], 0.476, 21, 18)
  }
}
function outlet(g, b) {
  const r = branch(b),
    { y, z } = r.tail
  path(g, nickel, [r.junction, r.mid, ...r.main], 0.574, 22, 22)
  for (const x of [-10.223, -10.492]) ring(g, M.rim, x, y, z, 0.606, 0.541, 0.086, 'x')
  ring(g, M.steel, -11.212, y, z, 0.579, 0.493, 0.851, 'x')
  disc(g, M.shadow, -11.282, y, z, 0.504, 0.032, 'x')
  ring(g, M.polished, -11.598, y, z, 0.591, 0.49, 0.117, 'x')
}
export const exhaust = (g) => manifold(g, 0),
  exhaustB = (g) => manifold(g, 1)
export const pipe = (g) => outlet(g, 0),
  pipeB = (g) => outlet(g, 1)
