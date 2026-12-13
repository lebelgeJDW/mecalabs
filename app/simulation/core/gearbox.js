import * as T from 'three'
import { M, PI, TAU, group, mesh, box, ring, disc, cylinder, path, bolt, bake } from './metal.js'
import { alloy, lightAlloy, nickel, strut, polymer, nylon } from './hardware.js'
import { transmissions } from './transmissions.js'

function radial(g, n, draw, phase = 0) {
  for (let i = 0; i < n; i++) {
    const a = phase + (i * TAU) / n,
      p = group(g)
    p.rotation.x = a
    draw(p, i, a)
  }
}
function journal(g, x, r = 0.42) {
  ring(g, M.rim, x, 0, 0, r + 0.18, r, 0.23, 'x')
  ring(g, M.deep, x, 0, 0, r + 0.21, r + 0.13, 0.25, 'x')
}
function splines(g, x, r, len, n = 16) {
  cylinder(g, M.steel, x, 0, 0, r, len, 'x')
  radial(g, n, (p) => box(p, M.rim, x, r, 0, len, 0.058, 0.062))
}
function flange(g, x, r, holes) {
  ring(g, lightAlloy, x, 0, 0, r + 0.16, r - 0.15, 0.19, 'x')
  radial(g, holes, (p) => {
    cylinder(p, alloy, x, r + 0.09, 0, 0.235, 0.32, 'x', 18)
    bolt(p, x - 0.17, r + 0.09, 0, 0.14, 'x').rotation.z = PI / 2
  })
}

