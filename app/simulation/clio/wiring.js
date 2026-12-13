import { PI, box, disc, cylinder, path } from '../core/metal.js'
import { material, range } from './surfaces.js'
import { axis, cylinderZ } from './cycle.js'

export function wiring(part, m) {
  const fuse = part('fuseBox', [-135, 405, 666])
  box(fuse, m.black, -907, 695, 568, 163, 76, 108, 9)
  for (let row = 0; row < 3; row++)
    for (let n = 0; n < 8; n++) {
      const x = -969 + n * 17,
        z = 537 + row * 27
      box(fuse, [m.red, m.blue, m.amber, m.white][(n + row) % 4], x, 738, z, 13, 16, 19, 3)
      box(fuse, m.chrome, x, 747, z, 6, 2, 11)
    }
  const relays = part('relays', [-211, 692, 643])
  for (let i = 0; i < 3; i++) {
    box(relays, i === 2 ? m.iron : m.trim, -966 + i * 51, 704, 490, 43, 59, 39, 4)
    for (const z of [-1, 1]) box(relays, m.gold, -966 + i * 51, 666, 490 + z * 11, 8, 21, 3)
  }
  const ecu = part('ecu', [244, 566, -632])
  box(ecu, m.cast, -872, 635, -544, 79, 192, 166, 10)
  for (const z of range(12, -615, -469)) box(ecu, m.steel, -912, 633, z, 12, 177, 6, 3)
  box(ecu, m.black, -875, 631, -452, 61, 126, 37, 5)
  for (const y of range(8, 580, 687)) box(ecu, m.gold, -875, y, -431, 49, 5, 11)
  const key = part('keySwitch', [60, 508, 528])
  disc(key, m.iron, -271, 655, 301, 26, 57, 'x', 2)
  disc(key, m.chrome, -239, 655, 301, 17, 7, 'x')
  box(key, m.black, -233, 655, 301, 8, 6, 21)
  const coil = part('coil', [315, 453, 259])
  box(coil, m.iron, -932, 672, 12, 77, 82, 117, 6)
  disc(coil, m.trim, -938, 713, 12, 31, 86, 'z', 4)
  disc(coil, m.red, -938, 714, 63, 14, 30, 'z', 3)
  box(coil, m.steel, -1014, 672, 12, 146, 11, 76, 4)
  for (const z of [-15, 39]) cylinder(coil, m.iron, -1069, 680, z, 8, 14, 'y', 6)
  const distributor = part('distributor', [169, 511, 306])
  disc(distributor, m.iron, axis + 53, 704, 127, 49, 42, 'z', 4)
  disc(distributor, m.trim, axis + 53, 704, 157, 48, 34, 'z', 6)
  const ht = part('ignition', [-152, 720, 94])
  path(
    ht,
    m.blue,
    [
      [-938, 714, 71],
      [-962, 741, 145],
      [-1020, 742, 188],
      [-1152, 712, 201],
      [axis + 53, 704, 173],
    ],
    6,
  )
  for (let i = 0; i < 4; i++) {
    const z = cylinderZ(i),
      x = axis + 53 + Math.cos((i * PI) / 2) * 31,
      y = 704 + Math.sin((i * PI) / 2) * 31
    disc(distributor, m.trim, x, y, 185, 10, 31, 'z', 3)
    disc(ht, m.trim, axis, 712, z, 12, 87, 'y', 3)
    disc(ht, m.vinyl, axis, 753, z, 18, 14, 'y', 3)
    path(
      ht,
      m.blue,
      [
        [axis, 753, z],
        [axis, 771, z + 17],
        [axis + 20 + i * 11, 773, z + 33],
        [axis + 33 + i * 14, 771, 91],
        [axis + 35 + i * 14, 762, 195],
        [x, y, 219],
        [x, y, 190],
      ],
      5,
    )
  }
  const pmh = part('pmh', [218, 377, 183])
  box(pmh, m.trim, -1237, 522, 141, 41, 38, 33, 5)
  cylinder(pmh, m.steel, -1237, 512, 141, 9, 38)
  const temp = part('thermo', [-634, 166, 262])
  cylinder(temp, m.gold, -1580, 566, 339, 14, 39, 'x', 6)
  box(temp, m.trim, -1555, 566, 339, 30, 27, 25, 5)
  const pump = part('fuelPump', [378, -242, 342])
  disc(pump, m.steel, 690, 201, 229, 37, 85, 'y', 3)
  disc(pump, m.white, 690, 250, 229, 57, 15, 'y', 3)
  box(pump, m.trim, 690, 262, 229, 31, 17, 24, 3)
  const plus = [-1255, 707, 393],
    junction = [-979, 710, 568],
    relay = [-962, 713, 490],
    brain = [-875, 652, -437]
  const loom = (key, pos, color) => {
    const g = part(key, pos)
    const jacket = material(color, 0.14, 0.42)
    jacket.userData.wire = true
    return (points, r = 7) => {
      path(g, jacket, points, r, Math.max(28, points.length * 6), 9)
      for (const [x, y, z] of [points[0], points.at(-1)]) disc(g, m.iron, x, y, z, r + 3, r * 2, 'y', 2, 14)
    }
  }
  const ground = loom('ground', [61, 205, 472], 0x57adbd)
  ground(
    [
      [-1071, 707, 393],
      [-1050, 728, 418],
      [-989, 688, 444],
      [-951, 620, 489],
    ],
    9,
  )
  ground(
    [
      [-951, 620, 489],
      [-975, 537, 470],
      [-1033, 497, 425],
      [-1110, 481, 414],
    ],
    8,
  )
  const feed = loom('supply', [0, 800, 606], 0xdc3131)
  feed([plus, [-1237, 732, 461], [-1108, 740, 475], [-1031, 733, 559], junction], 8)
  feed([junction, [-966, 711, 518], relay], 7)
  const start = loom('startWire', [216, 316, 597], 0xe15d2f)
  start(
    [plus, [-1309, 705, 410], [-1325, 590, 326], [-1300, 524, 208], [-1110, 517, 145], [-1069, 454, 121]],
    9,
  )
  start([junction, [-815, 710, 550], [-754, 680, 385], [-479, 584, 335], [-266, 655, 301]])
  start(
    [
      [-266, 655, 301],
      [-452, 611, 314],
      [-700, 621, 272],
      [-821, 645, 254],
      [-979, 640, 103],
      [-1069, 454, 121],
    ],
    5,
  )
  const charging = loom('chargeWire', [-696, 104, -551], 0xefad22)
  charging(
    [plus, [-1316, 689, 324], [-1329, 593, 221], [-1412, 458, 119], [-1455, 412, -216], [-1453, 421, -241]],
    8,
  )
  const injection = loom('engineLoom', [0, 947, -428], 0x119876)
  injection([relay, [-902, 758, 338], [-892, 755, -300], brain])
  injection([brain, [-935, 738, -319], [-931, 755, -80], [-938, 713, 12]])
  injection([brain, [-989, 698, -246], [-1075, 648, 99], [-1237, 522, 141]])
  injection([brain, [-928, 747, -345], [-1371, 728, -337], [-1362, 724, 48]], 8)
  for (let i = 0; i < 4; i++)
    injection(
      [
        [-1362, 724, cylinderZ(i)],
        [-1368, 703, cylinderZ(i)],
        [-1371, 694, cylinderZ(i)],
      ],
      4,
    )
  injection(
    [relay, [-804, 546, 564], [-683, 243, 599], [358, 245, 599], [610, 248, 492], [690, 262, 229]],
    6,
  )
  const front = loom('headLoom', [-805, 236, 16], 0xff9d19)
  front(
    [
      junction,
      [-995, 716, 641],
      [-1396, 645, 643],
      [-1602, 625, 560],
      [-1646, 618, 315],
      [-1653, 618, -347],
      [-1602, 625, -560],
    ],
    8,
  )
  const back = loom('tailLoom', [413, 227, 595], 0xf34183)
  back(
    [
      junction,
      [-811, 493, 598],
      [-671, 254, 642],
      [-25, 251, 666],
      [838, 251, 666],
      [1074, 592, 665],
      [1298, 642, 685],
      [1660, 662, 608],
      [1653, 562, 438],
      [1653, 556, -443],
      [1660, 662, -608],
    ],
    8,
  )
  const cool = loom('fanWire', [-771, 70, 372], 0x9d58dc)
  cool([
    relay,
    [-1022, 743, 542],
    [-1442, 694, 529],
    [-1537, 628, 436],
    [-1555, 566, 339],
    [-1549, 532, 167],
    [-1547, 393, -54],
  ])
  const fog = loom('fogLoom', [-825, -387, 177], 0xe9c255)
  for (const s of [-1, 1])
    fog([
      [-1602, 625, 560 * s],
      [-1688, 562, 553 * s],
      [-1708, 382, 529 * s],
      [-1789, 333, 555 * s],
    ])
}
