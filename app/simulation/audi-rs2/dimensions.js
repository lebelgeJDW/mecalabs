import * as T from 'three'
import { M, TAU, group, bolt, disc, box, bake, ring } from '../core/metal.js'
import { belt, beltTrack, alloy } from '../core/hardware.js'
import { createMoving } from '../core/moving.js'
import { mm, cycle, bore, stroke, compression } from './catalog.js'

export const deckY = 220 * mm,
  station = 7.49
const crown = deckY - cycle.length - cycle.radius
const ceiling = deckY + stroke / (compression - 1)
const width = (bore / 2 - 0.003) / 1.18
const rear = -6.93,
  camRadius = 0.691,
  pulleyRadius = 0.9
export const teeth = { crank: 26, exhaust: 52, water: 26, belt: 150, cam: 25 }
function camGears(g, side, gear) {
  gear(group(g, rear), camRadius - 0.032, teeth.cam, 0.216, 5)
  if (side > 0) {
    disc(g, M.steel, 7.087, 0, 0, 0.319, 1.25, 'x')
    gear(group(g, station), 2 * pulleyRadius - 0.077, teeth.exhaust, 0.534, 6)
    ring(g, M.bright, station + 0.293, 0, 0, 1.68, 1.53, 0.042, 'x')
    bolt(g, station + 0.385, 0, 0, 0.209, 'x')
  }
}
function chainPath(z, y) {
  const guide = beltTrack(
    [
      [z, y, camRadius],
      [-z, y, camRadius],
    ],
    [0, 1],
  )
  const path = new T.Path(guide.map(([z, y]) => new T.Vector2(z, y)))
  path.closePath()
  return {
    path,
    station: rear,
    links: 2 * Math.round((path.getLength() * teeth.cam) / (2 * TAU * camRadius)),
  }
}
export const dimensions = {
  camGears,
  chainPath,
  seatY: ceiling + 0.036,
  valveTilt: 0.35,
  pinRadius: 10 * mm,
  pinBore: 0.17,
  eyeRadius: 0.418,
  pinHalfWidth: 1.168,
  boss: [0.3, 0.346, 0.286, 0.395],
  flangeX: -7.19,
  shaft: [7.35, 2.1],
  camLength: 14.12,
  gearOffset: station - 8.37,
  crankGear: [pulleyRadius - 0.062, teeth.crank, 0.534, 6],
  headOffset: deckY - 5.237,
  plugOffset: ceiling - 5.275,
  pistonScale: [width, crown / 0.7, width],
  injector: [0, 7.49, -2.24],
  injectorTilt: -0.325,
  flyX: -7.72,
  flyScale: 1.19,
  pulleyX: 8.37,
  gasRadius: bore / 2 - 0.009,
  crown,
  ceiling,
  portY: [7.03, 7.14],
  portRadius: 0.24,
  pipeRadius: 0.46,
  cutParts: ['water', 'sump', 'rotor', 'compressor', 'oilFilter'],
  cutWithExhaust: ['compressor'],
  exhaustRotors: ['rotor'],
}
const base = createMoving(cycle, dimensions)
const wheels = {
  crank: [0, 0, pulleyRadius],
  cam: [base.camZ, base.camY, 2 * pulleyRadius],
  water: [-2.67, 4.69, pulleyRadius],
}
function timingBelt(g) {
  const route = Object.keys(wheels)
  belt(g, wheels, route, station, 0.534, 0.043)
  const points = beltTrack(wheels, route)
  const path = new T.Path(points.map(([z, y]) => new T.Vector2(z, y)))
  path.closePath()
  // Sample the closed run at equal distances. Each turn advances 26 tooth pitches.
  const table = path.getSpacedPoints(2400)
  const treads = new T.InstancedMesh(new T.BoxGeometry(0.497, 0.085, 0.097), M.rubber, teeth.belt)
  treads.instanceMatrix.setUsage(T.DynamicDrawUsage)
  g.add(treads)
  const position = new T.Vector2(),
    axis = new T.Vector2(),
    m = new T.Matrix4()
  return (angle) => {
    const progress = ((((angle / 360) * teeth.crank) % 1) + 1) % 1
    for (let i = 0; i < teeth.belt; i++) {
      const index = ((i + progress) * (table.length - 1)) / teeth.belt
      const k = Math.floor(index)
      position.lerpVectors(table[k], table[k + 1], index - k)
      axis.subVectors(table[k + 1], table[k]).normalize()
      m.makeRotationX(Math.atan2(axis.y, -axis.x))
      m.setPosition(station, position.y + 0.075 * axis.x, position.x - 0.075 * axis.y)
      treads.setMatrixAt(i, m)
    }
    treads.instanceMatrix.needsUpdate = true
  }
}
export function water(g) {
  const [z, y, r] = wheels.water
  disc(g, alloy, 6.52, y, z, 1.034, 1.28, 'x')
  disc(g, M.plate, 7.16, y, z, 0.949, 0.12, 'x')
  box(g, alloy, 6.07, y, -1.69, 1.26, 1.96, 1.88, 0.27)
  const hub = group(g, station, y, z)
  disc(hub, M.steel, 0, 0, 0, r - 0.129, 0.524, 'x')
  ring(hub, M.rim, 0.28, 0, 0, r - 0.156, 0.439, 0.044, 'x')
  bolt(hub, 0.32, 0, 0, 0.215, 'x')
  for (let i = 0; i < teeth.water; i++) {
    const t = group(hub)
    t.rotation.x = (i * TAU) / teeth.water
    box(t, M.rim, 0, r - 0.1, 0, 0.517, 0.102, 0.107, 0.008)
  }
  bake(hub)
  return (radians) => {
    hub.rotation.x = (radians * teeth.crank) / teeth.water
  }
}
export const moving = {
  ...base,
  timingBelt,
  chain(g) {
    const drive = base.chain(g, true)
    return (angle) => drive((angle * teeth.cam) / 32)
  },
}