// Elliptical sections [distance from flywheel, vertical radius, lateral radius, height].
// The casting has an inner wall, lips around the joints, and ribs following its changing section.
function casting(g, sections, ribs, mat, diagonal = false) {
  function surface([d, ry, rz, y], a, dr = 0) {
    return [-d, y + (ry + dr) * Math.cos(a), (rz + dr) * Math.sin(a)]
  }
  const pos = [],
    uv = [],
    indices = [],
    n = 56
  const loop = [
    ...sections.map((s) => [s, 0]),
    ...sections
      .slice()
      .reverse()
      .map((s) => [s, -0.115]),
  ]
  loop.push(loop[0])
  loop.forEach(([s, dr], i) => {
    for (let j = 0; j <= n; j++) {
      pos.push(...surface(s, (j * TAU) / n, dr))
      uv.push(j / n, i / loop.length)
      if (!i || !j) continue
      const k = i * (n + 1) + j
      indices.push(k - n - 2, k, k - n - 1, k - n - 2, k - 1, k)
    }
  })
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  mesh(g, geo, mat)
  for (let i = 0; i < ribs; i++) {
    const a = (TAU * (i + 0.5)) / ribs
    for (let j = 1; j < sections.length; j++) {
      const left = sections[j - 1],
        right = sections[j]
      strut(g, mat, surface(left, a, 0.027), surface(right, a, 0.027), 0.115, 0.12)
      if (diagonal && right[0] - left[0] > 1.45)
        strut(g, mat, surface(left, a, 0.06), surface(right, a + TAU / ribs, 0.06), 0.113, 0.105)
    }
  }
  for (const [j, s] of sections.entries()) {
    if (j === 0) continue
    const [d, ry, rz, y] = s
    ring(g, mat, -d, y, 0, ry + 0.079, ry - 0.08, 0.122, 'x').scale.z = rz / ry
    if (j !== sections.length - 1) continue
    for (let i = 0; i < ribs; i += 2) {
      const [x, h, z] = surface(s, (TAU * (i + 0.5)) / ribs, 0.04)
      cylinder(g, mat, x + 0.09, h, z, 0.18, 0.38, 'x', 16)
      bolt(g, x - 0.105, h, z, 0.115, 'x').rotation.z = PI / 2
    }
  }
}
// A pair of helically cut wheels. Opposite hands and a half-tooth offset at the pitch point.
function gear(g, x, r, n, hand = 1, width = 0.48, material = M.rim) {
  const shape = new T.Shape()
  const tooth = Math.min(0.09, r * 0.12)
  for (let i = 0; i < n; i++)
    for (const [f, d] of [
      [-0.5, -1],
      [-0.31, -1],
      [-0.16, 1],
      [0.16, 1],
      [0.31, -1],
    ]) {
      const a = ((i + f) * TAU) / n,
        rad = r + tooth * d
      shape[i === 0 && f === -0.5 ? 'moveTo' : 'lineTo'](rad * Math.cos(a), rad * Math.sin(a))
    }
  shape.closePath()
  const hole = new T.Path()
  hole.absarc(0, 0, r * 0.75, 0, TAU, true)
  shape.holes.push(hole)
  const geo = new T.ExtrudeGeometry(shape, {
    depth: width,
    bevelEnabled: false,
    steps: 2,
    curveSegments: 18,
  })
  const v = geo.attributes.position
  for (let i = 0; i < v.count; i++) {
    const x = v.getX(i),
      y = v.getY(i),
      z = v.getZ(i) - width / 2,
      a = (hand * z * 0.36) / r
    v.setXYZ(i, z, x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a))
  }
  geo.computeVertexNormals()
  mesh(g, geo, material, x)
  disc(g, M.steel, x, 0, 0, r * 0.79, width * 0.68, 'x')
  if (r > 0.59) ring(g, M.deep, x, 0, 0, r * 0.65, r * 0.53, width * 0.73, 'x')
  disc(g, material, x, 0, 0, Math.min(0.46, r * 0.84), width + 0.05, 'x')
}
function dryClutch(parts) {
  const { clutch, pressure, release } = parts
  ring(clutch, M.steel, -0.724, 0, 0, 2.52, 0.38, 0.085, 'x')
  ring(clutch, nylon, -0.724, 0, 0, 2.48, 1.66, 0.221, 'x')
  radial(clutch, 24, (p, i) => {
    const pad = box(p, M.iron, -0.724, 2.065, 0, 0.265, 0.77, 0.433, 0.026)
    pad.rotation.x = 0.025
    cylinder(p, nickel, -0.724, i % 2 ? 1.86 : 2.26, 0, 0.057, 0.27, 'x', 10)
  })
  ring(clutch, M.rim, -0.76, 0, 0, 1.44, 0.45, 0.17, 'x')
  ring(clutch, M.deep, -0.79, 0, 0, 1.21, 0.56, 0.18, 'x')
  radial(clutch, 6, (p, i) => {
    const points = []
    for (let j = 0; j <= 68; j++)
      points.push([
        -0.8 + 0.143 * Math.cos(j * 0.73),
        0.995 + 0.143 * Math.sin(j * 0.73),
        -0.32 + j * 0.0094,
      ])
    path(p, i % 2 ? M.copper : M.bronze, points, 0.048, 68, 6)
    bolt(p, -0.87, 1.28, 0.39, 0.093, 'x').rotation.z = PI / 2
  })
  ring(clutch, M.bronze, -0.87, 0, 0, 0.513, 0.31, 0.52, 'x')
  radial(clutch, 20, (p) => box(p, M.rim, -0.87, 0.318, 0, 0.49, 0.05, 0.052))
  bake(clutch)
  const plate = group(pressure)
  ring(plate, M.bright, -0.98, 0, 0, 2.6, 1.56, 0.236, 'x')
  ring(plate, M.iron, -1.15, 0, 0, 2.49, 1.54, 0.18, 'x')
  bake(plate)
  const cover = group(pressure)
  ring(cover, M.rim, -0.667, 0, 0, 2.94, 2.63, 0.13, 'x')
  ring(cover, M.cast, -1.442, 0, 0, 2.49, 1.915, 0.147, 'x')
  ring(cover, nickel, -1.54, 0, 0, 2.03, 1.86, 0.102, 'x')
  radial(cover, 9, (p) => {
    strut(p, lightAlloy, [-0.69, 2.81, 0], [-1.445, 2.41, 0], 0.133, 0.73)
    bolt(p, -0.758, 2.76, 0.52, 0.123, 'x').rotation.z = PI / 2
    bolt(p, -1.55, 2.26, 0, 0.097, 'x').rotation.z = PI / 2
  })
  bake(cover)
  const fingers = group(pressure, -1.5)
  radial(fingers, 20, (p) => {
    strut(p, M.steel, [0, 1.88, 0], [-0.196, 0.635, 0], 0.09, 0.178)
    strut(p, M.steel, [0, 1.875, 0], [-0.1, 1.29, 0], 0.11, 0.377)
  })
  bake(fingers)
  ring(release, M.bright, -1.835, 0, 0, 0.85, 0.46, 0.244, 'x')
  ring(release, nylon, -2.059, 0, 0, 0.87, 0.441, 0.268, 'x')
  ring(release, M.cast, -2.395, 0, 0, 0.59, 0.395, 0.5, 'x')
  ring(release, M.steel, -2.65, 0, 0, 0.93, 0.42, 0.18, 'x')
  radial(release, 3, (p) => bolt(p, -2.55, 0.76, 0, 0.108, 'x'))
  bake(release)
  return (r, input, open) => {
    pressure.rotation.x = r
    clutch.rotation.x = input
    release.position.x = open ? 0.175 : 0
    fingers.scale.x = open ? 0.11 : 1
    plate.position.x = open ? -0.123 : 0
  }
}
function wetPack(g, x, r, count) {
  for (let i = 0; i < count; i++) {
    const at = x - i * 0.122
    ring(g, i % 2 ? M.steel : nickel, at, 0, 0, r - (i % 2 ? 0.15 : 0), r * 0.57, 0.087, 'x', 0.01, 40)
    radial(g, 14, (p) =>
      box(p, i % 2 ? M.bronze : M.bright, at, r - (i % 2 ? 0.14 : 0), 0, 0.087, 0.132, 0.153),
    )
  }
  ring(g, M.deep, x + 0.1, 0, 0, r * 0.63, 0.34, count * 0.122, 'x').position.x -= count * 0.061
  ring(g, M.copper, x + 0.081, 0, 0, r * 0.95, r * 0.82, 0.061, 'x')
  return bake(g)
}
function tailFlange(p, end) {
  splines(p, -end - 0.44, 0.435, 0.84)
  disc(p, M.deep, -end - 0.77, 0, 0, 0.691, 0.322, 'x')
  radial(p, 3, (b) => {
    box(b, M.iron, -end - 0.892, 0.741, 0, 0.245, 1.01, 0.57, 0.119)
    ring(b, M.rim, -end - 0.9, 1.21, 0, 0.301, 0.143, 0.312, 'x')
  })
  return bake(p)
}

