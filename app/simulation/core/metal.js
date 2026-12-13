import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
export const PI = Math.PI,
  TAU = 2 * PI,
  V = (...a) => new T.Vector3(...a)

// HDR studio. The softboxes stay fixed as the user turns the engine.
export function studio(renderer) {
  const w = 768,
    h = 384,
    data = new Float32Array(w * h * 4)
  const lights = [
    [0.19, 0.33, 0.23, 0.022, 2.3, 1, 0.95, 0.9],
    [0.23, 0.71, 0.1, 0.135, 4, 0.85, 0.93, 1],
    [0.103, 0.58, 0.026, 0.26, 6, 0.83, 0.9, 1],
    [0.387, 0.55, 0.044, 0.22, 2.7, 0.93, 0.95, 1],
    [0.475, 0.72, 0.036, 0.16, 3.6, 0.93, 0.97, 1],
    [0.55, 0.5, 0.005, 0.35, 9, 1, 0.89, 0.76],
    [0.71, 0.81, 0.21, 0.07, 6, 1, 0.97, 0.935],
    [0.756, 0.565, 0.043, 0.15, 3.5, 1, 0.97, 0.94],
    [0.843, 0.55, 0.008, 0.18, 4, 1, 1, 1],
    [0.941, 0.57, 0.031, 0.2, 6, 0.88, 0.93, 1],
    [0.917, 0.31, 0.16, 0.022, 0.7, 0.84, 0.9, 1],
  ]
  for (let i = 0; i < w * h; i++) {
    const u = (i % w) / w,
      v = Math.floor(i / w) / h,
      j = 4 * i
    const floor = 0.066 + Math.pow(v, 3) * 0.51 + 0.17 * Math.max(0, 1 - v * 2)
    data[j] = floor * 0.91
    data[j + 1] = floor * 0.96
    data[j + 2] = floor * 1.04
    data[j + 3] = 1
    for (const [x, y, a, b, intensity, r, g, bl] of lights) {
      const dx = Math.abs(u - x) / a,
        dy = Math.abs(v - y) / b
      if (dx > 1.3 || dy > 1.3) continue
      const f = Math.min(1, Math.max(0, (1.02 - Math.max(dx, dy)) * 14)) * intensity
      data[j] += r * f
      data[j + 1] += g * f
      data[j + 2] += bl * f
    }
  }
  const tex = new T.DataTexture(data, w, h, T.RGBAFormat, T.FloatType)
  tex.mapping = T.EquirectangularReflectionMapping
  tex.needsUpdate = true
  const gen = new T.PMREMGenerator(renderer),
    env = gen.fromEquirectangular(tex)
  tex.dispose()
  gen.dispose()
  return env
}

function grain() {
  let seed = 105
  const rand = () => (seed = Math.imul(seed, 16807) >>> 0) / 4294967296
  const pixels = new Uint8Array(256 * 256 * 4)
  for (let i = 0; i < pixels.length; i += 4) {
    const k = 152 + Math.floor(rand() * 100)
    pixels.set([k, k, k, 255], i)
  }
  const tex = new T.DataTexture(pixels, 256, 256)
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.minFilter = T.LinearMipmapLinearFilter
  tex.magFilter = T.LinearFilter
  tex.generateMipmaps = true
  tex.repeat.set(2, 2)
  tex.needsUpdate = true
  return tex
}
const gr = grain()
const alloy = (color, metalness = 0.88, roughness = 0.32, extra = {}) =>
  new T.MeshStandardMaterial({ color, metalness, roughness, ...extra })
