import * as T from 'three'
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js'
import { M, PI, group, mesh, extrusion, disc, ring, cylinder, bolt } from './metal.js'

// Work on one side at a time. Looking at the intake side reverses the order
// along the crankshaft. The two sides can carry completely different castings.
export function flank(parent, side) {
  const g = group(parent)
  if (side < 0) g.rotation.y = PI
  return g
}

// Horizontal sections in (x,z), ordered counterclockwise. Identical vertex
// counts allow the outer skin to change shape while the bores remain coaxial.
export function loft(g, material, levels) {
  const positions = [],
    indices = [],
    uv = []
  const n = levels[0][1].length
  for (const [j, [height, points]] of levels.entries()) {
    if (points.length !== n) throw Error('Incompatible casting profiles')
    for (let i = 0; i < n; i++) {
      const [x, z] = points[i]
      positions.push(x, height, z)
      uv.push(x + 0.41 * z, height + 0.31 * z)
      if (!j) continue
      const a = (j - 1) * n + i,
        b = (j - 1) * n + ((i + 1) % n)
      indices.push(a, a + n, b, b, a + n, b + n)
    }
    if (j === 0 || j === levels.length - 1) {
      const triangles = T.ShapeUtils.triangulateShape(
        points.map(([x, z]) => new T.Vector2(x, z)),
        [],
      )
      const k = n * j
      for (const [a, b, c] of triangles) indices.push(k + a, k + (j ? c : b), k + (j ? b : c))
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(indices)
  return mesh(g, toCreasedNormals(geo, 0.68), material)
}

export function port(x, z, r, length = 0, angle = 0) {
  const p = new T.Path()
  const dx = length * 0.5 * Math.cos(angle),
    dz = length * 0.5 * Math.sin(angle)
  p.absarc(x + dx, z + dz, r, angle + PI / 2, angle - PI / 2, true)
  p.absarc(x - dx, z - dz, r, angle - PI / 2, angle - 1.5 * PI, true)
  p.closePath()
  return p
}
function outline(points, holes) {
  const p = new T.Shape(points.map(([x, z]) => new T.Vector2(x, z)))
  p.closePath()
  p.holes = holes
  return p
}
// Extrusion is in local +Z, which points down after the rotation.
export function face(g, m, points, y, depth, holes = [], bevel = 0.012) {
  const a = extrusion(g, m, outline(points, holes), depth, 0, 0, 0, bevel, 1)
  a.rotation.x = PI / 2
  a.position.set(0, y, 0)
  return a
}
export function sidePad(g, m, points, z, depth, holes = [], bevel = 0.032) {
  return extrusion(g, m, outline(points, holes), depth, 0, 0, z, bevel, 2)
}
export function endPlate(g, m, points, x, depth, holes = [], bevel = 0.024) {
  // The drawing plane uses z horizontally and y vertically.
  const a = extrusion(g, m, outline(points, holes), depth, 0, 0, 0, bevel, 2)
  a.rotation.y = -PI / 2
  a.position.set(x + depth / 2, 0, 0)
  return a
}

// Variable radius along the cylinder row. The outside follows the water
// jackets and bulges locally around the vertical head-bolt columns.
export function cylinders(count, pitch, radius) {
  const half = (count * pitch) / 2
  const bores = Array.from({ length: count }, (_, i) => (i + 0.5) * pitch - half)
  const webs = Array.from({ length: count + 1 }, (_, i) => i * pitch - half)
  function contour(x, reach, waist, posts) {
    const t = Math.abs((Math.abs(x) % pitch) - pitch / 2)
    const jacket = Math.sqrt(Math.max(0, reach * reach - t * t))
    const column = posts * Math.exp(-(((pitch / 2 - t) / 0.344) ** 2))
    return Math.max(jacket, waist + column)
  }
  function inner(r) {
    const points = []
    // Overlapping cooling passages meet at the centre of each bridge.
    for (const [i, x] of bores.entries()) {
      const cut = Math.acos(Math.min(1, pitch / (2 * r)))
      const from = PI - (i ? cut : 0),
        to = i < count - 1 ? cut : 0
      for (let j = 0; j <= 32; j++) {
        if (j === 0 && i && r >= pitch / 2) continue
        const a = from + ((to - from) * j) / 32
        points.push([x + r * Math.cos(a), r * Math.sin(a)])
      }
    }
    return points
  }
  function section(reach, waist, posts, extension, inside = radius) {
    const l = half + extension
    const points = [[-l, 0], ...inner(inside), [l, 0]]
    // A small draft on the ends avoids the four sharp vertical edges of a box.
    for (let i = count * 24; i >= 0; i--) {
      const x = l * ((2 * i) / (count * 24) - 1)
      const corner = Math.max(0, Math.abs(x) - l + 0.34)
      points.push([x, contour(x, reach, waist, posts) - 2.4 * corner * corner])
    }
    return points
  }
  const shell = (g, m, rows) =>
    loft(
      g,
      m,
      rows.map(([y, ...params]) => [y, section(...params)]),
    )
  return { bores, webs, half, contour, section, shell, inner }
}

// A cast fin has a broad foot embedded in the wall and a narrow, sloping crown.
export function fin(g, m, a, b, width = 0.14, depth = 0.24) {
  const [x, y, z] = a,
    [u, v, w] = b
  const d = Math.hypot(u - x, v - y)
  const dx = (((y - v) / d) * width) / 2,
    dy = (((u - x) / d) * width) / 2
  const pos = []
  for (const [px, py, pz] of [a, b]) {
    for (const [s, h] of [
      [-1.45, -depth],
      [1.45, -depth],
      [0.68, 0],
      [-0.68, 0],
    ])
      pos.push(px + dx * s, py + dy * s, pz + h)
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1], 2))
  const indices = [0, 1, 2, 2, 3, 0, 4, 6, 5, 4, 7, 6]
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    indices.push(i, i + 4, j, j, i + 4, j + 4)
  }
  geo.setIndex(indices.reverse())
  mesh(g, toCreasedNormals(geo, 0.5), m)
}
export function boss(g, m, x, y, z, r, depth = 0.41, bore = 0.47) {
  cylinder(g, m, x, y, z - depth * 0.55, r, depth, 'z', 24, r * 1.24)
  ring(g, M.rim, x, y, z, r * 0.98, r * bore, 0.068, 'z', 0.011, 26)
  disc(g, M.shadow, x, y, z - 0.017, r * bore, 0.033, 'z', 0.004, 22)
}
export function column(g, m, x, z, y0, y1, r, rBase = r) {
  cylinder(g, m, x, (y1 + y0) / 2, z, r, y1 - y0, 'y', 26, rBase)
}

