import { Path, Shape } from 'three'
import { M, PI, cylinder, disc, extrusion, group, ring, bolt } from '../core/metal.js'
import { beltTrack } from '../core/hardware.js'
import { createMoving } from '../core/moving.js'
import { top, cycle, mm, centerX, bankAngle, journalX, sign, bore } from './catalog.js'

const station = 9.245
const gearRadius = 0.482
const camHeight = top + 1.89
const camZ = camHeight * 0.5
const camY = camHeight * Math.cos(PI / 6)
// One triangular loop through the two heads. A pair of adjacent links makes a unit.
function chainPath() {
  const route = beltTrack(
    [
      [0, 0, gearRadius],
      [camZ, camY, gearRadius * 2],
      [-camZ, camY, gearRadius * 2],
    ],
    [0, 1, 2],
  )
  const path = new Path()
  route.forEach(([z, y], i) => (i ? path.lineTo(z, y) : path.moveTo(z, y)))
  path.closePath()
  path.arcLengthDivisions = 1200
  return { path, station, links: 2 * Math.round((path.getLength() * 4) / (PI * gearRadius)) }
}
export const dimensions = {
  bankAngle,
  radialExplosion: true,
  mirrorIgnition: true,
  armSpread: 0.19,
  rodWidthScale: 0.76,
  seatY: top + 0.07,
  valveTilt: 0.305,
  headOffset: top - 5.24,
  pinRadius: 0.26,
  pinBore: 0.14,
  eyeRadius: 0.365,
  pinHalfWidth: 1.123,
  boss: [0.282, 0.316, 0.271, 0.339],
  flangeX: -8.98,
  shaft: [9.42, 2.25],
  chainPath,
  pistonScale: [0.994, (23 * mm) / 0.7, 0.994],
  flyX: -9.46,
  flyScale: 1.054,
  pulleyX: 10.45,
  gearOffset: station - 10.45,
  crankGear: [gearRadius - 0.027, 16, 0.22, 5],
  gasRadius: bore / 2 - 0.012,
  ceiling: top,
  crown: 23 * mm,
  portRadius: 0.248,
  pipeRadius: 0.438,
  cutParts: ['sump', 'rockers'],
}
const base = createMoving(
  { ...cycle, count: 6, centerX: journalX, phaseOffset: (n) => cycle.phaseOffset(n) + 30 },
  dimensions,
)
function cam(g, first) {
  const nose = new Shape()
  nose.moveTo(-0.253, 0)
  nose.bezierCurveTo(-0.253, -0.337, 0.253, -0.337, 0.253, 0)
  nose.bezierCurveTo(0.253, 0.24, 0.131, 0.457, 0, 0.457)
  nose.bezierCurveTo(-0.131, 0.457, -0.253, 0.24, -0.253, 0)
  cylinder(g, M.steel, 0.34, 0, 0, 0.187, 17.92, 'x')
  for (let n = first; n < first + 6; n++) {
    const x = centerX(n)
    for (const k of [-1, 1]) {
      const lobe = group(g, x + 0.246 * k)
      const peak = cycle.phaseOffset(n) + (k < 0 ? 90 : 630)
      lobe.rotation.x = (peak * PI) / 360 + k * sign(n) * 0.46
      extrusion(lobe, M.bright, nose, 0.329, 0, 0, 0, 0.014).rotation.y = PI / 2
      disc(g, M.rim, x + 0.85 * k, 0, 0, 0.222, 0.242, 'x')
      ring(g, M.bronze, x + 1.057 * k, 0, 0, 0.241, 0.188, 0.105, 'x')
    }
  }
  base.gear(group(g, station), 2 * gearRadius - 0.023, 32, 0.24, 7)
  disc(g, M.rim, station + 0.12, 0, 0, 0.49, 0.142, 'x')
  bolt(g, station + 0.21, 0, 0, 0.182, 'x', M.steel)
}
// Plugs exit on the outside of the V. The engine mirrors this bank-local template.
export const plugTilt = 0.806
export function plugFrame(g, seat) {
  const socket = group(g, 0.715, seat, 0.17)
  socket.rotation.x = plugTilt
  return socket
}
export const moving = {
  ...base,
  spark(g) {
    base.spark(group(plugFrame(g, 5.24), 0, -5.24))
  },
  cams: [1, 7].map((first) => ({
    id: first === 1 ? 'camL' : 'camLB',
    bank: bankAngle(first),
    y: camHeight,
    z: 0,
    build: (g) => cam(g, first),
  })),
}
