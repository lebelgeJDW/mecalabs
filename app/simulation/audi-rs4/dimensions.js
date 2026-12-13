import { Path, Vector2 } from 'three'
import { M, PI, TAU, group, disc, ring, cylinder, bolt } from '../core/metal.js'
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
const primary = -5.81
export const station = -6.39
export const teeth = { crank: 25, idler: 38, transfer: 19, cam: 25 }
const linkPitch = 9.525 * mm
const radius = (n) => linkPitch / (2 * Math.sin(PI / n))
const idlerHeight = 4.18
const idlerY = idlerHeight / Math.SQRT2
const aux = [
  [-2.15, -1.69, 18],
  [2.65, -1.39, 22],
  [0, 0, 20],
]
// A, B and C share a pitch but not a speed. D uses illustrative ancillary sprockets.
function chainPath(z, y, circuit) {
  const wheels =
    circuit === 'A'
      ? [
          [0, 0, teeth.crank],
          [idlerY, idlerY, teeth.idler],
          [-idlerY, idlerY, teeth.idler],
        ]
      : circuit === 'D'
        ? aux
        : [
            [0, idlerHeight, teeth.transfer],
            [z, y, teeth.cam],
            [-z, y, teeth.cam],
          ]
  const pts = beltTrack(
    wheels.map(([z, y, n]) => [z, y, radius(n)]),
    [0, 1, 2],
  )
  const path = new Path(pts.map(([z, y]) => new Vector2(z, y)))
  path.closePath()
  path.arcLengthDivisions = 1200
  return {
    path,
    station: circuit === 'A' ? primary : station,
    links: 2 * Math.round(path.getLength() / (2 * linkPitch)),
  }
}
export const dimensions = {
  chainPath,
  bankAngle,
  radialExplosion: true,
  mirrorIgnition: true,
  rearDrive(g, gear) {
    cylinder(g, M.steel, -6.11, 0, 0, 0.37, 2.1, 'x')
    for (const [x, n] of [
      [primary, teeth.crank],
      [station, aux[2][2]],
    ])
      gear(group(g, x), radius(n) - 0.038, n, 0.213, 6)
  },
  rodWidthScale: 0.695,
  armSpread: 0.095,
  seatY: top + 0.057,
  valveTilt: 0.256,
  headOffset: top - 5.24,
  pinRadius: 10 * mm,
  pinBore: 0.17,
  eyeRadius: 0.409,
  pinHalfWidth: 1.142,
  boss: [0.312, 0.342, 0.305, 0.36],
  graphite: true,
  flangeX: -7,
  camLength: 10.72,
  shaft: [5.84, 1.94],
  dualMass: true,
  secondaryPulley: false,
  pistonScale: [1, crown / 0.7, 1],
  injector: [0, top + 0.018, -0.973],
  injectorTilt: -1.19,
  flyX: -7.568,
  flyScale: 1,
  pulleyX: 6.59,
  gasRadius: bore / 2 - 0.012,
  crown,
  ceiling: top,
  portRadius: 0.225,
  pipeRadius: 0.404,
  cutParts: ['sump', 'ancillary'],
  timingHidden: ['sump'],
}
const base = createMoving(
  { ...cycle, count: bankSize, centerX: journalX, phaseOffset: (n) => cycle.phaseOffset(n) + 45 },
  dimensions,
)
const cams = []
for (const first of [1, 1 + bankSize]) {
  const s = sign(first)
  const bank = createMoving(
    {
      ...cycle,
      count: bankSize,
      centerX: (n) => centerX(n + first - 1),
      phaseOffset: (n) => cycle.phaseOffset(n + first - 1),
    },
    {
      ...dimensions,
      intakeSide: -s,
      camGears(g, side, gear) {
        disc(g, M.deep, -5.868, 0, 0, 0.246, 1.15, 'x')
        gear(group(g, station), radius(teeth.cam) - 0.038, teeth.cam, 0.214, 6)
        disc(g, M.plate, station - 0.19, 0, 0, 0.832, 0.229, 'x')
        ring(g, M.rim, station - 0.31, 0, 0, 0.723, 0.573, 0.082, 'x')
        for (let i = 0; i < 5; i++) {
          const a = (i * TAU) / 5
          bolt(g, station - 0.36, 0.532 * Math.cos(a), 0.532 * Math.sin(a), 0.08, 'x')
        }
        disc(g, M.bright, station - 0.34, 0, 0, 0.213, 0.108, 'x', 0.012, 6)
      },
    },
  )
  for (const side of [-s, s])
    cams.push({
      id: (side === -s ? 'camL' : 'camR') + (s < 0 ? 'B' : ''),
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
      const paths = [1, 5].map((n) => {
        const plane = group(g)
        plane.rotation.x = bankAngle(n)
        return base.chain(plane, 'BC')
      })
      return (angle) => {
        for (const update of paths) update((angle * teeth.cam) / 32)
      }
    }
    const idlers = [1, -1].map((s) => {
      const f = group(g, 0, idlerY, s * idlerY)
      base.gear(group(f, primary), radius(teeth.idler) - 0.038, teeth.idler, 0.214, 8)
      base.gear(group(f, station), radius(teeth.transfer) - 0.038, teeth.transfer, 0.214, 6)
      cylinder(f, M.steel, (primary + station) / 2, 0, 0, 0.299, 0.73, 'x')
      return f
    })
    const advance = base.chain(g, 'A')
    return (angle) => {
      advance((angle * teeth.crank) / 16)
      for (const f of idlers) f.rotation.x = (((-angle * PI) / 180) * teeth.crank) / teeth.idler
    }
  },
}
export function ancillary(g) {
  const drive = base.chain(g, 'D')
  const wheels = aux.slice(0, 2).map(([z, y, n]) => {
    const hub = group(g, station, y, z)
    base.gear(hub, radius(n) - 0.038, n, 0.214, 5)
    cylinder(hub, M.bright, 0.31, 0, 0, 0.241, 0.75, 'x')
    return hub
  })
  return (r) => {
    drive((((-r * 180) / PI) * aux[2][2]) / 16)
    wheels.forEach((f, i) => {
      f.rotation.x = (r * aux[2][2]) / aux[i][2]
    })
  }
}
