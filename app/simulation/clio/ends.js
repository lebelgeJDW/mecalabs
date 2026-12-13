import { width, top } from './flank.js'
import { optics } from './optics.js'
import { PI, group, box, disc, path } from '../core/metal.js'
import { mix, patch, range, curve, bar, decal, diamond } from './surfaces.js'

// A bumper profile sweeps around the corners and returns to the wheel opening.
function bumper(g, m, sign, part) {
  const nose = sign < 0
  const p = nose
    ? [
        [0, 1842, 0],
        [0.4, 1831, 356],
        [0.7, 1803, 620],
        [0.81, 1784, 711],
        [0.86, 1758, 761],
        [0.89, 1729, 785],
        [0.92, 1687, 795],
        [1, 1395, 810],
      ]
    : [
        [0, 1839, 0],
        [0.44, 1836, 389],
        [0.72, 1812, 654],
        [0.82, 1793, 733],
        [0.88, 1765, 768],
        [0.93, 1725, 784],
        [1, 1540, 798],
      ]
  const section = (t, y, offset) => {
    const a = Math.abs(t)
    let x = curve(
      p.map(([u, x]) => [u, x]),
      a,
    )
    let z = curve(
      p.map(([u, , z]) => [u, z]),
      a,
    )
    const end = nose ? 1170 : 1302
    const radius = 337
    if (a > 0.93) {
      const f = (a - 0.93) / 0.07
      x = mix(nose ? 1680 : 1725, end + Math.sqrt(radius ** 2 - Math.max(0, y - 290) ** 2), f)
      z = mix(nose ? 795 : 784, 814, f)
    }
    x += offset * Math.min(1, (1 - a) * 7)
    z += offset * Math.min(1, a ** 6 * 3) * Math.min(1, (1 - a) * 10 + 0.23)
    return [sign * x, y, Math.sign(t) * z]
  }
  const edge = nose ? 448 : 523
  const run = (mat, profile) => patch(g, mat, range(220, -1, 1), profile, (t, [y, d]) => section(t, y, d))
  run(m.trim, [
    [edge - 19, -4],
    [edge - 17, 5],
    [edge - 10, 9],
    [edge + 8, 9],
    [edge + 17, 5],
    [edge + 19, -4],
  ])
  run(m.paint, [
    [edge + 18, -3],
    [edge + 29, 0],
    [edge + 48, -2],
    [nose ? 551 : 578, -15],
    [nose ? 563 : 587, -30],
    [nose ? 563 : 587, -75],
  ])
  run(m.paint, [
    [nose ? 185 : 285, -18],
    [nose ? 218 : 300, -7],
    [nose ? 239 : 314, -4],
    [nose ? 272 : 338, -23],
    [edge - 54, -9],
    [edge - 29, 0],
    [edge - 18, -3],
  ])
  run(m.trim, [
    [nose ? 153 : 259, -43],
    [nose ? 162 : 267, -25],
    [nose ? 185 : 285, -17],
  ])
  const plate = group(
    part(nose ? 'plateF' : 'plateB', [sign * 1215, -320, 0]),
    sign * 1846,
    nose ? 413 : 409,
    0,
  )
  plate.rotation.y = (sign * PI) / 2
  box(plate, m.black, 0, 0, 0, 539, 126, 19, 7)
  box(plate, nose ? m.white : m.fog, 0, 0, 11, 515, 103, 7, 3)
  decal(plate, 'CLIO  WILLIAMS', 0, 0, 16, 476, 76, 0, '#10151f', '900')
  for (const s of [-1, 1]) {
    disc(plate, m.steel, 246 * s, 0, 16, 5, 4, 'z')
    if (!nose) continue
    const fog = group(part(s === 1 ? 'fogL' : 'fogR', [-1092, -292, s * 354]), -1789, 333, s * 555)
    fog.rotation.y = -PI / 2 + s * 0.147
    box(fog, m.trim, 0, 0, -13, 249, 139, 52, 21)
    box(fog, m.black, 0, 0, 12, 216, 108, 16, 8)
    box(fog, m.steel, 0, 0, 20, 185, 93, 7, 3)
    patch(fog, optics('fog'), range(18), range(8), (u, v) => [
      (u - 0.5) * 178,
      (v - 0.5) * 85,
      24 + 4 * Math.sin(u * PI) * Math.sin(v * PI),
    ])
    for (const dx of [-99, 99]) disc(fog, m.cast, dx, 0, 20, 4, 4, 'z', 1)
  }
  if (nose) {
    g = part('lowerGrille', [-1176, -478, 0])
    box(g, m.black, -1832, 295, 0, 32, 115, 815, 15)
    for (let i = -1; i <= 1; i++) box(g, m.trim, -1850, 297 + i * 29, 0, 11, 7, 798, 3)
    for (const z of [-277, -136, 136, 277]) box(g, m.vinyl, -1851, 296, z, 8, 105, 10, 3)
  }
}