// Handles the two-shaft transaxles, longitudinal gearbox with layshaft and dual-clutch gearboxes.
// All stations within a gear cluster are in the local frame of its input shaft.
function cluster(parts, spec, id, skins) {
  const { ratios, layout } = spec
  const dual = layout === 'dual',
    longitudinal = layout === 'longitudinal'
  const transverse = dual && !spec.inline
  const pitch = longitudinal ? 1.39 : transverse ? 1.1 : id === 'toyota' ? 1.04 : 1.09
  const gap = longitudinal ? 2.16 : 2.31
  const start = transverse ? (-(ratios.length - 1) * pitch) / 2 : longitudinal ? 3.9 : 4.15
  const end = start + (ratios.length - 1) * pitch + 0.81
  const axleY = longitudinal ? 0 : -gap
  const station = (p, y = 0, z = 0) => {
    const g = group(p, transverse ? -6.65 : 0, y, z)
    if (transverse) g.rotation.y = PI / 2
    return g
  }
  const main = station(parts.primary),
    shaft = station(parts.secondary, axleY)
  const fork = station(parts.selector),
    shell = station(parts.gearbox)
  const casing = group(shell)
  skins.push(casing)
  const color = id === 'dacia' ? lightAlloy : id === 'renault' ? M.cast : alloy
  const leading = transverse ? start - 0.85 : 2.94
  const ry = longitudinal ? 3.05 : transverse ? 3.04 : id === 'toyota' ? 3.26 : 3.31
  const mid = (leading + end) / 2
  const sections = longitudinal
    ? [
        [leading, 3.18, 2.38, -0.61],
        [5.3, 3, 2.02, -0.88],
        [8.49, 2.88, 1.98, -0.84],
        [end, 2.82, 1.99, -0.92],
      ]
    : [
        [leading, ry, 2.33, -1.05],
        [mid - 0.54, ry, 2.09, -1.1],
        [mid + 1.23, ry - 0.16, 2.02, -1],
        [end, ry - 0.23, 2.09, -0.91],
      ]
  casting(casing, sections, id === 'toyota' ? 12 : transverse ? 16 : 14, color, id !== 'toyota')
  for (const [d, h, w, y] of [sections[0], sections.at(-1)]) {
    const cap = disc(casing, color, -d, y, 0, h - 0.065, 0.163, 'x')
    cap.scale.z = w / h
    for (const sy of [0, -gap]) {
      ring(casing, M.rim, -d, sy, 0, 0.849, 0.618, 0.313, 'x')
      disc(casing, M.plate, -d, sy, 0, 0.623, 0.346, 'x')
      if (d === end) bolt(casing, -d - 0.18, sy, 0, 0.189, 'x').rotation.z = PI / 2
    }
  }
  for (const y of [0, -gap]) {
    const rail = group(casing, -mid, y, 0)
    for (const s of [-1, 1]) {
      box(rail, color, 0, 0, s * 1.784, end - leading, 0.198, 0.238, 0.052)
      for (let j = 0; j < 4; j++)
        bolt(rail, (j - 1.5) * (end - leading) * 0.235, 0, s * 1.93, 0.125, 'z').rotation.x = (s * PI) / 2
    }
  }
  const spindle = group(shaft)
  let finalDrive = parts.output
  if (longitudinal) {
    casting(
      casing,
      [
        [end, 2, 1.88, -0.36],
        [end + 0.45, 1.71, 1.69, -0.32],
        [end + 2.55, 1.11, 1.06, 0],
      ],
      10,
      color,
    )
    ring(casing, nylon, -end - 2.55, 0, 0, 1.04, 0.4, 0.22, 'x')
    tailFlange(parts.output, end + 2.55)
  } else {
    // Offset final drive and side flanges for the two driveshafts.
    const z = transverse ? -2.91 : -2.95,
      dx = transverse ? 0 : -3.56
    const diff = station(parts.output, axleY)
    const hub = group(diff, dx, 0, z)
    const boss = group(casing, dx, axleY, z)
    const half = transverse ? 5.3 : 2.05
    casting(
      boss,
      [
        [-half, 0.91, 0.91, 0],
        [-0.65, 2.56, 2.56, 0],
        [0.6, 2.56, 2.56, 0],
        [half, 0.96, 0.96, 0],
      ],
      10,
      color,
      true,
    )
    for (const s of [-1, 1]) {
      disc(boss, color, s * half, 0, 0, 0.9, 0.145, 'x')
      ring(boss, M.shadow, s * (half + 0.07), 0, 0, 0.678, 0.41, 0.13, 'x')
      cylinder(hub, M.steel, s * (half + 0.08), 0, 0, 0.469, 0.48, 'x')
      ring(hub, M.deep, s * (half + 0.51), 0, 0, 0.791, 0.51, 0.604, 'x')
      ring(hub, M.rim, s * (half + 0.78), 0, 0, 0.809, 0.514, 0.092, 'x')
    }
    const ratio = spec.finalByGear?.[0] ?? spec.final
    const nr = Math.round(ratio * 11)
    gear(hub, 0, (Math.abs(z) * ratio) / (1 + ratio), nr, 1, 0.47, M.steel)
    gear(spindle, dx, Math.abs(z) / (1 + ratio), 11, -1, 0.47, M.bright)
    disc(hub, M.iron, 0, 0, 0, 1.29, 1.36, 'x')
    radial(hub, 10, (b) => bolt(b, 0.28, 1.58, 0, 0.13, 'x'))
    splines(hub, 0, 0.42, 2 * half)
    bake(hub)
    finalDrive = hub
    hub.name = 'differential'
  }
  bake(casing)
  // Selector tower, cast base and linkage.
  const tower = group(fork, -(longitudinal ? end - 0.66 : transverse ? 2.64 : mid - 0.96), 1.85, 0)
  box(tower, color, 0, 0, 0, 1.58, 0.44, 1.29, 0.116)
  cylinder(tower, M.rim, 0, 0.43, 0, 0.539, 0.78, 'y', 18, 0.61)
  cylinder(tower, nylon, 0, 0.83, 0, 0.483, 0.16)
  cylinder(tower, M.steel, 0, 1.1, 0, 0.173, 0.56)
  strut(tower, M.iron, [0, 1.25, 0], [0.83, 1.41, 0.2], 0.197, 0.36)
  bolt(tower, 0.83, 1.526, 0.2, 0.17, 'y')
  for (const s of [-1, 1]) for (const u of [-1, 1]) bolt(tower, s * 0.58, 0.23, u * 0.426, 0.101, 'y')
  const railZ = transverse ? 1.69 : -1.69
  const railY = longitudinal ? 0.81 : 1.04
  strut(tower, M.steel, [0, -0.08, 0], [0, -0.46, railZ * 0.86], 0.179, 0.205)
  strut(tower, M.iron, [0, -0.46, railZ * 0.86], [0, axleY + railY - 1.85, railZ], 0.19, 0.233)
  bake(tower)
  const guide = group(fork, -mid, axleY + railY, railZ)
  for (const y of [-0.21, 0, 0.21]) cylinder(guide, M.bright, 0, y, 0, 0.076, end - leading - 0.1, 'x', 14)
  bake(guide)
  // The driving gear on the BMW input shaft is in constant mesh with the layshaft.
  const counter = longitudinal ? group(main, 0, -gap) : null
  const first = group(main),
    second = dual ? group(main) : first
  let bevel, bevelWheel
  if (transverse) {
    bevel = group(parts.primary)
    splines(bevel, -3.39, 0.38, 4)
    cylinder(bevel, M.rim, -5.27, 0, 0, 1.12, 0.66, 'x', 28, 0.714)
    radial(bevel, 22, (b) => strut(b, M.steel, [-4.97, 1.09, 0], [-5.58, 0.714, 0], 0.106, 0.102))
    bake(bevel)
    const driven = group(main)
    cylinder(driven, M.steel, 0, 0, 0, 1.46, 0.65, 'x', 32, 1.07)
    gear(driven, 0.34, 1.32, 28, 1, 0.19)
    bake(driven)
    bevelWheel = driven
    splines(first, 0, 0.269, end * 2)
    ring(second, M.bronze, -end / 2, 0, 0, 0.33, 0.278, end, 'x')
  } else {
    const stop = longitudinal ? start + 0.53 : end
    splines(first, -(stop + 0.66) / 2, 0.289, stop - 0.66)
    journal(first, -2.85, 0.318)
    if (dual) {
      // The even gears sit on a hollow shaft that stops before the odd gears.
      const span = start + (Math.floor(ratios.length / 2) - 0.5) * pitch
      ring(second, M.bronze, -(span + 1.8) / 2, 0, 0, 0.34, 0.296, span - 1.8, 'x')
    }
    if (longitudinal) {
      splines(counter, -mid, 0.296, end - leading)
      journal(counter, -end + 0.28)
      journal(counter, -leading - 0.37)
    }
  }
  const head = transverse ? -end : longitudinal ? start + 0.56 : leading
  const tail = longitudinal ? end + 2.94 : end
  splines(spindle, -(tail + head) / 2, 0.308, tail - head)
  journal(spindle, -end + 0.23)
  if (!longitudinal) journal(spindle, -leading - 0.19)
  bake(spindle)
  const wheels = []
  // The direct gear engages the input shaft and sits nearest to it.
  const order = longitudinal
    ? ratios.map((_, i) => ratios.length - i)
    : dual
      ? transverse
        ? [7, 5, 3, 1, 2, 4, 6, 8]
        : [2, 4, 6, 1, 3, 5, 7]
      : ratios.map((_, i) => i + 1)
  order.forEach((speed, i) => {
    const x = -start - i * pitch,
      ratio = ratios[speed - 1]
    const direct = longitudinal && ratio === 1
    const driving = counter || (speed % 2 ? first : second)
    const driven = direct ? first : group(shaft, x)
    const r = gap / (1 + ratio),
      n = Math.max(10, Math.round(r * 22))
    gear(driving, x, r, n, 1)
    const teeth = Math.round(n * ratio)
    const meshWheel = group(driven, direct ? x : 0)
    meshWheel.rotation.x = longitudinal ? (n % 2 ? 0 : PI / teeth) : PI + PI / teeth
    gear(meshWheel, 0, gap - r, teeth, -1, 0.475, M.bright)
    if (!direct) bake(driven)
    const side = i % 2 ? 1 : -1
    const sleeve = group(parts.selector)
    const collar = group(station(sleeve, axleY), x + side * 0.37)
    ring(collar, M.bronze, 0, 0, 0, 0.649, 0.389, 0.137, 'x', 0.01, 32)
    ring(collar, M.plate, side * 0.098, 0, 0, 0.571, 0.312, 0.107, 'x', 0.01, 32)
    const active = group(collar)
    ring(active, M.copper, 0, 0, 0, 0.78, 0.62, 0.148, 'x')
    for (const a of [0.2, 2.1, 4.2]) {
      const t = group(active)
      t.rotation.x = a
      box(t, M.gold, 0, 0.765, 0, 0.151, 0.09, 0.157)
    }
    const lever = group(collar)
    strut(lever, nickel, [0, 0.25, Math.sign(railZ) * 0.604], [0, railY, railZ], 0.122, 0.151)
    ring(lever, M.steel, 0, railY, railZ, 0.189, 0.095, 0.188, 'x', 0.012, 18)
    bake(lever)
    bake(active)
    wheels.push({ speed, ratio, driven, direct, active, lever, side })
  })
  bake(first)
  if (dual) bake(second)
  if (counter) bake(counter)
  return (input, output, gearNumber, odd, even) => {
    if (transverse) {
      bevel.rotation.x = input
      bevelWheel.rotation.x = -input
      first.rotation.x = -odd
      second.rotation.x = -even
    } else if (dual) {
      first.rotation.x = odd
      second.rotation.x = even
    } else first.rotation.x = input
    if (counter) counter.rotation.x = -input
    // Apply each delta through the engaged final drive. Changing gears must not rotate the wheels.
    const reduction = spec.finalByGear?.[gearNumber - 1] ?? spec.final
    if (longitudinal) finalDrive.rotation.x = output
    else if (reduction) finalDrive.rotation.x -= (output - spindle.rotation.x) / reduction
    spindle.rotation.x = output
    for (const w of wheels) {
      const on = w.speed === gearNumber
      if (!w.direct)
        w.driven.rotation.x =
          (dual ? (transverse ? 1 : -1) * (w.speed % 2 ? odd : even) : longitudinal ? input : -input) /
          w.ratio
      w.active.visible = on
      w.active.rotation.x = output
      w.lever.position.x = on ? -w.side * 0.078 : 0
    }
  }
}

