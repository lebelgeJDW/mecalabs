import { M, PI, TAU, group, disc, ring, bolt, box } from '../core/metal.js'
import { alloy, lightAlloy } from '../core/hardware.js'
import { flank, cylinders, face, port, fin, boss, skirt, saddles, rail } from '../core/casting.js'
import { createBlock } from '../core/block.js'
import { top, cycle, stagger, bankAngle, bore } from './catalog.js'
import { moving, dimensions } from './dimensions.js'

const { bores, webs, half, section, shell } = cylinders(6, cycle.pitch, 1.249)
export { bores, webs, half }
const base = 2.14
const block = createBlock({ ...cycle, count: 6 }, moving, dimensions, {
  linerSize: {
    inner: bore / 2,
    outer: 1.242,
    height: top - base,
    center: (top + base) / 2,
    edgeX: 1.212,
    edgeY: (top + base) / 2,
    edgeWidth: 0.06,
  },
})
export const liner = block.liner
export function banks(g, build) {
  for (const s of [-1, 1]) {
    const bank = group(g, s * stagger)
    bank.rotation.x = bankAngle(s > 0 ? 1 : 7)
    build(bank, s)
  }
}
export function barrel(g) {
  banks(g, (bank, s) => {
    for (const k of [-1, 1]) {
      const f = flank(bank, k)
      shell(f, alloy, [
        [base, 1.784, 1.592, 0.19, 0.107],
        [2.67, 1.608, 1.326, 0.292, 0.083],
        [top - 0.44, 1.572, 1.314, 0.303, 0.08],
        [top - 0.196, 1.762, 1.452, 0.216, 0.094],
      ])
      const holes = webs.map((x) => port(x, 1.388, 0.124))
      for (const x of bores) {
        for (const d of [-1, 1]) holes.push(port(x + d * 0.573, 1.41, 0.089, 0.512, -d * 0.264))
      }
      face(f, lightAlloy, section(1.788, 1.56, 0.215, 0.109), top, 0.221, holes)
      if (s !== k) continue
      for (const x of webs) {
        fin(f, alloy, [x, base + 0.166, 1.854], [x, top - 0.189, 1.741], 0.139, 0.533)
        boss(f, M.cast, x, 2.628, 1.928, 0.24, 0.566)
        boss(f, lightAlloy, x, top - 0.46, 1.774, 0.19)
      }
      for (const x of bores) {
        boss(f, M.cast, x, 3.717, 1.747, 0.397, 0.29, 0.784)
        disc(f, M.bronze, x, 3.717, 1.764, 0.301, 0.042, 'z')
      }
    }
  })
}
export function casing(g) {
  for (const s of [-1, 1]) {
    const f = flank(g, s)
    skirt(f, alloy, half, [
      [-1.57, 2.728, 2.128, 0.167],
      [-1.24, 2.61, 2.051, 0.145],
      [0.96, 2.565, 2.041, 0.14],
      [1.75, 2.766, 2.144, 0.21],
      [2.222, 2.42, 2.073, 0.211],
    ])
    saddles(f, M.cast, webs, { top: 2.169, base: -1.512, span: 2.174, thick: 0.375 })
    rail(f, lightAlloy, half + 0.211, -1.621, 2.804, webs)
    rail(f, lightAlloy, half + 0.201, 0.13, 2.681, webs)
    for (const x of webs) {
      fin(f, alloy, [x, -1.54, 2.79], [x, 1.894, 2.842], 0.196, 0.64)
      boss(f, M.cast, x, 0.716, 2.94, 0.247, 0.563)
    }
    for (const x of bores) {
      for (const d of [-1, 1]) fin(f, alloy, [x, -1.39, 2.694], [x + d * 1.155, 0.5, 2.716], 0.138, 0.5)
      bolt(f, x, -0.596, 2.617, 0.146)
    }
  }
  ring(g, alloy, -8.554, 0, 0, 3.407, 2.931, 0.336, 'x')
  ring(g, M.rim, -8.718, 0, 0, 3.397, 3.193, 0.094, 'x')
  for (let i = 0; i < 12; i++) {
    const lug = group(g, -8.537)
    lug.rotation.x = (i * TAU) / 12
    box(lug, alloy, 0, 2.69, 0, 0.334, 1.279, 0.202, 0.059)
    ring(lug, lightAlloy, 0, 3.427, 0, 0.19, 0.096, 0.424, 'x')
  }
}
export function sump(g) {
  box(g, alloy, 0, -1.952, 0, 2 * half + 0.118, 0.772, 5.338, 0.236)
  for (let i = -5; i <= 5; i++)
    box(g, lightAlloy, 0, -2.36, i * 0.423, 2 * half - 0.388, 0.162, 0.099, 0.042)
  for (const x of webs) for (const d of [-1, 1]) bolt(g, x, -2.253, d * 2.444, 0.125, 'y').rotation.z = PI
  disc(g, M.bronze, 6.712, -2.48, 1.446, 0.265, 0.194, 'y', 0.009, 6)
}
export function seal(g) {
  banks(g, (b) => {
    for (const d of [-1, 1])
      block.deck(flank(b, d), M.bronze, top, 0.051, half * 2 + 0.19, 1.812, bore / 2 + 0.022, 0.005)
  })
}
export function head(g) {
  banks(g, (b) => {
    box(b, alloy, 0, top + 0.831, 0, half * 2 + 0.188, 1.511, 3.611, 0.14)
    for (const y of [top + 0.168, top + 1.472]) {
      box(b, lightAlloy, 0, y, 0, half * 2 + 0.247, 0.135, 3.741, 0.056)
    }
    for (const d of [-1, 1]) {
      for (const x of bores) {
        box(b, lightAlloy, x, top + 0.79, d * 1.838, 1.662, 0.963, 0.197, 0.086)
        ring(b, M.rim, x, top + 0.79, d * 1.946, 0.424, 0.321, 0.126, 'z')
        for (const k of [-1, 1])
          bolt(b, x + k * 0.621, top + 0.79 + k * 0.228, 1.946 * d, 0.097, 'z').rotation.x = (d * PI) / 2
      }
      for (const x of webs) disc(b, alloy, x, top + 1.633, d * 1.534, 0.186, 0.412)
    }
  })
}
