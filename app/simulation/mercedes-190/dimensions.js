import { Path, Vector2 } from 'three'
import { M, PI, TAU, group, cylinder, disc, ring, bolt } from '../core/metal.js'
import { beltTrack } from '../core/hardware.js'
import { endPlate } from '../core/casting.js'
import { createMoving } from '../core/moving.js'
import { mm, cycle, bore, stroke, compression } from './catalog.js'

export const deckY = 220 * mm
const crown = deckY - cycle.length - cycle.radius
const ceiling = deckY + stroke / (compression - 1)
const width = (bore / 2 - 0.003) / 1.18
const station = 5.72
function camGears(g, side, gear) {
  disc(g, M.plate, 5.44, 0, 0, 0.339, 0.408, 'x')
  gear(group(g, station), 0.97, 32, 0.218, 6)
}
function chainPath(z, y) {
  const track = beltTrack(
    [
      [0, 0, 0.498],
      [z, y, 0.996],
      [-z, y, 0.996],
    ],
    [0, 1, 2],
  )
  // The crank turns clockwise seen from its free end.
  const path = new Path(track.map(([z, y]) => new Vector2(z, y)))
  path.closePath()
  return { path, station, links: 2 * Math.round((path.getLength() * 8) / (TAU * 0.498)) }
}

export const dimensions = {
  inclination: (15 * PI) / 180,
  camGears,
  chainPath,
  seatY: ceiling + 0.03,
  valveTilt: 0.335,
  pinRadius: (22 * mm) / 2,
  pinBore: 0.172,
  eyeRadius: 0.361,
  pinHalfWidth: 1.142,
  boss: [0.293, 0.331, 0.27, 0.378],
  flangeX: -5.59,
  shaft: [5.84, 1.67],
  camLength: 10.91,
  gearOffset: station - 6.7,
  headOffset: deckY - 5.237,
  plugOffset: ceiling - 5.29,
  pistonScale: [width, crown / 0.7, width],
  injector: [0, 6.17, -2.57],
  injectorTilt: -0.31,
  flyX: -6,
  flyScale: 1,
  pulleyX: 6.7,
  gasRadius: bore / 2 - 0.009,
  crown,
  ceiling,
  portY: [5.83, 5.92],
  portRadius: 0.278,
  pipeRadius: 0.334,
  cutParts: ['sump', 'intake', 'starter'],
}
// Four long weighted webs, alternating in mirrored pairs. The opposite cheeks
// join the bearing journals to the crankpins without a counterweight.
export function crank(g) {
  const { centerX, pitch, radius, phaseOffset, count } = cycle
  for (let n = 1; n <= count; n++) {
    const pin = group(g, centerX(n))
    pin.rotation.x = (phaseOffset(n) * PI) / 180
    cylinder(pin, M.polished, 0, radius, 0, 0.35, 1.41, 'x')
    for (const s of [-1, 1]) {
      const x = s * 0.627
      const weighted = s === (n % 2 ? 1 : -1)
      const outline = [
        [-0.408, radius + 0.16],
        [-0.245, radius + 0.345],
        [0.245, radius + 0.345],
        [0.408, radius + 0.16],
        [0.52, 0.05],
      ]
      if (weighted) {
        outline.push(
          [1.13, -0.795],
          [0.798, -1.167],
          [0.383, -1.39],
          [-0.383, -1.39],
          [-0.798, -1.167],
          [-1.13, -0.795],
        )
        const weight = endPlate(
          pin,
          M.plate,
          [
            [0.58, -0.35],
            [1.09, -0.796],
            [0.776, -1.145],
            [0.36, -1.367],
            [-0.36, -1.367],
            [-0.776, -1.145],
            [-1.09, -0.796],
            [-0.58, -0.35],
          ],
          x,
          0.438,
          [],
          0.042,
        )
        weight.name = 'counterweight'
        for (const z of [-0.614, 0.614]) disc(pin, M.deep, x + s * 0.271, -0.87, z, 0.093, 0.017, 'x')
      } else outline.push([0.33, -0.357], [0, -0.48], [-0.33, -0.357])
      outline.push([-0.52, 0.05])
      endPlate(pin, M.steel, outline, x, 0.366, [], 0.05)
      ring(pin, M.bright, s * 0.394, radius, 0, 0.395, 0.335, 0.06, 'x')
      disc(pin, M.bright, s * 0.873, radius, 0, 0.26, 0.048, 'x')
      disc(pin, M.deep, s * 0.904, radius, 0, 0.098, 0.021, 'x')
    }
  }
  for (let i = 0; i <= count; i++) {
    const x = (i - 2) * pitch
    cylinder(g, M.polished, x, 0, 0, 0.425, 1.171, 'x')
    ring(g, M.bronze, x, 0, 0, 0.456, 0.416, 0.519, 'x')
    ring(g, M.deep, x, 0, 0, 0.466, 0.448, 0.064, 'x')
  }
  disc(g, M.steel, dimensions.flangeX, 0, 0, 0.8, 0.41, 'x')
  for (let i = 0; i < 8; i++) {
    const land = group(g, -5.779)
    land.rotation.x = (TAU * (i + 0.5)) / 8
    bolt(land, 0, 0.67, 0, 0.085, 'x')
  }
  disc(g, M.steel, dimensions.shaft[0], 0, 0, 0.332, dimensions.shaft[1], 'x')
}
export const moving = { ...createMoving(cycle, dimensions), crank }
