import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js'
import * as T from 'three'

import { M, PI, TAU, V, mesh, group, box, cylinder, ring, disc, path, bolt, extrusion } from './metal.js'

const polymer = new T.MeshStandardMaterial({
  color: 0x28292b,
  metalness: 0.1,
  roughness: 0.48,
  roughnessMap: M.cast.roughnessMap,
  bumpMap: M.cast.bumpMap,
  bumpScale: 0.004,
})
const nylon = new T.MeshStandardMaterial({
  color: 0x191b1e,
  metalness: 0.16,
  roughness: 0.51,
  roughnessMap: M.cast.roughnessMap,
})
const yellow = new T.MeshStandardMaterial({ color: 0xf9aa10, metalness: 0.03, roughness: 0.36 })
const lightAlloy = new T.MeshStandardMaterial({
  color: 0xb6b4ae,
  roughness: 0.53,
  metalness: 0.64,
  bumpMap: M.cast.bumpMap,
  bumpScale: 0.008,
})
const alloy = new T.MeshStandardMaterial({
  color: 0x8c8c89,
  roughness: 0.57,
  metalness: 0.64,
  bumpMap: M.cast.bumpMap,
  bumpScale: 0.011,
})
const heated = new T.MeshStandardMaterial({ color: 0x947b67, roughness: 0.42, metalness: 0.83 })
const nickel = new T.MeshStandardMaterial({ color: 0xb1a699, roughness: 0.381, metalness: 0.82 })
const Z = V(0, 0, 1)
const behind = (g, x, y, z, r = 0.114, m = M.rim) => {
  const b = group(g, x, y, z)
  b.rotation.y = PI
  bolt(b, 0, 0, 0, r, 'z', m)
  return b
}
export function oriented(g, p, dir) {
  const b = group(g, ...p)
  b.quaternion.setFromUnitVectors(Z, V(...dir).normalize())
  return b
}
function hose(g, pts, r, ribs = 0, m = M.rubber) {
  const t = path(g, m, pts, r, Math.max(20, pts.length * 5), 18)
  const curve = t.geometry.parameters.path
  const len = curve.getLength()
  for (let i = 0; i < ribs; i++) {
    const k = (i + 0.5) / ribs,
      p = curve.getPointAt(k),
      axis = curve.getTangentAt(k)
    const v = oriented(g, p.toArray(), axis.toArray())
    cylinder(v, m, 0, 0, 0, r * 1.135, (len / ribs) * 0.67, 'z', r > 0.35 ? 32 : 10, r * 1.07)
  }
  return curve
}
function band(g, curve, at, r, w = 0.11) {
  const p = curve.getPointAt(at),
    n = curve.getTangentAt(at)
  const b = oriented(g, p.toArray(), n.toArray())
  cylinder(b, M.rim, 0, 0, 0, r + 0.022, w, 'z', 32)
  box(b, M.steel, 0, r + 0.025, 0, r * 0.61, 0.088, w + 0.016, 0.028)
  cylinder(b, M.bright, 0, r + 0.072, 0, 0.052, r * 0.65, 'x', 8)
}
function profile(g, m, points, xstart, xend, bev = 0.025) {
  const vertices = points.map(([y, z]) => new T.Vector2(-z, y))
  const shape = new T.Shape()
  if (m !== polymer) shape.setFromPoints(vertices)
  else
    vertices.forEach((v, i) => {
      const a = vertices.at(i - 1),
        b = vertices[(i + 1) % vertices.length]
      const p = v.clone().lerp(a, Math.min(0.47, 0.36 / v.distanceTo(a)))
      const q = v.clone().lerp(b, Math.min(0.47, 0.36 / v.distanceTo(b)))
      if (i === 0) shape.moveTo(p.x, p.y)
      else shape.lineTo(p.x, p.y)
      for (let j = 1; j <= 6; j++) {
        const t = j / 6,
          u = 1 - t
        shape.lineTo(
          u * u * p.x + 2 * t * u * v.x + t * t * q.x,
          u * u * p.y + 2 * t * u * v.y + t * t * q.y,
        )
      }
    })
  shape.closePath()
  const o = extrusion(g, m, shape, xend - xstart, 0, 0, 0, bev, 2)
  if (m === polymer) o.geometry = toCreasedNormals(o.geometry, 0.95)
  o.rotation.y = PI / 2
  o.position.set(xstart, 0, 0)
  return o
}
export function strut(g, m, p1, p2, thickness, width) {
  const a = V(...p1),
    b = V(...p2),
    length = a.distanceTo(b)
  const mid = a.clone().lerp(b, 0.5)
  const o = box(g, m, ...mid.toArray(), thickness, length, width, 0.018)
  o.quaternion.setFromUnitVectors(V(0, 1, 0), b.sub(a).normalize())
  return o
}
export function starter(base, offset) {
  const g = group(base, ...offset)
  const x = -4.815,
    y = 1.21,
    z = -3.533
  disc(g, nylon, x, y, z, 0.716, 2.254, 'x', 0.08)
  disc(g, alloy, x - 0.925, y, z, 0.738, 0.547, 'x')
  disc(g, M.deep, -6.107, y, z, 0.549, 0.243, 'x')
  disc(g, M.steel, -6.217, y, z, 0.215, 0.312, 'x')
  for (let i = 0; i < 11; i++) {
    const a = group(g, -6.293, y, z)
    a.rotation.x = (i * TAU) / 11
    box(a, M.steel, 0, 0.24, 0, 0.148, 0.109, 0.081, 0.009)
  }
  disc(g, M.deep, -6.371, y, z, 0.118, 0.053, 'x')
  disc(g, M.steel, x + 0.997, y, z, 0.731, 0.297, 'x')
  disc(g, M.deep, x, y + 0.311, z - 0.89, 0.337, 1.569, 'x')
  disc(g, M.bronze, x + 0.813, y + 0.311, z - 0.89, 0.18, 0.247, 'x')
  for (const s of [-1, 1]) cylinder(g, M.rim, x, y + s * 0.548, z - 0.477, 0.046, 2.315, 'x', 12)
  path(
    g,
    M.rubber,
    [
      [-3.974, 1.521, -4.413],
      [-3.49, 1.493, -3.653],
      [-3.327, 1.792, -2.363],
    ],
    0.096,
  )
}
// Accessory pulleys use common axial coordinates. Radii describe the neutral axis of the belt.