function automaticBox(parts, skins, spec) {
  const { converter, clutch, gearbox, packs, primary, secondary, atfPan, output } = parts
  casting(
    gearbox,
    [
      [3.64, 3.04, 3.06, 0],
      [5.35, 2.77, 2.89, 0],
      [8.95, 2.67, 2.83, 0],
      [12.35, 2.55, 2.66, 0],
      [14.5, 2.44, 2.57, 0],
      [16.4, 1.31, 1.39, 0],
    ],
    18,
    lightAlloy,
    true,
  )
  ring(gearbox, M.plate, -16.4, 0, 0, 1.29, 0.49, 0.224, 'x')
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++)
      box(gearbox, alloy, -9.08, 0.24 + i * 0.41, s * (2.73 - i * 0.083), 10.42, 0.111, 0.193, 0.038)
    box(gearbox, alloy, -9.13, -2.16, s * 1.72, 10.8, 0.555, 0.97, 0.11)
    for (let j = 0; j < 7; j++)
      bolt(gearbox, -4.24 - j * 1.6, -2.1, s * 2.236, 0.137, 'z').rotation.x = (s * PI) / 2
  }
  bake(gearbox)
  skins.push(gearbox)
  box(atfPan, nylon, -9.18, -2.53, 0, 11.23, 0.237, 4.59, 0.119)
  box(atfPan, polymer, -9.11, -2.896, 0, 10.7, 0.73, 4.097, 0.297)
  for (let i = 0; i < 14; i++) box(atfPan, nylon, -4.336 - i * 0.734, -3.216, 0, 0.129, 0.229, 3.84, 0.045)
  for (const s of [-1, 1])
    for (let i = 0; i < 9; i++)
      bolt(atfPan, -4.12 - 1.269 * i, -2.671, s * 2.124, 0.116, 'y').rotation.z = PI
  bolt(atfPan, -13.21, -3.359, 0, 0.265, 'y').rotation.z = PI
  bake(atfPan)

  const impeller = group(converter),
    turbine = group(converter),
    cover = group(converter)
  ring(cover, M.plate, -1.82, 0, 0, 3.595, 3.31, 1.87, 'x', 0.113)
  disc(cover, M.cast, -0.538, 0, 0, 3.384, 0.538, 'x', 0.146)
  disc(cover, M.steel, -2.85, 0, 0, 3.478, 0.63, 'x', 0.236)
  ring(cover, M.bright, -1.95, 0, 0, 3.666, 3.51, 0.114, 'x')
  bake(cover)
  skins.push(cover)
  for (const [g, s] of [
    [impeller, -1],
    [turbine, 1],
  ]) {
    ring(g, M.rim, -1.975 + s * 0.621, 0, 0, 3.351, 1.11, 0.19, 'x', 0.073)
    const torus = new T.TorusGeometry(2.26, 0.205, 10, 52)
    mesh(g, torus, M.steel, -1.976 + s * 0.222).rotation.y = PI / 2
    radial(g, 32, (p) => {
      const vane = box(p, s === 1 ? nickel : M.bright, -1.973 + s * 0.336, 2.21, 0, 0.497, 2.015, 0.057)
      vane.rotation.y = s * 0.44
    })
    bake(g)
  }
  ring(converter, M.deep, -1.95, 0, 0, 1.23, 0.5, 0.801, 'x')
  radial(converter, 16, (p) => (box(p, M.steel, -1.95, 0.89, 0, 0.97, 0.579, 0.062).rotation.y = 0.34))
  if (spec.noLockup) wetPack(clutch, -3.86, 1.87, 4)
  else wetPack(clutch, -0.919, 2.98, 3)
  const axle = group(secondary)
  splines(axle, -9, 0.393, 15.46)
  journal(axle, -15.86, 0.403)
  bake(axle)
  tailFlange(output, 16.4)
  const carriers = []
  for (let j = 0; j < 4; j++) {
    const x = -5.35 - j * 2.554
    const sun = group(primary, x),
      frame = group(primary, x),
      crown = group(primary, x)
    gear(sun, 0, 0.779, 18, 0, 0.804, M.bright)
    bake(sun)
    ring(crown, M.steel, 0, 0, 0, 2.329, 2.076, 1.063, 'x')
    radial(crown, 46, (p) => box(p, M.rim, 0, 2.047, 0, 0.922, 0.136, 0.146))
    bake(crown)
    skins.push(crown)
    const web = group(frame)
    ring(web, M.rim, -0.526, 0, 0, 1.71, 1.15, 0.161, 'x')
    radial(web, 4, (p) => {
      strut(p, alloy, [-0.554, 0.256, 0], [-0.554, 1.38, 0], 0.13, 0.42)
      cylinder(p, M.copper, 0, 1.385, 0, 0.175, 1.43, 'x')
    })
    bake(web)
    const planets = []
    radial(frame, 4, (p) => {
      const sat = group(p, 0, 1.385)
      gear(sat, 0, 0.606, 14, 0, 0.799, nickel)
      planets.push(bake(sat))
    })
    const pack = wetPack(group(packs, x + 1.46), 0, 2.32, 6)
    carriers.push({ frame, sun, planets, pack, crown })
  }
  return (r, input, out, open) => {
    cover.rotation.x = impeller.rotation.x = r
    turbine.rotation.x = clutch.rotation.x = input
    clutch.position.x = open ? -0.104 : 0
    axle.rotation.x = output.rotation.x = out
    // Illustrative intermediate speeds, enforcing the Willis relation for each set.
    carriers.forEach(({ frame, sun, planets, pack, crown }, i) => {
      const drive = input + ((out - input) * i) / 4,
        carried = input + ((out - input) * (i + 1)) / 4
      frame.rotation.x = carried
      sun.rotation.x = pack.rotation.x = drive
      crown.rotation.x = carried - ((drive - carried) * 18) / 46
      for (const planet of planets) planet.rotation.x = (-(drive - carried) * 18) / 14
    })
  }
}

