import { M, PI, TAU, V, bake, bolt, box, cylinder, disc, group, lathe, path, ring } from '../core/metal.js'
import { alloy, band, belt, heated, hose, lightAlloy, nickel, profile, strut } from '../core/hardware.js'

const sides = [-1, 1]
const axisY = 4.65
const airZ = 5.52
const ratio = 1.8
const filterPaint = M.red.clone()
filterPaint.color.set(0xd05c20)

function intake(g, stagger) {
  for (const s of sides) {
    const base = group(g, s * stagger, 5.66, s * airZ)
    disc(base, M.enamel, 0, 0.12, 0, 1.41, 0.16, 'y', 0.065)
    ring(base, M.iron, 0, 0.49, 0, 1.31, 1.28, 0.65)
    for (let i = 0; i < 60; i++) {
      const rib = group(base)
      rib.rotation.y = (TAU * i) / 60
      box(rib, M.rim, 0, 0.5, 1.325, 0.033, 0.63, 0.034)
    }
    for (const y of [0.238, 0.408, 0.579, 0.75]) ring(base, M.steel, 0, y, 0, 1.343, 1.307, 0.033)
    lathe(base, M.enamel, 0, 0, 0, [
      [0, 0.77],
      [1.447, 0.77],
      [1.463, 0.82],
      [1.417, 1.04],
      [1.3, 1.135],
      [0.59, 1.19],
      [0.49, 1.136],
      [0, 1.136],
    ])
    ring(base, M.rim, 0, 0.81, 0, 1.48, 1.4, 0.053)
    ring(base, M.dark, 0, 1.113, 0, 1.241, 1.167, 0.079)
    disc(base, M.rim, 0, 1.167, 0, 0.223, 0.065)
    bolt(base, 0, 1.19, 0, 0.14, 'y')
    box(base, M.bright, 0, 1.324, 0, 0.49, 0.092, 0.082, 0.037)
  }
}

function carburetors(g, stagger) {
  for (const s of sides) {
    const carb = group(g, s * stagger, 3.62, s * airZ)
    box(carb, M.iron, 0, 0.18, 0, 2.17, 0.29, 1.09, 0.113)
    box(carb, alloy, 0, 0.995, s * 0.52, 1.64, 1.174, 0.88, 0.139)
    box(carb, lightAlloy, 0, 1.582, s * 0.48, 1.81, 0.134, 1.106, 0.063)
    for (const d of sides) {
      const x = d * 0.543
      ring(carb, lightAlloy, x, 1.045, 0, 0.508, 0.377, 1.612)
      ring(carb, alloy, x, 1.892, 0, 0.555, 0.392, 0.266)
      ring(carb, M.rim, x, 2.038, 0, 0.575, 0.409, 0.065)
      ring(carb, M.bronze, x, 1.659, 0, 0.365, 0.278, 0.12)
      cylinder(carb, M.copper, x, 1.67, 0, 0.037, 0.758, 'z')
      for (const q of sides) {
        cylinder(carb, M.steel, x + d * 0.35, 0.92, q * 0.398, 0.046, 1.28)
        bolt(carb, x + d * 0.35, 1.649, q * 0.398, 0.083, 'y')
      }
      cylinder(carb, M.bronze, d * 0.475, 0.861, s * 0.955, 0.158, 0.18, 'z', 6)
      disc(carb, M.rim, d * 0.475, 0.861, s * 1.065, 0.09, 0.052, 'z')
    }
    cylinder(carb, M.bronze, 0, 0.267, 0, 0.072, 2.61, 'x')
    for (let i = -2; i <= 2; i++)
      box(carb, lightAlloy, i * 0.26, 1.144, s * 0.982, 0.049, 0.621, 0.056, 0.016)
    cylinder(carb, M.bronze, 0, 1.74, s * 0.858, 0.161, 0.26, 'y', 6)
    box(carb, M.plate, 0, 0.703, -s * 0.56, 0.53, 0.59, 0.246, 0.095)
  }
}

function linkage(g, stagger) {
  cylinder(g, nickel, 1.48, 5.89, 0, 0.074, 8.85, 'z')
  for (const s of sides) {
    strut(g, M.steel, [-0.16, 5.514, 2.05 * s], [1.48, 5.89, 2.05 * s], 0.112, 0.194)
    ring(g, M.bronze, 1.48, 5.89, 2.05 * s, 0.155, 0.082, 0.247, 'z')
    const ball = [1.49 + stagger * s, 5.24, 4.412 * s]
    strut(g, M.steel, [1.48, 5.89, 4.412 * s], ball, 0.184, 0.102)
    const end = [stagger * s + 1.246, 3.887, airZ * s]
    path(g, M.bright, [ball, end], 0.047)
    for (const a of [ball, end]) bolt(g, ...a, 0.123, 'x', M.bronze)
  }
}