export const M = {
  polished: alloy(0xe4e7e9, 0.95, 0.19),
  bright: alloy(0xd5d9de, 0.86, 0.265, { roughnessMap: gr }),
  steel: alloy(0x838991, 0.92, 0.26),
  deep: alloy(0x424650, 0.87, 0.31),
  plate: alloy(0x555963, 0.86, 0.43, { roughnessMap: gr }),
  rim: alloy(0xb7bdc2, 0.88, 0.31),
  cast: alloy(0x838890, 0.73, 0.47, { roughnessMap: gr, bumpMap: gr, bumpScale: 0.012 }),
  iron: alloy(0x464c55, 0.75, 0.49, { roughnessMap: gr, bumpMap: gr, bumpScale: 0.018 }),
  shadow: alloy(0x141619, 0.64, 0.44),
  oil: alloy(0x101215, 0.25, 0.52),
  enamel: alloy(0x262a30, 0.63, 0.36, { roughnessMap: gr }),
  dark: alloy(0x20232b, 0.86, 0.32),
  rubber: alloy(0x1d1f24, 0.16, 0.57),
  bronze: alloy(0xc0894e, 0.9, 0.29),
  gold: alloy(0xdca35b, 0.86, 0.235),
  copper: alloy(0xdb723d, 0.84, 0.265),
  gasket: alloy(0xb04320, 0.51, 0.36),
  ceramic: alloy(0xfdfbf0, 0.08, 0.23),
  blue: alloy(0x21395e, 0.76, 0.35),
  red: alloy(0xc53b19, 0.54, 0.32),
}
export function group(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group()
  g.position.set(x, y, z)
  parent.add(g)
  return g
}
export function mesh(parent, geo, mat, x = 0, y = 0, z = 0) {
  const o = new T.Mesh(geo, mat)
  o.position.set(x, y, z)
  o.castShadow = o.receiveShadow = true
  parent.add(o)
  return o
}
export function box(parent, mat, x, y, z, w, h, d, r = 0) {
  return mesh(
    parent,
    r ? new RoundedBoxGeometry(w, h, d, 1, Math.min(w / 2, h / 2, d / 2, r)) : new T.BoxGeometry(w, h, d),
    mat,
    x,
    y,
    z,
  )
}
export function axial(o, axis) {
  if (axis === 'x') o.rotation.z = -PI / 2
  if (axis === 'z') o.rotation.x = PI / 2
  return o
}
export function cylinder(g, m, x, y, z, r, len, axis = 'y', s = 40, r2 = r) {
  return axial(mesh(g, new T.CylinderGeometry(r, r2, len, s), m, x, y, z), axis)
}
export function lathe(g, m, x, y, z, profile, axis = 'y', s = 56) {
  const geo = new T.LatheGeometry(
    profile.map((p) => new T.Vector2(...p)),
    s,
  )
  return axial(mesh(g, geo, m, x, y, z), axis)
}
export function disc(g, m, x, y, z, r, len, axis = 'y', b = 0.03, s = 44) {
  const a = len / 2
  b = Math.min(b, a * 0.8, r * 0.8)
  return lathe(
    g,
    m,
    x,
    y,
    z,
    [
      [0, -a],
      [r - b, -a],
      [r, -a + b],
      [r, a - b],
      [r - b, a],
      [0, a],
    ],
    axis,
    s,
  )
}
export function ring(g, m, x, y, z, r, ri, len, axis = 'y', b = 0.012, s = 56) {
  const a = len / 2
  b = Math.min(b, a * 0.8, (r - ri) / 3)
  return lathe(
    g,
    m,
    x,
    y,
    z,
    [
      [ri + b, -a],
      [r - b, -a],
      [r, -a + b],
      [r, a - b],
      [r - b, a],
      [ri + b, a],
      [ri, a - b],
      [ri, -a + b],
      [ri + b, -a],
    ],
    axis,
    s,
  )
}
export function bolt(g, x, y, z, r = 0.11, axis = 'z', mat = M.bright) {
  const b = axial(group(g, x, y, z), axis)
  cylinder(b, M.deep, 0, 0, 0, r * 1.33, r * 0.27, 'y', 18)
  cylinder(b, mat, 0, r * 0.39, 0, r, r * 0.75, 'y', 6)
  cylinder(b, M.steel, 0, r * 0.8, 0, r * 0.88, r * 0.1, 'y', 6, r)
  cylinder(b, M.shadow, 0, r * 0.855, 0, r * 0.48, 0.004, 'y', 6)
  return b
}
export function path(g, m, pts, r, s = 28, sides = 12) {
  const spline = new T.CatmullRomCurve3(pts.map((a) => V(...a)))
  return mesh(g, new T.TubeGeometry(spline, s, r, sides), m)
}
export function extrusion(g, m, shape, depth, x, y, z, bev = 0.025, steps = 2) {
  const geo = new T.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bev > 0,
    bevelThickness: bev,
    bevelSize: bev,
    bevelSegments: steps,
    curveSegments: 20,
  })
  return mesh(g, geo, m, x, y, z - depth / 2)
}
// Batch all rigid subparts per surface finish. Moving parts retain separate axes.
export function bake(root) {
  root.updateWorldMatrix(true, true)
  const inv = root.matrixWorld.clone().invert(),
    byMat = new Map()
  root.traverse((o) => {
    if (!o.isMesh) return
    let a = byMat.get(o.material)
    if (!a) {
      a = []
      byMat.set(o.material, a)
    }
    const geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()
    geo.applyMatrix4(new T.Matrix4().multiplyMatrices(inv, o.matrixWorld))
    a.push(geo)
  })
  root.clear()
  for (const [m, geos] of byMat) mesh(root, mergeGeometries(geos), m)
  return root
}
