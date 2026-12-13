import * as T from 'three'
import { M, TAU, group, disc, ring, cylinder, box, bolt } from '../core/metal.js'
import { beltTrack } from '../core/hardware.js'
import { createMoving } from '../core/moving.js'
import { cycle, mm, bore, compression } from './catalog.js'

export const deckY = cycle.radius + cycle.length + 30 * mm
const ceiling = deckY + (2 * cycle.radius) / (compression - 1)
export const camStation = -9.5,
  oilStation = -9.92,
  pumpY = -3.04
function camGears(g, side, gear) {
  disc(g, M.steel, -8.98, 0, 0, 0.39, 0.7, 'x')
  gear(group(g, camStation), 0.86, 32, 0.21, 6)
  disc(g, M.deep, -9.76, 0, 0, 0.71, 0.32, 'x')
  ring(g, M.rim, -9.94, 0, 0, 0.66, 0.42, 0.09, 'x')
  disc(g, M.steel, -10, 0, 0, 0.29, 0.26, 'x')
  for (let i = 0; i < 5; i++) {
    const a = group(g, -9.99)
    a.rotation.x = (TAU * i) / 5
    bolt(a, 0, 0.525, 0, 0.086, 'x')
  }
}
function rearDrive(g, gear) {
  cylinder(g, M.steel, -9.72, 0, 0, 0.31, 1.66, 'x')
  gear(group(g, camStation), 0.43, 16, 0.21, 4)
  gear(group(g, oilStation), 0.37, 16, 0.21, 4)
}
function chainPath(z, y, oil) {
  const wheels = oil
    ? [
        [0, 0, 0.39],
        [0, pumpY, 0.585],
      ]
    : [
        [0, 0, 0.445],
        [z, y, 0.89],
        [-z, y, 0.89],
      ]
  const points = beltTrack(
    wheels,
    wheels.map((_, i) => i),
  )
  const path = new T.Path(points.map(([x, y]) => new T.Vector2(x, y)))
  path.closePath()
  return { path, links: oil ? 58 : 154, station: oil ? oilStation : camStation }
}
const pistonWidth = (bore / 2 - 0.002) / 1.18
export const dimensions = {
  camGears,
  chainPath,
  rearDrive,
  seatY: ceiling + 0.05,
  pinRadius: 11.5 * mm,
  pinBore: 0.21,
  eyeRadius: 0.474,
  pinHalfWidth: 1.245,
  boss: [0.348, 0.377, 0.303, 0.425],
  graphite: true,
  flangeX: -10.49,
  camLength: 18.3,
  shaft: [9.36, 1.75],
  headOffset: deckY - 5.237,
  plugOffset: ceiling - 5.31,
  pistonScale: [pistonWidth, (30 * mm) / 0.7, pistonWidth],
  injector: [0.357, ceiling + 0.042, 0.025],
  injectorTilt: 0.22,
  flyX: -10.97,
  flyScale: 1,
  pulleyX: 10,
  gasRadius: bore / 2 - 0.025,
  crown: 30 * mm,
  ceiling,
  portY: [7.715, 7.805],
  portRadius: 0.295,
  pipeRadius: 0.46,
  cutParts: ['sump', 'rotor', 'rotorB', 'compressor', 'compressorB', 'guides', 'oilPump', 'valvetronic'],
  exhaustRotors: ['rotor', 'rotorB'],
  cutWithExhaust: ['compressor', 'compressorB'],
}

export const moving = createMoving(cycle, dimensions)
const scaledValve = (diameter) => (g) => {
  const v = group(g)
  const k = (diameter * mm) / (0.449 * 2)
  v.scale.set(k, 1, k)
  moving.valve(v)
}
moving.inlet = scaledValve(30.1)
moving.outlet = scaledValve(28.5)
moving.flywheel = (g) => {
  ring(g, M.rim, 0, 0, 0, 4.36, 3.98, 0.31, 'x')
  ring(g, M.iron, 0, 0, 0, 4.05, 3.42, 0.13, 'x')
  ring(g, M.steel, 0.12, 0, 0, 1.9, 0.26, 0.26, 'x')
  ring(g, M.deep, 0.24, 0, 0, 1.06, 0.31, 0.16, 'x')
  for (let i = 0; i < 8; i++) {
    const a = group(g)
    a.rotation.x = (i * TAU) / 8
    box(a, M.plate, 0.04, 2.64, 0, 0.161, 1.97, 1.21, 0.06)
    bolt(a, -0.045, 0.72, 0, 0.135, 'x')
    ring(a, M.rim, -0.097, 3.78, 0, 0.195, 0.11, 0.105, 'x')
  }
  for (let i = 0; i < 124; i++) {
    const a = group(g)
    a.rotation.x = (i * TAU) / 124
    box(a, M.steel, 0, 4.39, 0, 0.3, 0.155, 0.118, 0.012)
  }
}
