import * as T from 'three'
import { lettering } from '../core/lettering.js'
import { M, PI, group, disc, box, bolt, ring, cylinder, path } from '../core/metal.js'
import { nylon, lightAlloy, alloy, polymer, hose } from '../core/hardware.js'
import { loft } from '../core/casting.js'
import { banks } from './fixed.js'
import { centerX, journalX, world, sign } from './catalog.js'
import { dimensions } from './dimensions.js'

const rosso = new T.MeshStandardMaterial({
  color: 0xc51215,
  metalness: 0.26,
  roughness: 0.49,
  bumpMap: M.cast.bumpMap,
  bumpScale: 0.014,
  roughnessMap: M.cast.roughnessMap,
})

// Twill weave on the shell. Mipmaps blend the threads into graphite at distance.
function weave() {
  const data = new Uint8Array(64 * 64 * 4)
  for (let y = 0; y < 64; y++)
    for (let x = 0; x < 64; x++) {
      const over = ((x >> 4) + (y >> 4)) % 4 < 2
      const fiber = (over ? x : y) % 16
      const shade = Math.round((over ? 168 : 110) + 50 * Math.sin((PI * fiber) / 16) + 14 * (fiber % 2))
      data.set([shade, shade, shade, 255], 4 * (y * 64 + x))
    }
  const map = new T.DataTexture(data, 64, 64)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.repeat.set(2.2, 2.2)
  map.magFilter = T.LinearFilter
  map.minFilter = T.LinearMipmapLinearFilter
  map.generateMipmaps = true
  map.needsUpdate = true
  return map
}
const carbon = new T.MeshStandardMaterial({
  color: 0x34363a,
  metalness: 0.37,
  roughness: 0.36,
  map: weave(),
})
function section(length, width) {
  const edge = [
    [length, 0],
    [length - 0.06, width * 0.6],
    [length - 0.32, width * 0.79],
    [length - 0.94, width * 0.91],
    [length * 0.52, width * 0.97],
    [1.14, width],
    [-1.42, width],
    [-length * 0.62, width * 0.91],
    [-length + 0.81, width * 0.83],
    [-length + 0.21, width * 0.63],
    [-length + 0.04, width * 0.33],
  ]
  return [
    ...edge,
    [-length, 0],
    ...edge
      .slice(1)
      .reverse()
      .map(([x, z]) => [x, -z]),
  ]
}
export function intake(g) {
  loft(g, carbon, [
    [8.44, section(7.7, 3.04)],
    [8.69, section(8, 3.34)],
    [9.18, section(8.07, 3.46)],
    [10.08, section(7.95, 3.63)],
    [10.54, section(7.56, 3.44)],
    [10.89, section(6.99, 2.97)],
    [10.99, section(6.41, 2.53)],
  ])
  loft(g, M.deep, [
    [8.55, section(8.09, 3.58)],
    [8.65, section(8.09, 3.58)],
  ])
  for (const s of [-1, 1]) {
    const side = group(g)
    if (s < 0) side.rotation.y = PI
    const label = group(side, 0, 11, 1.58)
    label.rotation.x = -PI / 2
    lettering(label, 'Ferrari', 5.04, 1.11, 'bold 206px Georgia, serif')
    for (const dir of [-1, 1])
      for (let i = 0; i < 3; i++) {
        box(
          side,
          M.bright,
          dir * (4.42 - 0.08 * i),
          10.99,
          1.22 + i * 0.34,
          3.45 - 0.17 * i,
          0.055,
          0.094,
          0.026,
        )
      }
    for (let i = 1; i <= 6; i++) {
      const x = journalX(i)
      const z = 3.48 - 0.56 * (x / 7) ** 2
      disc(side, M.iron, x, 8.63, z, 0.199, 0.23)
      bolt(side, x, 8.754, z, 0.103, 'y')
    }
    const neck = group(g, 0.88, 9.71, 3.25 * s)
    if (s < 0) neck.rotation.y = PI
    cylinder(neck, carbon, 0, 0, 0.81, 1.04, 1.82, 'z', 48, 1.28)
    disc(neck, carbon, 0, 0, 1.69, 1.096, 0.31, 'z')
    ring(neck, M.steel, 0, 0, 1.81, 1.117, 0.99, 0.102, 'z')
  }
}
export function cover(g) {
  const edge = [
    [-8.01, 9.65],
    [-7.95, 10.1],
    [-7.56, 10.56],
    [-6.99, 10.91],
    [-6.41, 11.02],
    [6.41, 11.02],
    [6.99, 10.91],
    [7.56, 10.56],
    [7.95, 10.1],
    [8.01, 9.65],
  ]
  // Flush ribbon follows the front and rear slopes of the plenum.
  for (let i = 1; i < edge.length; i++) {
    const [x0, y0] = edge[i - 1],
      [x1, y1] = edge[i]
    const strip = group(g, (x0 + x1) / 2, (y0 + y1) / 2, 0)
    strip.rotation.z = Math.atan2(y1 - y0, x1 - x0)
    const length = Math.hypot(x1 - x0, y1 - y0) + 0.017
    box(strip, rosso, 0, 0, 0, length, 0.059, 0.67)
    for (const s of [-1, 1]) box(strip, M.rim, 0, 0, 0.411 * s, length, 0.054, 0.04)
  }
}
export function throttle(g) {
  for (const s of [-1, 1]) {
    const b = group(g, 0.88, 9.71, s * 5.08)
    if (s < 0) b.rotation.y = PI
    ring(b, lightAlloy, 0, 0, 0.495, 1.07, 0.892, 1.04, 'z')
    ring(b, M.bright, 0, 0, 1.03, 1.13, 0.895, 0.167, 'z')
    disc(b, M.shadow, 0, 0, 0.01, 0.886, 0.083, 'z')
    const valve = group(b, 0, 0, 0.54)
    valve.rotation.x = 0.64
    disc(valve, M.bronze, 0, 0, 0, 0.866, 0.067, 'z')
    cylinder(valve, M.steel, 0, 0, 0, 0.074, 2.14, 'x')
    for (const d of [-1, 1]) {
      bolt(valve, d * 0.41, 0, 0.074, 0.054)
      for (const t of [-1, 1]) {
        disc(b, alloy, d * 0.81, t * 0.79, 0.213, 0.198, 0.42, 'z')
        bolt(b, d * 0.81, t * 0.79, 0.438, 0.116)
      }
    }
    box(b, polymer, 1.23, -0.33, 0.526, 0.55, 1.57, 0.79, 0.16)
    disc(b, M.cast, 1.12, -0.973, 0.477, 0.457, 0.846, 'x')
    disc(b, nylon, 1.576, -0.973, 0.477, 0.448, 0.17, 'x')
    box(b, nylon, 1.613, 0.157, 0.444, 0.381, 0.472, 0.396, 0.081)
    ring(b, M.rubber, 0, 0, 2.287, 1.061, 0.898, 2.52, 'z')
    for (let j = 0; j < 10; j++) ring(b, nylon, 0, 0, 1.49 + 0.188 * j, 1.149, 1.031, 0.137, 'z', 0.037)
    for (const z of [1.209, 3.386]) {
      ring(b, M.rim, 0, 0, z, 1.102, 1.006, 0.148, 'z')
      box(b, M.steel, 0, 1.106, z, 0.452, 0.143, 0.236, 0.043)
    }
  }
}
export function runners(g) {
  for (let n = 1; n <= 12; n++) {
    const x = centerX(n),
      s = sign(n)
    path(
      g,
      alloy,
      [
        world(n, x, 6.025, -1.87 * s),
        world(n, x, 6.08, -2.44 * s),
        [x, 6.97, 1.13 * s],
        [x, 7.61, 1.29 * s],
        [x, 8.18, 1.92 * s],
        [x, 8.42, 2 * s],
      ],
      0.513,
      34,
      22,
    )
    disc(g, M.deep, x, 8.193, s * 1.95, 0.622, 0.136)
    ring(g, M.rim, x, 8.507, 2 * s, 0.576, 0.478, 0.65)
    ring(g, M.bright, x, 8.895, 2 * s, 0.664, 0.477, 0.165, 'y', 0.061)
    disc(g, M.shadow, x, 8.53, 2 * s, 0.484, 0.033)
  }
}
export function rail(g) {
  banks(g, (b, s) => {
    const y = dimensions.injector[1] + 1.62 * Math.cos(dimensions.injectorTilt)
    const z = s * (dimensions.injector[2] + 1.62 * Math.sin(dimensions.injectorTilt))
    cylinder(b, M.rim, 0, y, z, 0.17, 15.41, 'x')
    for (let i = 1; i <= 6; i++) {
      const x = journalX(i)
      disc(b, M.steel, x, y, z, 0.248, 0.42, 'x')
      box(b, M.cast, x + 0.164, y, z + 0.25 * s, 0.165, 0.22, 0.548, 0.051)
    }
    for (const x of [-7.624, 7.624]) disc(b, M.bronze, x, y, z, 0.221, 0.214, 'x', 0.024, 6)
    disc(b, alloy, -7.41, y + 0.512, z, 0.408, 0.75)
    disc(b, M.plate, -7.41, y + 0.911, z, 0.321, 0.131)
    bolt(b, -7.41, y + 0.98, z, 0.114, 'y')
  })
}
export function coil(g) {
  disc(g, nylon, 0, 7.686, 0, 0.209, 1.338)
  box(g, polymer, 0, 8.474, 0, 0.799, 0.511, 0.728, 0.136)
  box(g, nylon, 0, 8.436, 0.477, 0.581, 0.277, 0.436, 0.061)
  box(g, M.red, 0, 8.545, 0.548, 0.349, 0.112, 0.139, 0.032)
  bolt(g, 0.512, 8.256, 0, 0.105, 'y')
}
export function harness(g) {
  banks(g, (b, s) => {
    hose(
      b,
      [
        [-7.922, 7.92, 1.579 * s],
        [-6.99, 8.291, 1.173 * s],
        [5.49, 8.354, 1.173 * s],
        [7.36, 8.182, 1.364 * s],
        [7.938, 7.44, 2 * s],
      ],
      0.112,
      58,
    )
    for (let i = 1; i <= 6; i++) {
      const x = journalX(i)
      path(
        b,
        nylon,
        [
          [x, 8.436, 0.539 * s],
          [x, 8.489, 0.92 * s],
          [x + 0.312, 8.381, 1.173 * s],
        ],
        0.069,
        13,
      )
    }
  })
}
export function lid(g) {
  banks(g, (b, s) => {
    box(b, rosso, 0, 7.326, 0, 16.205, 0.881, 3.947, 0.186)
    for (const d of [-1, 1]) {
      box(b, rosso, 0, 7.791, d * 1.092, 16.14, 0.771, 1.436, 0.32)
      for (const z of [0.726, 0.992, 1.258]) box(b, M.bright, 0, 8.164, d * z, 15.818, 0.086, 0.117, 0.037)
      for (let i = -3; i <= 3; i++) bolt(b, i * 2.569, 7.737, d * 1.853, 0.12, 'y')
    }
    for (let i = 1; i <= 6; i++) {
      const x = journalX(i)
      ring(b, alloy, x, 7.988, 0, 0.492, 0.306, 0.552)
      ring(b, M.steel, x, 8.212, 0, 0.398, 0.333, 0.127)
    }
    disc(b, nylon, 6.542, 8.246, s * 1.14, 0.477, 0.27)
    box(b, M.deep, 6.542, 8.412, s * 1.14, 0.712, 0.1, 0.152, 0.04)
  })
}
