import { M, box, bolt, ring, disc, path } from '../core/metal.js'
import {
  lightAlloy,
  alloy,
  heated,
  nickel,
  oriented,
  accessory as buildAccessory,
  belt as buildBelt,
  hose,
  band,
} from '../core/hardware.js'
import { branch, exhaustPoints } from './routing.js'
import { dimensions } from './dimensions.js'
export {
  intake,
  throttle,
  runners,
  cover,
  airDuct,
  metering,
  rail,
  coil,
  distributors,
  harness,
} from './admission.js'

export const wheels = { pulley: [0, 0, 1.259], alternator: [2.156, 3.396, 0.796] }
export const accessory = (g, id) =>
  buildAccessory(g, id, wheels, { station: dimensions.pulleyX, depth: 1.602 })
export const belt = (g) => buildBelt(g, wheels, ['pulley', 'alternator'], dimensions.pulleyX, 0.276)

export function water(g) {
  box(g, alloy, 8.666, 2.683, -1.329, 1.832, 1.488, 2.02, 0.381)
  disc(g, lightAlloy, 9.509, 2.899, -1.329, 0.805, 0.767, 'x')
  ring(g, M.rim, 9.879, 2.899, -1.329, 0.739, 0.613, 0.129, 'x')
  bolt(g, 9.916, 2.899, -1.329, 0.232, 'x')
  disc(g, M.steel, 8.881, 3.665, -1.329, 0.486, 0.899)
}
export function coolant(g) {
  for (const s of [-1, 1]) {
    const outlet = hose(
      g,
      [
        [8.426, 2.757, -1.328],
        [7.38, 2.863, -1.417],
        [6.715, 2.745, 0.67 * s],
        [6.327, 2.341, 3.976 * s],
        [6.304, 1.616, 4.528 * s],
      ],
      0.233,
    )
    band(g, outlet, 0.942, 0.263, 0.174)
    const feed = hose(
      g,
      [
        [6.211, 1.68, 4.568 * s],
        [6.332, 2.323, 4.604 * s],
        [7.371, 2.846, 4.665 * s],
        [8.49, 2.86, 5.123 * s],
        [8.712, 2.881, 6.661 * s],
      ],
      0.286,
    )
    for (const t of [0.08, 0.88, 0.95]) band(g, feed, t, 0.312, 0.155)
  }
}
function manifold(g, b) {
  for (let n = 1 + b * 3; n <= 3 + b * 3; n++) {
    const pts = [...exhaustPoints(n), branch(b).junction]
    const curve = path(g, heated, pts, 0.322, 52, 16).geometry.parameters.path
    for (const t of [0.073, 0.386, 0.754, 0.889]) {
      const weld = oriented(g, curve.getPoint(t).toArray(), curve.getTangent(t).toArray())
      ring(weld, nickel, 0, 0, 0, 0.344, 0.317, 0.06, 'z', 0.009, 18)
    }
  }
  disc(g, M.steel, ...branch(b).junction, 0.563, 0.257, 'x')
}
function outlet(g, b) {
  const route = branch(b)
  const [x, y, z] = route.tail.toArray()
  path(g, nickel, [route.junction, route.mid, ...route.main], 0.446, 32, 28)
  box(g, heated, -11.019, -2.624, z, 2.133, 2.084, 1.624, 0.441)
  for (const dx of [-11.807, -10.26]) box(g, M.rim, dx, -2.624, z, 0.153, 2.128, 1.665, 0.07)
  ring(g, M.bright, x + 0.687, y, z, 0.512, 0.422, 1.377, 'x')
  ring(g, M.rim, x, y, z, 0.541, 0.418, 0.117, 'x')
  disc(g, M.shadow, x + 0.461, y, z, 0.427, 0.071, 'x')
}
export const exhaust = (g) => manifold(g, 0),
  exhaustInner = (g) => manifold(g, 1),
  exhaustB = (g) => manifold(g, 2),
  exhaustInnerB = (g) => manifold(g, 3)
export const pipe = (g) => outlet(g, 0),
  pipeInner = (g) => outlet(g, 1),
  pipeB = (g) => outlet(g, 2),
  pipeInnerB = (g) => outlet(g, 3)
