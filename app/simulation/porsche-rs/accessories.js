import { M, PI, TAU, V, box, cylinder, disc, group, lathe, path, ring, bolt } from '../core/metal.js'
import { heated, nickel, alloy, lightAlloy, nylon, polymer, strut } from '../core/hardware.js'

// The housing connects a single annular cartridge to the two sets of horns.
function intake(g) {
  const boxY = 7.05
  ring(g, nylon, -0.73, boxY, 0, 1.65, 1.49, 3.24, 'x', 0.073)
  disc(g, polymer, -2.34, boxY, 0, 1.636, 0.24, 'x', 0.09)
  for (const x of [-2.27, 0.83]) ring(g, polymer, x, boxY, 0, 1.715, 1.484, 0.14, 'x')
  for (const s of [1, -1]) {
    const f = group(g, s * 0.64, 6.45, s * 5.81)
    box(f, nylon, 0, 0, 0, 8.35, 1.356, 2.317, 0.631)
    box(f, polymer, 0, -0.574, 0, 8.395, 0.193, 2.367, 0.091)
    for (const q of [-1, 1]) {
      const clip = group(f, 3.176 * q, -0.417, 1.151 * s)
      box(clip, M.bronze, 0, 0, 0, 0.194, 0.51, 0.054, 0.026)
      cylinder(clip, M.steel, 0, -0.18, 0, 0.054, 0.306, 'x', 12)
      bolt(f, q * 3.01, 0.678, 0, 0.086, 'y', M.bronze)
    }
    const duct = group(g, -0.96, 6.67, 3.12 * s)
    duct.rotation.y = s === 1 ? 0.147 : 0.039
    box(duct, polymer, 0, 0, 0, 2.54, 1.27, 4.15, 0.52)
    for (const z of [-1.12, -0.5, 0.12, 0.74, 1.36])
      box(duct, nylon, 0, 0.541, z, 2.03, 0.238, 0.076, 0.034)
  }
}
function airFilter(g) {
  ring(g, M.ceramic, -0.49, 7.05, 0, 1.302, 0.819, 2.949, 'x')
  for (let i = 0; i < 80; i++) {
    const pleat = group(g, -0.49, 7.05)
    pleat.rotation.x = (i * TAU) / 80
    box(pleat, M.ceramic, 0, 1.314, 0, 2.87, 0.129, 0.045)
  }
  for (const x of [-1.96, 1]) ring(g, M.gasket, x, 7.05, 0, 1.421, 0.805, 0.108, 'x')
}
function airDuct(g) {
  disc(g, nylon, 1.2, 7.05, 0, 1.636, 0.468, 'x', 0.165)
  ring(g, polymer, 1.34, 7.05, 0, 1.604, 1.518, 0.193, 'x')
  for (const s of [-1, 1]) {
    disc(g, M.rim, 1.45, 7.05 + s * 1.14, 0, 0.182, 0.058, 'x')
    bolt(g, 1.51, 7.05 + s * 1.14, 0, 0.137, 'x', M.bronze)
    for (const t of [-1, 1])
      box(g, M.bright, 1.646, 7.05 + s * 1.14, t * 0.159, 0.162, 0.071, 0.171, 0.031).rotation.y = -0.4 * t
  }
  const neck = group(g, 1.864, 7.25, -1.68)
  neck.rotation.x = 0.082
  box(neck, nylon, -0.25, 0, 1.36, 1.277, 1.53, 1.58, 0.472)
  lathe(
    neck,
    polymer,
    0,
    0,
    0,
    [
      [0.53, 1.2],
      [0.772, 1.2],
      [0.746, 0.27],
      [0.615, -1.24],
      [0.65, -1.72],
      [0.717, -1.86],
      [0.711, -1.949],
      [0.548, -1.949],
      [0.515, -1.4],
      [0.53, 1.2],
    ],
    'z',
  )
  disc(neck, M.oil, 0, 0, -1.37, 0.531, 0.067, 'z')
  ring(neck, nylon, 0, 0, -1.95, 0.745, 0.59, 0.119, 'z')
}

const pumpX = -3.409
const pumpZ = 2.655
const fitting = (i, s) => [pumpX + (1 - i) * 0.626, 4.725, pumpZ + s * 0.378]
function pumps(g) {
  const p = group(g, pumpX, 3.83, pumpZ)
  box(p, alloy, 0, -0.43, 0, 2.91, 1.38, 1.645, 0.238)
  box(p, lightAlloy, 0, 0.319, 0, 2.16, 0.51, 1.45, 0.112)
  disc(p, M.cast, -1.439, -0.438, 0, 0.714, 0.564, 'x')
  disc(p, M.plate, -1.731, -0.438, 0, 0.535, 0.091, 'x')
  disc(p, M.steel, 1.571, -0.417, 0, 0.688, 0.385, 'x')
  bolt(p, 1.79, -0.417, 0, 0.176, 'x')
  for (const s of [1, -1]) {
    box(p, M.steel, 0, -0.496, s * 0.812, 1.93, 0.704, 0.125, 0.054)
    for (const q of [-1, 1])
      for (const u of [-1, 1])
        bolt(p, u * 0.839, -0.496 + 0.251 * q, s * 0.911, 0.081, 'z').rotation.x = (s * PI) / 2
    for (let i = 0; i < 3; i++) {
      const [x, y, z] = fitting(i, s)
      cylinder(g, M.bronze, x, y - 0.177, z, 0.226, 0.371, 'y', 6)
      cylinder(g, M.steel, x, y + 0.081, z, 0.135, 0.196, 'y', 6)
    }
  }
  for (const d of [-1, 1]) strut(p, M.plate, [d * 1.12, -1, 0], [d * 1.17, -2, 0.44], 0.24, 0.387)
}