function shroud(g) {
  // Arched pressed-metal cover. The rear ring is the cooling-air inlet.
  const contour = [
    [1.99, 4.18],
    [4.18, 4.18],
    [5.61, 3.42],
  ]
  for (let i = 0; i <= 24; i++) {
    const a = (PI * i) / 24
    contour.push([5.61 + 1.583 * Math.sin(a), 3.42 * Math.cos(a)])
  }
  contour.push([4.18, -4.18], [1.99, -4.18])
  profile(g, lightAlloy, contour, -2.016, -0.128, 0.089)
  for (const x of [-2.016, -0.128])
    path(
      g,
      M.rim,
      contour.map(([y, z]) => [x, y, z]),
      0.067,
      78,
    )
  disc(g, M.shadow, -2.127, axisY, 0, 1.79, 0.038, 'x')
  ring(g, alloy, -2.171, axisY, 0, 1.996, 1.72, 0.136, 'x')
  for (let i = 0; i < 14; i++) {
    const slot = group(g, -2.154, axisY)
    slot.rotation.x = (TAU * i) / 14
    box(slot, M.plate, 0, 1.156, 0, 0.066, 1.296, 0.133)
  }
  disc(g, M.cast, 0, axisY, 0, 1.58, 0.197, 'x')
  ring(g, M.rim, 0.128, axisY, 0, 1.56, 1.471, 0.128, 'x')
  for (let i = 0; i < 6; i++)
    bolt(g, 0.121, axisY + 1.311 * Math.sin((TAU * i) / 6), 1.311 * Math.cos((TAU * i) / 6), 0.108, 'x')
  for (const s of sides) {
    box(g, M.enamel, -0.16, 1.756, 3.326 * s, 5.5, 0.312, 3.244, 0.126)
    for (let i = 0; i < 3; i++)
      box(g, M.dark, -0.16, 1.92, s * (2.583 + i * 0.743), 5.18, 0.077, 0.129, 0.031)
    for (const d of sides) bolt(g, d * 2.39, 1.924, s * 4.454, 0.12, 'y')
    for (let j = 0; j < 3; j++) bolt(g, -0.021, 2.32 + j * 1.089, s * (3.74 - j * 0.237), 0.091, 'x')
  }
}

function generator(g) {
  box(g, alloy, 2.12, 2.892, 0, 1.563, 1.812, 1.342, 0.195)
  box(g, lightAlloy, 2.12, 2.147, 0, 2.026, 0.31, 1.756, 0.107)
  disc(g, M.enamel, 1.857, axisY, 0, 0.92, 3.612, 'x')
  for (const x of [0.335, 3.479]) {
    disc(g, alloy, x, axisY, 0, 0.948, 0.345, 'x')
    ring(g, M.rim, x, axisY, 0, 0.987, 0.937, 0.162, 'x')
  }
  for (const x of [0.879, 3.004]) {
    for (let i = 0; i < 12; i++) {
      const vent = group(g, x, axisY)
      vent.rotation.x = (TAU * i) / 12
      box(vent, M.shadow, 0, 0.912, 0, 0.459, 0.046, 0.295, 0.018)
    }
  }
  ring(g, nickel, 2.12, axisY, 0, 0.973, 0.89, 0.51, 'x')
  for (const s of sides) {
    disc(g, M.enamel, 1.36, 5.572, s * 0.221, 0.158, 0.184)
    bolt(g, 1.36, 5.69, s * 0.221, 0.096, 'y', M.bronze)
    for (const u of sides) bolt(g, 2.12 + s * 0.852, 2.31, u * 0.656, 0.107, 'y')
  }
}

function oilFilter(g) {
  const f = group(g, 1.145, 4.187, -2.706)
  disc(f, filterPaint, 0, 0, 0, 0.918, 2.621, 'y', 0.132)
  ring(f, M.rim, 0, 0, 0, 0.945, 0.913, 0.318)
  box(f, M.steel, -0.982, 0, 0, 0.54, 0.31, 0.782, 0.086)
  disc(f, M.enamel, 0, 1.308, 0, 0.971, 0.235, 'y', 0.101)
  ring(f, M.plate, 0, 1.465, 0, 0.839, 0.691, 0.091)
  bolt(f, 0, 1.457, 0, 0.199, 'y')
  for (const u of sides) {
    const feed = hose(
      f,
      [
        [0, u * 0.925, 0.856],
        [0.37, u * 0.941, 1.154],
        [1.29, -1.23, 1.193],
        [1.695, -2.161, 1.28 + u * 0.21],
      ],
      0.077,
    )
    for (const k of [0.05, 0.923]) band(f, feed, k, 0.092, 0.133)
  }
}

