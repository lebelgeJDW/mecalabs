import * as T from 'three'
import { M, PI, group, disc, ring, cylinder, bolt } from '../core/metal.js'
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
const gearRadius = 0.46,
  idlerY = 1.77,
  driveX = -5.95
export const station = (s) => (s > 0 ? -6.34 : -6.8)
function chainPath(z, y, second) {
  const a = bankAngle(second ? 5 : 1)
  const route = beltTrack(
    [
      [-idlerY * Math.sin(a), idlerY * Math.cos(a), gearRadius],
      [z, y, gearRadius * 2],
      [-z, y, gearRadius * 2],
    ],
    [0, 1, 2],
  )
  const path = new T.Path(route.map(([x, y]) => new T.Vector2(x, y)))
  path.closePath()
  return {
    path,
    station: station(second ? -1 : 1),
    links: 2 * Math.round((path.getLength() * 4) / (PI * gearRadius)),
  }
}
export const dimensions = {
  chainPath,
  bankAngle,
  hotV: true,
  radialExplosion: true,
  mirrorIgnition: true,
  rearDrive(g, gear) {
    cylinder(g, M.steel, -6.27, 0, 0, 0.37, 2.44, 'x')
    gear(group(g, driveX), 0.84, 30, 0.226, 6)
  },
  rodWidthScale: 0.8,
  armSpread: 0.192,
  seatY: top + 0.057,
  valveTilt: 0.26,
  headOffset: top - 5.24,
  pinRadius: 0.297,
  pinBore: 0.17,
  eyeRadius: 0.409,
  pinHalfWidth: 1.142,
  boss: [0.312, 0.342, 0.305, 0.36],
  graphite: true,
  flangeX: -7.35,
  camLength: 11.45,
  shaft: [6.15, 1.94],
  dualMass: false,
  secondaryPulley: false,
  pistonScale: [1, crown / 0.7, 1],
  injector: [0.409, top + 0.02, 0.053],
  injectorTilt: 0.081,
  flyX: -7.79,
  flyScale: 1,
  pulleyX: 7,
  gasRadius: bore / 2 - 0.012,
  crown,
  ceiling: top,
  portRadius: 0.225,
  pipeRadius: 0.404,
  cutParts: ['sump', 'compressor', 'compressorB', 'rotor', 'rotorB', 'wastegate'],
  cutWithExhaust: ['compressor', 'compressorB', 'wastegate'],
  exhaustRotors: ['rotor', 'rotorB'],
}
const base = createMoving(
  { ...cycle, count: bankSize, centerX: journalX, phaseOffset: (n) => cycle.phaseOffset(n) + 45 },
  dimensions,
)
const cams = []
for (const first of [1, 1 + bankSize]) {
  const s = sign(first)
  // The idler reverses both camshafts. The inlet lobes are on the outside of the V.
  const bank = createMoving(
    {
      ...cycle,
      count: bankSize,
      rotation: 1,
      centerX: (n) => centerX(n + first - 1),
      phaseOffset: (n) => cycle.phaseOffset(n + first - 1),
      maxLift: s === 1 ? [...cycle.maxLift].reverse() : cycle.maxLift,
    },
    {
      ...dimensions,
      intakeSide: s,
      camGears(g, side, gear) {
        const x = station(s)
        disc(g, M.deep, (x - 5.61) / 2, 0, 0, 0.264, -x - 5.59, 'x')
        gear(group(g, x), 2 * gearRadius - 0.028, 32, 0.214, 6)
        disc(g, M.plate, x - 0.19, 0, 0, 0.717, 0.22, 'x')
        ring(g, M.rim, x - 0.31, 0, 0, 0.622, 0.421, 0.082, 'x')
        for (let i = 0; i < 5; i++) {
          const a = (i * 2 * PI) / 5
          bolt(g, x - 0.35, 0.51 * Math.cos(a), 0.51 * Math.sin(a), 0.065, 'x')
        }
        disc(g, M.bright, x - 0.34, 0, 0, 0.206, 0.097, 'x', 0.012, 6)
      },
    },
  )
  for (const side of [s, -s])
    cams.push({
      id: (side === s ? 'camL' : 'camR') + (s < 0 ? 'B' : ''),
      bank: bankAngle(first),
      side,
      ratio: -0.5,
      build: (g) => bank.cam(g, side),
    })
}
export const moving = {
  ...base,
  cams,
  chain(g, second = false) {
    const plane = group(g)
    plane.rotation.x = bankAngle(second ? 5 : 1)
    const update = base.chain(plane, second)
    const idler = group(g, 0, idlerY)
    if (!second) {
      base.gear(group(idler, driveX), 0.84, 30, 0.226, 6)
      disc(idler, M.bright, -6.39, 0, 0, 0.247, 1.36, 'x')
    }
    base.gear(group(idler, station(second ? -1 : 1)), gearRadius - 0.02, 16, 0.22, 6)
    return (angle) => {
      idler.rotation.x = (angle * PI) / 180
      update(-angle)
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
