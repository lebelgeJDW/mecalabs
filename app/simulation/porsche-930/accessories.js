import { M, PI, TAU, bolt, box, cylinder, disc, group, path, ring } from '../core/metal.js'
import { alloy, band, hose, lightAlloy, nickel, nylon, polymer, strut } from '../core/hardware.js'
import { compressorIn, compressorOut, exhaustSystem } from './exhaust.js'

// Two end tanks enclose the fin pack. Top air crosses the channels vertically.
function cooler(g) {
  const core = group(g, -0.22, 6.96, 3.13)
  box(core, M.shadow, 0, 0, 0, 5.57, 0.77, 5.82, 0.103)
  for (let i = -18; i <= 18; i++) box(core, M.plate, 0, 0, i * 0.154, 5.56, 1.01, 0.047)
  for (let i = -34; i <= 34; i++) box(core, M.iron, i * 0.079, 0.411, 0, 0.025, 0.115, 5.75)
  for (const s of [-1, 1]) {
    box(core, M.enamel, 0, 0, s * 2.92, 5.93, 1.19, 0.153, 0.052)
    box(core, M.enamel, 3.13 * s, 0, 0, 0.96, 1.14, 6.04, 0.29)
    box(core, M.dark, s * 2.73, 0, 0, 0.19, 1.26, 6.17, 0.052)
    for (let k = -4; k <= 4; k++) box(core, M.enamel, 3.16 * s, 0, k * 0.61, 0.946, 1.205, 0.07, 0.034)
    for (const q of [-1, 1]) {
      disc(core, M.enamel, 3.01 * s, -0.06, 3.09 * q, 0.291, 0.66)
      disc(core, M.rubber, 3.01 * s, 0.29, 3.09 * q, 0.242, 0.164)
      bolt(core, 3.01 * s, 0.406, 3.09 * q, 0.124, 'y', M.bronze)
    }
    // The outer feet bridge the charge-air cooler and the intake flanges.
    const foot = 3.01 * s - 0.22
    strut(g, M.plate, [foot, 6.67, 6.22], [foot + 0.44, 1.83, 6.1], 0.13, 0.26)
  }
  ring(g, M.enamel, 3.44, 6.94, 5.21, 0.609, 0.452, 0.66, 'x')
  ring(g, M.rim, 3.73, 6.94, 5.21, 0.624, 0.45, 0.074, 'x')
  path(
    g,
    M.enamel,
    [
      [-3.35, 6.94, 0.76],
      [-3.35, 6.76, 0.26],
      [-3.35, 6.31, 0],
      [-3.35, 5.66, 0],
    ],
    0.598,
    23,
    32,
  )
  ring(g, M.plate, -3.35, 5.71, 0, 0.654, 0.521, 0.17)
}

function charge(g) {
  const [x, , z] = compressorOut
  const tube = hose(
    g,
    [
      [x, -0.9, z],
      [x, 0.17, z],
      [x, 4.65, z],
      [6.02, 5.91, 5.67],
      [5.24, 6.73, 5.33],
      [4.6, 6.94, 5.21],
      [3.74, 6.94, 5.21],
    ],
    0.511,
    0,
    M.enamel,
  )
  for (const k of [0.016, 0.094, 0.888, 0.983]) band(g, tube, k, 0.544, 0.137)
  for (const y of [0.32, 2.69, 4.39]) ring(g, M.plate, x, y, z, 0.554, 0.493, 0.116)
  cylinder(g, M.bronze, 4.73, 6.46, 5.12, 0.112, 0.184, 'y', 6)
}

function intake(g) {
  const filter = group(g, 0.35, 5.38, -4.95)
  box(filter, nylon, 0, 0, 0, 4.62, 1.75, 3.41, 0.36)
  box(filter, polymer, 0, 0.19, 0, 4.76, 0.184, 3.55, 0.08)
  for (let k = -5; k <= 5; k++) box(filter, polymer, 0.347 * k, 0.868, 0, 0.146, 0.201, 2.71, 0.064)
  for (const s of [-1, 1]) {
    for (const q of [-1, 1]) {
      const clip = group(filter, s * 1.64, 0.21, q * 1.771)
      box(clip, M.bronze, 0, 0, 0, 0.246, 0.52, 0.086, 0.036)
      cylinder(clip, M.rim, 0, -0.147, 0, 0.073, 0.31, 'x', 12)
    }
  }
  // Open, flared snorkel and a dark filter behind the lip.
  ring(filter, nylon, 2.66, -0.096, 0, 0.699, 0.572, 1.21, 'x', 0.052)
  ring(filter, polymer, 3.228, -0.096, 0, 0.784, 0.593, 0.203, 'x', 0.067)
  cylinder(filter, M.oil, 2.37, -0.096, 0, 0.608, 0.042, 'x')
  ring(filter, M.iron, -2.482, -0.08, 0, 0.649, 0.57, 0.614, 'x')
}

const meterX = -3.34,
  meterZ = -4.22