function nose(part, m) {
  const grille = part('grille', [-609, 170, 0])
  const face = (z, y, d = 0) => [-1793 + 59 * (z / 692) ** 2 + (y - 585) * 0.19 - d, y, z]
  const across = range(42, -1, 1)
  patch(
    grille,
    m.trim,
    across,
    [
      [542, 763, 0],
      [559, 762, 5],
      [568, 742, 3],
      [582, 397, 0],
    ],
    (t, [y, w, d]) => face(w * t, y, d),
  )
  patch(grille, m.black, across, [556, 616], (t, y) => face(410 * t, y))
  patch(
    grille,
    m.paint,
    across,
    [
      [590, 389, 3],
      [601, 391, 10],
      [704, 407, 6],
      [724, 407, -2],
      [730, 406, -29],
    ],
    (t, [y, w, d]) => face(t * w, y - 10 * t * t, d),
  )
  path(
    grille,
    m.trim,
    range(20, -391, 391).map((z) => face(z, 583, 6)),
    4,
    22,
    8,
  )
  diamond(grille, m, -1794, 663, 0, 101, -PI / 2)
  for (const [name, s] of [
    ['L', 1],
    ['R', -1],
  ]) {
    const g = group(part('light' + name, [-585, 303, s * 323]))
    g.scale.z = s
    const lens = (u, v, d = 0) => {
      const z = mix(390 + 15 * v, 753 - 26 * v, u)
      return face(z, 563 + v * (157 - 18 * u), d - 31 * u ** 4 + 8 * Math.sin(v * PI))
    }
    const grid = range(42)
    patch(g, m.black, grid, range(10), (u, v) => lens(u, v, -4))
    patch(g, m.steel, grid, range(14, 0.03, 0.97), (u, v) => lens(u, v, 0))
    patch(g, optics('headlight'), range(29, 0.017, 0.737), range(12, 0.057, 0.954), (u, v) => lens(u, v, 3))
    patch(g, optics('indicator'), range(18, 0.754, 0.984), range(12, 0.054, 0.954), (u, v) => lens(u, v, 3))
    for (const v of [0.024, 0.978])
      path(
        g,
        m.trim,
        grid.map((u) => lens(u, v, 4)),
        4,
        28,
        8,
      )
    for (const u of [0, 0.745, 1])
      path(
        g,
        m.trim,
        range(8).map((v) => lens(u, v, 4)),
        3.9,
      )
    box(g, m.trim, -1628, 630, 540, 159, 137, 284, 16)
    patch(g, m.paint, grid, [0, 1], (u, v) => {
      const [x, y, z] = lens(u, 1)
      return [mix(x, -1670, v), mix(y, 737 - 31 * u, v), z]
    })
    patch(g, m.paint, range(10), range(15), (u, v) => {
      const [x, y, z] = lens(1, v)
      const h = mix(535, top(-1680), v)
      return [
        mix(x, -1680, u) - 8 * Math.sin(PI * u),
        mix(y, h, u),
        mix(z, width(-1680, h), u) + 6 * Math.sin(PI * u),
      ]
    })
  }
}
function tail(part, m) {
  const g = part('hatch', [762, 491, 0], [1261, 1304, 0])
  const screen = (t, k) => [
    mix(1744, 1274, t) + (1 - k * k) * 33 + 13 * Math.sin(t * PI),
    mix(817, 1288, t) + 26 * (1 - k * k),
    k * mix(716, 619, t),
  ]
  const pane = part.attach('backGlass', [830, 860, 0], 'hatch')
  patch(pane, m.glass, range(17), range(32, -1, 1), screen)
  for (const v of [0, 1]) {
    path(
      g,
      m.trim,
      range(17, -1, 1).map((k) => screen(v, k)),
      14,
    )
    path(
      g,
      m.paint,
      range(17).map((t) => screen(t, v * 2 - 1)),
      32,
    )
    path(
      g,
      m.trim,
      range(17).map((t) => screen(t, (v * 2 - 1) * 0.92)),
      10,
    )
  }
  for (const v of range(9, 0.12, 0.87))
    path(
      pane,
      m.iron,
      range(14, -0.91, 0.91).map((k) => screen(v, k)),
      1.1,
      18,
      6,
    )
  const spoiler = part.attach('spoiler', [1024, 1064, 0], 'hatch')
  box(spoiler, m.paint, 1312, 1308, 0, 134, 54, 1250, 23).rotation.z = -0.13
  box(spoiler, m.black, 1342, 1280, 0, 84, 21, 1210, 8)
  patch(
    g,
    m.paint,
    range(38, -1, 1),
    [
      [566, 734, 1762],
      [588, 725, 1795],
      [774, 712, 1787],
      [809, 711, 1761],
      [845, 704, 1713],
    ],
    (k, [y, w, x]) => [x - 59 * k * k, y, k * w],
  )
  box(g, m.trim, 1781, 635, 0, 45, 91, 1168, 13)
  box(g, m.black, 1808, 713, 0, 11, 53, 184, 5)
  disc(g, m.chrome, 1816, 714, 0, 13, 9, 'x')
  decal(g, 'RENAULT', 1807, 637, 323, 314, 47, PI / 2)
  decal(g, 'Clio', 1807, 637, -395, 142, 48, PI / 2, '#edeae2', 'italic bold')
  decal(g, 'Williams', 1796, 730, 305, 211, 47, PI / 2, '#f9d782', 'italic bold', true)
  const wipe = part.attach('rearWiper', [1253, 659, 0], 'hatch')
  bar(wipe, m.trim, [1775, 816, 51], [1690, 929, -129], 10)
  bar(wipe, m.trim, [1711, 912, -386], [1683, 944, 132], 8)
  for (const [name, s] of [
    ['L', 1],
    ['R', -1],
  ]) {
    const lamp = group(part('tail' + name, [705, 206, s * 555]))
    lamp.scale.z = s
    const rows = [
      [572, m.trim],
      [589, m.lens],
      [639, m.iron],
      [648, m.red],
      [689, m.red],
      [743, m.red],
      [760, m.trim],
      [780, m.trim],
    ]
    const wrap = [
      [1774, 471],
      [1767, 560],
      [1757, 670],
      [1740, 739],
      [1710, 764],
      [1650, 787],
      [1596, 808],
    ]
    box(lamp, m.black, 1691, 673, 614, 118, 191, 248, 19)
    patch(lamp, m.black, wrap, [572, 780], ([x, z], y) => [x + 18 - (y - 575) * 0.047, y, z + 1])
    patch(lamp, optics('tail'), wrap, range(16, 586, 763), ([x, z], y) => [
      x + 21 - (y - 575) * 0.047,
      y,
      z + 4,
    ])
    for (const [y] of rows) seamLine(lamp, wrap, y, m.trim)
  }
}
function seamLine(g, wrap, y, mat) {
  path(
    g,
    mat,
    wrap.map(([x, z]) => [x + 23 - (y - 575) * 0.047, y, z + 5]),
    2.4,
    18,
    6,
  )
}
export function ends(part, m) {
  bumper(part('bumper', [-860, -160, 0]), m, -1, part)
  bumper(part('rearBumper', [891, -172, 0]), m, 1, part)
  nose(part, m)
  tail(part, m)
}
