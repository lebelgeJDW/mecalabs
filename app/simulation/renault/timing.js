import * as T from 'three'
import { M, TAU, group, disc, ring, bolt, bake, box } from '../core/metal.js'
import { belt, beltTrack, alloy } from '../core/hardware.js'
import { mm } from './catalog.js'

export const station = 6.136,
  teeth = 126,
  pitch = 9.525 * mm,
  gearRadius = (19 * pitch) / TAU
const width = 27 * mm
// Signed radii distinguish toothed wheels from smooth back-side rollers.
// Tensioner position closes the estimated route at the specified belt length.
export function timingDrive(camY, camZ) {
  const wheels = {
    crank: [0, 0, gearRadius],
    returnGuide: [1.1, 3.21, -0.74],
    exhaust: [camZ, camY, 2 * gearRadius],
    inlet: [-camZ, camY, 2 * gearRadius],
    tensioner: [-1.93874984, 6.2, -0.8],
    water: [-1.6, 3.3, (24 / 19) * gearRadius],
    lower: [-1.47, 1.45, -0.58],
  }
  const route = Object.keys(wheels)
  const track = beltTrack(wheels, route)
  const lengths = [0]
  for (const [i, [z, y]] of track.entries()) {
    const [s, h] = track[(i + 1) % track.length]
    lengths.push(lengths[i] + Math.hypot(s - z, h - y))
  }
  const circumference = lengths.at(-1)
  function timingBelt(g) {
    belt(g, wheels, route, station, width, 0.057)
    const ribs = new T.InstancedMesh(new T.BoxGeometry(width * 0.97, 0.093, 0.132), M.rubber, teeth)
    ribs.castShadow = ribs.receiveShadow = true
    ribs.instanceMatrix.setUsage(T.DynamicDrawUsage)
    g.add(ribs)
    const matrix = new T.Matrix4()
    return (angle) => {
      let j = 0
      const step = ((((angle * 19) / 360) % 1) + 1) % 1
      for (let i = 0; i < teeth; i++) {
        const d = ((i + step) * circumference) / teeth
        while (lengths[j + 1] < d) j++
        const [z, y] = track[j],
          [s, h] = track[(j + 1) % track.length]
        const len = lengths[j + 1] - lengths[j],
          t = (d - lengths[j]) / len
        const nz = (h - y) / len,
          ny = -(s - z) / len
        matrix.makeRotationX(Math.atan2(nz, ny))
        matrix.setPosition(station, y + (h - y) * t - 0.093 * ny, z + (s - z) * t - 0.093 * nz)
        ribs.setMatrixAt(i, matrix)
      }
      ribs.instanceMatrix.needsUpdate = true
    }
  }
  function wheel(base, id, build) {
    const [z, y, r] = wheels[id]
    const g = group(base, station, y, z)
    build(g, Math.abs(r))
    bake(g)
    return (angle) => {
      g.rotation.x = (angle * gearRadius) / r
    }
  }
  function cog(g, r, n) {
    disc(g, M.deep, 0, 0, 0, r - 0.15, width + 0.022, 'x')
    for (let i = 0; i < n; i++) {
      const a = group(g)
      a.rotation.x = (i * TAU) / n
      box(a, M.steel, 0, r - 0.104, 0, width + 0.02, 0.105, 0.123, 0.012)
    }
  }
  const rotors = {
    phaser(g) {
      g.position.set(station, camY, -camZ)
      const hub = group(g)
      cog(hub, 2 * gearRadius, 38)
      for (const [x, r, w, m] of [
        [0.33, 1.227, 0.26, alloy],
        [0.49, 1.056, 0.099, M.bright],
        [0.56, 0.723, 0.083, M.steel],
        [0.64, 0.49, 0.135, M.rim],
      ])
        disc(hub, m, x, 0, 0, r, w, 'x')
      for (let i = 0; i < 5; i++) {
        const a = group(hub)
        a.rotation.x = (i * TAU) / 5
        bolt(a, 0.545, 0.9, 0, 0.117, 'x', M.deep)
      }
      bolt(hub, 0.705, 0, 0, 0.196, 'x')
      bake(hub)
      return (angle) => {
        hub.rotation.x = angle / 2
      }
    },
    water(g) {
      const [z, y] = wheels.water
      disc(g, alloy, 5.49, y, z, 1.16, 0.52, 'x')
      return wheel(g, 'water', (p, r) => {
        cog(p, r, 24)
        disc(p, alloy, 0.38, 0, 0, 0.71, 0.13, 'x')
        ring(p, M.plate, 0.45, 0, 0, 0.63, 0.36, 0.065, 'x')
        bolt(p, 0.49, 0, 0, 0.19, 'x')
      })
    },
    guides(g) {
      const update = ['tensioner', 'lower', 'returnGuide'].map((id) =>
        wheel(g, id, (p, r) => {
          disc(p, M.steel, 0, 0, 0, r - 0.067, width + 0.068, 'x')
          ring(p, M.deep, 0.414, 0, 0, r - 0.124, 0.26, 0.061, 'x')
          bolt(p, 0.48, 0, 0, 0.182, 'x', M.rim)
          disc(p, M.plate, 0.45, r * 0.623, 0, 0.078, 0.026, 'x')
        }),
      )
      return (angle) => update.forEach((f) => f(angle))
    },
  }
  return { timingBelt, rotors, circumference, wheels }
}
