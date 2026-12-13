import { Path, Vector2 } from 'three'
import { M, PI, group, disc, ring, bolt } from '../core/metal.js'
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

const crown = 30 * mm
export const top = cycle.length + cycle.radius + crown + stroke / (compression - 1)
const primaryX = 5.84
export const secondaryX = 6.34
const shaftY = 2.19,
  small = 0.465,
  pulleyX = 7.49
// Each intermediate shaft bridges the primary and secondary chain planes.
function chainPath(z, y, upper) {
  const wheels = upper
    ? [
        [0, shaftY * Math.SQRT2, small],
        [z, y, small * 2],
        [-z, y, small * 2],
      ]
    : [
        [0, 0, small],
        [shaftY, shaftY, small],
        [-shaftY, shaftY, small],
      ]
  const path = new Path(beltTrack(wheels, [0, 1, 2]).map(([x, y]) => new Vector2(x, y)))
  path.closePath()
  path.arcLengthDivisions = 1200
  return {
    path,
    station: upper ? secondaryX : primaryX,
    links: 2 * Math.round(path.getLength() / (4 * small * Math.sin(PI / 16))),
  }
}
export const dimensions = {
  chainPath,
  bankAngle,
  hotV: true,
  radialExplosion: true,
  mirrorIgnition: true,
  rodWidthScale: 0.76,
  armSpread: 0.155,
  seatY: top + 0.057,
  valveTilt: 0.253,
  headOffset: top - 5.24,
  pinRadius: 0.297,
  pinBore: 0.17,
  eyeRadius: 0.409,
  pinHalfWidth: 1.142,
  boss: [0.312, 0.342, 0.305, 0.36],
  graphite: true,
  flangeX: -5.72,
  camLength: 11.35,
  shaft: [6.12, 2.38],
  dualMass: false,
  secondaryPulley: false,
  pistonScale: [1, crown / 0.7, 1],
  injector: [0.409, top + 0.02, 0.053],
  injectorTilt: 0.081,
  flyX: -6.15,
  flyScale: 1,
  pulleyX,
  gasRadius: bore / 2 - 0.012,
  crown,
  ceiling: top,
  portRadius: 0.225,
  pipeRadius: 0.404,
  cutParts: ['sump', 'compressor', 'compressorB', 'rotor', 'rotorB', 'wastegate'],
  cutWithExhaust: ['compressor', 'compressorB', 'wastegate'],
  exhaustRotors: ['rotor', 'rotorB'],
  timingHidden: ['sump', 'pulley'],
}
const base = createMoving(
  { ...cycle, count: bankSize, centerX: journalX, phaseOffset: (n) => cycle.phaseOffset(n) + 45 },
  dimensions,
)
function camGears(g, side, gear) {
  const x = secondaryX
  disc(g, M.steel, 5.96, 0, 0, 0.254, 0.77, 'x')
  gear(group(g, x), 2 * small - 0.029, 32, 0.21, 6)
  disc(g, M.plate, x + 0.209, 0, 0, 0.723, 0.262, 'x')
  ring(g, M.rim, x + 0.35, 0, 0, 0.626, 0.459, 0.07, 'x')
  for (let i = 0; i < 5; i++) {
    const a = (2 * i * PI) / 5
    bolt(g, x + 0.42, 0.54 * Math.cos(a), 0.54 * Math.sin(a), 0.071, 'x')
  }
  disc(g, M.bright, x + 0.39, 0, 0, 0.21, 0.115, 'x', 0.012, 6)
}
const cams = []
for (const first of [1, 5]) {
  const s = sign(first)
  const bank = createMoving(
    {
      ...cycle,
      count: bankSize,
      centerX: (n) => centerX(n + first - 1),
      phaseOffset: (n) => cycle.phaseOffset(n + first - 1),
      maxLift: s > 0 ? [...cycle.maxLift].reverse() : cycle.maxLift,
    },
    { ...dimensions, intakeSide: s, camGears },
  )
  for (const side of [s, -s])
    cams.push({
      id: (side === s ? 'camL' : 'camR') + (s < 0 ? 'B' : ''),
      bank: bankAngle(first),
      side,
      build: (g) => bank.cam(g, side),
    })
}
export const moving = {
  ...base,
  cams,
  chain(g, upper = false) {
    if (upper) {
      const paths = [1, 5].map((first) => {
        const b = group(g)
        b.rotation.x = bankAngle(first)
        return base.chain(b, true)
      })
      return (angle) => paths.forEach((update) => update(angle))
    }
    const shafts = [group(g)]
    base.gear(group(shafts[0], primaryX), small - 0.02, 16, 0.22, 6)
    for (const s of [-1, 1]) {
      const shaft = group(g, 0, shaftY, s * shaftY)
      shafts.push(shaft)
      for (const x of [primaryX, secondaryX]) base.gear(group(shaft, x), small - 0.02, 16, 0.22, 6)
      disc(shaft, M.polished, 6.09, 0, 0, 0.229, 1.05, 'x')
    }
    const update = base.chain(g)
    return (angle) => {
      for (const shaft of shafts) shaft.rotation.x = (cycle.rotation * angle * PI) / 180
      update(angle)
    }
  },
  inlet(g) {
    base.valve(g)
    g.scale.x = g.scale.z = 0.98
  },
  outlet(g) {
    base.valve(g)
    g.scale.x = g.scale.z = 0.87
  },
}
