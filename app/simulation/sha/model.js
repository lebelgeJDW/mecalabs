import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { V, group, path, bake } from '../core/metal.js'
import { lettering } from '../core/lettering.js'

// Displacements in mm. The small vertical/lateral offsets separate parallel
// stacks in projection. Each component keeps its mounting orientation.
export const spread = {
  body: [0, 0, 0],
  sleeve: [-59, 0, 0],
  clamp: [-62, 18, -103],
  clampNut: [-143, 26, 28],
  idleSpring: [0, 0, -55],
  idle: [0, 0, -119],
  slide: [0, 55, 0],
  slideSpring: [-11, 62, 0],
  lidSeal: [-24, 80, 0],
  lid: [-29, 97, 0],
  coverScrewA: [-42, 112, -8],
  coverScrewB: [-20, 112, 8],
  throttle: [-81, 91, 0],
  throttleAdjust: [-98, 91, 0],
  throttleBoot: [-122, 91, 0],
  starter: [70, 65, 0],
  starterAdjust: [56, 65, 0],
  starterBoot: [33, 65, 0],
  lock: [70, 50, 0],
  choke: [35, 57, 0],
  chokeSpring: [59, 56, 0],
  chokePivot: [81, 49, 0],
  fuelMesh: [0, -15, 75],
  banjo: [0, -22, 122],
  fuelSeal: [0, -22, 162],
  fuelBolt: [0, -22, 193],
  jet: [-10, -24, 0],
  needle: [12, -34, 3],
  pin: [-58, -50, 0],
  float: [-5, -51, 0],
  bowlSeal: [0, -90, 0],
  bowl: [0, -115, 0],
  bowlScrewA: [-27, -104, 0],
  bowlScrewB: [26, -103, 0],
  filterSeal: [61, 0, 0],
  screen: [116, 0, 0],
  cap: [174, 0, 0],
  clip: [250, 0, 0],
}

function materials() {
  const m = (color, metalness, roughness) => new T.MeshStandardMaterial({ color, metalness, roughness })
  return {
    cast: m(0xa4a8ae, 0.69, 0.52),
    steel: m(0xc0c6ce, 0.88, 0.27),
    satin: m(0xb6b8b8, 0.77, 0.38),
    nylon: m(0xeee9d9, 0.1, 0.4),
    brass: m(0xf6bd58, 0.78, 0.28),
    red: m(0xe14b23, 0.19, 0.4),
    paper: m(0xd1a466, 0.07, 0.63),
    resin: m(0x32353a, 0.22, 0.38),
    black: m(0x24262c, 0.24, 0.24),
    rubber: m(0x303239, 0.05, 0.54),
    graphite: m(0x777a7b, 0.2, 0.44),
    section: m(0xf09853, 0.47, 0.44),
    spring: m(0xb9c0c8, 0.83, 0.26),
  }
}

function helix(g, m, r, wire, turns, height) {
  const count = turns * 32
  const pts = Array.from({ length: count + 1 }, (_, i) => {
    const a = (2 * Math.PI * turns * i) / count
    return [r * Math.cos(a), (i * height) / count, r * Math.sin(a)]
  })
  return path(g, m, pts, wire, count, 10)
}

