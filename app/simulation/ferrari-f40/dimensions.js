import * as T from 'three'
import { M, PI, group, disc, ring } from '../core/metal.js'
import { createMoving } from '../core/moving.js'
import { beltTrack, belt } from '../core/hardware.js'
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

const crown = 25 * mm
export const top = cycle.length + cycle.radius + crown + stroke / (compression - 1)
const gearRadius = 0.475
const station = (s) => (s > 0 ? 6.62 : 6.16)
export const dimensions = {
  bankAngle,
  rodWidthScale: 0.75,
  armSpread: 0.192,
  radialExplosion: true,
  seatY: top + 0.057,
  valveTilt: 0.285,
  headOffset: top - 5.24,
  pinRadius: 0.261,
  pinBore: 0.145,
  eyeRadius: 0.366,
  pinHalfWidth: 1.142,
  boss: [0.283, 0.32, 0.271, 0.341],
  graphite: true,
  flangeX: -6.11,
  camLength: 12.17,
  shaft: [6.54, 2.33],
  dualMass: false,
  secondaryPulley: false,
  gearOffset: station(1) - 7.59,
  crankGear: [gearRadius - 0.058, 17, 0.22, 6],
  pistonScale: [1, crown / 0.7, 1],
  injector: [0, top + 0.78, -1.98],
  flyX: -6.53,
  flyScale: 0.99,
  pulleyX: 7.59,
  gasRadius: bore / 2 - 0.012,
  crown,
  ceiling: top,
  portRadius: 0.23,
  pipeRadius: 0.45,
  cutParts: ['sump', 'compressor', 'compressorB', 'rotor', 'rotorB', 'wastegate'],
  cutWithExhaust: ['compressor', 'compressorB', 'wastegate'],
  exhaustRotors: ['rotor', 'rotorB'],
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
        disc(g, M.deep, (5.91 + x) / 2, 0, 0, 0.264, x - 5.73, 'x')
        gear(group(g, x), 2 * gearRadius - 0.073, 34, 0.297, 6)
        ring(g, M.rim, x + 0.189, 0, 0, 0.386, 0.28, 0.082, 'x')
        disc(g, M.bright, x + 0.237, 0, 0, 0.206, 0.097, 'x', 0.012, 6)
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

// Both belts run in independent planes. The intermediate shafts are collapsed
// to one equivalent 17:34 pair for a half-speed cam drive.
function timingBelt(parent, second) {
  const g = group(parent),
    stationX = station(second ? -1 : 1)
  g.rotation.x = bankAngle(second ? 5 : 1)
  const { camY, camZ } = base
  const wheels = [
    [0, 0, gearRadius],
    [camZ, camY, 2 * gearRadius],
    [-camZ, camY, 2 * gearRadius],
  ]
  const width = 0.34
  const route = [0, 1, 2]
  const track = beltTrack(wheels, route)
  const lengths = [0]
  for (const [i, [z, y]] of track.entries()) {
    const [s, h] = track[(i + 1) % track.length]
    lengths.push(lengths[i] + Math.hypot(s - z, h - y))
  }
  const circumference = lengths.at(-1)
  const teeth = Math.round((circumference * 17) / (2 * PI * gearRadius))
  belt(g, wheels, route, stationX, width, 0.057)
  const ribs = new T.InstancedMesh(new T.BoxGeometry(width * 0.97, 0.093, 0.132), M.rubber, teeth)
  ribs.castShadow = ribs.receiveShadow = true
  ribs.instanceMatrix.setUsage(T.DynamicDrawUsage)
  g.add(ribs)
  const matrix = new T.Matrix4()
  return (angle) => {
    let j = 0
    const step = ((((angle * 17) / 360) % 1) + 1) % 1
    for (let i = 0; i < teeth; i++) {
      const d = ((i + step) * circumference) / teeth
      while (lengths[j + 1] < d) j++
      const [z, y] = track[j],
        [s, h] = track[(j + 1) % track.length]
      const len = lengths[j + 1] - lengths[j],
        t = (d - lengths[j]) / len
      const nz = (h - y) / len,
        ny = -(s - z) / len
      matrix.makeRotationX(Math.atan2(nz, ny))
      matrix.setPosition(stationX, y + (h - y) * t - 0.093 * ny, z + (s - z) * t - 0.093 * nz)
      ribs.setMatrixAt(i, matrix)
    }
    ribs.instanceMatrix.needsUpdate = true
  }
}

export const moving = {
  ...base,
  cams,
  chain: timingBelt,
  inlet(g) {
    base.valve(g)
    g.scale.x = g.scale.z = (29 * mm) / (2 * 0.449)
  },
  outlet(g) {
    base.valve(g)
    g.scale.x = g.scale.z = (26 * mm) / (2 * 0.449)
  },
  pulley(g) {
    base.pulley(g)
    base.gear(group(g, station(-1) - dimensions.pulleyX), gearRadius - 0.058, 17, 0.22, 6)
  },
}
