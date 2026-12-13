import { TAU, group, box, disc, cylinder, ring, bolt, path } from '../core/metal.js'
import { bar, range } from './surfaces.js'
import { axis, offset, cylinderZ, yCrank } from './cycle.js'
import { beltLoop } from './valvetrain.js'

export function equipment(part, m, rig) {
  const pump = part('waterPump', [-191, -220, -493])
  disc(pump, m.cast, -1320, 460, -314, 44, 55, 'z', 6)
  const alt = part('alternator', [-716, 65, -384])
  disc(alt, m.iron, -1453, 421, -296, 63, 131, 'z', 8)
  for (const z of [-345, -256]) ring(alt, m.cast, -1453, 421, z, 68, 60, 37, 'z', 4)
  for (const a of range(14, 0, TAU).slice(1)) {
    const vent = group(alt, -1453, 421, -295)
    vent.rotation.z = a
    box(vent, m.cast, 0, 63, 0, 13, 10, 95, 3)
  }
  for (const z of [-339, -253]) {
    box(alt, m.iron, -1377, 412, z, 73, 28, 21, 7).rotation.z = -0.23
    cylinder(alt, m.chrome, -1396, 414, z, 9, 32, 'z', 6)
  }
  const drive = part('auxBelt', [-343, -197, -966], [0, 0, 0], true)
  const run = [
    [axis, yCrank, 59],
    [-1320, 460, 43],
    [-1453, 421, 31],
  ]
  rig.accessoryMap = beltLoop(drive, m, run, -395, 10)
  for (const [x, y, r] of run) {
    const g = group(drive, x, y, -395)
    rig.spin.push([g, -Math.round(118 / r) / 2])
    box(g, m.gold, 0, r - 10, -13, 4, 10, 3)
    disc(g, m.iron, 0, 0, 0, r - 2, 24, 'z', 2)
    cylinder(g, m.steel, 0, 0, 30, 13, 56, 'z')
    cylinder(g, m.chrome, 0, 0, -15, 11, 14, 'z', 6)
    ring(g, m.steel, 0, 0, -13, r - 4, r - 7, 4, 'z', 1)
  }
  const starter = part('starter', [328, -90, 307])
  disc(starter, m.iron, -1069, 400, 81, 39, 164, 'z', 5)
  disc(starter, m.cast, -1069, 400, 152, 42, 42, 'z', 7)
  disc(starter, m.trim, -1069, 454, 71, 22, 93, 'z', 5)
  disc(starter, m.gold, -1069, 454, 121, 7, 10, 'z')
  const fan = part('fan', [-921, -55, -208], [-1550, 393, -54], true)
  const rotor = group(fan)
  disc(rotor, m.trim, 0, 0, 0, 48, 30, 'x', 4)
  ring(rotor, m.iron, 0, 0, 0, 147, 141, 25, 'x', 2)
  for (const a of range(7, 0, TAU).slice(1)) {
    const blade = group(rotor)
    blade.rotation.x = a
    box(blade, m.vinyl, 0, 90, 0, 9, 107, 48, 4).rotation.y = 0.37
  }
  rig.fan = rotor
  const hoses = part('hoses', [-541, -74, -463])
  path(
    hoses,
    m.trim,
    [
      [-1592, 259, -321],
      [-1525, 244, -429],
      [-1385, 289, -443],
      [-1370, 536, -421],
      [-1320, 508, -321],
    ],
    16,
  )
  path(
    hoses,
    m.trim,
    [
      [-1320, 454, -324],
      [-1254, 477, -319],
      [-1075, 489, -318],
      [-960, 580, -388],
    ],
    13,
  )
  const throttle = part('throttle', [-852, 400, 185])
  ring(throttle, m.cast, -1472, 558, 141, 52, 39, 44, 'z', 3)
  cylinder(throttle, m.gold, -1472, 558, 141, 39, 3, 'z', 30).rotation.x = 0.31
  bar(throttle, m.steel, [-1532, 558, 141], [-1412, 558, 141], 5)
  disc(throttle, m.trim, -1414, 558, 141, 25, 26, 'x', 2)
  const rail = part('rail', [-695, 605, 30])
  cylinder(rail, m.steel, -1396, 716, offset, 11, 402, 'z')
  disc(rail, m.iron, -1396, 715, 98, 22, 41, 'z', 5)
  for (let i = 0; i < 4; i++) {
    const z = cylinderZ(i)
    const injector = part('injector' + i, [-527, 433, (z - offset) * 1.6])
    const g = group(injector, -1396, 713, z)
    g.rotation.z = 0.31
    cylinder(g, m.steel, 0, -38, 0, 9, 76)
    disc(g, m.trim, 0, -32, 0, 14, 39, 'y', 3)
    box(g, m.vinyl, 17, -22, 0, 34, 19, 21, 4)
    for (const y of [-12, -51, -66]) ring(g, m.amber, 0, y, 0, 12, 8, 4)
  }
  const lines = part('fuelLine', [-327, -220, -503])
  for (const z of [0, 19])
    path(
      lines,
      m.iron,
      [
        [690, 236, 230 + z],
        [445, 219, 264 + z],
        [-531, 203, 264 + z],
        [-805, 293, 223 + z],
        [-899, 682, 201 + z],
        [-1078, 740, 196 + z],
        [-1348, 737, 182 + z],
        [-1396, 714, 98 + z],
      ],
      5,
      60,
    )
  const master = part('master', [285, 333, 477])
  disc(master, m.iron, -852, 575, 375, 107, 72, 'x', 8)
  disc(master, m.cast, -931, 575, 375, 23, 129, 'x', 4)
  box(master, m.white, -942, 639, 375, 119, 76, 80, 22)
  disc(master, m.amber, -943, 685, 375, 31, 20, 'y', 4)
  const washer = part('washer', [-658, 287, -613])
  box(washer, m.white, -1498, 501, -539, 99, 199, 112, 23)
  disc(washer, m.blue, -1498, 610, -539, 38, 21, 'y', 3)
  const brace = part('crossbar', [-1210, 267, 0])
  box(brace, m.paint, -1622, 657, 0, 67, 39, 838, 12)
  for (const z of [-394, -362, -128, 128, 362, 394]) bolt(brace, -1622, 677, z, 9, 'y')
  box(brace, m.iron, -1619, 671, 0, 61, 23, 112, 7)
  ring(brace, m.black, -1621, 686, 0, 21, 13, 9)
  const cowl = part('scuttle', [82, 506, -33])
  box(cowl, m.trim, -839, 785, 0, 112, 27, 1272, 11)
  for (const z of range(48, -576, 576)) box(cowl, m.iron, -839, 800, z, 73, 4, 6, 2)
  const mount = part('mounts', [-240, 211, -432])
  for (const [x, y, z] of [
    [-1195, 546, -480],
    [-1176, 483, 482],
  ]) {
    box(mount, m.cast, x, y, z, 140, 21, 134, 10)
    disc(mount, m.trim, x, y + 34, z, 47, 51, 'y', 4)
    bolt(mount, x, y + 62, z, 14, 'y')
  }
}
