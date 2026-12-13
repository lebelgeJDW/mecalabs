import { M, TAU, group, disc, lathe, box, cylinder, bolt } from '../core/metal.js'
import { createMoving } from '../core/moving.js'
import { cycle, mm, bore, stroke, compression } from './catalog.js'
import { timingDrive, station, gearRadius } from './timing.js'

export const headOffset = 1.1
const crown = 30.2 * mm
const chamberHeight = stroke / (compression - 1)

function camGears(g, side, gear) {
  disc(g, M.deep, 5.73, 0, 0, 0.32, 0.74, 'x')
  if (side > 0) gear(group(g, station), 2 * gearRadius - 0.055, 38, 0.78, 6)
  else disc(g, M.steel, station, 0, 0, 0.33, 0.79, 'x')
}
export const dimensions = {
  camGears,
  seatY: 6.62,
  valveTilt: 0.33,
  camDistance: 3.75,
  springBase: 1.75,
  springLength: 1.29,
  pinRadius: 10.5 * mm,
  pinBore: 0.17,
  eyeRadius: 0.409,
  pinHalfWidth: 1.139,
  boss: [0.316, 0.371, 0.305, 0.389],
  graphite: true,
  flangeX: -5.926,
  camLength: 11.42,
  shaft: [6.39, 1.94],
  dualMass: true,
  secondaryPulley: false,
  gearOffset: station - 7.22,
  crankGear: [gearRadius - 0.035, 19, 0.78, 6],
  headOffset,
  plugOffset: headOffset + 0.146,
  pistonScale: [(bore / 2 - 0.002) / 1.18, crown / 0.7, (bore / 2 - 0.002) / 1.18],
  injector: [0, 7.16, -2.39],
  flyX: -6.47,
  flyScale: 1.157,
  pulleyX: 7.22,
  gasRadius: bore / 2 - 0.006,
  crown,
  ceiling: cycle.radius + cycle.length + crown + chamberHeight,
  portY: [6.78, 6.91],
  portRadius: 0.218,
  pipeRadius: 0.52,
  inclination: (8 * TAU) / 360,
  cutExtras: ['oilFilter', 'phaser', 'guides', 'water', 'rotor', 'compressor'],
  cutWithExhaust: ['rotor', 'compressor'],
}
function valve(g, diameter, stem, length) {
  const r = (diameter * mm) / 2,
    t = (stem * mm) / 2,
    h = length * mm - 0.08
  lathe(g, M.bright, 0, 0, 0, [
    [0, -0.08],
    [r - 0.066, -0.08],
    [r, -0.025],
    [r, 0.021],
    [r - 0.056, 0.079],
    [0.209, 0.119],
    [0.131, 0.186],
    [t, 0.325],
    [t, h],
    [0, h],
  ])
  disc(g, M.steel, 0, -0.08, 0, r * 0.78, 0.014)
  disc(g, M.deep, 0, 3.04, 0, 0.258, 0.088)
  // Simplified rocker and roller integrated with each valve.
  box(g, M.steel, 0, 3.162, 0, 0.247, 0.131, 0.73, 0.041)
  cylinder(g, M.polished, 0, 3.292, 0, 0.173, 0.287, 'x')
  for (const s of [-1, 1]) {
    box(g, M.rim, 0.165 * s, 3.23, 0, 0.06, 0.231, 0.61, 0.025)
    bolt(g, s * 0.197, 3.292, 0, 0.077, 'x', M.steel)
  }
}
const base = createMoving(cycle, dimensions)
export const timing = timingDrive(base.camY, base.camZ)
export const moving = {
  ...base,
  timingBelt: timing.timingBelt,
  inlet: (g) => valve(g, 32.3, 5.48, 110),
  outlet: (g) => valve(g, 29, 5.97, 108.8),
}
export const { camY, camZ } = moving
