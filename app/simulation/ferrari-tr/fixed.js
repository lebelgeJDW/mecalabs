import { M, PI, TAU, group, disc, box, ring, bolt, cylinder } from '../core/metal.js'
import { createBlock } from '../core/block.js'
import { lightAlloy, alloy } from '../core/hardware.js'
import { bore, cycle, bankAngle, stagger, journalX } from './catalog.js'
import { top, moving, dimensions, portZ, station } from './dimensions.js'

const wallStart = 1.99,
  outer = bore / 2 + 0.052
const block = createBlock({ ...cycle, count: 6, centerX: journalX }, moving, dimensions, {
  linerSize: {
    inner: bore / 2,
    outer,
    height: top - wallStart,
    center: (top + wallStart) / 2,
    edgeX: outer - 0.026,
    edgeWidth: 0.048,
    edgeY: (top + wallStart) / 2,
  },
})
export const { liner, injector } = block
const width = 6 * cycle.pitch
function banks(g, fn) {
  for (const s of [-1, 1]) {
    const b = group(g, s * stagger)
    b.rotation.x = bankAngle(s > 0 ? 1 : 7)
    fn(b, s)
  }
}
// Split each casting through the bore axes. The two halves meet without
// a floor across the piston path, even when the head has been removed.
function deck(b, material, start, depth, halfHeight, hole) {
  for (const a of [0, PI]) {
    const slab = group(b)
    slab.rotation.y = a
    block.deck(slab, material, start, depth, width, halfHeight, hole, 0.008)
  }
}
export function barrel(g) {
  banks(g, (b) => {
    deck(b, alloy, wallStart, top - wallStart, 1.58, outer + 0.007)
    deck(b, lightAlloy, top - 0.18, 0.18, 1.694, outer + 0.008)
    for (const s of [-1, 1]) {
      box(b, alloy, s * (width / 2 - 0.075), 4.09, 0, 0.195, 3.98, 2.88, 0.078)
      for (let i = 0; i < 7; i++) {
        const x = (i - 3) * cycle.pitch
        box(b, lightAlloy, x, 4.04, 1.58 * s, 0.184, 3.92, 0.184, 0.069)
        for (const y of [2.26, 5.75]) {
          disc(b, M.cast, x, y, 1.63 * s, 0.189, 0.183, 'z')
          bolt(b, x, y, 1.756 * s, 0.111, 'z').rotation.x = (s * PI) / 2
        }
      }
      for (const y of [2.32, 2.92, 4.73, 5.67])
        box(b, alloy, 0, y, 1.59 * s, width - 0.15, 0.118, 0.133, 0.038)
      for (let i = 1; i <= 6; i++) {
        const x = journalX(i)
        disc(b, M.cast, x, 3.86, 1.579 * s, 0.486, 0.097, 'z')
        disc(b, M.steel, x, 3.86, 1.635 * s, 0.367, 0.063, 'z')
        ring(b, M.rim, x, 3.86, 1.68 * s, 0.385, 0.335, 0.045, 'z')
      }
    }
  })
}
export function seal(g) {
  banks(g, (b) => deck(b, M.bronze, top + 0.008, 0.05, 1.684, bore / 2 + 0.008))
}
export function head(g) {
  banks(g, (b) => {
    deck(b, lightAlloy, top + 0.067, 0.216, 1.847, bore / 2 - 0.008)
    box(b, alloy, 0, top + 0.889, 0, width, 1.221, 3.651, 0.107)
    box(b, lightAlloy, 0, top + 1.566, 0, width, 0.195, 3.964, 0.07)
    for (const s of [-1, 1]) {
      cylinder(b, alloy, 0, moving.camY, moving.camZ * s, 0.617, width, 'x')
      for (const end of [-1, 1]) {
        ring(b, M.steel, (end * width) / 2, moving.camY, moving.camZ * s, 0.574, 0.405, 0.204, 'x')
        disc(b, M.plate, end * (width / 2 + 0.056), moving.camY, moving.camZ * s, 0.4, 0.155, 'x')
      }
      for (let n = 1; n <= 6; n++) {
        const x = journalX(n)
        box(b, lightAlloy, x, portZ, 1.855 * s, 1.87, 1.171, 0.267, 0.124)
        ring(b, M.steel, x, portZ, 1.998 * s, 0.483, 0.375, 0.19, 'z')
        for (const d of [-1, 1])
          bolt(b, x + d * 0.702, portZ + d * 0.292, 2 * s, 0.117, 'z').rotation.x = (s * PI) / 2
      }
    }
    for (let n = 1; n <= 6; n++) ring(b, M.iron, journalX(n), moving.camY, 0, 0.38, 0.334, 1.18)
  })
}
const scarlet = M.red.clone()
scarlet.color.set(0xb41513)
scarlet.roughness = 0.56
scarlet.metalness = 0.34
export function lid(g) {
  for (const s of [-1, 1]) {
    const b = group(g, stagger * s)
    if (s < 0) b.rotation.y = PI
    for (const h of [-1, 1]) {
      const cap = group(b, 0, h * moving.camZ, moving.camY + 0.567)
      box(cap, M.iron, 0, 0, -0.311, width + 0.048, 1.761, 0.151, 0.065)
      box(cap, scarlet, 0, 0, 0, width, 1.754, 0.642, 0.23)
      for (const end of [-1, 1]) {
        cylinder(cap, scarlet, end * (width / 2 - 0.064), 0, -0.232, 0.697, 0.241, 'x')
        for (let i = 0; i <= 6; i++) {
          const x = ((i - 3) * (width - 0.517)) / 6
          disc(cap, scarlet, x, end * 0.689, 0.211, 0.173, 0.275, 'z')
          bolt(cap, x, end * 0.689, 0.36, 0.116)
        }
      }
      for (let j = -2; j <= 2; j++) {
        box(cap, scarlet, 0, j * 0.207, 0.327, width - 0.423, 0.091, 0.102, 0.026)
      }
    }
  }
}
export function casing(g) {
  for (const s of [-1, 1]) {
    box(g, alloy, 0, s * 1.784, 0, 16.98, 0.576, 4.03, 0.15)
    box(g, lightAlloy, 0, s * 2.013, 0, 17.13, 0.177, 4.133, 0.068)
    const end = group(g)
    if (s < 0) end.rotation.y = PI
    disc(end, alloy, 8.402, 0, 0, 1.944, 0.318, 'x')
    ring(end, M.rim, 8.579, 0, 0, 1.85, 1.714, 0.113, 'x')
    ring(end, M.steel, 8.598, 0, 0, 0.89, 0.732, 0.145, 'x')
    for (let i = 0; i < 12; i++) {
      const mount = group(end)
      mount.rotation.x = (TAU * i) / 12
      box(mount, lightAlloy, 8.56, 1.308, 0, 0.177, 0.97, 0.127, 0.028)
      bolt(mount, 8.67, 1.64, 0, 0.092, 'x')
    }
  }
  for (let i = 0; i <= 6; i++) {
    const x = (i - 3) * cycle.pitch
    for (const y of [-1, 1]) {
      box(g, alloy, x, 1.12 * y, 0, 0.42, 1.364, 3.57, 0.091)
      if (y > 0) ring(g, M.cast, x, 0, 0, 0.913, 0.463, 0.529, 'x')
      for (const z of [-1.724, 1.724]) bolt(g, x, 2.139 * y, z, 0.117, 'y').rotation.z = y < 0 ? PI : 0
    }
  }
}
export function sump(g) {
  box(g, M.iron, 0, -2.253, 0, 16.71, 0.436, 3.88, 0.144)
  box(g, M.rim, 0, -2.12, 0, 16.99, 0.142, 4.14, 0.057)
  for (let i = -5; i <= 5; i++) box(g, alloy, 0, -2.48, i * 0.32, 16.32, 0.159, 0.123, 0.046)
  for (const x of [-5.47, 5.47]) {
    disc(g, M.plate, x, -2.556, 0, 0.69, 0.135)
    cylinder(g, M.bronze, x, -2.697, 0, 0.219, 0.164, 'y', 6)
  }
}
export function timingCover(g) {
  for (const s of [-1, 1]) {
    const b = group(g, station(s))
    b.rotation.x = (s * PI) / 2
    box(b, M.iron, 0, 4.42, 0, 0.746, 7.63, 3.07, 0.315)
    box(b, alloy, 0.11, 4.98, 0, 0.661, 6.53, 3.67, 0.242)
    disc(b, alloy, 0.056, 4.25, 1.69, 0.694, 0.778, 'x')
    for (const side of [-1, 1]) {
      disc(b, alloy, 0, moving.camY, moving.camZ * side, 1.224, 0.908, 'x')
      ring(b, lightAlloy, 0.46, moving.camY, moving.camZ * side, 1.116, 1.028, 0.088, 'x')
      disc(b, M.plate, 0.465, moving.camY, moving.camZ * side, 0.372, 0.07, 'x')
      bolt(b, 0.524, moving.camY, moving.camZ * side, 0.148, 'x')
      for (let j = 0; j < 4; j++) bolt(b, 0.448, 2.24 + j * 1.419, side * 1.463, 0.125, 'x')
    }
    for (let j = -2; j <= 2; j++) box(b, lightAlloy, 0.438, 4.98, j * 0.392, 0.085, 5.57, 0.105, 0.032)
  }
}
