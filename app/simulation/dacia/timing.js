import { M, group, disc, box, bolt, ring, bake, cylinder } from '../core/metal.js'
import { alloy, lightAlloy, polymer, profile, strut } from '../core/hardware.js'
import { endPlate, port } from '../core/casting.js'
import { moving, camStation, oilStation, pumpY, secondary, camY, camZ, main } from './dimensions.js'
export function guides(g) {
  for (const sign of [-1, 1]) {
    const edge = (y) => sign * (main.radius + ((camZ + main.radius) * y) / camY + 0.096)
    const position = (y, offset) => [camStation, y, edge(y) + sign * offset]
    strut(g, polymer, position(0.66, 0.042), position(8.831, 0.042), 0.121, 0.391)
    strut(g, M.rim, position(0.66, 0.165), position(8.831, 0.165), 0.164, 0.286)
    for (const y of [1.01, 7.912]) {
      const p = position(y, 0.254)
      disc(g, M.steel, ...p, 0.194, 0.437, 'x')
      bolt(g, p[0] + 0.239, y, p[2], 0.109, 'x')
    }
  }
  cylinder(g, M.rim, camStation, 4.145, 1.943, 0.226, 0.985, 'z')
  cylinder(g, M.steel, camStation, 4.145, 2.375, 0.306, 0.261, 'z', 6)
}
export function oilPump(g) {
  const wheel = group(g, oilStation, pumpY)
  moving.gear(wheel, secondary.radius * 1.5 - 0.015, 24, 0.216, 6)
  bake(wheel)
  disc(g, alloy, 5.165, pumpY, 0, 0.842, 1.131, 'x')
  disc(g, M.steel, 5.639, pumpY, 0, 0.898, 0.117, 'x')
  box(g, lightAlloy, 4.172, -2.71, 0, 1.447, 1.206, 1.118, 0.17)
  cylinder(g, M.cast, 3.082, -3.124, 0, 0.249, 2.147, 'x')
  disc(g, M.steel, 2.069, -3.362, 0, 0.591, 0.336)
  ring(g, M.rim, 2.069, -3.539, 0, 0.599, 0.491, 0.089)
  return (r) => {
    wheel.rotation.x = (r * 2) / 3
  }
}
export function timingCover(g) {
  const points = [
    [-1.87, -3.464],
    [1.478, -3.51],
    [1.993, -2.238],
    [2.227, 0.837],
    [1.713, 2.826],
    [1.954, 4.953],
    [2.39, 6.736],
    [2.466, 9.562],
    [2.134, 10.384],
    [1.556, 10.92],
    [-1.649, 10.898],
    [-2.483, 10.054],
    [-2.502, 7.843],
    [-2.141, 5.286],
    [-2.086, 3.734],
    [-2.313, 2.061],
    [-2.146, -1.501],
  ]
  endPlate(g, alloy, points, 6.874, 0.182, [port(0, 0, 0.546)], 0.047)
  ring(g, M.oil, 6.988, 0, 0, 0.684, 0.351, 0.122, 'x')
  for (const [i, [z, y]] of points.entries()) {
    const [u, v] = points[(i + 1) % points.length]
    const x = i < 2 ? 6.372 : 5.624
    const d = Math.hypot(u - z, v - y)
    const t = 0.073 / d
    profile(
      g,
      alloy,
      [
        [y + (u - z) * t, z - (v - y) * t],
        [v + (u - z) * t, u - (v - y) * t],
        [v - (u - z) * t, u + (v - y) * t],
        [y - (u - z) * t, z + (v - y) * t],
      ],
      x,
      6.898,
      0.022,
    )
    disc(g, lightAlloy, 6.529, y, z, 0.216, 0.96, 'x')
    bolt(g, 7.052, y, z, 0.124, 'x', M.steel)
    if (y > 3.7)
      strut(g, alloy, [6.971, y, z], [6.965, Math.min(y + 1.251, 9.819), z * 0.361], 0.133, 0.118)
  }
  for (const s of [-1, 1]) {
    disc(g, lightAlloy, 7.027, camY, s * camZ, 0.706, 0.185, 'x')
    ring(g, alloy, 7.144, camY, s * camZ, 0.594, 0.443, 0.078, 'x')
    disc(g, polymer, 7.246, camY, s * camZ, 0.341, 0.251, 'x')
    box(g, polymer, 7.377, camY + 0.32, s * camZ, 0.312, 0.532, 0.316, 0.058)
    bolt(g, 7.161, camY - 0.628, s * camZ, 0.107, 'x')
  }
  for (let i = 0; i < 6; i++)
    strut(g, alloy, [6.999, 4.89 + i * 0.657, -1.874], [6.992, 4.603 + i * 0.751, 1.779], 0.12, 0.112)
  disc(g, lightAlloy, 7.121, 6.243, -0.13, 0.382, 0.338, 'x')
  bolt(g, 7.329, 6.243, -0.13, 0.189, 'x')
}
