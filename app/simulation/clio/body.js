import { PI, group, box, disc, path } from '../core/metal.js'
import { range, mix, curve, patch, bar } from './surfaces.js'
import { flankParts, top, capZ } from './flank.js'
function bonnet(g, scoop, m) {
  const surface = (t, k) => {
    const x = mix(-1680, -790, t)
    const y = top(x) + 31 + 21 * (1 - k * k) + 10 * Math.sin(PI * t) * (1 - k * k)
    const bulge =
      curve(
        [
          [0, 0],
          [0.24, 2],
          [0.4, 16],
          [0.73, 37],
          [0.85, 35],
          [1, 0],
        ],
        t,
      ) *
      curve(
        [
          [0, 1],
          [0.21, 1],
          [0.27, 0.85],
          [0.32, 0.37],
          [0.37, 0],
        ],
        Math.abs(k),
      )
    return [x - (1 - k * k) * mix(88, 42, t), y + bulge, k * capZ(x)]
  }
  patch(g, m.paint, range(62), range(76, -1, 1), surface)
  const lip = (k, t) => {
    const [x, y, z] = surface(0, k)
    return [x - 7 * Math.sin(t * PI), y - t * 16, z]
  }
  patch(g, m.paint, range(56, -1, 1), range(5), lip)
  path(
    g,
    m.black,
    range(34, -1, 1).map((k) => lip(k, 1)),
    2.4,
    50,
    6,
  )
  for (const s of [-1, 1]) {
    path(
      g,
      m.black,
      range(17).map((t) => surface(t, s)),
      3,
      24,
      7,
    )
    path(
      g,
      m.paint,
      range(17).map((t) => surface(t, s * 0.91)),
      3,
      24,
      7,
    )
  }
  for (const s of [-1, 1]) {
    path(
      g,
      m.iron,
      range(10, -0.77, 0.77).map((k) => {
        const [x, y, z] = surface(s === 1 ? 0.92 : 0.08, k)
        return [x, y - 12, z]
      }),
      10,
    )
    const [x, y, z] = surface(0.908, s * 0.535)
    box(g, m.trim, x, y + 3, z, 24, 10, 26, 4)
  }
  const vent = group(scoop, ...surface(0.762, 0))
  vent.rotation.z = 0.122
  box(vent, m.trim, 0, 4, 0, 100, 14, 345, 7)
  box(vent, m.black, 0, 12, 0, 76, 6, 319, 2)
  for (let i = -8; i <= 8; i++) box(vent, m.vinyl, 0, 15, 18 * i, 72, 5, 4)
  for (let i = -1; i <= 1; i++) box(vent, m.vinyl, 20 * i, 15, 0, 4, 6, 311)
  for (const s of [-1, 1])
    path(
      g,
      m.iron,
      range(16, 0.08, 0.94).map((t) => {
        const [x, y, z] = surface(t, s * 0.8)
        return [x, y - 15, z]
      }),
      10,
    )
}
function topShell(part, m) {
  const roof = part('roof', [0, 800, 0])
  const profile = [
    [-215, 1288],
    [-165, 1308],
    [-86, 1322],
    [30, 1329],
    [200, 1335],
    [443, 1337],
    [780, 1335],
    [1050, 1329],
    [1195, 1320],
    [1281, 1304],
  ]
  patch(roof, m.paint, profile, range(44, -1, 1), ([x, y], k) => [
    x,
    y + 35 * (1 - k * k) - 19 * k ** 24,
    k * 633,
  ])
  for (const s of [-1, 1]) {
    path(
      roof,
      m.trim,
      profile.map(([x, y]) => [x, y + 9, s * 574]),
      5,
      32,
      8,
    )
    path(
      roof,
      m.paint,
      profile.map(([x, y]) => [x, y - 14, s * 630]),
      14,
      28,
      10,
    )
    path(
      roof,
      m.paint,
      [
        [-790, 818, s * 739],
        [-507, 1069, s * 688],
        [-274, 1253, s * 642],
        [-179, 1296, s * 627],
      ],
      24,
      20,
    )
  }
  const aerial = part('aerial', [0, 1100, 0])
  bar(aerial, m.trim, [-118, 1356, 0], [548, 1570, 0], 3.7)
  disc(aerial, m.trim, -118, 1354, 0, 27, 22, 'y', 3)
  const glass = part('windshield', [-475, 608, 0])
  const screen = (t, k) => [
    mix(-785, -207, t) - (1 - k * k) * (63 - 34 * t) - 24 * Math.sin(t * PI),
    mix(837, 1290, t) + 33 * (1 - k * k) + 19 * Math.sin(t * PI),
    k * mix(733, 621, t),
  ]
  patch(glass, m.glass, range(14), range(34, -1, 1), screen)
  for (const s of [0, 1]) {
    path(
      glass,
      m.trim,
      range(18, -1, 1).map((k) => screen(s, k)),
      11,
    )
    path(
      glass,
      m.trim,
      range(12).map((t) => screen(t, 2 * s - 1)),
      12,
    )
  }
  const wipers = part('wipers', [-825, 694, 0])
  for (const k of [-0.47, 0.38]) {
    const p = (t, u) => {
      const [x, y, z] = screen(t, u)
      return [x - 12, y + 9, z]
    }
    bar(wipers, m.trim, p(0.01, k - 0.25), p(0.087, k + 0.05), 7)
    path(
      wipers,
      m.black,
      range(11, -0.3, 0.32).map((u) => p(0.087 + 0.13 * u, k + u)),
      8,
      14,
      8,
    )
  }
}
export function body(part, m) {
  for (const [name, side] of [
    ['L', 1],
    ['R', -1],
  ]) {
    flankParts(part, m, name, side)
  }
  bonnet(part('hood', [-415, 645, 0], [-803, 840, 0]), part.attach('scoop', [-455, 921, 0], 'hood'), m)
  topShell(part, m)
}