// The inner edge is open over each throw. The lower crankcase is a shell
// with transverse saddles, rather than a solid volume around the crank.
export function skirt(g, m, half, rows) {
  const contour = (z, inner, flare) => {
    const l = half + flare
    return [
      [-l, inner - 0.15],
      [-l + 0.26, inner],
      [l - 0.26, inner],
      [l, inner - 0.15],
      [l, z - 0.21],
      [l - 0.22, z],
      [-l + 0.22, z],
      [-l, z - 0.21],
    ]
  }
  loft(
    g,
    m,
    rows.map(([y, ...values]) => [y, contour(...values)]),
  )
}
export function saddles(g, m, webs, { top, base, span, thick = 0.41, cap = 0.81 }) {
  for (const [i, x] of webs.entries()) {
    const end = !i || i === webs.length - 1
    const w = end ? thick + 0.08 : thick
    const outer = end ? span : span - 0.11
    // A semicircular notch in each half of the bearing web leaves a continuous tunnel.
    const crown = end
      ? [[0, top]]
      : [
          [0, 0.769],
          [cap * 0.57, 0.869],
          [cap, 0.985],
          [outer - 0.43, top - 0.189],
        ]
    const shape = [
      ...crown,
      [outer, top],
      [span + 0.04, 0.67],
      [span + 0.04, base + 0.21],
      [outer - 0.15, base],
      [end ? 0 : cap, base],
      [end ? 0 : cap - 0.2, -0.77],
      [0, -0.685],
    ]
    for (let j = 0; j <= 24; j++) {
      const a = (j / 24 - 0.5) * PI
      shape.push([0.494 * Math.cos(a), 0.494 * Math.sin(a)])
    }
    endPlate(g, m, shape, x, w, [], 0.019)
    const sleeve = new T.Shape()
    sleeve.absarc(0, 0, 0.59, -PI / 2, PI / 2, false)
    sleeve.absarc(0, 0, 0.455, PI / 2, -PI / 2, true)
    sleeve.closePath()
    const o = extrusion(g, M.rim, sleeve, w + 0.042, 0, 0, 0, 0.007, 1)
    o.rotation.y = -PI / 2
    o.position.set(x + w / 2 + 0.021, 0, 0)
    column(g, m, x, cap, base + 0.12, end ? 0.47 : 0.953, 0.194, 0.23)
    if (!end) {
      ring(g, M.rim, x, 0.983, cap, 0.184, 0.083, 0.061, 'y', 0.007, 22)
      disc(g, M.shadow, x, 0.988, cap, 0.084, 0.013)
    }
    bolt(g, x, base + 0.08, cap, 0.119, 'y', M.steel).rotation.x = PI
  }
}
export function rail(g, m, half, base, width, stations) {
  const edge = [
    [-half, 0.0],
    [-half, width - 0.31],
    [-half + 0.28, width],
    [half - 0.28, width],
    [half, width - 0.31],
    [half, 0],
    [half - 0.38, 0],
    [half - 0.38, width - 0.37],
    [-half + 0.38, width - 0.37],
    [-half + 0.38, 0],
  ]
  face(g, m, edge, base + 0.14, 0.14, [], 0.028)
  for (const x of stations) {
    column(g, m, x, width - 0.074, base, base + 0.25, 0.166, 0.192)
    bolt(g, x, base, width - 0.074, 0.1, 'y', M.steel).rotation.x = PI
  }
}

