import * as T from 'three'
import { M, PI, group, disc, ring } from '../core/metal.js'
import { createMoving } from '../core/moving.js'
import { beltTrack } from '../core/hardware.js'
import {
  cycle,
  halfAngle,
  centerX,
  bankAngle,
  sign,
  journalX,
  bore,
  stroke,
  compression,
  world,
  mm,
} from './catalog.js'

const crown = 27 * mm
export const top = cycle.length + cycle.radius + crown + stroke / (compression - 1)

const station = 8.82
const rowSpacing = 0.451
const gearRadius = 0.46
function chainPath(z, y, second) {
  const path = new T.Path()
  const pinion = (side) => {
    const [, height, depth] = world(1, 0, y, side * z)
    return [depth, height, gearRadius * 2]
  }
  const outer = pinion(1),
    inner = pinion(-1)
  const mirror = ([d, h, r]) => [-d, h, r]
  const route = beltTrack(
    [[0, 0, gearRadius], outer, inner, [0, 6.32, -0.54], mirror(inner), mirror(outer)],
    [0, 1, 2, 3, 4, 5],
  )
  route.forEach(([a, b], i) => (i ? path.lineTo(a, b) : path.moveTo(a, b)))
  path.closePath()
  path.arcLengthDivisions = 1200
  return {
    path,
    station: station + (second ? rowSpacing : 0),
    links: 2 * Math.round((path.getLength() * 4) / (PI * gearRadius)),
  }
}
export const dimensions = {
  bankAngle,
  rodWidthScale: 0.77,
  armSpread: 0.192,
  chainPath,
  seatY: top + 0.057,
  valveTilt: 0.29,
  headOffset: top - 5.24,
  pinRadius: 0.261,
  pinBore: 0.145,
  eyeRadius: 0.366,
  pinHalfWidth: 1.142,
  boss: [0.283, 0.32, 0.271, 0.341],
  graphite: true,
  flangeX: -8.71,
  camLength: 17.3,
  shaft: [9.06, 2.4],
  dualMass: false,
  secondaryPulley: false,
  gearOffset: station - 10.21,
  crankGear: [gearRadius - 0.02, 16, 0.22, 6],
  pistonScale: [1, crown / 0.7, 1],
  mirrorIgnition: true,
  radialExplosion: true,
  injector: [0, top + 0.41, -1.96],
  injectorTilt: -0.42,
  flyX: -9.24,
  flyScale: 1.016,
  pulleyX: 10.21,
  gasRadius: bore / 2 - 0.012,
  crown,
  ceiling: top,
  portRadius: 0.225,
  pipeRadius: 0.46,
  cutParts: ['sump'],
}
// Each pair straddles the same throw. Its rest angle includes the first bank's inclination.
const crankCycle = {
  ...cycle,
  count: 6,
  centerX: journalX,
  phaseOffset: (n) => cycle.phaseOffset(n) + halfAngle,
}
const base = createMoving(crankCycle, dimensions)
const cams = []
for (const first of [1, 7]) {
  const s = sign(first)
  const camBank = createMoving(
    {
      ...cycle,
      count: 6,
      centerX: (n) => centerX(n + first - 1),
      phaseOffset: (n) => cycle.phaseOffset(n + first - 1),
    },
    {
      ...dimensions,
      intakeSide: -s,
      camGears(g, side, gear) {
        const x = station + rowSpacing
        disc(g, M.deep, (8.54 + x) / 2, 0, 0, 0.298, x - 8.37, 'x')
        gear(group(g, station), 2 * gearRadius - 0.028, 32, 0.213, 6)
        gear(group(g, x), 2 * gearRadius - 0.028, 32, 0.213, 6)
        disc(g, M.plate, x + 0.16, 0, 0, 0.516, 0.13, 'x')
        ring(g, M.rim, x + 0.21, 0, 0, 0.472, 0.365, 0.106, 'x')
        disc(g, M.bright, x + 0.25, 0, 0, 0.22, 0.123, 'x')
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
  chain(g) {
    // One continuous duplex roller chain, two rows sharing the same phase.
    const rows = [base.chain(g), base.chain(g, true)]
    disc(g, M.deep, station + rowSpacing / 2, 6.32, 0, 0.49, 0.85, 'x')
    disc(g, M.rim, station + rowSpacing + 0.21, 6.32, 0, 0.39, 0.1, 'x')
    disc(g, M.steel, station + rowSpacing + 0.31, 6.32, 0, 0.17, 0.18, 'x')
    return (angle) => rows.forEach((animate) => animate(angle))
  },
  pulley(g) {
    base.pulley(g)
    const second = group(g, station + rowSpacing - dimensions.pulleyX)
    ring(second, M.rim, 0, 0, 0, gearRadius - 0.012, 0.284, 0.211, 'x')
    for (let j = 0; j < 16; j++) {
      const tooth = group(second)
      tooth.rotation.x = (j * PI) / 8
      disc(tooth, M.steel, 0, gearRadius, 0, 0.041, 0.219, 'x', 0.006, 9)
    }
  },
}