export function accessories({ centerX, sign, stagger, top, pulleyX, phaseOffset }) {
  const port = top + 0.78
  const wheels = [
    [0, 0, 1.2],
    [0, axisY, 1.2 / ratio],
  ]
  function fan(g) {
    const rotor = group(g, 0, axisY)
    cylinder(rotor, M.polished, 1.535, 0, 0, 0.159, 5.81, 'x')
    disc(rotor, M.steel, -0.552, 0, 0, 2.244, 0.095, 'x')
    ring(rotor, M.rim, -1.53, 0, 0, 2.246, 1.711, 0.09, 'x')
    for (let i = 0; i < 28; i++) {
      const blade = group(rotor, -1.047)
      blade.rotation.x = (i * TAU) / 28
      box(blade, M.bright, 0, 1.907, 0, 0.948, 0.648, 0.085, 0.035).rotation.x = 0.28
    }
    disc(rotor, M.steel, pulleyX, 0, 0, wheels[1][2], 0.21, 'x')
    for (const s of sides) disc(rotor, M.rim, pulleyX + 0.112 * s, 0, 0, 0.759, 0.107, 'x')
    ring(rotor, M.plate, pulleyX + 0.18, 0, 0, 0.42, 0.22, 0.104, 'x')
    bolt(rotor, pulleyX + 0.221, 0, 0, 0.209, 'x')
    bake(rotor)
    return (angle) => {
      rotor.rotation.x = angle * ratio
    }
  }
  function runners(g) {
    for (let n = 1; n <= 4; n++) {
      const x = centerX(n),
        s = sign(n)
      const u = stagger * s + (n % 2 ? 0.543 : -0.543)
      path(
        g,
        alloy,
        [
          [x, 1.68, s * port],
          [x, 2.246, s * port],
          [u, 3.25, s * airZ],
          [u, 3.721, s * airZ],
        ],
        0.39,
        26,
        22,
      )
      box(g, lightAlloy, x, 1.786, s * port, 1.552, 0.197, 1.011, 0.086)
      for (const d of sides) bolt(g, x + d * 0.615, 1.889, s * port, 0.105, 'y')
      disc(g, M.rim, u, 3.582, s * airZ, 0.498, 0.19)
    }
  }
  // Both banks enter one transverse silencer. The split follows the two removable halves.
  const junction = (s) => [4.56, -2.954, s * 4.51]
  function exhaustPoints(n) {
    const x = centerX(n),
      s = sign(n),
      z = port * s
    const rear = n % 2 === 1
    return [
      [x, -1.68, z],
      [x, -2.47, z],
      [x + 0.33, rear ? -2.916 : -3.807, z],
      [3.42, rear ? -2.916 : -3.826, z],
      [4.246, rear ? -2.84 : -3.51, s * 5.594],
    ]
  }
  function exhaust(g, first) {
    for (const n of [first, first + 1]) {
      const line = exhaustPoints(n)
      const [x, y, z] = line[0]
      box(g, heated, x, y - 0.09, z, 1.51, 0.199, 0.977, 0.104)
      for (const d of sides) bolt(g, x + d * 0.61, y - 0.198, z, 0.113, 'y').rotation.z = PI
      ring(g, nickel, x, -2.066, z, 0.401, 0.295, 0.255)
      path(g, heated, [...line, junction(sign(n))], 0.346, 32, 18)
    }
  }
  function branch(b) {
    const s = b ? -1 : 1
    return {
      tail: V(7.103, -2.884, s * 3.812),
      jet: V(1, 0, 0),
      offset: phaseOffset(1 + b * 2) + 540,
      mergeAngle: 49,
      junction: junction(s),
      mid: [4.56, -2.954, 2.871 * s],
      main: [
        [4.756, -2.954, 2.301 * s],
        [5.44, -2.954, 2.588 * s],
        [6.313, -2.884, 3.733 * s],
        [6.79, -2.884, s * 3.812],
      ],
    }
  }
  function pipe(g, b) {
    const s = b ? -1 : 1,
      { mid, main, tail } = branch(b)
    disc(g, heated, 4.56, -2.954, s * 2.517, 1.002, 5.034, 'z', 0.093)
    for (const z of [0.093, 4.77, 4.974]) ring(g, nickel, 4.56, -2.954, s * z, 1.031, 0.965, 0.093, 'z')
    path(g, heated, [mid, ...main], 0.351, 29, 21)
    ring(g, M.rim, 6.824, -2.884, 3.812 * s, 0.403, 0.304, 0.558, 'x')
    disc(g, M.shadow, 6.826, -2.884, tail.z, 0.307, 0.052, 'x')
  }
  return {
    exterior: {
      intake: (g) => intake(g, stagger),
      carburetors: (g) => carburetors(g, stagger),
      runners,
      linkage: (g) => linkage(g, stagger),
      shroud,
      generator,
      oilFilter,
      belt: (g) => belt(g, wheels, [0, 1], pulleyX, 0.163, 0.044),
      rotors: { fan },
      exhaust: (g) => exhaust(g, 1),
      exhaustB: (g) => exhaust(g, 3),
      pipe: (g) => pipe(g, 0),
      pipeB: (g) => pipe(g, 1),
    },
    routing: { exhaustPoints, branch },
    dimensions: { portRadius: 0.244, pipeRadius: 0.264 },
  }
}
