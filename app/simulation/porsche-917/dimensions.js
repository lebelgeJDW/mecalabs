import { Shape } from 'three'
import { M, PI, TAU, group, disc, cylinder, bolt, ring, extrusion, bake } from '../core/metal.js'
import { createMoving } from '../core/moving.js'
import {
  cycle,
  centerX,
  bankAngle,
  sign,
  journalX,
  gearGap,
  bore,
  stroke,
  compression,
  mm,
} from './catalog.js'

const crown = 25 * mm
export const top = cycle.length + cycle.radius + crown + stroke / (compression - 1)
export const portZ = top + 0.86
export const capZ = top + 2.98
const crankEnd = 3 * cycle.pitch + gearGap
const clearanceKeys = [
  'piston',
  'pin',
  'rings',
  'rod',
  'plug',
  'liner',
  'injector',
  'inlet',
  'outlet',
  'springL',
  'springR',
]
export const dimensions = {
  bankAngle,
  openTop: true,
  radialExplosion: true,
  rodWidthScale: 0.76,
  seatY: top + 0.056,
  valveTilt: 0.34,
  headOffset: top - 5.24,
  pinRadius: 0.26,
  pinBore: 0.15,
  eyeRadius: 0.37,
  pinHalfWidth: 1.14,
  boss: [0.283, 0.32, 0.271, 0.341],
  pistonScale: [0.999, crown / 0.7, 0.999],
  injector: [0, portZ - 0.33, -2.52],
  injectorTilt: -2.42,
  flyX: -10.26,
  flyScale: 0.91,
  pulleyX: 9.91,
  gasRadius: bore / 2 - 0.012,
  crown,
  ceiling: top,
  portRadius: 0.236,
  pipeRadius: 0.42,
  cutParts: [],
  timingHidden: [
    'crank',
    'pulley',
    ...[1, 2, 3, 7, 8, 9].flatMap((n) => clearanceKeys.map((key) => key + n)),
  ],
}
const base = createMoving(cycle, dimensions)
const { camY, camZ, tilt } = base
// Three equal idlers per bank then two cams. Choose the pitch radius R so
// the last pair meshes off-axis: camY = 5.5 R + sqrt((2R)² - camZ²).
const pitchR = (11 * camY - Math.sqrt(16 * camY ** 2 - 105 * camZ ** 2)) / 52.5
function crank(g) {
  const shape = new Shape()
  shape.moveTo(-0.49, cycle.radius)
  shape.bezierCurveTo(-0.49, cycle.radius + 0.68, 0.49, cycle.radius + 0.68, 0.49, cycle.radius)
  shape.lineTo(0.57, 0.07)
  shape.quadraticCurveTo(0.63, -0.37, 1.19, -0.85)
  shape.bezierCurveTo(0.88, -1.6, -0.88, -1.6, -1.19, -0.85)
  shape.quadraticCurveTo(-0.63, -0.37, -0.57, 0.07)
  shape.closePath()
  for (let n = 1; n <= 6; n++) {
    const throwGroup = group(g, journalX(n))
    throwGroup.rotation.x = bankAngle(n) + (cycle.phaseOffset(n) * PI) / 180
    cylinder(throwGroup, M.polished, 0, cycle.radius, 0, 0.35, 1.41, 'x')
    for (const s of [-1, 1]) {
      const arm = group(throwGroup, s * 0.895)
      arm.rotation.y = PI / 2
      extrusion(arm, M.steel, shape, 0.41, 0, 0, 0, 0.052)
      for (const x of [-0.62, 0.62]) disc(arm, M.plate, x, -0.91, s * 0.258, 0.13, 0.016, 'z', 0.004, 18)
      disc(arm, M.bright, 0, cycle.radius, s * 0.261, 0.348, 0.044, 'z')
      cylinder(arm, M.shadow, 0, cycle.radius, s * 0.287, 0.104, 0.017, 'z', 18)
    }
  }
  for (const s of [-1, 1]) {
    for (let j = 0; j < 4; j++) {
      const x = s * (gearGap + j * cycle.pitch)
      cylinder(g, M.polished, x, 0, 0, 0.415, 1.155, 'x')
      ring(g, M.bronze, x, 0, 0, 0.452, 0.409, 0.48, 'x')
      ring(g, M.plate, x, 0, 0, 0.465, 0.444, 0.061, 'x')
    }
  }
  disc(g, M.steel, -crankEnd - 0.525, 0, 0, 0.85, 0.423, 'x')
  for (let i = 0; i < 8; i++) {
    const a = group(g)
    a.rotation.x = (i * TAU) / 8
    bolt(a, -crankEnd - 0.31, 0.68, 0, 0.089, 'x')
  }
}
function cam(g, first, side) {
  const inlet = side === -sign(first)
  const lobe = new Shape()
  lobe.moveTo(-0.285, 0)
  lobe.bezierCurveTo(-0.285, 0.38, 0.285, 0.38, 0.285, 0)
  const nose = -0.285 - cycle.maxLift[inlet ? 0 : 1]
  lobe.bezierCurveTo(0.285, -0.175, 0.155, nose, 0, nose)
  lobe.bezierCurveTo(-0.155, nose, -0.285, -0.175, -0.285, 0)
  cylinder(g, M.steel, 0, 0, 0, 0.18, 19.04, 'x')
  for (let n = first; n < first + 6; n++) {
    const a = group(g, centerX(n))
    const peak = (inlet ? 90 : 630) + cycle.phaseOffset(n)
    a.rotation.x = side * tilt - (cycle.rotation * peak * PI) / 360
    extrusion(a, M.bright, lobe, 0.445, 0, 0, 0, 0.014).rotation.y = PI / 2
    for (const s of [-1, 1]) {
      cylinder(a, M.polished, s * 0.9, 0, 0, 0.232, 0.229, 'x', 22)
      ring(a, M.bronze, s * 1.14, 0, 0, 0.268, 0.182, 0.124, 'x', 0.009, 22)
    }
  }
  base.gear(group(g), pitchR, 32, 0.204, 6)
}
const cams = [1, 7].flatMap((first) =>
  [-1, 1].map((role) => {
    const side = role * sign(first)
    return {
      id: (role < 0 ? 'camL' : 'camR') + (first === 7 ? 'B' : ''),
      bank: bankAngle(first),
      side,
      build: (g) => cam(g, first, side),
    }
  }),
)
// The shared engine API calls the primary timing assembly 'chain'. The 917
// uses gears. Each idler reverses the direction without changing tooth speed.
function gearTrain(g) {
  const gears = []
  function add(z, ratio, phase = 0) {
    const wheel = group(g, 0, 0, z)
    base.gear(wheel, Math.abs(ratio) === 1 ? pitchR / 2 : pitchR, Math.abs(ratio) === 1 ? 16 : 32, 0.205, 6)
    bake(wheel)
    gears.push({ wheel, ratio, phase })
  }
  add(0, 1)
  for (const s of [-1, 1]) {
    add(s * 1.5 * pitchR, -0.5, PI / 32)
    add(s * 3.5 * pitchR, 0.5)
    add(s * 5.5 * pitchR, -0.5, PI / 32)
  }
  return (angle) => {
    const r = (cycle.rotation * angle * PI) / 180
    for (const { wheel, ratio, phase } of gears) wheel.rotation.x = r * ratio + phase
  }
}
export const moving = {
  ...base,
  crank,
  cams,
  chain: gearTrain,
  spark(g) {
    for (const x of [-0.59, 0.59]) base.spark(group(g, x))
  },
  pulley(g) {
    disc(g, M.steel, 0, 0, 0, 0.595, 0.372, 'x')
    ring(g, M.polished, 0.184, 0, 0, 0.58, 0.42, 0.09, 'x')
    cylinder(g, M.rim, 0.253, 0, 0, 0.32, 0.234, 'x', 6)
    bolt(g, 0.377, 0, 0, 0.187, 'x')
  },
}
