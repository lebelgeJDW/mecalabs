import { M, group, disc, box, bolt, ring, cylinder, path, lathe } from '../core/metal.js'
import { heated, nickel, oriented } from '../core/hardware.js'
import { bankAngle } from './catalog.js'
import { branch, exhaustPoints } from './routing.js'

function manifold(g, s) {
  const first = s > 0 ? 1 : 5
  const { junction, mid } = branch(s < 0)
  for (let n = first; n < first + 4; n++) {
    const pts = exhaustPoints(n)
    path(g, n % 2 ? nickel : heated, [...pts, junction], 0.331, 50, 20)
    const foot = group(g, ...pts[0])
    foot.rotation.x = bankAngle(n)
    ring(foot, nickel, 0, 0, 0.12 * s, 0.426, 0.29, 0.248, 'z')
    ring(foot, heated, 0, 0, 0.36 * s, 0.35, 0.291, 0.102, 'z')
  }
  path(g, heated, [junction, mid], 0.555, 8, 24)
  ring(g, nickel, ...mid, 0.659, 0.471, 0.193, 'x')
}

function catalystFor(g, s) {
  const { mid, main } = branch(s < 0)
  const [, y, z] = mid
  lathe(
    g,
    nickel,
    0,
    y,
    z,
    [
      [0.492, main[1][0]],
      [0.53, main[1][0]],
      [0.802, -8.51],
      [0.848, -8.43],
      [0.848, -7.12],
      [0.804, -7.02],
      [0.545, mid[0]],
      [0.492, mid[0]],
      [0.492, main[1][0]],
    ],
    'x',
  )
  for (const x of [-8.38, -7.18]) ring(g, heated, x, y, z, 0.883, 0.813, 0.087, 'x')
  disc(g, M.bronze, -7.78, y, z, 0.519, 0.193, 'x')
  for (let j = 0; j < 7; j++) ring(g, heated, -8.86 + j * 0.058, y, z, 0.58, 0.485, 0.036, 'x', 0.009, 32)
  for (const x of [-8.51, -7.08]) {
    disc(g, M.rim, x, y + 0.82, z, 0.162, 0.238, 'y', 0.01, 6)
    disc(g, M.deep, x, y + 1.01, z, 0.122, 0.21)
  }
}
function tip(g, x, y, z, r) {
  ring(g, M.steel, x + 0.55, y, z, r, r - 0.13, 1.1, 'x')
  ring(g, M.bright, x + 0.054, y, z, r + 0.023, r - 0.083, 0.108, 'x')
  disc(g, M.shadow, x + 0.42, y, z, r - 0.093, 0.029, 'x')
}

function outlet(g, s) {
  const { main, tail } = branch(s < 0)
  path(g, heated, main.slice(1), 0.524, 52, 24)
  const actuator = oriented(g, main[4], [-0.4, 0.25, -s])
  ring(actuator, nickel, 0, 0, 0, 0.602, 0.485, 0.44, 'z')
  cylinder(actuator, M.bright, 0, -0.632, 0, 0.098, 0.36)
  disc(actuator, M.deep, 0, -0.85, 0, 0.336, 0.323)
  bolt(actuator, 0, 0.636, 0, 0.126, 'y')
  tip(g, ...tail.toArray(), 0.706)
}

export function silencer(g) {
  const boxCenter = [-10.21, 5.63, 0]
  for (const s of [-1, 1]) {
    const { main } = branch(s < 0)
    path(
      g,
      heated,
      [main[3], [-9.87, 4.1, 5.94 * s], [-10.19, 5.36, 5.03 * s], [-10.21, 5.63, 4.24 * s]],
      0.39,
      26,
      20,
    )
    box(g, nickel, -10.21, 5.63, 2.52 * s, 2.06, 1.766, 3.92, 0.704)
    for (const z of [1.01, 3.98]) box(g, heated, -10.21, 5.63, z * s, 2.134, 1.841, 0.142, 0.064)
    ring(g, nickel, -10.21, 5.63, 0.66 * s, 0.522, 0.392, 0.44, 'z')
  }
  cylinder(g, heated, ...boxCenter, 0.439, 1.46, 'z')
  path(
    g,
    nickel,
    [boxCenter, [-10.59, 5.36, 0], [-11.3, 4.64, 0], [-11.8, 4.52, 0], [-12.22, 4.52, 0]],
    0.454,
    30,
    22,
  )
  tip(g, -12.72, 4.52, 0, 0.588)
}

export const exhaust = (g) => manifold(g, 1),
  exhaustB = (g) => manifold(g, -1)
export const catalyst = (g) => catalystFor(g, 1),
  catalystB = (g) => catalystFor(g, -1)
export const pipe = (g) => outlet(g, 1),
  pipeB = (g) => outlet(g, -1)
