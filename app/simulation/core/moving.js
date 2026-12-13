import * as T from 'three'

import {
  PI,
  TAU,
  M,
  group,
  bake,
  lathe,
  disc,
  ring,
  cylinder,
  box,
  path,
  bolt,
  extrusion,
} from './metal.js'

// Shared slider-crank and cam geometry. The model supplies gear layout and journal dimensions.
export function createMoving(cycle, spec) {
  const { count, pitch, rotation, radius, length, centerX, phaseOffset } = cycle
  const {
    pinRadius,
    eyeRadius,
    pinHalfWidth,
    graphite,
    flangeX,
    camLength,
    shaft,
    dualMass,
    secondaryPulley,
  } = spec
  function piston(g) {
    lathe(
      g,
      M.bright,
      0,
      0,
      0,
      [
        [0.94, -0.67],
        [1.113, -0.67],
        [1.157, -0.628],
        [1.157, 0.19],
        [1.1, 0.204],
        [1.1, 0.313],
        [1.157, 0.318],
        [1.157, 0.388],
        [1.08, 0.393],
        [1.08, 0.46],
        [1.157, 0.465],
        [1.157, 0.517],
        [1.08, 0.522],
        [1.08, 0.59],
        [1.154, 0.595],
        [1.154, 0.68],
        [1.115, 0.7],
        [0.88, 0.7],
        [0.8, 0.668],
        [0, 0.668],
        [0, 0.4],
        [0.88, 0.4],
        [0.94, 0.3],
        [0.94, -0.67],
      ],
      'y',
      72,
    )
    for (const s of [-1, 1]) {
      cylinder(g, M.deep, s * 1.14, 0, 0, spec.boss[0], 0.045, 'x')
      ring(g, M.rim, s * 1.144, 0, 0, spec.boss[1], spec.boss[2], 0.038, 'x')
      cylinder(g, M.steel, s * 0.758, 0, 0, spec.boss[3], 0.54, 'x')
    }
    if (graphite) ring(g, M.plate, 0, -0.309, 0, 1.159, 1.15, 0.537)
    for (const y of [-0.61, -0.58, -0.54, -0.492, -0.468, 0.16])
      cylinder(g, M.rim, 0, y, 0, 1.158, 0.009, 'y', 72)
    for (let i = 0; i < 16; i++) {
      const a = group(g)
      a.rotation.y = (TAU * i) / 16
      cylinder(a, M.plate, 0, 0.098, 1.155, 0.026, 0.008, 'z', 10)
    }
    for (const s of [-1, 1]) {
      cylinder(g, M.rim, 0, 0.682, s * 0.56, 0.31, 0.016)
      cylinder(g, M.steel, 0, 0.691, s * 0.56, 0.26, 0.004)
    }
  }
  function rings(g) {
    for (const y of [0.426, 0.556]) {
      ring(g, M.dark, 0, y, 0, 1.178, 1.077, 0.065)
      ring(g, M.steel, 0, y + 0.016, 0, 1.18, 1.12, 0.015)
    }
    ring(g, M.shadow, 0, 0.26, 0, 1.17, 1.09, 0.112)
    for (const y of [0.222, 0.299]) ring(g, M.polished, 0, y, 0, 1.18, 1.13, 0.018)
    for (let i = 0; i < 52; i++) {
      const a = group(g)
      a.rotation.y = (i * TAU) / 52
      box(a, M.bronze, 0, 0.256, 1.169, 0.059, 0.052, 0.014)
    }
  }
  function pin(g) {
    ring(g, M.polished, 0, 0, 0, pinRadius, spec.pinBore, pinHalfWidth * 2, 'x')
    for (const s of [-1, 1])
      ring(g, M.deep, s * (pinHalfWidth + 0.006), 0, 0, pinRadius - 0.01, spec.pinBore + 0.006, 0.03, 'x')
  }
  function rod(g) {
    const shape = new T.Shape()
    shape.moveTo(-0.36, 0.25)
    shape.bezierCurveTo(-0.18, 0.68, -0.197, 1.5, -0.151, length - 0.52)
    shape.lineTo(-0.196, length - 0.1)
    shape.lineTo(0.196, length - 0.1)
    shape.lineTo(0.151, length - 0.52)
    shape.bezierCurveTo(0.197, 1.5, 0.18, 0.68, 0.36, 0.25)
    shape.closePath()
    const bar = extrusion(g, M.rim, shape, 0.27, 0, 0, 0, 0.052)
    bar.rotation.y = PI / 2
    for (const s of [-1, 1]) {
      const face = new T.Shape()
      face.moveTo(-0.155, 0.56)
      face.lineTo(-0.067, length - 0.4)
      face.lineTo(0.067, length - 0.4)
      face.lineTo(0.155, 0.56)
      face.closePath()
      const cut = extrusion(g, M.plate, face, 0.006, s * 0.186, 0, 0, 0.015)
      cut.rotation.y = (s * PI) / 2
      path(
        g,
        M.bright,
        [
          [0.025, 0.42, s * 0.31],
          [0.018, 1.04, s * 0.24],
          [0.018, length - 0.51, s * 0.196],
          [0.02, length - 0.2, s * 0.222],
        ],
        0.039,
        14,
      )
    }
    ring(g, M.bright, 0, length, 0, eyeRadius, pinRadius + 0.01, 0.575, 'x', 0.043)
    ring(g, M.gold, 0, length, 0, pinRadius + 0.032, pinRadius + 0.001, 0.6, 'x')
    ring(g, M.rim, 0, 0, 0, 0.54, 0.369, 0.69, 'x', 0.05)
    ring(g, M.bronze, 0, 0, 0, 0.415, 0.356, 0.72, 'x', 0.016)
    for (const s of [-1, 1]) {
      ring(g, M.polished, 0.331 * s, 0, 0, 0.478, 0.399, 0.049, 'x', 0.012)
      box(g, M.bright, 0, 0, 0.513 * s, 0.58, 0.41, 0.214, 0.046)
      box(g, M.shadow, 0, -0.035, 0.52 * s, 0.59, 0.024, 0.22)
      bolt(g, 0, 0.211, 0.506 * s, 0.109, 'y', M.steel)
      cylinder(g, M.steel, 0, -0.231, 0.506 * s, 0.109, 0.114, 'y', 6)
    }
  }
  function crank(g) {
    for (let n = 1; n <= count; n++) {
      const a = group(g, centerX(n))
      a.rotation.x = (phaseOffset(n) * PI) / 180
      cylinder(a, M.bright, 0, radius, 0, 0.35, 1.38, 'x')
      for (const s of [-1, 1]) {
        const arm = group(a, s * (0.679 + (spec.armSpread ?? 0)))
        arm.rotation.y = PI / 2
        const shape = new T.Shape()
        shape.moveTo(-0.49, radius)
        shape.bezierCurveTo(-0.48, radius + 0.68, 0.48, radius + 0.68, 0.49, radius)
        shape.lineTo(0.57, 0.06)
        shape.quadraticCurveTo(0.59, -0.41, 1.215, -0.843)
        shape.bezierCurveTo(1.12, -1.69, -1.12, -1.69, -1.215, -0.843)
        shape.quadraticCurveTo(-0.59, -0.41, -0.57, 0.06)
        shape.closePath()
        extrusion(arm, M.steel, shape, 0.39, 0, 0, 0, 0.067, 2)
        const weight = new T.Shape()
        weight.moveTo(-1.164, -0.855)
        weight.bezierCurveTo(-0.8, -1.588, 0.8, -1.588, 1.164, -0.855)
        weight.lineTo(0.555, -0.446)
        weight.quadraticCurveTo(0, -0.67, -0.555, -0.446)
        weight.closePath()
        extrusion(arm, M.plate, weight, 0.51, 0, 0, 0, 0.04)
        disc(arm, M.rim, 0, radius, 0.256 * s, 0.358, 0.048, 'z')
        cylinder(arm, M.deep, 0, radius, 0.284 * s, 0.114, 0.015, 'z')
        for (const q of [-1, 1]) cylinder(arm, M.deep, q * 0.67, -0.958, 0.295 * s, 0.112, 0.01, 'z')
        for (const h of [0.402, 0.963])
          ring(a, M.bright, s * (h + (spec.armSpread ?? 0)), h > 0.5 ? 0 : radius, 0, 0.42, 0.3, 0.089, 'x')
      }
    }
    for (let i = 0; i <= count; i++) {
      const x = (i - count / 2) * pitch
      cylinder(g, M.polished, x, 0, 0, 0.425, 1.265, 'x')
      ring(g, M.bronze, x, 0, 0, 0.453, 0.41, 0.51, 'x')
      ring(g, M.deep, x, 0, 0, 0.461, 0.436, 0.06, 'x')
    }
    disc(g, M.steel, flangeX - 0.0, 0, 0, 0.81, 0.33, 'x')
    ring(g, M.rim, flangeX - 0.175, 0, 0, 0.415, 0.245, 0.062, 'x')
    disc(g, M.shadow, flangeX - 0.169, 0, 0, 0.241, 0.02, 'x')
    for (let i = 0; i < 8; i++) {
      const h = group(g)
      h.rotation.x = ((i + 0.5) * TAU) / 8
      disc(h, M.shadow, flangeX - 0.167, 0.709, 0, 0.077, 0.016, 'x', 0.004, 22)
      ring(h, M.rim, flangeX - 0.171, 0.709, 0, 0.088, 0.074, 0.013, 'x', 0.003, 22)
    }
    spec.rearDrive?.(g, gear)
    disc(g, M.steel, shaft[0], 0, 0, 0.326, shaft[1], 'x')
  }
  function spark(g) {
    cylinder(g, M.ceramic, 0, 5.472, 0, 0.08, 0.23)
    cylinder(g, M.polished, 0, 5.323, 0, 0.034, 0.113)
    path(
      g,
      M.steel,
      [
        [0.14, 5.47, 0],
        [0.14, 5.28, 0],
        [0.112, 5.225, 0],
        [0.005, 5.225, 0],
      ],
      0.029,
      12,
    )
    cylinder(g, M.steel, 0, 5.9, 0, 0.169, 0.94)
    for (let i = 0; i < 13; i++)
      cylinder(g, M.polished, 0, 5.469 + 0.064 * i, 0, 0.199, 0.043, 'y', 24, 0.175)
    disc(g, M.copper, 0, 6.212, 0, 0.277, 0.079)
    disc(g, M.polished, 0, 6.316, 0, 0.286, 0.149)
    cylinder(g, M.bright, 0, 6.59, 0, 0.302, 0.39, 'y', 6)
    disc(g, M.steel, 0, 6.787, 0, 0.252, 0.084)
    cylinder(g, M.ceramic, 0, 7.364, 0, 0.168, 1.09)
    for (let i = 0; i < 6; i++) disc(g, M.ceramic, 0, 7.292 + i * 0.097, 0, 0.203, 0.097, 'y', 0.028, 32)
    for (let i = 0; i < 2; i++) cylinder(g, M.blue, 0, 7.126 + 0.048 * i, 0, 0.17, 0.028)
    lathe(g, M.polished, 0, 0, 0, [
      [0.115, 7.9],
      [0.135, 7.95],
      [0.102, 8.028],
      [0.115, 8.1],
      [0.133, 8.139],
      [0.133, 8.25],
      [0.095, 8.29],
      [0, 8.29],
    ])
  }
  const tilt = spec.valveTilt ?? 0.303,
    seatZ = 0.547,
    seatY = spec.seatY,
    camDistance = spec.camDistance ?? 1.955,
    camY = seatY + Math.cos(tilt) * camDistance,
    camZ = seatZ + Math.sin(tilt) * camDistance
  function valve(g) {
    lathe(g, M.bright, 0, 0, 0, [
      [0, -0.078],
      [0.386, -0.078],
      [0.449, -0.036],
      [0.449, 0.015],
      [0.407, 0.062],
      [0.227, 0.102],
      [0.14, 0.136],
      [0.087, 0.222],
      [0.071, 0.341],
      [0.071, 1.59],
      [0, 1.59],
    ])
    disc(g, M.plate, 0, -0.08, 0, 0.34, 0.018)
    disc(g, M.steel, 0, 1.58, 0, 0.266, 0.132)
    disc(g, M.polished, 0, 1.653, 0, 0.263, 0.035)
  }
  function spring(g) {
    const pts = []
    for (let n = 0; n < 136; n++) {
      const a = (TAU * n) / 20
      pts.push([0.181 * Math.sin(a), (n / 135) * 0.783, 0.181 * Math.cos(a)])
    }
    path(g, M.polished, pts, 0.045, 146, 9)
    for (const y of [0, 0.783]) disc(g, M.deep, 0, y, 0, 0.252, 0.058)
  }
  function gear(g, r, count, depth, holes = 7) {
    ring(g, M.steel, 0, 0, 0, r * 0.98, r * 0.785, depth, 'x')
    ring(g, M.bright, 0, 0, 0, r * 0.955, r * 0.844, depth + 0.025, 'x')
    disc(g, M.deep, 0, 0, 0, r * 0.343, depth + 0.066, 'x')
    ring(g, M.bright, 0, 0, 0, r * 0.37, r * 0.291, depth + 0.087, 'x')
    for (let i = 0; i < count; i++) {
      const t = group(g)
      t.rotation.x = (i * TAU) / count
      box(t, M.rim, 0, r * 0.991, 0, depth, r * 0.111, (r * 3.1) / count, 0.012)
    }
    for (let i = 0; i < holes; i++) {
      const t = group(g)
      t.rotation.x = (i * TAU) / holes
      box(t, M.rim, 0, r * 0.55, 0, depth * 0.76, r * 0.61, r * 0.18, 0.026)
      box(t, M.steel, depth * 0.385, r * 0.55, 0, 0.023, r * 0.35, r * 0.066, 0.01)
    }
    bolt(g, depth / 2 + 0.033, 0, 0, r * 0.18, 'x')
  }
  function cam(g, side) {
    cylinder(g, M.steel, 0, 0, 0, 0.179, camLength, 'x')
    for (let n = 1; n <= count; n++) {
      const a = group(g, centerX(n))
      // The local cam nose points down when the corresponding valve is fully open.
      const peak = (side === (spec.intakeSide ?? -1) ? 90 : 630) + phaseOffset(n)
      a.rotation.x = side * tilt - (rotation * (peak * PI)) / 360
      const c = new T.Shape()
      c.moveTo(-0.285, 0)
      c.bezierCurveTo(-0.285, 0.38, 0.285, 0.38, 0.285, 0)
      const nose = -0.285 - (cycle.maxLift?.[side === -1 ? 0 : 1] ?? 0.235)
      c.bezierCurveTo(0.285, -0.13, 0.16, nose, 0, nose)
      c.bezierCurveTo(-0.16, nose, -0.285, -0.13, -0.285, 0)
      c.closePath()
      for (const s of [-1, 1]) extrusion(a, M.bright, c, 0.322, s * 0.496, 0, 0, 0.016).rotation.y = PI / 2
      for (const s of [-1, 1]) {
        disc(a, M.polished, s * 0.836, 0, 0, 0.229, 0.2, 'x')
        disc(a, M.bronze, s * 1.19, 0, 0, 0.237, 0.116, 'x')
      }
    }
    spec.camGears(g, side, gear)
  }
  function chain(g, upper = false) {
    const { path: p, links: count, station } = spec.chainPath(camZ, camY, upper)
    const pitch = p.getLength() / count
    const roller = new T.Group()
    for (let i = 0; i < 2; i++) {
      const c = group(roller, 0, (i - 0.5) * pitch, 0)
      for (const s of [-1, 1]) {
        const k = s * (0.143 + 0.03 * i)
        box(c, i ? M.plate : M.deep, k, 0, 0, 0.053, pitch + 0.088, 0.131, 0.02)
        cylinder(c, M.rim, k + s * 0.031, pitch / 2, 0, 0.044, 0.029, 'x', 10)
      }
      cylinder(c, M.steel, 0, pitch / 2, 0, 0.054, 0.291, 'x', 10)
    }
    bake(roller)
    const links = roller.children.map((o) => {
      const mesh = new T.InstancedMesh(o.geometry, o.material, count / 2)
      mesh.castShadow = mesh.receiveShadow = true
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
      g.add(mesh)
      return mesh
    })
    const point = new T.Vector2(),
      next = new T.Vector2(),
      matrix = new T.Matrix4()
    const track = p.getSpacedPoints(1400)
    function sample(t, out) {
      const u = (((t % 1) + 1) % 1) * (track.length - 1),
        k = Math.floor(u)
      return out.copy(track[k]).lerp(track[k + 1], u - k)
    }
    let previous = -1
    return (angle) => {
      const advance = ((angle * 16) / 360) % 2
      if (advance === previous) return
      previous = advance
      for (let i = 0; i < count / 2; i++) {
        const u = (2 * i + advance) / count
        sample(u - 1 / count, point)
        sample(u + 1 / count, next)
        matrix.makeRotationX(Math.atan2(next.x - point.x, next.y - point.y))
        matrix.setPosition(station, (point.y + next.y) * 0.5, (point.x + next.x) * 0.5)
        for (const m of links) m.setMatrixAt(i, matrix)
      }
      for (const m of links) m.instanceMatrix.needsUpdate = true
    }
  }
  function pulley(g) {
    if (secondaryPulley) {
      disc(g, M.steel, 0.53, 0, 0, 1.17, 0.54, 'x')
      for (let j = 0; j < 6; j++) ring(g, M.deep, 0.33 + 0.079 * j, 0, 0, 1.216, 1.13, 0.037, 'x')
      ring(g, M.rim, 0.79, 0, 0, 1.203, 1.09, 0.05, 'x')
    }
    if (spec.gearOffset != null)
      gear(group(g, spec.gearOffset), ...(spec.crankGear ?? [0.486, 16, 0.22, 6]))
    disc(g, M.deep, 0, 0, 0, 1.179, 0.576, 'x')
    for (let i = 0; i < 7; i++) ring(g, M.steel, -0.231 + i * 0.079, 0, 0, 1.216, 1.12, 0.037, 'x')
    ring(g, M.bright, 0.31, 0, 0, 1.193, 1.104, 0.056, 'x')
    ring(g, M.steel, secondaryPulley ? 0.826 : 0.327, 0, 0, 0.83, 0.726, 0.094, 'x')
    disc(g, M.plate, secondaryPulley ? 0.855 : 0.377, 0, 0, 0.46, 0.169, 'x')
    bolt(g, secondaryPulley ? 0.935 : 0.467, 0, 0, 0.225, 'x')
    for (let i = 0; i < 6; i++) {
      const a = group(g)
      a.rotation.x = (i * TAU) / 6
      bolt(a, secondaryPulley ? 0.82 : 0.31, 0.579, 0, 0.096, 'x', M.steel)
      cylinder(a, M.shadow, secondaryPulley ? 0.81 : 0.292, 0.974, 0, 0.122, 0.016, 'x', 24)
    }
  }
  // Bare flywheel. The driven components are built separately in gearbox.js.
  function flywheel(g) {
    const f = group(g)
    f.rotation.y = -PI / 2
    disc(f, M.iron, 0, 0, -0.038, 3.127, 0.412, 'z', 0.058, 104)
    ring(f, M.steel, 0, 0, -0.194, 2.944, 2.72, 0.126, 'z', 0.025, 104)
    ring(f, M.steel, 0, 0, -0.117, 3.23, 3.071, 0.243, 'z', 0.012, 108)
    for (let i = 0; i < 108; i++) {
      const a = group(f)
      a.rotation.z = (i * TAU) / 108
      box(a, M.steel, 0, 3.283, -0.117, 0.103, 0.155, 0.23, 0.015)
    }
    if (dualMass) {
      ring(f, M.deep, 0, 0, 0.16, 3.126, 2.1, 0.076, 'z')
      ring(f, M.iron, 0, 0, -0.26, 3.083, 1.44, 0.115, 'z')
    }
    // Flat friction face and the outer clutch mounting land.
    ring(f, M.plate, 0, 0, 0.202, 3.114, 1.103, 0.174, 'z', 0.026, 112)
    ring(f, M.rim, 0, 0, 0.27, 2.638, 1.44, 0.103, 'z', 0.014, 112)
    ring(f, M.steel, 0, 0, 0.29, 3.065, 2.692, 0.061, 'z', 0.01, 112)
    for (const r of [1.476, 1.53, 2.542, 2.601])
      ring(f, M.steel, 0, 0, 0.321, r, r - 0.009, 0.003, 'z', 0.001, 112)
    ring(f, M.deep, 0, 0, 0.188, 1.38, 1.05, 0.14, 'z', 0.03, 80)
    ring(f, M.steel, 0, 0, 0.166, 1.031, 0.277, 0.04, 'z', 0.01, 80)
    disc(f, M.shadow, 0, 0, 0.175, 0.273, 0.011, 'z')
    ring(f, M.rim, 0, 0, 0.189, 0.337, 0.259, 0.05, 'z')
    for (let i = 0; i < 8; i++) {
      const a = group(f)
      a.rotation.z = ((i + 0.5) * TAU) / 8
      bolt(a, 0, 0.709, 0.196, 0.183, 'z', M.deep)
    }
    for (let i = 0; i < 6; i++) {
      const a = group(f)
      a.rotation.z = ((i + 0.12) * TAU) / 6
      disc(a, M.shadow, 0, 2.88, 0.322, 0.098, 0.012, 'z', 0.003, 22)
      ring(a, M.rim, 0, 2.88, 0.324, 0.117, 0.093, 0.014, 'z', 0.003, 22)
      if (i % 2 === 0) disc(a, M.bright, 0.62, 2.817, 0.426, 0.086, 0.238, 'z', 0.013, 22)
    }
  }

  return {
    piston,
    rings,
    pin,
    rod,
    crank,
    spark,
    tilt,
    seatZ,
    seatY,
    camY,
    camZ,
    valve,
    spring,
    cam,
    gear,
    chain,
    pulley,
    flywheel,
  }
}
