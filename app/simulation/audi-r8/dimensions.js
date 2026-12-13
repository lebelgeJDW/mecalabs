import * as T from 'three'
import { M, PI, group, disc, ring } from '../core/metal.js'
import { createMoving } from '../core/moving.js'
import { beltTrack } from '../core/hardware.js'
import {
  cycle,
  centerX,
  bankAngle,
  bankSize,
  sign,
  journalX,
  bore,
  stroke,
  compression,
  mm,
} from './catalog.js'

const crown = 27.6 * mm
export const top = cycle.length + cycle.radius + crown + stroke / (compression - 1)
const gearRadius = 0.465
export const station = (s) => (s > 0 ? -7.46 : -7.96)
const lowerX = -6.98,
  transfer = 2.75
function chainPath(z, y, stage) {
  const primary = stage === 'primary',
    s = stage ? -1 : 1
  const path = new T.Path()
  const route = beltTrack(
    primary
      ? [
          [0, 0, gearRadius],
          [transfer * Math.SQRT1_2, transfer * Math.SQRT1_2, gearRadius],
          [-transfer * Math.SQRT1_2, transfer * Math.SQRT1_2, gearRadius],
        ]
      : [
          [0, transfer, gearRadius],
          [z, y, gearRadius * 2],
          [-z, y, gearRadius * 2],
        ],
    [0, 1, 2],
  )
  route.forEach(([a, b], i) => (i ? path.lineTo(a, b) : path.moveTo(a, b)))
  path.closePath()
  path.arcLengthDivisions = 1200
  return {
    path,
    station: primary ? lowerX : station(s),
    links: 2 * Math.round((path.getLength() * 4) / (PI * gearRadius)),
  }
}
export const dimensions = {
  chainPath,
  bankAngle,
  rodWidthScale: 0.76,
  mirrorIgnition: true,
  armSpread: 0.192,
  radialExplosion: true,
  seatY: top + 0.057,
  valveTilt: 0.285,
  headOffset: top - 5.24,
  pinRadius: 10 * mm,
  pinBore: 0.145,
  eyeRadius: 0.366,
  pinHalfWidth: 1.142,
  boss: [0.283, 0.32, 0.271, 0.341],
  graphite: true,
  flangeX: -8.45,
  camLength: 13.41,
  shaft: [6.86, 2.47],
  dualMass: false,
  secondaryPulley: false,
  rearDrive(g, gear) {
    disc(g, M.steel, -7.42, 0, 0, 0.346, 2.2, 'x')
    gear(group(g, lowerX), gearRadius - 0.02, 16, 0.22, 6)
  },
  pistonScale: [1, crown / 0.7, 1],
  injector: [0, top + 0.01, -0.981],
  injectorTilt: -1.263,
  flyX: -8.72,
  flyScale: 0.99,
  pulleyX: 7.42,
  gasRadius: bore / 2 - 0.012,
  crown,
  ceiling: top,
  portRadius: 0.23,
  pipeRadius: 0.45,
  cutParts: ['sump'],
}
const crankCycle = {
  ...cycle,
  count: bankSize,
  centerX: journalX,
  phaseOffset: (n) => cycle.phaseOffset(n) + 45,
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
        const x = station(s)
        disc(g, M.deep, (x - 6.46) / 2, 0, 0, 0.264, -x - 6.39, 'x')
        gear(group(g, x), 2 * gearRadius - 0.028, 32, 0.214, 6)
        disc(g, M.plate, x - 0.186, 0, 0, 0.685, 0.16, 'x')
        ring(g, M.rim, x - 0.257, 0, 0, 0.58, 0.42, 0.082, 'x')
        for (let i = 0; i < 5; i++) {
          const a = (i * 2 * PI) / 5
          disc(g, M.deep, x - 0.306, 0.51 * Math.cos(a), 0.51 * Math.sin(a), 0.065, 0.038, 'x', 0.009, 6)
        }
        disc(g, M.bright, x - 0.309, 0, 0, 0.206, 0.097, 'x', 0.012, 6)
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

export const moving = {
  ...base,
  cams,
  chain(g, second = false) {
    const plane = group(g)

    const s = second ? -1 : 1
    plane.rotation.x = bankAngle(second ? bankSize + 1 : 1)
    const idler = group(plane, 0, transfer)
    for (const x of [station(s), lowerX]) base.gear(group(idler, x), gearRadius - 0.02, 16, 0.22, 6)
    disc(idler, M.bright, (station(s) + lowerX) * 0.5, 0, 0, 0.192, lowerX - station(s) + 0.354, 'x')
    const drive = !second && base.chain(g, 'primary')
    const advance = base.chain(plane, second)
    return (angle) => {
      idler.rotation.x = (-angle * PI) / 180
      if (drive) drive(angle)
      advance(angle)
    }
  },

  inlet(g) {
    base.valve(g)
    g.scale.x = g.scale.z = (33 * mm) / (2 * 0.449)
  },
  outlet(g) {
    base.valve(g)
    g.scale.x = g.scale.z = (28 * mm) / (2 * 0.449)
  },
}
