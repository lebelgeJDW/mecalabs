import { M, PI, group, box, bolt, ring, cylinder, disc, lathe } from '../core/metal.js'
import { alloy, lightAlloy } from '../core/hardware.js'
import { createBlock } from '../core/block.js'
import { lettering } from '../core/lettering.js'
import { cycle, centerX, bore, gearGap } from './catalog.js'
import { top, dimensions, moving, portZ, capZ } from './dimensions.js'

const wallStart = 1.99
const center = (top + wallStart) / 2
const wall = bore / 2
export const { liner } = createBlock(cycle, moving, dimensions, {
  linerSize: {
    outer: wall + 0.045,
    inner: wall,
    height: top - wallStart,
    center,
    edgeX: wall + 0.022,
    edgeY: center,
    edgeWidth: 0.042,
  },
})

function banks(g, build) {
  for (const [first, s] of [
    [1, 1],
    [7, -1],
  ]) {
    const bank = group(g)
    if (s < 0) bank.rotation.x = PI
    for (let i = first; i < first + 6; i++) build(bank, centerX(i))
  }
}

export function injector(g) {
  disc(g, M.steel, 0, 0, 0, 0.115, 0.38)
  disc(g, M.copper, 0, 0.19, 0, 0.229, 0.068)
  cylinder(g, M.bronze, 0, 0.385, 0, 0.185, 0.32, 'y', 6)
  ring(g, M.steel, 0, 0.54, 0, 0.15, 0.052, 0.066)
  cylinder(g, M.rim, 0, 0.67, 0, 0.081, 0.23)
}

export function barrel(g) {
  banks(g, (b, x) => {
    // One lathe per cylinder keeps the passages open between the cooling fins.
    const profile = [
      [wall + 0.045, wallStart],
      [1.255, wallStart],
    ]
    for (let i = 0; i < 15; i++) {
      const z = wallStart + 0.115 + i * 0.226
      profile.push([1.255, z], [1.432, z], [1.432, z + 0.073], [1.255, z + 0.073])
    }
    profile.push([1.255, top], [wall + 0.045, top], [wall + 0.045, wallStart])
    lathe(b, alloy, x, 0, 0, profile, 'z', 36)
    for (const dx of [-1.03, 1.03])
      for (const y of [-1.03, 1.03])
        cylinder(b, M.steel, x + dx, y, center, 0.102, top - wallStart, 'z', 12)
  })
}
export function seal(g) {
  banks(g, (b, x) => ring(b, M.bronze, x, 0, top + 0.026, 1.303, wall + 0.004, 0.052, 'z', 0.004, 36))
}
export function head(g) {
  banks(g, (b, x) => {
    ring(b, lightAlloy, x, 0, top + 0.175, 1.318, wall - 0.037, 0.25, 'z', 0.014, 32)
    box(b, alloy, x, 0, portZ, 2.38, 3.54, 1.17, 0.28)
    for (let j = 0; j < 6; j++) box(b, lightAlloy, x, 0, top + 0.24 + j * 0.212, 2.79, 3.81, 0.074, 0.028)
    for (const y of [-1.94, 1.94]) {
      box(b, alloy, x, y, portZ, 1.82, 0.18, 1.2, 0.078)
      ring(b, M.steel, x, y, portZ, 0.535, 0.39, 0.265, 'y', 0.02, 24)
      for (const dx of [-0.73, 0.73]) {
        const nut = bolt(b, x + dx, y + 0.095 * Math.sign(y), portZ, 0.109, 'y')
        if (y < 0) nut.rotation.x = PI
      }
    }
    for (const dx of [-0.59, 0.59])
      ring(b, M.iron, x + dx, 0, moving.camY, 0.331, 0.26, 1.11, 'z', 0.018, 22)
  })
  for (const s of [-1, 1]) {
    box(g, alloy, 0, 0, s * (moving.camY - 0.116), 19.6, 3.93, 0.8, 0.14)
    for (const y of [-moving.camZ, moving.camZ]) {
      cylinder(g, alloy, 0, y, s * moving.camY, 0.62, 19.86, 'x')
      for (const end of [-1, 1]) {
        ring(g, M.plate, end * 9.953, y, s * moving.camY, 0.55, 0.434, 0.094, 'x')
        disc(g, M.rim, end * 9.979, y, s * moving.camY, 0.408, 0.194, 'x')
      }
    }
  }
}
export function lid(g) {
  for (const s of [-1, 1]) {
    const bank = group(g)
    if (s < 0) bank.rotation.y = PI
    for (const y of [-moving.camZ, moving.camZ]) {
      const z = capZ - 0.447
      box(bank, M.plate, 0, y, z - 0.186, 19.56, 1.65, 0.138, 0.055)
      box(bank, M.enamel, 0, y, z, 19.45, 1.56, 0.408, 0.177)
      for (const dy of [-0.49, 0.49]) box(bank, M.rim, 0, y + dy, z + 0.2, 18.96, 0.047, 0.072, 0.013)
      for (let j = 0; j < 12; j++) {
        const x = (j - 5.5) * 1.71
        for (const dy of [-0.59, 0.59]) bolt(bank, x, y + dy, z + 0.198, 0.119)
      }
      for (const end of [-1, 1]) {
        if (y > 0) {
          const label = group(bank, 4.98 * end, y, z + 0.217)
          lettering(label, end < 0 ? 'P O R S C H E' : 'T Y P   9 1 2', 5.38, 0.77, 'bold 172px Arial')
        }
        for (const dy of [-0.18, 0, 0.18]) {
          const width = y > 0 ? 1.53 : 8.31
          box(bank, M.steel, (9.21 - width / 2) * end, y + dy, z + 0.202, width, 0.072, 0.089, 0.023)
        }
      }
    }
  }
}