export function accessories({ centerX, sign, count, top, phaseOffset }) {
  const z = top + 0.78
  function runners(g) {
    for (let n = 1; n <= count; n++) {
      const x = centerX(n),
        w = sign(n) * z
      lathe(g, polymer, x, 3.414, w, [
        [0.454, 0],
        [0.594, 0],
        [0.589, 0.164],
        [0.511, 0.21],
        [0.583, 1.806],
        [0.64, 2.143],
        [0.792, 2.41],
        [0.798, 2.495],
        [0.706, 2.519],
        [0.568, 2.22],
        [0.507, 1.878],
        [0.454, 0],
      ])
      ring(g, M.rim, x, 3.524, w, 0.616, 0.536, 0.089)
      disc(g, M.oil, x, 4.064, w, 0.461, 0.061)
      ring(g, M.enamel, x, 5.79, w, 0.866, 0.673, 0.131)
    }
  }
  function throttle(g) {
    for (let n = 1; n <= count; n++) {
      const x = centerX(n),
        w = sign(n) * z
      ring(g, alloy, x, 2.54, w, 0.568, 0.448, 1.761)
      for (const y of [1.777, 3.333]) {
        ring(g, lightAlloy, x, y, w, 0.739, 0.448, 0.175)
        for (const d of [-1, 1]) {
          disc(g, lightAlloy, x + d * 0.713, y, w, 0.225, 0.178)
          bolt(g, x + d * 0.748, y + 0.094, w, 0.119, 'y', nickel)
        }
      }
      cylinder(g, M.gold, x, 2.885, w, 0.439, 0.052).rotation.x = 0.82
      cylinder(g, M.bronze, x, 2.885, w, 0.077, 1.756, 'x')
      for (const d of [-1, 1]) disc(g, alloy, x + d * 0.562, 2.885, w, 0.179, 0.247, 'x')
    }
  }
  function linkage(g) {
    for (const s of [-1, 1]) {
      const mid = centerX(s === 1 ? 2 : 5)
      const w = s * z
      cylinder(g, nickel, mid, 2.885, w, 0.053, 7.93, 'x')
      for (const x of [mid - 2.28, mid + 0.77, mid + 3.82]) {
        disc(g, M.bronze, x, 2.885, w, 0.181, 0.105, 'x')
        strut(g, M.bronze, [x, 2.885, w], [x, 3.285, w + s * 0.682], 0.11, 0.17)
        path(
          g,
          nickel,
          [
            [x, 3.285, w + s * 0.682],
            [x, 3.687, w + s * 0.682],
          ],
          0.064,
          4,
        )
        bolt(g, x, 3.713, w + s * 0.682, 0.105, 'y')
      }
      cylinder(g, M.bronze, mid + 0.77, 3.686, w + s * 0.682, 0.074, 6.245, 'x')
    }
    // The cross shaft runs on the flywheel side of the cooling housing.
    path(
      g,
      nickel,
      [
        [-2.61, 3.687, -6.49],
        [-2.61, 3.687, -2.08],
        [-2.61, 3.687, 1.52],
        [-1.65, 3.687, 1.73],
        [-1.35, 3.687, 2.52],
        [-1.45, 3.687, 3.43],
        [-2.61, 3.687, 4.05],
        [-2.61, 3.687, 6.49],
      ],
      0.078,
      58,
    )
    for (const s of [-1, 1])
      path(
        g,
        M.bronze,
        [
          [-2.61, 3.687, s * 5.88],
          [-2.61, 3.687, s * 6.486],
          [-1.63, 3.687, s * 6.486],
        ],
        0.086,
        10,
      )
    path(
      g,
      M.bronze,
      [
        [-2.61, 3.687, 1.64],
        [-1.88, 3.413, 1.71],
        [-1.82, 3.413, 2.65],
      ],
      0.091,
      9,
    )
  }
  function rail(g) {
    for (let n = 1; n <= count; n++) {
      const s = sign(n),
        i = (n - 1) % 3,
        x = centerX(n)
      const [u, y, v] = fitting(i, s)
      const entry =
        s > 0
          ? [[u, 5.35, 3.64]]
          : [
              [u, 5.33, 1.21],
              [u, 5.34, -2.88],
            ]
      const w = s * (top + 0.2)
      path(
        g,
        nickel,
        [
          [u, y, v],
          [u, 5.21, v],
          ...entry,
          [u + 0.607, 5.15, s * (3.92 - 0.352 * i)],
          [(u + x) * 0.5 + 0.23, 4.51, s * (3.98 - 0.353 * i)],
          [x + 0.155, 3.16, s * 4.43],
          [x, 2.38, w],
        ],
        0.053,
        50,
      )
      cylinder(g, M.bronze, x, 2.416, w, 0.116, 0.175, 'y', 6)
    }
  }

  // Every pulse follows the same centre line as the corresponding primary pipe.
  const neck = (s) => [4.86, -3.56, 5.267 * s]
  const entry = (s) => [
    [5.77, -3.58, s * 5.267],
    [6.68, -2.98, s * 5.13],
    [7.38, -2.54, s * 4.686],
  ]
  const junction = [7.38, -2.54, 0]
  const mid = [7.38, -2.54, 1.6]
  const tail = V(9.89, -2.56, 6.361)
  const tip = [
    [7.38, -2.54, 4.93],
    [7.45, -2.55, 5.76],
    [7.97, -2.56, 6.268],
    [8.53, -2.56, 6.361],
  ]
  function exhaustPoints(n) {
    const x = centerX(n),
      s = sign(n),
      lane = ((n - 1) % 3) - 1
    const w = s * (z + lane * 0.681)
    return [
      [x, -1.682, s * z],
      [x, -2.27, s * z],
      [x, -3.15, w],
      [x + 0.579, -3.541, w],
      [(x + 5.33) * 0.5, -3.556, w],
      neck(s),
    ]
  }
  function collector(g, start) {
    const s = sign(start)
    for (let n = start; n < start + 3; n++) {
      const [x, y, w] = exhaustPoints(n)[0]
      path(g, heated, exhaustPoints(n), 0.316, 38, 18)
      box(g, nickel, x, y - 0.087, w, 1.488, 0.196, 1.063, 0.09)
      for (const d of [-1, 1]) cylinder(g, M.bronze, x + d * 0.574, y - 0.257, w, 0.106, 0.181, 'y', 6)
    }
    disc(g, heated, ...neck(s), 0.526, 0.637, 'x', 0.101)
    path(g, heated, [neck(s), ...entry(s)], 0.429, 29, 18)
    ring(g, M.steel, 5.56, -3.579, s * 5.266, 0.596, 0.387, 0.245, 'x')
    for (const d of [-1, 1]) bolt(g, 5.713, -3.602, s * 5.266 + 0.51 * d, 0.109, 'x')
  }
  function shield(g) {
    for (const s of [1, -1]) {
      const f = group(g, 0.46 * s, -3.59, s * z)
      box(f, M.cast, 0, 0, 0, 7.73, 1.371, 2.337, 0.643)
      box(f, M.rim, 0, 0, 0, 7.822, 0.086, 2.387, 0.043)
      for (const u of [-1, 1]) ring(f, alloy, u * 3.772, 0, 0, 0.628, 0.482, 0.651, 'x')
      for (let j = -2; j <= 2; j++) box(f, alloy, j * 1.23, -0.683, 0, 0.126, 0.091, 1.52, 0.042)
    }
  }
  function muffler(g) {
    disc(g, heated, ...junction, 1.131, 11.31, 'z', 0.38, 56)
    for (const s of [-1, 1]) {
      ring(g, nickel, 7.38, -2.54, s * 5.33, 1.164, 1.036, 0.115, 'z')
      ring(g, M.plate, 7.38, -2.54, s * 2.88, 1.187, 1.085, 0.364, 'z')
      box(g, M.plate, 6.84, -1.482, s * 2.88, 1.25, 0.305, 0.387, 0.109)
      bolt(g, 7.279, -1.3, s * 2.88, 0.134, 'y')
    }
  }
  function pipe(g) {
    path(g, heated, tip, 0.493, 28, 21)
    ring(g, M.bright, 9.17, -2.56, 6.361, 0.527, 0.447, 1.44, 'x')
    ring(g, M.steel, 9.852, -2.56, 6.361, 0.556, 0.442, 0.077, 'x')
    ring(g, M.oil, 9.148, -2.56, 6.361, 0.452, 0.425, 1.331, 'x')
  }
  return {
    exterior: {
      intake,
      airDuct,
      airFilter,
      runners,
      throttle,
      linkage,
      pumps,
      rail,
      exhaust: (g) => collector(g, 1),
      exhaustB: (g) => collector(g, 4),
      shield,
      muffler,
      pipe,
    },
    routing: {
      exhaustPoints,
      branch: () => ({
        inlet: (n) => entry(sign(n)),
        junction,
        mid,
        main: tip,
        tail,
        jet: V(1, 0, 0),
        offset: phaseOffset(1) + 540,
        mergeAngle: 62,
      }),
    },
    dimensions: { portRadius: 0.257, pipeRadius: 0.391 },
  }
}