// A machined output flange, with a seal carrier, starter opening and lugs.
// Coordinates are on the gearbox face. Returns extend toward the rear main.
export function flange(parent, m, x, depth, points, starter, lugs) {
  const g = group(parent, x, 0, 0)
  g.rotation.y = -PI / 2
  const holes = [port(0, 0, 0.796)]
  if (starter) holes.push(port(...starter))
  const skin = 0.168
  sidePad(g, m, points, -skin / 2, skin, holes, 0.022)
  if (starter) {
    const [u, v, r] = starter
    ring(g, M.rim, u, v, -0.093, r + 0.096, r, 0.264, 'z')
  }
  ring(g, M.rim, 0, 0, 0.052, 1.103, 0.778, 0.131, 'z')
  ring(g, M.oil, 0, 0, 0.111, 0.936, 0.797, 0.066, 'z')
  for (const [z, y] of lugs) {
    boss(g, m, z, y, 0.089, 0.215, 0.252 + depth * 0.54)
    fin(g, m, [z, y, -0.089], [z * 0.43, y * 0.47, -0.061], 0.129, 0.134)
    // Triangular gussets behind the flange, not a second solid plate.
    const a = group(g)
    a.rotation.z = Math.atan2(y, z)
    const d = Math.hypot(z, y)
    const rib = sidePad(
      a,
      m,
      [
        [1.58, -depth],
        [2.034, -depth],
        [d, -0.313],
        [d, -0.131],
        [1.58, -0.131],
      ],
      0,
      0.153,
    )
    rib.rotation.x = PI / 2
    rib.position.z = 0
  }
}

// Sweep hollow transverse sections from the bellhousing to the pulley.
// Each station gives its x, floor height, wall reach and optional lateral offset.
export function oilPan(parent, m, lip, stations) {
  const g = group(parent)
  g.rotation.z = -PI / 2
  const profiles = stations.map(([x, floor, z, offset = 0]) => {
    const wall = (t) =>
      [
        [1.935, t * (lip - 0.045)],
        [2.089, t * (lip - 0.045)],
        [2.134, t * (z - 0.054)],
        [-floor - 0.277, t * (z - 0.113)],
        [-floor - 0.09, t * (z - 0.251)],
        [-floor, t * (z - 0.547)],
        [-floor, t * 0.573],
      ].map(([y, r]) => [y, r + offset])
    const outside = [...wall(-1), ...wall(1).reverse()]
    const end = x === stations[0][0] || x === stations.at(-1)[0]
    const inside = outside
      .slice()
      .reverse()
      .map(([y, r], i) => {
        const inset = Math.min((y - 1.935) * 0.42, 0.157)
        // Close the end walls by bringing the floor almost up to the lip.
        return [end ? 1.935 + (y - 1.935) * 0.035 : y - inset, r - Math.sign(r - offset) * 0.186]
      })
    return [x, [...outside, ...inside]]
  })
  loft(g, m, profiles)
}
// Bottom-mounted level sensor, retained by three screws.
export function oilSensor(g, m, x, y, z) {
  disc(g, m, x, y, z, 0.72, 0.166)
  for (let i = 0; i < 3; i++) {
    const p = group(g, x, y - 0.085, z)
    p.rotation.y = (i * PI * 2) / 3
    cylinder(p, M.rim, 0, -0.045, 0.64, 0.121, 0.133, 'y', 6)
  }
}
