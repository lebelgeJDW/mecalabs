import { Group, Path, Shape, Vector2 } from 'three'
import { M, PI, group, disc, cylinder, bolt, extrusion, box, bake } from '../core/metal.js'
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
export const station = 5.84
const pulleyX = 6.72
const camY = top + 2.285
const crankTeeth = 18
const crankRadius = 0.7
const rowSpacing = 0.379
function chainPath() {
  const h = camY / Math.SQRT2
  const pts = beltTrack(
    [
      [0, 0, crankRadius],
      [h, h, 2 * crankRadius],
      [-h, h, 2 * crankRadius],
    ],
    [0, 1, 2],
  )
  const path = new Path(pts.map(([z, y]) => new Vector2(z, y)))
  path.closePath()
  path.arcLengthDivisions = 1200
  const linkPitch = 2 * crankRadius * Math.sin(PI / crankTeeth)
  return { path, station, links: 2 * Math.round(path.getLength() / (2 * linkPitch)) }
}

export const dimensions = {
  chainPath,
  bankAngle,
  radialExplosion: true,
  mirrorIgnition: true,
  rodWidthScale: 0.695,
  armSpread: 0.095,
  seatY: top + 0.057,
  valveTilt: 0.2,
  valveSpacing: 0.496,
  headOffset: top - 5.24,
  plugOffset: top,
  plugSpacing: 0.75,
  plugZ: 0.31,
  plugTilt: 0.63,
  pinRadius: 10 * mm,
  pinBore: 0.17,
  eyeRadius: 0.409,
  pinHalfWidth: 1.142,
  boss: [0.312, 0.342, 0.305, 0.36],
  graphite: true,
  flangeX: -5.68,
  camLength: 10.72,
  shaft: [5.84, 1.94],
  secondaryPulley: true,
  pistonScale: [1, crown / 0.7, 1],
  injector: [0, top + 0.91, -1.84],
  injectorTilt: -0.75,
  flyX: -6.25,
  flyScale: 1,
  pulleyX,
  gasRadius: bore / 2 - 0.012,
  crown,
  ceiling: top,
  portRadius: 0.285,
  pipeRadius: 0.404,
  cutParts: ['sump', 'screws', 'rockers'],
  timingHidden: ['sump', 'screws'],
}
const base = createMoving(
  { ...cycle, count: bankSize, centerX: journalX, phaseOffset: (n) => cycle.phaseOffset(n) + 45 },
  dimensions,
)
const valves = [
  [-dimensions.valveSpacing, 0],
  [0, 1],
  [dimensions.valveSpacing, 0],
]
const rows = [-rowSpacing / 2, rowSpacing / 2]

function cam(g, first) {
  cylinder(g, M.steel, 0.205, 0, 0, 0.175, 11.38, 'x')
  for (let n = first; n < first + bankSize; n++) {
    const x = centerX(n)
    for (const [offset, index] of valves) {
      const lobe = group(g, x + offset)
      const peak = cycle.phaseOffset(n) + (index ? 630 : 90)
      lobe.rotation.x = (peak * PI) / 360
      const nose = -0.29 - cycle.maxLift[index] * 0.5
      const profile = new Shape()
      profile.moveTo(-0.29, 0)
      profile.bezierCurveTo(-0.29, 0.387, 0.29, 0.387, 0.29, 0)
      profile.bezierCurveTo(0.29, -0.15, 0.18, nose, 0, nose)
      profile.bezierCurveTo(-0.18, nose, -0.29, -0.15, -0.29, 0)
      extrusion(lobe, M.bright, profile, 0.267, -0.1335, 0, 0.1335, 0.015).rotation.y = PI / 2
    }
    for (const i of [-1, 1]) {
      disc(g, M.polished, x + i * 0.87, 0, 0, 0.218, 0.14, 'x')
      disc(g, M.bronze, x + i * 1.14, 0, 0, 0.24, 0.125, 'x')
    }
  }
  for (const offset of rows)
    base.gear(group(g, station + offset), 2 * crankRadius - 0.038, 2 * crankTeeth, 0.21, 6)
  disc(g, M.plate, station + 0.36, 0, 0, 0.559, 0.21, 'x')
  bolt(g, station + 0.512, 0, 0, 0.271, 'x')
}
export const moving = {
  ...base,
  camY,
  camZ: 0,
  cams: [1, 5].map((first) => ({
    id: first === 1 ? 'camL' : 'camR',
    bank: bankAngle(first),
    y: camY,
    z: 0,
    build: (g) => cam(g, first),
  })),
  chain(g) {
    const drives = rows.map((offset) => base.chain(group(g, offset)))
    return (angle) => drives.forEach((update) => update((angle * crankTeeth) / 16))
  },
  pulley(g) {
    base.pulley(g)
    for (const offset of rows)
      base.gear(group(g, station - pulleyX + offset), crankRadius - 0.038, crankTeeth, 0.21, 6)
  },
  spark(g) {
    const plug = group(g, 0, -5.284)
    base.spark(plug)
    plug.scale.set(0.78, 1, 0.78)
  },
  outlet(g) {
    const valve = group(g)
    valve.scale.set(1.11, 1, 1.11)
    base.valve(valve)
  },
}

// Each roller sits midway between its pivot and the valve tip.
export function rockers(g) {
  const banks = []
  const span = base.seatZ + Math.sin(base.tilt) * 1.662
  const height = base.seatY + Math.cos(base.tilt) * 1.662 + 0.077
  const prototype = new Group()
  box(prototype, M.steel, 0, 0, span, 0.204, 0.149, 2 * span + 0.13, 0.053)
  disc(prototype, M.bright, 0, 0.085, span, 0.144, 0.295, 'x')
  disc(prototype, M.bronze, 0, 0.085, span, 0.066, 0.328, 'x')
  disc(prototype, M.deep, 0, 0, 0, 0.148, 0.302, 'x')
  disc(prototype, M.rim, 0, 0, 0, 0.091, 0.33, 'x')
  bake(prototype)
  for (let n = 1; n <= cycle.count; n++) {
    const frame = group(g, centerX(n))
    frame.rotation.x = bankAngle(n)
    banks.push(
      valves.map(([offset, index]) => {
        const side = (index ? 1 : -1) * sign(n)
        const lever = group(frame, offset, height, -side * span)
        const arm = prototype.clone()
        arm.scale.z = side
        lever.add(arm)
        return { index, side, lever }
      }),
    )
  }
  return (r) => {
    const angle = (r * 180) / (cycle.rotation * PI)
    banks.forEach((bank, i) => {
      const { lifts } = cycle.mechanism(cycle.localAngle(angle, i + 1))
      for (const { lever, side, index } of bank)
        lever.rotation.x = side * Math.asin((lifts[index] * Math.cos(base.tilt)) / (2 * span))
    })
  }
}
