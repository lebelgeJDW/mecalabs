import { Path, Vector2 } from 'three'
import { M, TAU, group, disc, ring, bolt } from '../core/metal.js'
import { beltTrack } from '../core/hardware.js'
import { createMoving } from '../core/moving.js'
import { cycle, mm, bore, stroke, compression } from './catalog.js'

const crown = 30 * mm
export const deckY = cycle.radius + cycle.length + crown
const ceiling = deckY + stroke / (compression - 1)
export const primary = -7.14,
  secondary = -7.62,
  transferY = 4.62,
  pumpY = -1.98,
  pumpZ = 1.89
export const teeth = { crank: 25, first: 40, second: 24, cams: 30, oil: 24 }
export const pitchRadius = (n) => (n * 8 * mm) / TAU
function rearDrive(g, gear) {
  disc(g, M.steel, -7.42, 0, 0, 0.37, 1.8, 'x')
  gear(group(g, primary), pitchRadius(teeth.crank), teeth.crank, 0.226)
}
function camGears(g, side, gear) {
  disc(g, M.steel, -7.14, 0, 0, 0.358, 1.14, 'x')
  gear(group(g, secondary), pitchRadius(teeth.cams), teeth.cams, 0.21, 6)
  disc(g, M.deep, -7.9, 0, 0, 0.96, 0.29, 'x')
  ring(g, M.rim, -8.07, 0, 0, 0.92, 0.72, 0.091, 'x')
  disc(g, M.steel, -8.11, 0, 0, 0.388, 0.18, 'x')
  for (let i = 0; i < 5; i++) {
    const p = group(g, -8.16)
    p.rotation.x = (i * TAU) / 5
    bolt(p, 0, 0.8, 0, 0.106, 'x', side < 0 ? M.bronze : M.steel)
  }
}
function chainPath(z, y, upper) {
  const wheels = upper
    ? [
        [0, transferY, teeth.second],
        [z, y, teeth.cams],
        [-z, y, teeth.cams],
      ]
    : [
        [0, 0, teeth.crank],
        [pumpZ, pumpY, teeth.oil],
        [0, transferY, teeth.first],
      ]
  const track = beltTrack(
    wheels.map(([z, y, n]) => [z, y, pitchRadius(n)]),
    [0, 1, 2],
  )
  const path = new Path(track.map(([z, y]) => new Vector2(z, y)))
  path.closePath()
  return { path, station: upper ? secondary : primary, links: 2 * Math.round(path.getLength() / (16 * mm)) }
}
const width = (bore / 2 - 0.003) / 1.18
export const dimensions = {
  camGears,
  chainPath,
  rearDrive,
  seatY: ceiling + 0.03,
  valveTilt: 0.377,
  pinRadius: 11.5 * mm,
  pinBore: 0.21,
  eyeRadius: 0.448,
  pinHalfWidth: 1.168,
  boss: [0.344, 0.369, 0.305, 0.412],
  graphite: true,
  flangeX: -8.27,
  camLength: 13.8,
  shaft: [7, 1.58],
  dualMass: true,
  secondaryPulley: false,
  headOffset: deckY - 5.237,
  plugOffset: ceiling - 5.275,
  pistonScale: [width, crown / 0.7, width],
  injector: [0, ceiling + 0.026, -0.57],
  injectorTilt: -1.24,
  flyX: -8.75,
  flyScale: 1.128,
  pulleyX: 7.54,
  gasRadius: bore / 2 - 0.014,
  crown,
  ceiling,
  portY: [7.32, 7.26],
  portRadius: 0.285,
  pipeRadius: 0.447,
  cutParts: ['intermediate', 'oilPump', 'rotor', 'compressor', 'sump'],
  timingHidden: ['sump'],
  exhaustRotors: ['rotor'],
  cutWithExhaust: ['compressor'],
}
const core = createMoving(cycle, dimensions)
export const moving = {
  ...core,
  chain(g, upper = false) {
    const advance = core.chain(g, upper)
    // Each chain travels a different number of pitches per crank turn.
    const links = upper ? (teeth.second * teeth.crank) / teeth.first : teeth.crank
    return (angle) => advance((angle * links) / 16)
  },
}
