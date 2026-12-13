import { M, group, disc, ring, box, bolt, path, lathe } from '../core/metal.js'
import { heated, nickel } from '../core/hardware.js'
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

  // The stainless shield follows the outer tubes, clear of the individual outlets.
  const shield = group(g, -1.02, 2.59, 8.39 * s)
  shield.rotation.x = s * -0.22
  box(shield, M.rim, 0, 0, 0, 9.61, 1.49, 0.107, 0.045)
  for (let i = -4; i <= 4; i++) {
    box(shield, M.steel, i, 0, 0.068 * s, 0.115, 1.11, 0.049, 0.02)
    if (i % 2 === 0) bolt(shield, i, 0.54, 0.12 * s, 0.09, 'z')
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
  disc(g, M.bronze, -8.32, y, z, 0.502, 0.207, 'x')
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

  for (const d of [-1, 1]) {
    const z = tail.z + d * 0.48
    path(g, M.steel, [main.at(-2), [tail.x + 1.06, tail.y, z]], 0.39)
    tip(g, tail.x, tail.y, z, 0.47)
  }
}
export const exhaust = (g) => manifold(g, 1),
  exhaustB = (g) => manifold(g, -1)
export const cat = (g) => catalystFor(g, 1),
  catB = (g) => catalystFor(g, -1)
export const pipe = (g) => outlet(g, 1),
  pipeB = (g) => outlet(g, -1)