export function accessory(g, id, wheels, drive) {
  const [z, y, r0] = wheels[id],
    r = Math.abs(r0) - 0.048
  const station = drive.acStation && id.startsWith('ac') ? drive.acStation : drive.station
  const a = group(g, station, y, z)
  if (id === 'water' && drive.fan) {
    disc(a, M.steel, 0.37, 0, 0, 0.49, 0.25, 'x')
    cylinder(a, M.bright, 0.62, 0, 0, 0.287, 0.36, 'x', 6)
    for (let n = 0; n < 4; n++) {
      const q = group(a)
      q.rotation.x = (n * PI) / 2
      bolt(q, 0.35, 0.675, 0, 0.112, 'x')
    }
  }
  disc(a, M.dark, 0, 0, 0, r, 0.575, 'x', 0.064)
  ring(a, M.steel, 0.28, 0, 0, r * 1.017, r * 0.819, 0.078, 'x')
  disc(a, M.plate, 0.265, 0, 0, r * 0.464, 0.153, 'x')
  ring(a, M.rim, 0.341, 0, 0, r * 0.311, r * 0.255, 0.029, 'x')
  bolt(a, 0.358, 0, 0, 0.134, 'x', M.bronze)
  for (let i = 0; i < 6; i++) {
    const b = group(a)
    b.rotation.x = (TAU * i) / 6
    cylinder(b, M.shadow, 0.299, r * 0.625, 0, r * 0.126, 0.026, 'x', 18)
  }
  for (let i = 0; i < 5; i++) cylinder(a, M.deep, -0.22 + i * 0.099, 0, 0, r + 0.011, 0.031, 'x', 42)
  const h = group(g, station - drive.depth, y, z)
  if (id === 'alternator') {
    // Open cooling slots reveal the copper windings.
    disc(h, M.plate, -0.117, 0, 0, 1.103, 2.49, 'x')
    for (let j = 0; j < 20; j++) {
      const v = group(h)
      v.rotation.x = (TAU * j) / 20
      for (const s of [-1, 1]) {
        const coil = mesh(v, new T.TorusGeometry(0.217, 0.074, 6, 14), M.copper, s * 0.598, 1.118, 0)
        coil.rotation.x = PI / 2
        coil.scale.x = 1.29
      }
    }
    for (const i of [-1.341, -1.129, -0.277, 0.174, 0.973, 1.112]) {
      disc(h, Math.abs(i) > 0.9 ? lightAlloy : M.steel, i, 0, 0, 1.426, 0.154, 'x', 0.048)
    }
    disc(h, M.deep, -0.067, 0, 0, 1.368, 0.39, 'x')
    for (let i = 0; i < 24; i++) {
      const c = group(h)
      c.rotation.x = (TAU * i) / 24
      for (const s of [-1, 1]) {
        box(c, lightAlloy, s * 0.629 - 0.065, 1.372, 0, 0.803, 0.167, 0.127, 0.028)
        strut(c, alloy, [1.117, 1.398, 0], [1.237, 0.594, 0.17], 0.124, 0.137)
      }
      if (i % 6 === 0) {
        box(c, alloy, -0.089, 1.397, 0, 2.518, 0.198, 0.257, 0.038)
        bolt(c, 1.216, 1.397, 0, 0.103, 'x')
      }
    }
    disc(h, alloy, 1.109, 0, 0, 0.62, 0.342, 'x')
    disc(h, nylon, -1.491, 0, 0, 1.125, 0.311, 'x')
    box(h, alloy, 0.496, 0.44, 1.697, 1.074, 0.566, 1.821, 0.146)
    bolt(h, 1.08, 0.44, 1.888, 0.222, 'x')
    hose(
      h,
      [
        [-1.341, 0.724, -0.68],
        [-1.87, 0.685, -0.76],
        [-1.91, -0.071, -1.052],
        [-2.685, -0.716, -0.371],
      ],
      0.143,
      23,
    )
    disc(h, M.red, -1.393, 0.776, -0.736, 0.245, 0.512, 'x')
  } else if (id === 'ac') {
    disc(h, alloy, -0.447, 0, 0, 1.231, 3.146, 'x', 0.122)
    for (const x of [-1.821, -1.611, 0.536, 0.946]) disc(h, lightAlloy, x, 0, 0, 1.286, 0.134, 'x')
    for (let i = 0; i < 8; i++) {
      const c = group(h)
      c.rotation.x = (i * TAU) / 8
      box(c, lightAlloy, -0.548, 1.218, 0, 2.803, 0.189, 0.217, 0.063)
      bolt(c, 0.912, 1.236, 0, 0.123, 'x')
    }
    box(h, alloy, -0.411, 0.433, drive.acMount, 2.42, 0.865, 1.332, 0.184)
    box(h, lightAlloy, -0.976, 0.869, -0.875, 1.528, 0.471, 0.689, 0.137)
    for (const s of [-1, 1]) {
      disc(h, M.shadow, -0.969 + s * 0.36, 1.127, -0.951, 0.189, 0.101)
      ring(h, M.rim, -0.969 + s * 0.36, 1.151, -0.951, 0.243, 0.189, 0.135)
    }
  } else if (id === 'power') {
    disc(h, alloy, 0.156, 0, 0, 1.012, 2.163, 'x')
    disc(h, M.steel, -0.694, 0, 0, 1.043, 0.455, 'x')
    box(h, alloy, 0, 0, drive.pumpMount, 2.14, 1.296, 1.69, 0.176)
    cylinder(h, M.steel, 0, 1.185, 0, 0.281, 0.689)
    path(h, M.plate, [[0, 1.467, 0], ...drive.hydraulics], 0.169)
    for (const t of [-1, 1]) bolt(h, 1.281, t * 0.828, -0.58, 0.129, 'x')
  } else {
    disc(h, lightAlloy, 0.995, 0, 0, 0.571, 0.611, 'x')
    if (id === 'acTension' || id === 'idler') {
      strut(h, alloy, [0.67, 0, 0], [0.67, 0.66, 0.68], 0.541, 0.559)
      disc(h, alloy, 0.301, 0, 0, 0.512, 1.127, 'x')
      bolt(h, 0.977, 0.623, 0.68, 0.179, 'x')
    }
    if (id === 'tension') {
      strut(h, alloy, [1.151, 0, 0], [1.151, 1.453, -0.745], 0.246, 0.471)
      bolt(h, 1.283, 1.277, -0.616, 0.128, 'x')
    }
  }
  // The rotor is animated separately after static meshes are merged.
  return a
}
export function beltTrack(wheels, ids) {
  const route = ids.map((id) => wheels[id]),
    pts = []
  const arc = (a, b) => {
    const [z, y, r] = a,
      [s, h, t] = b
    return Math.atan2(h - y, s - z) - Math.acos((r - t) / Math.hypot(s - z, h - y))
  }
  route.forEach(([z, y, r], i) => {
    const l = route.length,
      start = arc(route[(i + l - 1) % l], route[i]),
      stop = arc(route[i], route[(i + 1) % l])
    let delta = (stop - start + TAU) % TAU
    if (r < 0) delta -= TAU
    const steps = Math.ceil(Math.abs(delta) * 13)
    for (let j = 0; j <= steps; j++) {
      const a = start + (delta * j) / steps
      pts.push([z + r * Math.cos(a), y + r * Math.sin(a), Math.cos(a), Math.sin(a)])
    }
  })
  return pts
}
export function belt(g, wheels, ids, station, width = 0.426, half = 0.045) {
  const pts = beltTrack(wheels, ids)
  const vs = [],
    idx = [],
    uv = []
  for (let i = 0; i < pts.length; i++) {
    const [z, y, nz, ny] = pts[i],
      k = 4 * i,
      j = 4 * ((i + 1) % pts.length)
    for (const [x, w] of [
      [-width / 2, -half],
      [width / 2, -half],
      [width / 2, half],
      [-width / 2, half],
    ]) {
      vs.push(station + x, y + ny * w, z + nz * w)
      uv.push(x, w)
    }
    for (let m = 0; m < 4; m++) {
      const next = (m + 1) % 4
      idx.push(k + m, k + next, j + m, j + m, k + next, j + next)
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(vs, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  const rubber = M.rubber.clone()
  rubber.side = T.DoubleSide
  mesh(g, geo, rubber)
}

export { polymer, nylon, yellow, lightAlloy, alloy, heated, nickel, Z, behind, hose, band, profile }
