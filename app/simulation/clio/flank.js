import { PI, group, box, disc, path } from '../core/metal.js'
import { front, rear, range, mix, patch, panel, bar, decal } from './surfaces.js'

const belt = (x) => 817 + 0.038 * (x + 790)
export const top = (x) => (x < -790 ? 817 + 0.121 * (x + 790) - 0.000024 * (x + 790) ** 2 : belt(x))
export const capZ = (x) => mix(632, 706, (x + 1680) / 890)
const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
const glassZ = (y) => 751 - (y - 815) * 0.249
const fixed = (x, y) => [x, y, glassZ(y)]
export function width(x, y) {
  const d = Math.min(Math.abs(x - front), Math.abs(x - rear))
  const f = 1 - smooth(298, 506, d)
  const crown = 778 - 0.000171 * (y - 570) ** 2 - 20 * smooth(720, 840, y) - 7 * smooth(505, 483, y)
  const shoulder = 48 - 9 * smooth(360, 665, y) - 39 * smooth(643, 746, y)
  const shell = crown + shoulder * f - 31 * smooth(1520, 1750, Math.abs(x))
  return mix(shell, glassZ(y), smooth(belt(x) - 68, belt(x), y))
}
const point = (x, y, d = 0) => [x, y, width(x, y) + d]
function flank(g, m, a, b, c) {
  const edge = c === front ? 535 : 561
  const bottom = (x) => {
    const base = c && (c === front ? x < c : x > c) ? edge : 240
    const v = x - c
    if (!c || Math.abs(v) > 335) return base
    return Math.max(base, 290 + Math.sqrt(335 ** 2 - v * v))
  }
  const xs = range(72, a, b)
  if (c) xs.push(...range(80, 0, PI).map((t) => c + 335 * Math.cos(t)), c - 335.1, c + 335.1)
  xs.sort((x, y) => x - y)
  const geom = patch(g, m.paint, xs, range(46), (x, t) => point(x, mix(bottom(x), top(x), t))).geometry
  // Surface derivatives remain independent of where the wheel opening clips the sheet.
  const { position: p, normal: n } = geom.attributes
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i)
    n.setXYZ(i, width(x - 0.5, y) - width(x + 0.5, y), width(x, y - 0.5) - width(x, y + 0.5), 1)
  }
  geom.normalizeNormals()
  if (c) {
    const t0 = Math.asin((edge - 290) / 335)
    const ts = range(68, c === front ? 0 : t0, c === front ? PI - t0 : PI)
    patch(
      g,
      m.paint,
      ts,
      [
        [351, 0],
        [342, 4],
        [335, 3],
        [332, -3],
        [332, -25],
      ],
      (t, [r, d]) => point(c + r * Math.cos(t), 290 + r * Math.sin(t), d),
    )
  }
  for (const x of [a, b]) {
    if ((x === a && c === front) || (x === b && c === rear)) continue
    const ys = range(24, bottom(x), top(x))
    patch(g, m.paint, [0, 1], ys, (u, y) => point(x, y, -u * 49))
    path(
      g,
      m.black,
      ys.map((y) => point(x, y, -1)),
      2.9,
      24,
      7,
    )
  }
}
function molding(g, m, a, b) {
  const ys = [
    [-22, -4],
    [-20, 6],
    [-15, 12],
    [9, 17],
    [14, 16],
    [19, 10],
    [21, -2],
  ]
  patch(g, m.trim, range(48, a, b), ys, (x, [v, d]) => point(x, 484 + x * 0.026 + v, d))
  path(
    g,
    m.vinyl,
    range(18, a, b).map((x) => point(x, 497 + x * 0.026, 16)),
    2.4,
  )
  for (const x of [a, b]) patch(g, m.trim, [0, 1], ys, (u, [v, d]) => point(x, 484 + x * 0.026 + v, d * u))
}
function liner(g, m, c) {
  const ts = range(68, 0, PI)
  patch(
    g,
    m.black,
    ts,
    [
      [333, -5],
      [339, -17],
      [349, -35],
      [350, -225],
      [325, -253],
    ],
    (t, [r, d]) => {
      const x = c + r * Math.cos(t),
        y = 290 + r * Math.sin(t)
      return [x, y, Math.min(803, width(x, y)) + d]
    },
  )
  panel(
    g,
    m.black,
    ts.map((t) => [c + 340 * Math.cos(t), 290 + 340 * Math.sin(t)]),
    (x, y) => [x, y, 548],
  )
  for (const s of [-1, 1]) box(g, m.black, c + s * 337, 271, 681, 14, 57, 244, 6)
}
// A planar window ring with tangent quadratic corners. Keep the seal and glass separable.
function frame(g, pane, m, outline, window) {
  const contour = []
  window.forEach(([x, y, r], i) => {
    const p = (j) => {
      const [a, b] = window[(i + j + window.length) % window.length]
      const t = Math.min(0.48, r / Math.hypot(a - x, b - y))
      return [mix(x, a, t), mix(y, b, t)]
    }
    const a = p(-1),
      b = p(1)
    for (const t of range(8))
      contour.push([0, 1].map((k) => mix(mix(a[k], k ? y : x, t), mix(k ? y : x, b[k], t), t)))
  })
  panel(g, m.paint, outline, fixed, contour)
  panel(pane, m.glass, contour, fixed)
  const projected = contour.map((p) => fixed(...p))
  // Straight sections of the seal are sampled explicitly to avoid spline overshoot.
  for (let i = 0; i < projected.length; i++)
    bar(pane, m.trim, projected[i], projected[(i + 1) % projected.length], 12)
}
function door(g, pane, trim, handle, m) {
  flank(g, m, -787, 490)
  box(trim, m.vinyl, -141, 535, 708, 1220, 531, 60, 28)
  box(trim, m.cloth, -147, 613, 675, 1090, 247, 26, 13)
  box(trim, m.trim, -240, 518, 648, 540, 58, 50, 21)
  disc(trim, m.black, -557, 425, 665, 80, 15, 'z', 6)
  for (let i = -5; i <= 5; i++)
    box(trim, m.iron, -557, 425 + i * 12, 655, 2 * Math.sqrt(71 ** 2 - (i * 12) ** 2), 3, 3)
  const h = group(handle, 300, 763, width(300, 763))
  h.rotation.x = -0.24
  box(h, m.black, 0, 0, 0, 163, 58, 15, 7)
  box(h, m.trim, 0, 7, 9, 147, 36, 13, 6)
  box(h, m.vinyl, 0, 22, 14, 132, 5, 7, 2)
  disc(h, m.trim, 119, -15, 2, 17, 8, 'z', 2)
  disc(h, m.chrome, 119, -15, 7, 12, 4, 'z', 1)
  box(h, m.black, 119, -15, 10, 3, 14, 2)
  const outer = [
    [-790, 817],
    [-325, 1206],
    [-241, 1261],
    [-156, 1293],
    [-62, 1306],
    [215, 1315],
    [461, 1314],
    [491, belt(491)],
  ]
  frame(g, pane, m, outer, [
    [-679, 844, 37],
    [-258, 1189, 80],
    [-147, 1241, 55],
    [-23, 1258, 47],
    [411, 1264, 32],
    [432, 889, 20],
  ])
  path(
    g,
    m.black,
    outer.map((p) => fixed(...p)),
    4,
    46,
  )
  bar(g, m.trim, fixed(-762, 831), fixed(480, 877), 10)
  panel(
    g,
    m.trim,
    [
      [-744, 828],
      [-571, 954],
      [-509, 842],
    ],
    (x, y) => [x, y, glassZ(y) + 9],
  )
  panel(
    g,
    m.trim,
    [
      [398, 1277],
      [460, 1291],
      [490, 870],
      [424, 871],
    ],
    (x, y) => [x, y, glassZ(y) + 2],
  )
}
function mirror(g, m) {
  const base = group(g, -600, 909, 864)
  base.rotation.y = 0.18
  box(base, m.trim, 0, -33, -103, 114, 42, 147, 19)
  const shape = (angle, [x, b, h]) => {
    const pow = (t) => Math.sign(t) * Math.abs(t) ** 0.64
    const z = pow(Math.cos(angle))
    return [x + 6 * z, -6 * z + pow(Math.sin(angle)) * h, z * b]
  }
  const ts = range(54, 0, 2 * PI)
  patch(
    base,
    m.paint,
    ts,
    [
      [-65, 0, 0],
      [-60, 43, 23],
      [-53, 69, 39],
      [-42, 86, 52],
      [-26, 96, 60],
      [-6, 101, 63],
      [19, 102, 64],
    ],
    shape,
  )
  patch(
    base,
    m.trim,
    ts,
    [
      [18, 102, 64],
      [29, 103, 63],
      [37, 98, 59],
      [36, 89, 51],
      [25, 88, 50],
    ],
    shape,
  )
  patch(
    base,
    m.chrome,
    ts,
    [
      [31, 0, 0],
      [28, 88, 50],
    ],
    shape,
  )
}
function quarter(g, pane, m, side) {
  flank(g, m, 496, 1724, rear)
  const outer = [
    [496, belt(496)],
    [467, 1314],
    [1020, 1311],
    [1183, 1303],
    [1281, 1287],
    [1356, 1222],
    [1587, 965],
    [1635, belt(1635)],
  ]
  frame(g, pane, m, outer, [
    [520, 890, 25],
    [499, 1264, 26],
    [1013, 1254, 74],
    [1119, 1194, 58],
    [1270, 987, 84],
    [1236, 915, 42],
  ])
  for (const [x, y] of [
    [540, 935],
    [526, 1218],
    [1207, 994],
  ])
    disc(pane, m.trim, x, y, glassZ(y) + 4, 10, 7, 'z')
  panel(
    g,
    m.paint,
    [
      [1635, belt(1635)],
      [1587, 965],
      [1724, 799],
      [1724, belt(1724)],
    ],
    fixed,
  )
  path(
    g,
    m.black,
    outer.slice(4).map((p) => fixed(...p)),
    4,
  )
  if (side < 0) {
    const cap = group(g, 1477, 696, width(1477, 696))
    cap.rotation.x = -0.57
    disc(cap, m.trim, 0, 0, 1, 65, 6, 'z', 2)
    disc(cap, m.paint, 0, 0, 6, 60, 7, 'z', 2)
    disc(cap, m.chrome, 0, 0, 11, 9, 5, 'z')
  }
  box(g, m.vinyl, 992, 716, 666, 948, 269, 51, 25)
  box(g, m.cloth, 778, 709, 637, 466, 177, 29, 14)
  box(g, m.trim, 788, 829, 656, 501, 43, 86, 20)
  box(g, m.trim, 1456, 577, 570, 419, 347, 66, 33)
  const label = decal(g, 'Williams', 689, 564, 786, 195, 46, 0.056, '#f8cb6c', 'italic bold', true)
  if (label && side < 0) label.scale.x = -1
}
function wing(g, m) {
  flank(g, m, -1680, -793, front)
  patch(g, m.paint, range(58, -1680, -793), range(14), (x, t) => {
    const y = top(x)
    return [x, y + 31 * t + 7 * Math.sin(t * PI), mix(width(x, y), capZ(x), t)]
  })
}
export function flankParts(part, m, name, side) {
  function build(key, d, parent, y = 0) {
    const pos = [0, y, side * d]
    const g = group(
      parent
        ? part.attach(key + name, pos, parent + name)
        : part(key + name, pos, key === 'door' ? [-775, 524, side * 757] : undefined),
    )
    g.scale.z = side
    return g
  }
  wing(build('wing', 674), m)
  const signal = build('signal', 1040)
  box(signal, m.trim, -889, 622, 818, 85, 40, 12, 6)
  box(signal, m.amber, -890, 622, 825, 65, 31, 11, 5)
  door(
    build('door', 958),
    build('pane', 1030, 'door', 471),
    build('card', 629, 'door', -106),
    build('handle', 1230, 'door'),
    m,
  )
  mirror(build('mirror', 1370, 'door', 254), m)
  molding(build('rub', 1360, 'door', -265), m, -784, 490)
  quarter(build('quarter', 647), build('quartz', 766, undefined, 515), m, side)
  molding(build('strip', 1020, undefined, -251), m, 498, 941)
  liner(build('linerF', 378, undefined, -175), m, front)
  liner(build('linerB', 378, undefined, -175), m, rear)
  const rocker = build('sill', 395)
  patch(
    rocker,
    m.paint,
    range(76, -836, 967),
    [
      [191, 716],
      [195, 768],
      [208, 788],
      [236, 798],
      [254, 788],
      [261, 753],
    ],
    (x, [y, z]) => [x, y + x * 0.009, z + 20 * smooth(609, 874, Math.abs(x))],
  )
  box(rocker, m.trim, 65, 188, 732, 1790, 19, 88, 7).rotation.z = 0.009
}
