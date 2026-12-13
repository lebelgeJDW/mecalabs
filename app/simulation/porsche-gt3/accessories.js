import { M, PI, TAU, V, box, bolt, cylinder, disc, group, path, ring } from '../core/metal.js'
import {
  accessory,
  alloy,
  band,
  belt,
  heated,
  hose,
  lightAlloy,
  nickel,
  nylon,
  polymer,
} from '../core/hardware.js'
import { lettering } from '../core/lettering.js'

export function accessories({ centerX, sign, stagger, top, count, pulleyX, phaseOffset }) {
  const port = top + 0.78
  const sides = [-1, 1]
  function intake(g) {
    for (const s of sides) {
      const chamber = group(g, stagger * s, 5.64, 3.54 * s)
      box(chamber, polymer, 0, 0, 0, 8.52, 1.98, 2.77, 0.83)
      box(chamber, nylon, 0, -0.146, 0, 8.62, 0.147, 2.92, 0.073)
      for (let j = 0; j < 12; j++) {
        const x = (j - 5.5) * 0.672
        box(chamber, polymer, x, 0.108, 0, 0.137, 1.836, 2.38, 0.059)
        for (const d of sides) if (j % 2 === 0) bolt(chamber, x, -0.064, 1.368 * d, 0.084, 'y')
      }
      box(chamber, M.red, 0, 1.033, 0, 7.23, 0.103, 0.86, 0.05)
      for (const d of sides) {
        box(chamber, M.steel, 0, 1.05, 0.51 * d, 7.34, 0.039, 0.072, 0.016)
        bolt(chamber, d * 3.39, 1.092, 0, 0.098, 'y')
      }
    }
  }
  function cover(g) {
    box(g, M.dark, 0, 6.3, 0, 5.03, 0.33, 2.66, 0.158)
    for (const s of sides) {
      box(g, M.red, 0, 6.482, 1.019 * s, 4.84, 0.069, 0.112, 0.032)
      for (const d of sides) bolt(g, 2.186 * d, 6.465, 0.72 * s, 0.088, 'y')
    }
    const badge = group(g, 0, 6.481, 0)
    badge.rotation.order = 'YXZ'
    badge.rotation.set(-PI / 2, PI / 2, 0, 'YXZ')
    lettering(badge, '4.0', 1.68, 1.04, 'italic bold 238px sans-serif')
  }
  function resonance(g) {
    for (const d of sides) {
      const x = d * 1.52
      for (const s of sides) {
        ring(g, polymer, x, 5.55, s * 1.71, 0.621, 0.49, 1.746, 'z')
        ring(g, nickel, x, 5.55, s * 0.93, 0.673, 0.564, 0.119, 'z')
      }
      ring(g, alloy, x, 5.55, 0, 0.619, 0.547, 1.69, 'z')
      disc(g, M.bronze, x, 5.55, 0, 0.532, 0.061, 'z').rotation.x = 0.46
      cylinder(g, M.bright, x, 5.55, 0, 0.07, 1.74, 'x')
      box(g, M.enamel, x + d * 0.84, 5.55, 0, 0.49, 0.88, 0.88, 0.162)
    }
  }
  function airDuct(g) {
    for (const s of sides) {
      const end = stagger * s - 4.1,
        z = 3.54 * s
      ring(g, M.rubber, end - 0.557, 5.64, z, 0.923, 0.788, 1.88, 'x')
      for (let j = 0; j < 8; j++)
        ring(g, nylon, end - j * 0.143, 5.64, z, 0.971, 0.911, 0.079, 'x', 0.018, 32)
      ring(g, M.rim, end - 1.287, 5.64, z, 0.963, 0.911, 0.144, 'x')
      disc(g, M.oil, end, 5.64, z, 0.809, 0.041, 'x')
    }
  }
  function runners(g) {
    for (let n = 1; n <= count; n++) {
      const x = centerX(n),
        s = sign(n)
      const curve = hose(
        g,
        [
          [x, 5.58, 4.26 * s],
          [x, 5.58, 5.07 * s],
          [x, 5.22, (port - 0.18) * s],
          [x, 4.42, port * s],
          [x, 3.64, port * s],
        ],
        0.587,
        0,
        polymer,
      )
      for (const t of [0.23, 0.78, 0.91]) band(g, curve, t, 0.606, 0.106)
      ring(g, M.rubber, x, 3.776, s * port, 0.673, 0.527, 0.27)
    }
  }
  function throttle(g) {
    for (let n = 1; n <= count; n++) {
      const x = centerX(n),
        s = sign(n),
        z = port * s
      box(g, alloy, x, 1.782, z, 1.664, 0.226, 1.31, 0.107)
      ring(g, lightAlloy, x, 2.73, z, 0.628, 0.532, 1.881)
      for (const y of [2.28, 3.37, 3.605]) ring(g, M.rim, x, y, z, 0.682, 0.574, 0.106)
      disc(g, M.bronze, x, 3.01, z, 0.529, 0.048).rotation.x = 0.625 * s
      cylinder(g, M.steel, x, 3.01, z, 0.071, 1.62, 'x')
      for (const d of sides) {
        bolt(g, x + d * 0.697, 1.91, z + d * 0.39, 0.1, 'y')
        disc(g, nickel, x + d * 0.68, 3.01, z, 0.177, 0.225, 'x')
      }
    }
    for (const s of sides) {
      cylinder(g, M.bright, s * stagger, 3.01, s * port, 0.074, 7.65, 'x')
      box(g, nylon, stagger * s - 1.36, 3.01, port * s, 0.938, 0.809, 0.824, 0.154)
    }
  }
  function rail(g) {
    for (const s of sides) {
      const z = (port + 1.07) * s
      disc(g, nickel, s * stagger, 2.199, z, 0.172, 7.64, 'x')
      for (const d of sides) cylinder(g, M.bronze, stagger * s + d * 3.829, 2.199, z, 0.207, 0.166, 'x', 6)
    }
    for (let n = 1; n <= count; n++) {
      const x = centerX(n),
        s = sign(n)
      path(
        g,
        nickel,
        [
          [x, 1.718, s * (top + 1.088)],
          [x + 0.42, 1.965, s * (port + 0.74)],
          [x + 0.42, 2.199, s * (port + 1.07)],
        ],
        0.078,
      )
      cylinder(g, M.steel, x + 0.42, 2.16, s * (port + 1.07), 0.207, 0.414, 'x', 6)
    }
  }
  function oilTank(g) {
    const x = -3.96,
      z = 2.15
    disc(g, M.steel, x, 3.42, z, 0.981, 2.27, 'y', 0.19)
    for (const y of [2.58, 3.81, 4.19]) ring(g, M.rim, x, y, z, 1.039, 0.927, 0.117)
    cylinder(g, M.dark, x, 4.573, z, 0.43, 0.29, 'y', 12)
    box(g, M.red, x, 4.732, z, 0.661, 0.117, 0.162, 0.051)
    for (const s of sides)
      hose(
        g,
        [
          [x, 2.58, z + s * 0.48],
          [-3.97, 2.13, z + s * 0.61],
          [-3.22, 1.67, z + s * 0.41],
        ],
        0.16,
      )
  }
  const wheels = { pulley: [0, 0, 1.251], water: [2.78, 3.06, 1.077], alternator: [-1.806, 3.63, 0.811] }
  function drive(g, id) {
    if (id === 'water') {
      disc(g, alloy, 4.267, 3.06, 2.78, 0.827, 1.737, 'x', 0.102)
      for (let j = 0; j < 8; j++)
        bolt(
          g,
          5.14,
          3.06 + 0.688 * Math.sin((j * TAU) / 8),
          2.78 + 0.688 * Math.cos((j * TAU) / 8),
          0.101,
          'x',
        )
      box(g, lightAlloy, 3.026, 2.646, 2.783, 1.19, 1.592, 1.475, 0.245)
      disc(g, M.steel, 2.763, 3.41, 2.78, 0.439, 0.412)
    }
    return accessory(g, id, wheels, { station: pulleyX, depth: 1.55 })
  }
  function coolant(g) {
    for (const s of sides) {
      const z = 3.849 * s
      const pipe = hose(
        g,
        [
          [3.28, 2.636, 2.78],
          [2.133, 2.682, 2.78],
          [1.43, 2.543, z],
          [0.124, 2.252, z],
          [-3.185, 2.252, z],
          [-4.431, 2.212, z + 0.31 * s],
          [-5.47, 2.212, z + 0.31 * s],
        ],
        0.246,
      )
      for (const t of [0.12, 0.72, 0.955]) band(g, pipe, t, 0.251, 0.194)
      for (const x of [-2.317, 0.846]) disc(g, alloy, x, 1.916, z, 0.322, 0.773)
      ring(g, M.rim, -5.497, 2.212, z + 0.31 * s, 0.31, 0.206, 0.286, 'x')
    }
  }
  // The solids and the animated gas use the same path through each three-into-one collector.
  const junction = (s) => [4.17, -3.47, 5.93 * s]
  function exhaustPoints(n) {
    const x = centerX(n),
      s = sign(n),
      lane = ((n - 1) % 3) - 1
    const z = (5.93 + lane * 0.876) * s
    return [
      [x, -1.68, s * port],
      [x, -2.116, s * port],
      [x - 0.32, -2.846, z],
      [x - 0.142, -3.572, z],
      [x + 0.461, -3.803, z],
      [3.721, -3.59, s * (5.93 + lane * 0.381)],
    ]
  }
  function exhaust(g, s) {
    for (let n = 1; n <= count; n++) {
      if (sign(n) !== s) continue
      const pts = exhaustPoints(n)
      path(g, heated, [...pts, junction(s)], 0.338, 42, 18)
      const [x, y, z] = pts[0]
      box(g, alloy, x, y - 0.096, z, 1.566, 0.192, 0.983, 0.076)
      ring(g, nickel, x, y - 0.268, z, 0.417, 0.313, 0.189)
      for (const d of sides)
        cylinder(g, nickel, x + d * 0.633, y - 0.231, z + d * 0.183, 0.126, 0.17, 'y', 6)
    }
    cylinder(g, heated, 4.1, -3.47, s * 5.93, 0.451, 0.807, 'x', 36, 0.746)
  }
  function filter(g, s) {
    const z = 5.93 * s
    disc(g, nickel, 5.496, -3.47, z, 0.866, 2.652, 'x', 0.266)
    for (const x of [4.67, 6.306]) ring(g, M.steel, x, -3.47, z, 0.914, 0.847, 0.157, 'x')
    for (let i = 0; i < 16; i++) {
      const frame = group(g, 5.496, -3.47, z)
      frame.rotation.x = (TAU * i) / 16
      box(frame, M.rim, 0, 0.862, 0, 1.219, 0.043, 0.062, 0.021)
    }
  }
  function outlet(s) {
    return [
      [6.49, -3.47, 5.93 * s],
      [7.147, -3.462, 5.69 * s],
      [7.389, -3.31, 4.433 * s],
      [7.394, -3.118, 1.771 * s],
      [7.855, -3.11, 0.821 * s],
      [8.49, -3.11, 0.73 * s],
    ]
  }
  function pipe(g, s) {
    path(g, heated, outlet(s), 0.489, 37, 22)
    const z = 0.73 * s
    ring(g, M.dark, 8.561, -3.11, z, 0.579, 0.496, 1.124, 'x')
    ring(g, M.rim, 9.084, -3.11, z, 0.586, 0.493, 0.102, 'x')
    ring(g, M.oil, 8.64, -3.11, z, 0.499, 0.443, 0.817, 'x')
  }
  function branch(b) {
    const s = b ? -1 : 1
    return {
      junction: junction(s),
      mid: [5.496, -3.47, 5.93 * s],
      main: outlet(s),
      tail: V(9.134, -3.11, 0.73 * s),
      jet: V(1, 0, 0),
      offset: phaseOffset(1 + b * 3) + 540,
      mergeAngle: 42,
    }
  }
  return {
    exterior: {
      intake,
      cover,
      resonance,
      airDuct,
      runners,
      throttle,
      rail,
      oilTank,
      coolant,
      wheels,
      accessory: drive,
      belt(g) {
        belt(g, wheels, ['pulley', 'water', 'alternator'], pulleyX)
      },
      exhaust: (g) => exhaust(g, 1),
      exhaustB: (g) => exhaust(g, -1),
      gpf: (g) => filter(g, 1),
      gpfB: (g) => filter(g, -1),
      pipe: (g) => pipe(g, 1),
      pipeB: (g) => pipe(g, -1),
    },
    routing: { exhaustPoints, branch },
    dimensions: { portRadius: 0.244, pipeRadius: 0.37 },
  }
}