function metering(g) {
  const m = group(g, meterX, 5.29, meterZ)
  box(m, alloy, 0.11, -0.14, -0.06, 2.46, 1.27, 2.81, 0.31)
  disc(m, M.iron, 0, 0.57, 0, 0.984, 0.29)
  disc(m, M.plate, 0, 0.816, 0, 0.91, 0.227)
  disc(m, M.shadow, 0, 0.965, 0, 0.367, 0.128)
  bolt(m, 0, 1.035, 0, 0.158, 'y', M.bronze)
  for (let i = 0; i < 6; i++) {
    const mount = group(m)
    mount.rotation.y = (TAU * (i + 0.5)) / 6
    bolt(mount, 0, 0.936, 0.796, 0.088, 'y')
  }
}

function airDuct(g) {
  const duct = hose(
    g,
    [
      [-4.34, 5.2, -4.22],
      [-4.94, 5.2, -3.77],
      [-5.1, 5.15, -2.68],
      [-5.1, 4.68, 3.63],
      [-4.77, 4.51, 6.64],
      [-3.54, 4.43, 7.23],
      [2.41, 4.36, 7.23],
      [5.55, 3.69, 7.23],
      [7.03, 1.84, 7.23],
      [7.28, 0.19, 7.23],
      [7.28, -1.27, 7.18],
      compressorIn,
    ],
    0.536,
    0,
    nylon,
  )
  for (const k of [0.029, 0.319, 0.425, 0.764, 0.947, 0.989]) band(g, duct, k, 0.565)
}

function throttle(g) {
  const t = group(g, -3.35, 4.96, 0)
  ring(t, alloy, 0, 0, 0, 0.738, 0.565, 1.391, 'y', 0.046)
  for (const s of [-1, 1]) {
    ring(t, lightAlloy, 0, 0.63 * s, 0, 0.844, 0.566, 0.132)
    for (const q of [-1, 1]) bolt(t, 0.49 * q, 0.711, 0.501 * s, 0.092, 'y')
  }
  cylinder(t, M.bronze, 0, 0, 0, 0.559, 0.058).rotation.x = 0.68
  cylinder(t, M.steel, 0, 0, 0, 0.073, 1.87, 'x')
  disc(t, nickel, -0.818, 0, 0, 0.272, 0.118, 'x')
  strut(t, M.bronze, [-0.92, 0, 0], [-0.92, 0.28, 0.91], 0.094, 0.188)
  bolt(t, -0.88, 0.28, 0.91, 0.103, 'x')
}

export function accessories(geometry) {
  const { centerX, count, sign, top } = geometry
  const system = exhaustSystem(geometry)

  function runners(g) {
    box(g, alloy, -3.35, 3.71, 0, 1.68, 1.19, 5.76, 0.42)
    for (let n = 1; n <= count; n++) {
      const x = centerX(n),
        s = sign(n)
      const z = top + 0.78
      const i = (n - 1) % 3
      const lane = 2.72 + i * 0.94
      // The short pair closest to the flywheel bends directly out of the
      // plenum. The two longer pairs fan out along the sides of the shroud.
      const bend =
        i === 2
          ? [
              [-3.88, 3.64, s * 3.21],
              [x - 0.41, 3.41, s * 4.52],
            ]
          : [
              [-2.71 - 0.51 * i, 3.72, s * lane],
              [0.54 * x - 1.39 - 0.19 * i, 3.57, s * lane],
              [x - 0.5, 3.43, s * (lane + 0.32)],
            ]
      path(
        g,
        lightAlloy,
        [
          [-2.84 - 0.51 * i, 3.72, s * 2.25],
          ...bend,
          [x, 3.34, s * (z - 0.93)],
          [x, 2.79, s * z],
          [x, 1.68, s * z],
        ],
        0.39,
        43,
        21,
      )
      disc(g, alloy, x, 2.034, s * z, 0.463, 0.493)
      box(g, M.plate, x, 1.795, s * z, 1.49, 0.195, 1.07, 0.082)
      for (const q of [-1, 1]) bolt(g, x + q * 0.59, 1.91, s * z, 0.105, 'y', nickel)
    }
  }
  function rail(g) {
    for (let n = 1; n <= count; n++) {
      const s = sign(n),
        i = (n - 1) % 3,
        x = centerX(n)
      const a = ((1 - i) * PI) / 3
      const u = meterX + Math.sin(a) * 0.645
      const w = meterZ + s * Math.cos(a) * 0.645
      const z = s * (top + 0.2)
      cylinder(g, M.bronze, u, 6.301, w, 0.149, 0.224, 'y', 6)
      const crossing =
        s > 0
          ? [
              [-1.42 - 0.284 * i, 6.17, -2.62],
              [-1.24 - 0.284 * i, 6.087, 2.58],
            ]
          : [
              [-2.27 - 0.62 * i, 6.54, -5.95],
              [-1.68 - 1.02 * i, 5.88, -7.02],
            ]
      const line = hose(
        g,
        [
          [u, 6.39, w],
          [u, 6.76, w + s * 0.16],
          ...crossing,
          [x + 0.61, 4.19, s * 4.73],
          [x + 0.56, 3.37, s * 4.98],
          [x + 0.14, 2.74, z],
          [x, 2.38, z],
        ],
        0.052,
        0,
        nickel,
      )
      band(g, line, 0.971, 0.091, 0.155)
      cylinder(g, M.bronze, x, 2.425, z, 0.111, 0.147, 'y', 6)
    }
  }
  return {
    ...system,
    exterior: { intake, metering, rail, airDuct, cooler, charge, throttle, runners, ...system.exterior },
  }
}
