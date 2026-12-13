import { CatmullRomCurve3 } from 'three'
import { M, V, box, bolt, ring, disc, path } from '../core/metal.js'
import { lightAlloy, nickel, heated, oriented } from '../core/hardware.js'
import { branch, exhaustPoints } from './routing.js'
export { rotors, intake, throttle, coil, harness, cover, pumps, rail, distributors } from './admission.js'
export const wheels = {}

export function oilPump(g) {
  box(g, lightAlloy, 8.52, -1.711, 0, 2.489, 1.127, 3.682, 0.212)
  for (const z of [-1.12, 0, 1.12]) {
    disc(g, M.cast, 9.739, -1.693, z, 0.59, 0.491, 'x')
    ring(g, M.rim, 9.973, -1.693, z, 0.56, 0.373, 0.087, 'x')
    bolt(g, 10.031, -1.693, z, 0.218, 'x')
  }
}
function manifold(g, b) {
  for (let n = 1 + b * 6; n <= 6 + b * 6; n++) {
    const pts = [...exhaustPoints(n), branch(b).junction]
    path(g, n % 2 === 0 ? nickel : heated, pts, 0.307, 52, 16)
    const curve = new CatmullRomCurve3(pts.map((pt) => V(...pt)))
    for (const t of [0.105, 0.542, 0.9]) {
      const collar = oriented(g, curve.getPoint(t).toArray(), curve.getTangent(t).toArray())
      ring(collar, M.steel, 0, 0, 0, 0.342, 0.291, 0.06, 'z', 0.009, 18)
    }
  }
}
function outlet(g, b) {
  const route = branch(b)
  const [x, y, z] = route.tail.toArray()
  path(g, nickel, [route.junction, route.mid, ...route.main], 0.543, 32, 28)
  ring(g, heated, x + 0.434, y, z, 0.563, 0.482, 0.862, 'x')
  ring(g, M.rim, x, y, z, 0.587, 0.489, 0.136, 'x')
  for (const dx of [0.813, 0.986, 1.09]) ring(g, M.steel, x + dx, y, z, 0.581, 0.512, 0.11, 'x')
  disc(g, M.shadow, x + 0.396, y, z, 0.493, 0.041, 'x')
}
export const exhaust = (g) => manifold(g, 0),
  exhaustB = (g) => manifold(g, 1)
export const pipe = (g) => outlet(g, 0),
  pipeB = (g) => outlet(g, 1)
