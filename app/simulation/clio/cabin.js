import { PI, TAU, group, box, disc, ring, cylinder, path } from '../core/metal.js'
import { bar, decal, diamond, range } from './surfaces.js'

function seat(g, m) {
  box(g, m.trim, -22, 311, 0, 421, 117, 411, 37)
  box(g, m.insert, -18, 396, 0, 505, 115, 407, 48)
  const back = group(g, 178, 415, 0)
  back.rotation.z = -0.194
  box(back, m.cloth, 0, 305, 0, 161, 652, 465, 69)
  box(back, m.insert, -71, 300, 0, 51, 534, 310, 25)
  for (const s of [-1, 1]) {
    box(g, m.cloth, -4, 417, s * 200, 474, 149, 106, 52)
    box(back, m.cloth, -60, 283, s * 193, 195, 538, 135, 63)
    cylinder(back, m.steel, 0, 654, s * 69, 8, 105)
    box(back, m.blue, -115, 281, s * 139, 7, 461, 7, 3)
    box(g, m.iron, -20, 273, s * 144, 514, 37, 35, 6)
  }
  for (const y of range(7, 102, 475)) box(back, m.vinyl, -99, y, 0, 5, 4, 243)
  box(back, m.cloth, 0, 751, 0, 141, 174, 289, 58)
  decal(back, 'Williams', -100, 531, 0, 202, 43, -PI / 2, '#acb8e3', 'italic bold')
}
function gauge(g, m, y, z, r, angle) {
  ring(g, m.trim, 0, y, z, r + 6, r, 15, 'x', 2)
  disc(g, m.blue, 3, y, z, r, 7, 'x')
  for (const t of range(20, -2.16, 2.16)) {
    const tick = group(g, 8, y, z)
    tick.rotation.x = t
    box(tick, m.white, 0, 0.84 * r, 0, 1, r * 0.14, 1.3)
  }
  if (r > 45) {
    for (let i = 0; i < 9; i++) {
      const a = -2.16 + i * 0.54
      decal(
        g,
        String(z > 0 ? i * 30 : i),
        9,
        y + 0.65 * r * Math.cos(a),
        z + 0.65 * r * Math.sin(a),
        z > 0 ? 14 : 7,
        9,
        PI / 2,
      )
    }
    decal(g, z > 0 ? 'km/h' : 'x1000', 9, y - 29, z, 26, 8, PI / 2)
  }
  const pointer = group(g, 10, y, z)
  pointer.rotation.x = angle
  box(pointer, m.amber, 0, 0.38 * r, 0, 3, 0.85 * r, 2)
  disc(g, m.trim, 12, y, z, r * 0.088, 5, 'x')
}
export function cabin(part, m, rig) {
  for (const [name, s] of [
    ['L', 1],
    ['R', -1],
  ]) {
    const bucket = group(part('seat' + name, [0, 382, s * 468]), -38, 0, s * 358)
    seat(bucket, m)
    const belt = part('belt' + name, [158, 438, s * 624])
    bar(belt, m.blue, [465, 288, s * 654], [459, 1145, s * 610], 17)
    bar(belt, m.blue, [459, 1145, s * 610], [185, 336, s * 612], 14)
    box(belt, m.red, 136, 411, s * 126, 51, 47, 38, 5)
  }
  const bench = part('bench', [407, 557, 0])
  box(bench, m.cloth, 811, 437, 0, 494, 171, 1224, 62)
  const back = group(bench, 1066, 488, 0)
  back.rotation.z = -0.25
  box(back, m.cloth, 0, 199, 0, 147, 482, 1136, 55)
  for (const s of [-1, 1]) {
    box(bench, m.insert, 802, 504, s * 292, 413, 58, 431, 26)
    box(back, m.insert, -68, 192, s * 292, 45, 366, 395, 22)
  }
  const trunk = part('parcel', [663, 326, 0])
  box(trunk, m.cloth, 1407, 798, 0, 534, 48, 1281, 22)
  for (const s of [-1, 1]) disc(trunk, m.trim, 1395, 822, s * 496, 94, 12)
  const dash = part('dash', [-32, 529, 0])
  box(dash, m.vinyl, -631, 712, 0, 339, 216, 1393, 59)
  box(dash, m.trim, -674, 806, 0, 293, 76, 1389, 35)
  box(dash, m.trim, -594, 850, 338, 267, 176, 518, 60)
  box(dash, m.black, -470, 845, 338, 31, 151, 459, 14)
  const gauges = group(dash, -448, 850, 338)
  gauge(gauges, m, 0, 77, 59, -1.89)
  gauge(gauges, m, 0, -77, 59, -2.09)
  for (const s of [-1, 1]) {
    gauge(gauges, m, -6, 180 * s, 27, s * 0.7)
    for (const z of [624 * s, 68 * s]) {
      box(dash, m.black, -459, 752, z, 16, 76, 118, 7)
      for (const y of range(4, 728, 775)) box(dash, m.vinyl, -449, y, z, 8, 3, 111)
    }
  }
  box(dash, m.trim, -563, 851, 0, 191, 114, 293, 36)
  const dials = group(dash, -466, 865, 0)
  for (const i of [-1, 0, 1]) gauge(dials, m, 0, 82 * i, 31, 0.7 * i)
  box(dash, m.iron, -450, 684, -308, 16, 45, 151, 5)
  decal(dash, 'Williams   Nº 0193', -440, 684, -308, 142, 24, PI / 2, '#ffffcd', 'italic bold')
  box(dash, m.trim, -492, 495, 0, 195, 355, 253, 23).rotation.z = -0.27
  box(dash, m.black, -404, 558, 0, 35, 61, 195, 8)
  for (const s of [-1, 0, 1]) disc(dash, m.vinyl, -411, 645, s * 68, 23, 41, 'x', 4)
  box(dash, m.trim, -544, 1192, 0, 41, 73, 226, 18)
  box(dash, m.chrome, -522, 1192, 0, 6, 59, 208, 3)
  bar(dash, m.trim, [-550, 1192, 0], [-400, 1260, 0], 9)
  const wheel = part('steering', [-47, 312, 379], [-271, 793, 357], true)
  wheel.rotation.z = 0.38
  cylinder(wheel, m.trim, -152, 0, 0, 41, 293, 'x')
  rig.steering = group(wheel)
  ring(rig.steering, m.trim, 0, 0, 0, 184, 152, 35, 'x', 13, 72)
  for (const a of [0, 2.06, 4.22]) {
    const spoke = group(rig.steering)
    spoke.rotation.x = a
    box(spoke, m.trim, 0, -99, 0, 32, 144, 46, 16)
    box(spoke, m.iron, 16, -111, 0, 8, 78, 25, 4)
  }
  box(rig.steering, m.vinyl, 0, 0, 0, 80, 117, 169, 27)
  diamond(rig.steering, m, 42, 0, 0, 37, PI / 2)
  const console = part('console', [0, 247, 0])
  box(console, m.trim, -131, 296, 0, 585, 109, 177, 28)
  cylinder(console, m.trim, -163, 395, 0, 24, 94, 'y', 28, 67)
  bar(console, m.iron, [-163, 405, 0], [-130, 547, 0], 13)
  disc(console, m.blue, -130, 543, 0, 32, 68, 'y', 21)
  bar(console, m.vinyl, [109, 357, 0], [-25, 398, 0], 16)
  for (const z of [240, 382, 491]) {
    bar(console, m.iron, [-701, 535, z], [-625, 353, z], 8)
    box(console, m.trim, -625, 356, z, 21, 75, 59, 7).rotation.z = 0.22
  }
}