export function casing(g) {
  // Upper and lower shells leave the six opposing liner openings clear.
  for (const s of [-1, 1]) {
    box(g, alloy, 0, 1.736 * s, 0, 19.17, 0.67, 4.35, 0.186)
    box(g, lightAlloy, 0, 2.033 * s, 0, 19.25, 0.177, 4.46, 0.07)
    for (let j = 0; j <= 3; j++) {
      const x = s * (gearGap + j * cycle.pitch)
      box(g, alloy, x, 0, 0, 0.55, 3.18, 3.79, 0.14)
      for (const t of [-1, 1]) {
        box(g, lightAlloy, x, t * 1.14, 0, 0.31, 1.97, 4.43, 0.115)
        for (const z of [-1.95, 1.95]) bolt(g, x, t * 2.15, z, 0.123, 'y')
      }
    }
    const b = group(g)
    if (s < 0) b.rotation.y = PI
    disc(b, alloy, 9.512, 0, 0, 1.92, 0.372, 'x')
    ring(b, lightAlloy, 9.743, 0, 0, 1.863, 1.74, 0.129, 'x')
    ring(b, M.steel, 9.786, 0, 0, 0.966, 0.788, 0.102, 'x')
    for (let i = 0; i < 12; i++) {
      const rib = group(b)
      rib.rotation.x = (i * PI) / 6
      box(rib, lightAlloy, 9.742, 1.27, 0, 0.121, 0.984, 0.154, 0.043)
      bolt(rib, 9.809, 1.596, 0, 0.101, 'x')
    }
  }
}
export function timingCover(g) {
  for (const s of [-1, 1]) {
    box(g, alloy, 0, 0, s * 4.86, 0.7, 2.53, 5.91, 0.194)
    for (const y of [-moving.camZ, moving.camZ]) cylinder(g, alloy, 0, y, moving.camY * s, 1.159, 0.72, 'x')
    for (const y of [-1.1, 1.1]) for (let i = 2; i <= 6; i++) bolt(g, 0.351, y, s * i, 0.101, 'x')
    box(g, lightAlloy, 0, 1.26, s * 4.36, 0.775, 0.162, 5.2, 0.05)
  }
}
export function sump(g) {
  box(g, M.iron, 0, -2.253, 0, 18.51, 0.436, 3.86, 0.158)
  box(g, M.rim, 0, -2.146, 0, 18.74, 0.149, 4.18, 0.07)
  for (let i = -4; i <= 4; i++) box(g, alloy, 0, -2.49, i * 0.37, 17.92, 0.153, 0.129, 0.046)
  for (const x of [-6.34, 6.34]) {
    disc(g, M.plate, x, -2.593, 0, 0.692, 0.134)
    cylinder(g, M.bronze, x, -2.707, 0, 0.227, 0.172, 'y', 6)
  }
}
