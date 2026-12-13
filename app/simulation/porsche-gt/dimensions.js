import { Path } from 'three'
import { M, PI, group, disc, ring, path, bake } from '../core/metal.js'
import { createMoving } from '../core/moving.js'
import { beltTrack } from '../core/hardware.js'
import {
  cycle,
  centerX,
  bankAngle,
  bankSize,
  halfAngle,
  sign,
  journalX,
  bore,
  stroke,
  compression,
  mm,
} from './catalog.js'

const crown = 29 * mm
export const top = cycle.length + cycle.radius + crown + stroke / (compression - 1)
const gearX = 7.64
const chainX = 8.08
const spurRadius = 0.76
const lowerY = 2 * spurRadius
const upperY = (z, y) => y - Math.sqrt((2 * spurRadius) ** 2 - z ** 2)
const chainRadius = 0.425

// Separate spur and roller planes. Each short chain spans two intermediate shafts.
function chainPath(z, y) {
  const path = new Path()
  const route = beltTrack(
    [
      [0, lowerY, chainRadius],
      [0, upperY(z, y), 2 * chainRadius],
    ],
    [0, 1],
  )
  route.forEach(([a, b], i) => (i ? path.lineTo(a, b) : path.moveTo(a, b)))
  path.closePath()
  path.arcLengthDivisions = 1000
  return { path, station: chainX, links: 2 * Math.round((path.getLength() * 4) / (PI * chainRadius)) }
}
export const dimensions = {
  bankAngle,
  rodWidthScale: 0.75,
  armSpread: 0.192,
  chainPath,
  seatY: top + 0.057,
  valveTilt: (10.7 * PI) / 180,
  headOffset: top - 5.24,
  pinRadius: 0.261,
  pinBore: 0.145,
  eyeRadius: 0.366,
  pinHalfWidth: 1.142,
  boss: [0.283, 0.32, 0.271, 0.341],
  graphite: true,
  flangeX: -7.33,
  camLength: 14.6,
  shaft: [7.85, 2.45],
  dualMass: false,
  secondaryPulley: true,
  gearOffset: gearX - 8.98,
  crankGear: [spurRadius, 24, 0.22, 6],
  pistonScale: [1, crown / 0.7, 1],
  injector: [0, 6.03, -1.98],
  flyX: -7.74,
  flyScale: (96 * mm) / 3.36,
  pulleyX: 8.98,
  gasRadius: bore / 2 - 0.012,
  crown,
  ceiling: top,
  portRadius: 0.23,
  pipeRadius: 0.45,
  cutParts: [],
}
const crankCycle = {
  ...cycle,
  count: bankSize,
  centerX: journalX,
  phaseOffset: (n) => cycle.phaseOffset(n) + halfAngle,
}
const base = createMoving(crankCycle, dimensions)
const cams = []
for (const first of [1, 1 + bankSize]) {
  const s = sign(first)
  const camBank = createMoving(
    {
      ...cycle,
      count: bankSize,
      centerX: (n) => centerX(n + first - 1),
      phaseOffset: (n) => cycle.phaseOffset(n + first - 1),
      // createMoving indexes lifts by the physical cam side.
      maxLift: s === 1 ? cycle.maxLift : [...cycle.maxLift].reverse(),
    },
    {
      ...dimensions,
      intakeSide: -s,
      camGears(g, side, gear) {
        disc(g, M.deep, 7.4, 0, 0, 0.25, 0.55, 'x')
        gear(group(g, gearX), spurRadius, 24, 0.22, 6)
        const intake = side === -s
        disc(g, intake ? M.bronze : M.plate, 7.91, 0, 0, intake ? 0.585 : 0.37, 0.38, 'x')
        ring(g, M.rim, 8.105, 0, 0, 0.361, 0.28, 0.096, 'x')
        disc(g, M.bright, 8.155, 0, 0, 0.195, 0.091, 'x', 0.012, 6)
      },
    },
  )
  for (const side of [-s, s])
    cams.push({
      id: (side === -s ? 'camL' : 'camR') + (s < 0 ? 'B' : ''),
      bank: bankAngle(first),
      side,
      build: (g) => camBank.cam(g, side),
    })
}
function intermediate(plane, y, teeth) {
  const shaft = group(plane, gearX, y)
  base.gear(shaft, spurRadius, 24, 0.22, 6)
  disc(shaft, M.rim, 0.23, 0, 0, 0.235, 0.58, 'x')
  base.gear(group(shaft, chainX - gearX), chainRadius * (teeth / 16) - 0.018, teeth, 0.206, 4)
  bake(shaft)
  return shaft
}
export const moving = {
  ...base,
  cams,
  inlet(g) {
    base.valve(g)
    g.scale.x = g.scale.z = (39.5 * mm) / (2 * 0.449)
  },
  outlet(g) {
    base.valve(g)
    g.scale.x = g.scale.z = (34 * mm) / (2 * 0.449)
  },
  spring(g) {
    base.spring(g)
    const points = Array.from({ length: 111 }, (_, i) => {
      const t = i / 110
      return [0.105 * Math.sin(-12 * PI * t), t * 0.783, 0.105 * Math.cos(-12 * PI * t)]
    })
    path(g, M.steel, points, 0.027, 110, 7)
  },
  chain(g, second = false) {
    const plane = group(g)
    plane.rotation.x = bankAngle(second ? 1 + bankSize : 1)
    const lower = intermediate(plane, lowerY, 16)
    const upper = intermediate(plane, upperY(base.camZ, base.camY), 32)
    const move = base.chain(plane)
    return (angle) => {
      // The first spur pair reverses rotation. The second restores it at the cams.
      lower.rotation.x = (angle * PI) / 180
      upper.rotation.x = lower.rotation.x / 2
      move((720 - (angle % 720)) % 720)
    }
  },
}
