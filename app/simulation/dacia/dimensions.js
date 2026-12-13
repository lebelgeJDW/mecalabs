import * as T from 'three'
import { M, TAU, group, disc, ring, box, cylinder, bolt } from '../core/metal.js'
import { beltTrack } from '../core/hardware.js'
import { createMoving } from '../core/moving.js'
import { cycle, mm, bore, stroke, compression } from './catalog.js'

const crown = 26 * mm
export const deckY = cycle.radius + cycle.length + crown
const ceiling = deckY + stroke / (compression - 1)
export const camStation = 6.31,
  oilStation = 5.86,
  pumpY = -2.92
const tilt = 0.24,
  camDistance = 2.88,
  seatY = ceiling + 0.033

// Both drives advance 16 rollers per crank revolution. Solve the pitch radius
// against the full wrap so that a cam always advances half a turn per revolution.
function chainDrive(links, station, centres) {
  const track = (r) =>
    beltTrack(
      centres.map(([z, y, ratio]) => [z, y, r * ratio]),
      centres.map((_, i) => i),
    )
  const length = (pts) =>
    pts.reduce((sum, [x, y], i) => sum + Math.hypot(x - pts.at(i - 1)[0], y - pts.at(i - 1)[1]), 0)
  let radius = 0.46
  for (let i = 0; i < 12; i++) radius = (16 * length(track(radius))) / (TAU * links)
  const path = new T.Path(track(radius).map(([z, y]) => new T.Vector2(z, y)))
  path.closePath()
  return { path, links, station, radius }
}
const camHeight = seatY + Math.cos(tilt) * camDistance
const camOffset = 0.547 + Math.sin(tilt) * camDistance
export const main = chainDrive(154, camStation, [
  [0, 0, 1],
  [camOffset, camHeight, 2],
  [-camOffset, camHeight, 2],
])
export const secondary = chainDrive(52, oilStation, [
  [0, 0, 1],
  [0, pumpY, 1.5],
])
function camGears(g, side, gear) {
  disc(g, M.steel, 5.91, 0, 0, 0.395, 0.746, 'x')
  gear(group(g, camStation), 2 * main.radius - 0.018, 32, 0.2, 6)
  disc(g, M.deep, 6.52, 0, 0, 0.761, 0.238, 'x')
  ring(g, M.rim, 6.679, 0, 0, 0.743, 0.479, 0.106, 'x')
  disc(g, M.steel, 6.731, 0, 0, 0.317, 0.123, 'x')
  for (let i = 0; i < 5; i++) {
    const p = group(g, 6.726)
    p.rotation.x = (TAU * (i + 0.5)) / 5
    bolt(p, 0, 0.614, 0, 0.089, 'x', side < 0 ? M.bronze : M.steel)
  }
}
const width = (bore / 2 - 0.003) / 1.18
export const dimensions = {
  camGears,
  chainPath: (z, y, oil) => (oil ? secondary : main),
  seatY,
  valveTilt: tilt,
  camDistance,
  springBase: 1.286,
  springLength: 0.972,
  pinRadius: 0.303,
  pinBore: 0.17,
  eyeRadius: 0.392,
  pinHalfWidth: 1.145,
  boss: [0.306, 0.368, 0.3, 0.377],
  graphite: true,
  flangeX: -6.127,
  camLength: 11.49,
  shaft: [6.461, 2.127],
  dualMass: false,
  secondaryPulley: false,
  timingHidden: ['sump', 'pulley'],
  headOffset: deckY - 5.237,
  plugOffset: deckY - 5.165,
  pistonScale: [width, crown / 0.7, width],
  injector: [0, deckY + 0.206, -0.295],
  injectorTilt: -0.166,
  flyX: -6.586,
  flyScale: 1.048,
  pulleyX: 7.35,
  gasRadius: bore / 2 - 0.006,
  crown,
  ceiling,
  portY: [6.986, 7.154],
  portRadius: 0.225,
  pipeRadius: 0.435,
  cutExtras: ['oilFilter', 'oilPump', 'pumps', 'guides', 'rotor', 'compressor'],
  cutWithExhaust: ['rotor', 'compressor'],
}
const base = createMoving(cycle, dimensions)
function valve(g) {
  disc(g, M.bright, 0, -0.019, 0, 0.418, 0.115, 'y', 0.039)
  cylinder(g, M.steel, 0, 0.087, 0, 0.092, 0.183, 'y', 28, 0.352)
  cylinder(g, M.polished, 0, 1.162, 0, 0.073, 2.139)
  disc(g, M.steel, 0, 2.239, 0, 0.27, 0.11)
  box(g, M.plate, 0, 2.373, 0, 0.25, 0.13, 0.839, 0.051)
  cylinder(g, M.bright, 0, 2.485, 0, 0.158, 0.29, 'x')
  for (const d of [-1, 1]) bolt(g, d * 0.149, 2.485, 0, 0.078, 'x')
}
export const moving = {
  ...base,
  valve,
  crank(g) {
    base.crank(g)
    base.gear(group(g, camStation), main.radius - 0.011, 16, 0.21, 4)
    base.gear(group(g, oilStation), secondary.radius - 0.012, 16, 0.2, 4)
  },
}
export const { camY, camZ } = moving
