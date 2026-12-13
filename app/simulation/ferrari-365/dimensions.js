import { Path, Shape } from 'three'
import { M, PI, cylinder, disc, extrusion, group, ring, bolt, bake } from '../core/metal.js'
import { beltTrack } from '../core/hardware.js'
import { createMoving } from '../core/moving.js'
import { top, cycle, mm, centerX, bankAngle, journalX, sign, bore, world } from './catalog.js'

const station = 9.245
const gearRadius = 0.465
const driveX = station - 0.416
const driveRadius = 0.794
const driveY = 2 * driveRadius
const seatZ = 0.599
const camDistance = 1.955
const valveTilt = 0.315
const seatY = top + 0.147
const camY = seatY + Math.cos(valveTilt) * camDistance
const camZ = seatZ + Math.sin(valveTilt) * camDistance
export const sprockets = [
  [1, 1],
  [1, -1],
  [7, 1],
  [7, -1],
].map(([n, side]) => {
  const [, y, z] = world(n, 0, camY, side * camZ)
  return [z, y, gearRadius * 2]
})
function chainPath() {
  const route = beltTrack([[0, driveY, gearRadius], ...sprockets], [0, 1, 2, 3, 4])
  const path = new Path()
  route.forEach(([z, y], i) => (i ? path.lineTo(z, y) : path.moveTo(z, y)))
  path.closePath()
  path.arcLengthDivisions = 1200
  return { path, station, links: 2 * Math.round((path.getLength() * 4) / (PI * gearRadius)) }
}
export const dimensions = {
  bankAngle,
  radialExplosion: true,
  armSpread: 0.19,
  rodWidthScale: 0.76,
  seatY,
  valveTilt,
  camDistance,
  headOffset: top - 5.24,
  pinRadius: 0.26,
  pinBore: 0.14,
  eyeRadius: 0.365,
  pinHalfWidth: 1.143,
  boss: [0.282, 0.316, 0.271, 0.339],
  flangeX: -8.98,
  shaft: [9.42, 2.25],
  chainPath,
  pistonScale: [1.007, (30.8 * mm) / 0.7, 1.007],
  flyX: -9.46,
  flyScale: 1.054,
  pulleyX: 10.45,
  gearOffset: driveX - 10.45,
  crankGear: [driveRadius, 28, 0.22, 6],
  gasRadius: bore / 2 - 0.012,
  ceiling: top,
  crown: 30.8 * mm,
  portRadius: 0.277,
  pipeRadius: 0.438,
  cutParts: ['sump'],
}
const base = createMoving(
  { ...cycle, count: 6, centerX: journalX, phaseOffset: (n) => cycle.phaseOffset(n) + 30 },
  dimensions,
)
function cam(g, first, kind) {
  const nose = new Shape()
  const height = -0.285 - cycle.maxLift[kind < 0 ? 0 : 1]
  nose.moveTo(-0.285, 0)
  nose.bezierCurveTo(-0.285, 0.38, 0.285, 0.38, 0.285, 0)
  nose.bezierCurveTo(0.285, -0.13, 0.16, height, 0, height)
  nose.bezierCurveTo(-0.16, height, -0.285, -0.13, -0.285, 0)
  cylinder(g, M.steel, 0.34, 0, 0, 0.192, 17.92, 'x')
  for (let n = first; n < first + 6; n++) {
    const x = centerX(n)
    const lobe = group(g, x)
    const peak = cycle.phaseOffset(n) + (kind < 0 ? 90 : 630)
    lobe.rotation.x = kind * sign(n) * valveTilt - (peak * PI) / 360
    const surface = extrusion(lobe, M.bright, nose, 0.384, 0, 0, 0, 0.014)
    surface.rotation.y = PI / 2
    surface.position.set(-0.192, 0, 0)
    for (const k of [-1, 1]) {
      disc(g, M.rim, x + 0.85 * k, 0, 0, 0.222, 0.242, 'x')
      ring(g, M.bronze, x + 1.057 * k, 0, 0, 0.241, 0.193, 0.105, 'x')
    }
  }
  base.gear(group(g, station), 2 * gearRadius - 0.023, 32, 0.24, 7)
  disc(g, M.rim, station + 0.12, 0, 0, 0.416, 0.142, 'x')
  bolt(g, station + 0.21, 0, 0, 0.182, 'x', M.steel)
}
// Two meshing gears reverse the drive. The 16-tooth sprocket then drives four 32-tooth wheels.
function chain(g) {
  const transfer = group(g, driveX, driveY)
  base.gear(transfer, driveRadius, 28, 0.22, 6)
  base.gear(group(transfer, station - driveX), gearRadius - 0.027, 16, 0.22, 5)
  cylinder(transfer, M.bright, 0.206, 0, 0, 0.156, 0.726, 'x')
  bake(transfer)
  const links = base.chain(g)
  return (angle) => {
    transfer.rotation.x = (angle / 180 + 1 / 28) * PI
    links(-angle)
  }
}
function bucket(g, diameter) {
  const valve = group(g)
  const width = (diameter * mm) / (2 * 0.449)
  valve.scale.set(width, 1, width)
  base.valve(valve)
  ring(g, M.steel, 0, 1.447, 0, 0.382, 0.344, 0.376)
}
export const moving = {
  ...base,
  camZ,
  seatZ,
  chain,
  inlet: (g) => bucket(g, 42),
  outlet: (g) => bucket(g, 37.4),
  spring(g) {
    base.spring(g)
    const inner = group(g)
    inner.scale.set(0.58, 1, 0.58)
    base.spring(inner)
  },
  cams: [1, 7].flatMap((first) =>
    [-1, 1].map((kind) => ({
      id: (kind < 0 ? 'camL' : 'camR') + (first === 1 ? '' : 'B'),
      bank: bankAngle(first),
      y: camY,
      z: kind * sign(first) * camZ,
      ratio: -0.5,
      build: (g) => cam(g, first, kind),
    })),
  ),
}
