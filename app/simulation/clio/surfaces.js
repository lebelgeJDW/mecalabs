import * as T from 'three'
import { V, mesh, group, cylinder, path, PI } from '../core/metal.js'

export const front = -1170,
  rear = 1302,
  radius = 292.25
export const mix = T.MathUtils.lerp
export const range = (n, start = 0, end = 1) =>
  Array.from({ length: n + 1 }, (_, i) => mix(start, end, i / n))
export function curve(points, x) {
  for (let i = 1; i < points.length; i++) {
    const [a, y] = points[i - 1],
      [b, z] = points[i]
    if (x <= b) return mix(y, z, Math.max(0, (x - a) / (b - a)))
  }
  return points.at(-1)[1]
}
export const material = (color, metalness = 0, roughness = 0.54, extra = {}) =>
  new T.MeshStandardMaterial({ color, metalness, roughness, side: T.DoubleSide, ...extra })
export function palette() {
  return {
    paint: new T.MeshPhysicalMaterial({
      color: 0x103886,
      metalness: 0.63,
      roughness: 0.3,
      clearcoat: 0.32,
      clearcoatRoughness: 0.205,
      envMapIntensity: 0.53,
      side: T.DoubleSide,
    }),
    glass: material(0x203446, 0.36, 0.14, {
      transparent: true,
      opacity: 0.57,
      depthWrite: false,
      envMapIntensity: 0.73,
    }),
    trim: material(0x15181e, 0.08, 0.42),
    black: material(0x080a10, 0.05, 0.68),
    vinyl: material(0x30353f, 0.07, 0.53),
    cloth: material(0x242935, 0, 0.94),
    insert: material(0x414858, 0, 0.87),
    blue: material(0x1542ad, 0.04, 0.68),
    carpet: material(0x102966, 0, 0.97),
    rubber: material(0x232327, 0.01, 0.75),
    gold: material(0xe5ac4b, 0.62, 0.28),
    steel: material(0x858b96, 0.77, 0.34),
    cast: material(0x999faa, 0.58, 0.5),
    chrome: material(0xe8ecf1, 0.9, 0.19),
    iron: material(0x3e4550, 0.65, 0.44),
    red: material(0xb70a12, 0.26, 0.23),
    amber: material(0xf27011, 0.18, 0.23),
    white: material(0xedefef, 0.13, 0.32),
    lamp: material(0xe3edff, 0.54, 0.2),
    fog: material(0xffc239, 0.42, 0.21),
    lens: material(0xb6c4d2, 0.28, 0.19, { transparent: true, opacity: 0.28, depthWrite: false }),
  }
}
// Ruled patches with arbitrary sampling intervals for shut lines, crowns and rolled edges.
export function patch(g, m, cols, rows, point) {
  const pos = [],
    uv = [],
    idx = [],
    n = cols.length
  rows.forEach((v, j) =>
    cols.forEach((u, i) => {
      pos.push(...point(u, v))
      uv.push(i / (n - 1), j / (rows.length - 1))
      const k = j * n + i
      if (i && j) idx.push(k - n - 1, k - n, k, k - n - 1, k, k - 1)
    }),
  )
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  return mesh(g, geo, m)
}
export function panel(g, m, points, project, hole) {
  const shape = new T.Shape(points.map(([x, y]) => new T.Vector2(x, y)))
  if (hole) shape.holes.push(new T.Path(hole.map(([x, y]) => new T.Vector2(x, y))))
  const geo = new T.ShapeGeometry(shape)
  const p = geo.attributes.position
  for (let i = 0; i < p.count; i++) p.setXYZ(i, ...project(p.getX(i), p.getY(i)))
  geo.computeVertexNormals()
  return mesh(g, geo, m)
}
export function bar(g, m, a, b, r, steps = 12) {
  const d = V(...b).sub(V(...a))
  const p = V(...a).lerp(V(...b), 0.5)
  const o = cylinder(g, m, p.x, p.y, p.z, r, d.length(), 'y', steps)
  o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize())
  return o
}
export function seam(g, m, points, r = 4) {
  for (let i = 1; i < points.length; i++) bar(g, m, points[i - 1], points[i], r, 8)
}
export function decal(
  g,
  text,
  x,
  y,
  z,
  w,
  h,
  angle = 0,
  color = '#f2eddb',
  font = 'bold',
  outline = false,
) {
  if (typeof document === 'undefined') return
  const canvas = document.createElement('canvas')
  canvas.width = text.length === 1 ? 96 : 512
  canvas.height = 128
  const c = canvas.getContext('2d')
  c.font = font + ' 106px Arial, sans-serif'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillStyle = color
  c.strokeStyle = color
  c.lineWidth = 6
  c.translate(canvas.width / 2, 67)
  c.scale((canvas.width * 0.93) / c.measureText(text).width, 1.25)
  if (outline) c.strokeText(text, 0, 0)
  else c.fillText(text, 0, 0)
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  const o = mesh(
    g,
    new T.PlaneGeometry(w, h),
    material(0xffffff, 0, 0.61, { map, transparent: true, depthWrite: false, alphaTest: 0.04 }),
    x,
    y,
    z,
  )
  o.rotation.y = angle
  return o
}
export function diamond(parent, m, x, y, z, size, angle) {
  const g = group(parent, x, y, z)
  g.rotation.y = angle
  g.scale.setScalar(size)
  const points = [
    [0, 0.5, 0],
    [0.39, 0, 0],
    [0, -0.5, 0],
    [-0.39, 0, 0],
    [0, 0.5, 0],
  ]
  seam(g, m.trim, points, 0.125)
  for (let i = 0; i < 4; i++) {
    const [x, y] = points[i],
      [u, v] = points[i + 1]
    patch(
      g,
      m.chrome,
      [
        [x, y],
        [u, v],
      ],
      [
        [0.72, 0.092],
        [0.94, 0.165],
        [1.22, 0.09],
      ],
      ([a, b], [k, z]) => [a * k, b * k, z],
    )
  }
  return g
}
export function spring(g, m, x, y, z, r, h, turns) {
  path(
    g,
    m,
    range(turns * 12).map((t) => [
      x + r * Math.cos(t * turns * 2 * PI),
      y + t * h,
      z + r * Math.sin(t * turns * 2 * PI),
    ]),
    6,
    turns * 15,
    7,
  )
}