// Track angles incrementally. A shift or release while paused must not re-index the output flange.
export function buildTransmission(piece, { id, transmission }, dimensions, fly) {
  const spec = transmissions[id],
    auto = spec.layout === 'automatic',
    dual = spec.layout === 'dual'
  const scale = auto ? 1.32 : dimensions.flyScale
  const parts = {},
    skins = []
  for (const key of Object.keys(transmission)) {
    const p = piece(key)
    p.position.x = dimensions.flyX
    p.scale.setScalar(scale)
    parts[key] = group(p)
  }
  // Track and outer mounting land on the flywheel side of the joint.
  // Leave the centering dowels and the pilot recess free.
  const contact = group(fly)
  contact.scale.setScalar(scale)
  if (auto) {
    radial(contact, 6, (b) => cylinder(b, M.steel, -0.19, 2.44, 0, 0.196, 0.118, 'x', 18))
  } else {
    ring(contact, M.steel, -0.441, 0, 0, 2.607, 1.596, 0.24, 'x')
    ring(contact, M.iron, -0.441, 0, 0, 2.72, 2.641, 0.24, 'x')
  }
  bake(contact)
  const { bell, clutch, evenClutch } = parts
  const rim = 3.884,
    color = auto ? lightAlloy : id === 'renault' ? M.cast : alloy
  const transverse = dual && !spec.inline
  const height = auto || transverse ? 0 : id === 'bmw' ? -0.61 : -1.05
  const cap = auto ? 3.64 : transverse ? 4.99 : 2.94
  flange(bell, 0.11, rim, auto ? 14 : 12)
  casting(
    bell,
    [
      [-0.12, rim, rim, 0],
      [0.76, 3.86, 3.86, 0],
      [auto ? 2.45 : dual ? 2.97 : 1.946, auto ? 3.85 : 3.49, auto ? 3.86 : 3.286, height * 0.34],
      [
        cap,
        transverse ? 2.47 : auto ? 3.04 : id === 'bmw' ? 3.18 : 3.31,
        auto ? 3.06 : transverse ? 2.68 : 2.38,
        height,
      ],
    ],
    auto ? 18 : 12,
    color,
  )
  for (const s of [-1, 1]) {
    cylinder(bell, color, -1.12, -0.67, s * 3.817, 0.317, 1.661, 'x', 24)
    bolt(bell, -1.956, -0.67, s * 3.817, 0.193, 'x').rotation.z = PI / 2
  }
  bake(bell)
  skins.push(bell)
  const clutchMotion = auto || dual ? null : dryClutch(parts)
  if (dual) {
    wetPack(clutch, -0.767, 2.75, 9)
    wetPack(evenClutch, -2.107, 2.458, 9)
  }
  const spin = auto ? automaticBox(parts, skins, spec) : cluster(parts, spec, id, skins)
  let gear = 1,
    open = false,
    last = 0,
    input = 0,
    out = 0,
    odd = 0,
    even = 0
  function show({ transmission, isolated, mode, gear: next = 1, disengaged = false }) {
    contact.visible = !!transmission && !isolated
    gear = spec.ratios[next - 1] ? next : 0
    open = !spec.noLockup && disengaged
    for (const obj of Object.values(parts)) obj.visible = !!(transmission || isolated)
    for (const obj of skins) obj.visible = !!isolated || (!!transmission && mode !== 'cut')
  }
  function run(r) {
    const d = r - last
    last = r
    const step = d * (auto ? (open ? 0.82 : 1) : open ? 0 : 1)
    input += step
    if (gear) out += (spec.layout === 'transaxle' || spec.inline ? -step : step) / spec.ratios[gear - 1]
    if (auto) spin(r, input, out, open)
    else {
      if (dual) {
        if (gear % 2) odd += step
        else if (gear) even += step
        clutch.rotation.x = odd
        evenClutch.rotation.x = even
        clutch.position.x = gear % 2 ? 0.052 : 0
        evenClutch.position.x = gear && gear % 2 === 0 ? 0.052 : 0
      } else clutchMotion(r, input, open)
      spin(input, out, gear, odd, even)
    }
  }
  return { show, run, parts }
}
