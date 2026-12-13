import { BoxGeometry, DynamicDrawUsage, InstancedMesh, Matrix4 } from 'three'
import { M, PI, TAU, group, disc, cylinder, ring, bolt, bake } from '../core/metal.js'
import { belt, beltTrack } from '../core/hardware.js'
import { createMoving } from '../core/moving.js'
import { cycle, centerX, bankAngle, sign, journalX, bore, stroke, compression, mm } from './catalog.js'

const crown = 26 * mm
export const top = cycle.length + cycle.radius + crown + stroke / (compression - 1)
export const portZ = top + 0.78
export const station = (s) => (s === 1 ? 9.61 : 9.02)
export const dimensions = {
  bankAngle,
  openTop: true,
  radialExplosion: true,
  rodWidthScale: 0.76,
  armSpread: 0.201,
  seatY: top + 0.058,
  valveTilt: (20.5 * PI) / 180,
  headOffset: top - 5.24,
  pinRadius: 0.26,
  pinBore: 0.145,
  eyeRadius: 0.37,
  pinHalfWidth: 1.142,
  boss: [0.283, 0.32, 0.271, 0.341],
  flangeX: -8.81,
  camLength: 17.44,
  shaft: [9.44, 2.4],
  dualMass: false,
  secondaryPulley: false,
  pistonScale: [1, crown / 0.7, 1],
  injector: [0, portZ - 0.31, -2.36],
  injectorTilt: -2.41,
  flyX: -9.29,
  flyScale: 1,
  pulleyX: 10.47,
  gasRadius: bore / 2 - 0.012,
  crown,
  ceiling: top,
  portRadius: 0.23,
  pipeRadius: 0.374,
  cutParts: [],
  timingHidden: ['pulley'],
}
// One throw per pair. Its two rods are offset along x, while the bank rotation
// adds half a turn to the second rod's phase, aligning it with the first one.
const base = createMoving(
  { ...cycle, count: 6, centerX: journalX, phaseOffset: (n) => cycle.phaseOffset(n) + 90 },
  dimensions,
)
const { camZ, camY } = base
const teeth = 116
const driveTeeth = 16
const width = 0.412
const order = ['crank', 'roller', 'first', 'second']
function route(r) {
  const wheels = {
    crank: [0, 0, r],
    roller: [1.693, 4.25, -0.587],
    first: [camZ, camY, 2 * r],
    second: [-camZ, camY, 2 * r],
  }
  const track = beltTrack(wheels, order)
  const lengths = [0]
  for (const [i, [z, y]] of track.entries()) {
    const [u, v] = track[(i + 1) % track.length]
    lengths.push(lengths[i] + Math.hypot(u - z, v - y))
  }
  return { r, wheels, track, lengths, total: lengths.at(-1) }
}
// Close the estimated path at an integer tooth count. The two belts share
// dimensions and wrap in bank-local coordinates, so the tensioners alternate.
function pitchRadius() {
  let low = 0.42,
    high = 0.591
  for (let i = 0; i < 38; i++) {
    const r = (low + high) / 2
    if (route(r).total > (teeth * TAU * r) / driveTeeth) low = r
    else high = r
  }
  return (low + high) / 2
}
export const timing = route(pitchRadius())
const cams = []
for (const first of [1, 7]) {
  const s = sign(first),
    x = station(s)
  const camBank = createMoving(
    {
      ...cycle,
      count: 6,
      centerX: (n) => centerX(n + first - 1),
      phaseOffset: (n) => cycle.phaseOffset(n + first - 1),
    },
    {
      ...dimensions,
      intakeSide: -s,
      camGears(g, side, gear) {
        disc(g, M.deep, (8.62 + x) / 2, 0, 0, 0.267, x - 8.51, 'x')
        gear(group(g, x), 2 * timing.r - 0.103, driveTeeth * 2, width, 6)
        ring(g, M.rim, x + 0.225, 0, 0, 2 * timing.r - 0.026, 2 * timing.r - 0.188, 0.042, 'x')
        disc(g, M.steel, x + 0.268, 0, 0, 0.375, 0.084, 'x')
        bolt(g, x + 0.315, 0, 0, 0.203, 'x')
      },
    },
  )
  for (const side of [-s, s])
    cams.push({
      id: (side === -s ? 'camL' : 'camR') + (s < 0 ? 'B' : ''),
      bank: bankAngle(first),
      side,
      build: (g) => camBank.cam(g, side),
    })
}

function timingBelt(g, second = false) {
  const plane = group(g)
  const s = second ? -1 : 1,
    x = station(s)
  plane.rotation.x = (s * PI) / 2
  const { r, wheels, track, lengths, total } = timing
  belt(plane, wheels, order, x, width, 0.047)
  const [z, y, radius] = wheels.roller
  const tensioner = group(plane, x, y, z)
  disc(tensioner, M.steel, 0, 0, 0, -radius - 0.051, width + 0.076, 'x')
  ring(tensioner, M.deep, 0.255, 0, 0, -radius - 0.107, 0.198, 0.058, 'x')
  bolt(tensioner, 0.291, 0, 0, 0.157, 'x')
  cylinder(tensioner, M.bright, 0.289, 0.31, 0, 0.058, 0.022, 'x', 12)
  bake(tensioner)
  // Keep the 1:2 reduction visible in cutaway without requiring the accessory pulley.
  const driver = group(plane, x)
  base.gear(driver, r - 0.081, driveTeeth, width, 5)
  bake(driver)
  const ribs = new InstancedMesh(new BoxGeometry(width * 0.97, 0.082, 0.096), M.rubber, teeth)
  ribs.castShadow = ribs.receiveShadow = true
  ribs.instanceMatrix.setUsage(DynamicDrawUsage)
  plane.add(ribs)
  const matrix = new Matrix4()
  return (angle) => {
    const shift = ((((angle * driveTeeth) / 360) % 1) + 1) % 1
    driver.rotation.x = (-angle * PI) / 180
    tensioner.rotation.x = (driver.rotation.x * r) / radius
    let j = 0
    for (let i = 0; i < teeth; i++) {
      const d = ((i + shift) * total) / teeth
      while (lengths[j + 1] < d) j++
      const [a, b] = track[j],
        [u, v] = track[(j + 1) % track.length]
      const len = lengths[j + 1] - lengths[j]
      const k = (d - lengths[j]) / len
      const nz = (v - b) / len,
        ny = -(u - a) / len
      matrix.makeRotationX(Math.atan2(nz, ny))
      matrix.setPosition(x, b + k * (v - b) - 0.077 * ny, a + k * (u - a) - 0.077 * nz)
      ribs.setMatrixAt(i, matrix)
    }
    ribs.instanceMatrix.needsUpdate = true
  }
}
export const moving = { ...base, cams, chain: timingBelt }
