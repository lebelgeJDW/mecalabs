import { Path, Vector2 } from 'three'
import { M, PI, TAU, group, disc, ring, cylinder, bolt, bake } from '../core/metal.js'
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
const rows = [5.66, 6.04]
const transferX = 6.46
const sprocketRadius = 0.578
const teeth = 16
export const relayHeight = 6.06
const hub = relayHeight / Math.SQRT2
function chainPath() {
  const points = beltTrack(
    [
      [0, 0, sprocketRadius],
      [hub, hub, 2 * sprocketRadius],
      [-hub, hub, 2 * sprocketRadius],
    ],
    [0, 1, 2],
  )
  const path = new Path(points.map(([z, y]) => new Vector2(z, y)))
  path.closePath()
  path.arcLengthDivisions = 1200
  const pitch = 2 * sprocketRadius * Math.sin(PI / teeth)
  return { path, station: 0, links: 2 * Math.round(path.getLength() / (2 * pitch)) }
}
export const dimensions = {
  chainPath,
  bankAngle,
  radialExplosion: true,
  mirrorIgnition: true,
  rodWidthScale: 0.695,
  armSpread: 0.095,
  seatY: top + 0.057,
  valveTilt: 0.233,
  headOffset: top - 5.24,
  pinRadius: 11 * mm,
  pinBore: 0.17,
  eyeRadius: 0.409,
  pinHalfWidth: 1.142,
  boss: [0.312, 0.342, 0.305, 0.36],
  graphite: true,
  flangeX: -5.68,
  camLength: 10.72,
  shaft: [5.84, 2.77],
  pistonScale: [1, crown / 0.7, 1],
  injector: [0, top + 0.91, -1.84],
  injectorTilt: -0.75,
  flyX: -6.25,
  flyScale: 1,
  pulleyX: 7.43,
  gasRadius: bore / 2 - 0.012,
  crown,
  ceiling: top,
  portRadius: 0.285,
  pipeRadius: 0.404,
  cutParts: ['sump', 'intermediate'],
  timingHidden: ['sump'],
}
const base = createMoving(
  { ...cycle, count: bankSize, centerX: journalX, phaseOffset: (n) => cycle.phaseOffset(n) + 45 },
  dimensions,
)
const spur = Math.hypot(base.camY - relayHeight, base.camZ) / 2
function adjuster(g, side, gear) {
  cylinder(g, M.steel, 5.91, 0, 0, 0.199, 1.27, 'x')
  const wheel = group(g, transferX)
  wheel.rotation.x = 2 * Math.atan2(side * base.camZ, base.camY - relayHeight) + PI / 28
  gear(wheel, spur - 0.012, 28, 0.254, 7)
  disc(g, M.plate, 6.69, 0, 0, 0.808, 0.222, 'x')
  ring(g, M.bright, 6.808, 0, 0, 0.762, 0.646, 0.057, 'x')
  disc(g, M.rim, 6.834, 0, 0, 0.322, 0.125, 'x')
  for (let i = 0; i < 5; i++) {
    const a = (TAU * i) / 5
    bolt(g, 6.816, 0.536 * Math.cos(a), 0.536 * Math.sin(a), 0.09, 'x')
  }
}
// The two overhead shafts on each bank mesh with the same intermediate gear.
// Reverse both their modeled rotation and their lobe phasing.
const cams = []
for (const first of [1, 5]) {
  const s = sign(first)
  const bank = createMoving(
    {
      ...cycle,
      rotation: -cycle.rotation,
      count: bankSize,
      centerX: (n) => centerX(n + first - 1),
      phaseOffset: (n) => cycle.phaseOffset(n + first - 1),
    },
    { ...dimensions, intakeSide: -s, camGears: adjuster },
  )
  for (const side of [-s, s])
    cams.push({
      id: (side === -s ? 'camL' : 'camR') + (s < 0 ? 'B' : ''),
      bank: bankAngle(first),
      side,
      ratio: -0.5,
      build: (g) => bank.cam(g, side),
    })
}

export function intermediate(g) {
  const gears = [1, -1].map((s) => {
    const wheel = group(g, 0, hub, s * hub)
    for (const x of rows) base.gear(group(wheel, x), 2 * sprocketRadius - 0.038, teeth * 2, 0.211, 6)
    cylinder(wheel, M.deep, 6.06, 0, 0, 0.294, 1.18, 'x')
    const pinion = group(wheel, transferX)
    pinion.rotation.x = (s * PI) / 4
    base.gear(pinion, spur - 0.012, 28, 0.254, 7)
    bake(wheel)
    return wheel
  })
  return (r) => {
    for (const gear of gears) gear.rotation.x = r / 2
  }
}
function valve(g, diameter) {
  const body = group(g)
  const scale = (diameter * mm) / 0.898
  body.scale.set(scale, 1, scale)
  base.valve(body)
  ring(g, M.steel, 0, 1.551, 0, 0.314, 0.267, 0.226)
  disc(g, M.polished, 0, 1.661, 0, 0.314, 0.018)
}
export const moving = {
  ...base,
  cams,
  inlet: (g) => valve(g, 40),
  outlet: (g) => valve(g, 34),
  chain(g) {
    const drives = rows.map((x) => base.chain(group(g, x)))
    return (angle) => drives.forEach((update) => update(angle))
  },
  pulley(g) {
    base.pulley(g)
    for (const x of rows)
      base.gear(group(g, x - dimensions.pulleyX), sprocketRadius - 0.038, teeth, 0.211, 6)
  },
}