function lattice(parent, m, center, radius, step, wire, split) {
  // Crimped warp and weft on opposite sides of the median plane.
  const g = group(parent)
  for (const sign of [-1, 1]) {
    for (let i = -Math.floor(radius / step); i <= Math.floor(radius / step); i++) {
      const y = i * step
      const extent = Math.sqrt(radius * radius - y * y)
      const n = Math.max(3, Math.ceil((4 * extent) / step))
      const pts = Array.from({ length: n + 1 }, (_, j) => {
        const z = extent * ((2 * j) / n - 1)
        const x = sign * wire * 1.1 * Math.cos(Math.PI * (i + z / step))
        return sign > 0 ? [x, y, z] : [x, z, y]
      })
      if (!split && Math.abs(y) < 4.9) {
        // The centre bush is open for the banjo screw.
        const end = Math.sqrt(4.9 ** 2 - y ** 2)
        for (const half of [-1, 1]) {
          const halfPts = pts.filter((p) => half * p[sign > 0 ? 2 : 1] >= end)
          if (halfPts.length > 1) path(g, m, halfPts, wire, halfPts.length, 6)
        }
      } else path(g, m, pts, wire, n, 6)
    }
  }
  bake(g)
  g.position.copy(center)
  if (!split) g.rotation.y = -Math.PI / 2
  else {
    // In section retain the rear half of each woven screen.
    const wireMesh = g.children[0]
    wireMesh.userData.variant = 'full'
    const rear = wireMesh.geometry.clone()
    const pos = rear.attributes.position
    const indices = []
    for (let i = 0; i < pos.count; i += 3) {
      if (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2) <= 0) indices.push(i, i + 1, i + 2)
    }
    rear.setIndex(indices)
    const cut = new T.Mesh(rear, m)
    cut.userData.variant = 'cut'
    g.add(cut)
  }
}

function text(g, name, size, x, y, z, rotation, ink, variant = 'both') {
  const label = lettering(g, name, size, size * 0.24, 'bold 192px Arial')
  if (!label) return
  label.position.set(x, y, z)
  label.rotation.y = rotation
  label.material.color.setHex(ink)
  label.userData.variant = variant
}

function extras(p, m) {
  const spring = group(p.slideSpring)
  helix(spring, m.spring, 4.35, 0.4, 5, 17)
  const idle = helix(p.idleSpring, m.steel, 2.7, 0.45, 8, 11)
  idle.rotation.x = -Math.PI / 2
  idle.position.set(-10, 6, -23.5)
  const coil = helix(p.chokeSpring, m.spring, 2.75, 0.39, 3, 3.8)
  coil.rotation.z = -Math.PI / 2
  coil.position.set(22.8, 12, -2)
  path(
    p.chokeSpring,
    m.spring,
    [
      [22.8, 9.25, -2],
      [22.8, 9, -7],
      [22.8, 9, -11],
      [22, 9, -12],
      [21.5, 9, -12],
    ],
    0.39,
  )
  path(
    p.chokeSpring,
    m.spring,
    [
      [26.6, 9.25, -2],
      [26.6, 10, 3],
      [26, 12, 4],
    ],
    0.39,
  )
  path(
    p.clip,
    m.spring,
    [
      [20, 0, -28.3],
      [20, 0, -32],
      [22, 0, -33.5],
      [30, 0, -33.7],
      [39, 0, -32.8],
      [43, 0, -28],
      [45, 0, -14],
      [45.5, 0, 0],
      [45, 0, 14],
      [43, 0, 28],
      [39, 0, 32.8],
      [30, 0, 33.7],
      [22, 0, 33.5],
      [20, 0, 32],
      [20, 0, 28.3],
    ],
    0.88,
    108,
  )
  // Thread crests. The root cylinders and the slots are part of the GLB.
  for (const [key, x, y, z, r, pitch, turns, rotation] of [
    ['jet', -2, -27.3, 0, 2.29, 0.75, 6, 0],
    ['idle', -10, 6, -32.8, 1.85, 0.7, 27, Math.PI / 2],
    ['fuelBolt', -2, 9, 12.6, 2.32, 0.75, 13, Math.PI / 2],
    ['clamp', -23, 15.7, -9.6, 2.8, 1, 28, Math.PI / 2],
    ['bowlScrewA', -20.4, -14.4, -14.5, 1.8, 0.75, 8, 0],
    ['bowlScrewB', 13.5, -14.4, 19, 1.8, 0.75, 8, 0],
    ['coverScrewA', -8, 31, -14, 1.7, 0.7, 13, Math.PI],
    ['coverScrewB', -8, 31, 14, 1.7, 0.7, 13, Math.PI],
    ['chokePivot', 17.9, 12, -2, 1.45, 0.65, 5, 0],
  ]) {
    const thread = helix(
      p[key],
      m[key === 'jet' ? 'brass' : 'steel'],
      r,
      pitch * 0.23,
      turns,
      turns * pitch,
    )
    thread.position.set(x, y, z)
    thread.rotation.x = rotation
    if (key === 'chokePivot') thread.rotation.z = -Math.PI / 2
    if (key === 'jet') thread.userData.variant = 'full'
  }
  lattice(p.screen, m.steel, V(32.4, 0, 0), 25, 2.25, 0.426, true)
  lattice(p.screen, m.spring, V(25.5, 0, 0), 26.2, 2.3, 0.32, true)
  lattice(p.fuelMesh, m.satin, V(-2, 9, 17.41), 11.35, 1.15, 0.095, false)
  text(p.cap, 'DELL’ORTO', 15, 43.2, -19.5, 0, Math.PI / 2, 0x53545a, 'full')
  text(p.body, 'SHA 15·15 C', 10, 2, -8, -18.04, Math.PI, 0x797e82)
  return spring
}

// Static glTF geometry is shared by the mounted, sectioned and exploded states.
export function assemble(gltf) {
  const root = new T.Group()
  const pieces = Object.fromEntries(Object.keys(spread).map((key) => [key, group(root)]))
  const mat = materials()
  for (const child of [...gltf.scene.children]) {
    const { key, finish } = child.userData
    child.scale.setScalar(1000)
    child.material.dispose()
    child.material = mat[finish]
    pieces[key].add(child)
  }
  const spring = extras(pieces, mat)
  spring.position.set(-9, 12.5, 0)
  const bounds = {}
  for (const [key, p] of Object.entries(pieces)) {
    p.traverse((o) => {
      if (!o.isMesh) return
      o.userData.key = key
      o.userData.original = o.material
      o.castShadow = o.receiveShadow = true
    })
    bounds[key] = new T.Box3().setFromObject(p, true)
  }
  function position(amount, opening, choke) {
    for (const [key, v] of Object.entries(spread)) pieces[key].position.set(...v).multiplyScalar(amount)
    // Withdraw the screw and pivot along the bore before fanning the
    // fastening parts out laterally for a clear view of both ends.
    const clear = T.MathUtils.smoothstep(amount, 0.33, 1)
    for (const key of [
      'clamp',
      'clampNut',
      'bowlScrewA',
      'bowlScrewB',
      'coverScrewA',
      'coverScrewB',
      'jet',
      'needle',
      'float',
      'lid',
      'lidSeal',
    ]) {
      pieces[key].position.x = spread[key][0] * clear
    }
    pieces.clamp.position.y = spread.clamp[1] * clear
    pieces.clampNut.position.y = spread.clampNut[1] * clear
    pieces.clampNut.position.z = spread.clampNut[2] * Math.min(1, amount * 3)
    pieces.pin.position.x = spread.pin[0] * Math.min(1, amount * 2.7)
    const lift = opening * 15
    pieces.slide.position.y += lift
    const base = V(-8.6, 12.6 + lift, 0)
    const span = V(-5, 30.1, 0).sub(base)
    spring.position.copy(base)
    spring.scale.y = span.length() / 17
    spring.quaternion.setFromUnitVectors(V(0, 1, 0), span.normalize())
    const pivot = V(0, 12, -2)
    pieces.choke.rotation.x = ((choke ? 0 : 74) * Math.PI) / 180
    pieces.choke.position.add(pivot).sub(pivot.clone().applyEuler(pieces.choke.rotation))
    root.updateMatrixWorld()
  }
  position(0, 0, false)
  return { root, pieces, bounds, position }
}
export const parseModel = (data) => new GLTFLoader().parseAsync(data, '').then(assemble)
