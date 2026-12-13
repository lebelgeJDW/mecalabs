import { Path } from 'three'
import { beltTrack } from '../core/hardware.js'
import { createMoving } from '../core/moving.js'
import { PI, M, group, cylinder, disc, box, ring, bolt, bake } from '../core/metal.js'
import { mm } from './catalog.js'

export function boxerMotion(c) {
  const { top, crown, centerX, count, sign, flyX, pulleyX, radius, span, modern, pushrod, phaseOffset } = c
  const bore = c.bore * mm
  const scale = (bore - 0.01) / 2.36
  const camLength = 2 * span + 3.84
  const station = (s) => pulleyX - (s > 0 ? 0.57 : 1.04)
  const gearRadius = 0.436
  const dimensions = {
    bankAngle: (n) => (sign(n) * PI) / 2,
    radialExplosion: true,
    openTop: true,
    mirrorIgnition: c.fan,
    rodWidthScale: 0.8,
    seatY: top + 0.07,
    valveTilt: modern ? 0.235 : 0.29,
    headOffset: top - 5.24,
    pinRadius: 0.25,
    pinBore: 0.14,
    eyeRadius: 0.365,
    pinHalfWidth: 1.142 * scale,
    boss: [0.282, 0.32, 0.26, 0.34],
    graphite: modern,
    camLength,
    dualMass: false,
    secondaryPulley: false,
    pistonScale: [scale, crown / 0.7, scale],
    injector: modern ? [0, top + 0.31, -0.97] : [0, top + 0.75, -1.45],
    injectorTilt: modern ? -0.77 : -2.106,
    flyX,
    flyScale: pushrod ? 0.86 : 1,
    pulleyX,
    gasRadius: bore / 2 - 0.012,
    crown,
    ceiling: top,
    portRadius: 0.21,
    pipeRadius: 0.38,
    cutParts: ['sump'],
    chainPath(z, y, second) {
      const path = new Path()
      const gears = [
        [0, 0, gearRadius],
        ...(modern
          ? [
              [z, y, gearRadius * 2],
              [-z, y, gearRadius * 2],
            ]
          : [[0, y, gearRadius * 2]]),
      ]
      const pts = beltTrack(
        gears,
        gears.map((_, i) => i),
      )
      pts.forEach(([a, b], i) => (i ? path.lineTo(a, b) : path.moveTo(a, b)))
      path.closePath()
      path.arcLengthDivisions = 1200
      return {
        path,
        station: station(second ? -1 : 1),
        links: 2 * Math.round((path.getLength() * 4) / (PI * gearRadius)),
      }
    },
  }
  const base = createMoving(c, dimensions)
  // Each rod has its own crankpin. Rotate the local throw into the bank frame
  // before the global crank rotation, including the opposite bank's half turn.
  function crank(g) {
    const stations = Array.from({ length: count }, (_, i) => i + 1).sort((a, b) => centerX(a) - centerX(b))
    let start = flyX + 0.24
    for (const n of stations) {
      const x = centerX(n)
      const pin = group(g, x)
      pin.rotation.x = dimensions.bankAngle(n) + (phaseOffset(n) * PI) / 180
      cylinder(pin, M.polished, 0, radius, 0, 0.351, 0.92, 'x')
      for (const s of [-1, 1]) {
        const arm = group(pin, s * 0.461)
        box(arm, M.steel, 0, radius * 0.48, 0, 0.219, radius + 0.87, 0.91, 0.108)
        disc(arm, M.rim, 0, radius, 0, 0.46, 0.238, 'x')
        disc(arm, M.plate, s * 0.124, radius, 0, 0.21, 0.012, 'x')
        box(arm, M.steel, 0, -0.66, 0, 0.23, 1.08, 1.19, 0.11)
        box(arm, M.plate, 0, -1.02, 0, 0.237, 0.61, 1.65, 0.112)
        for (const z of [-0.52, 0.52]) disc(arm, M.deep, s * 0.12, -1.05, z, 0.077, 0.015, 'x')
      }
      journal(start, x - 0.52)
      start = x + 0.52
    }
    journal(start, pulleyX - 0.12)
    disc(g, M.steel, flyX + 0.39, 0, 0, 0.83, 0.31, 'x')
    for (let i = 0; i < 8; i++)
      bolt(g, flyX + 0.55, 0.62 * Math.sin((i * PI) / 4), 0.62 * Math.cos((i * PI) / 4), 0.088, 'x')
    function journal(left, right) {
      const x = (left + right) / 2
      cylinder(g, M.bright, x, 0, 0, 0.4, right - left + 0.08, 'x')
      ring(g, M.bronze, x, 0, 0, 0.437, 0.394, (right - left) * 0.63, 'x')
    }
  }
  const cams = []
  if (pushrod) {
    cams.push({
      id: 'camL',
      bank: 0,
      y: -1.71,
      z: 0,
      ratio: -0.5,
      build(g) {
        cylinder(g, M.steel, 0, 0, 0, 0.194, camLength, 'x')
        for (let n = 1; n <= count; n++) {
          const pair = group(g, centerX(n))
          for (const s of [-1, 1]) {
            const cam = group(pair, 0.234 * s)
            cam.rotation.x = (sign(n) * PI) / 2 - (PI * (phaseOffset(n) + (s < 0 ? 90 : 630))) / 360
            disc(cam, M.bright, 0, 0.117, 0, 0.321, 0.269, 'x')
          }
          ring(pair, M.bronze, 0, 0, 0, 0.26, 0.192, 0.147, 'x')
        }
      },
    })
  } else {
    for (const s of [1, -1]) {
      const skip = s === 1 ? 0 : count / 2
      const bank = createMoving(
        {
          ...c,
          count: count / 2,
          centerX: (n) => centerX(n + skip),
          phaseOffset: (n) => phaseOffset(n + skip),
        },
        {
          ...dimensions,
          intakeSide: -s,
          camGears(g, side, gear) {
            gear(group(g, station(s)), gearRadius * 2 - 0.035, 32, 0.2, 6)
            bolt(g, station(s) + 0.188, 0, 0, 0.218, 'x')
          },
        },
      )
      for (const side of modern ? [-s, s] : [0]) {
        cams.push({
          id: (side === s ? 'camR' : 'camL') + (s < 0 ? 'B' : ''),
          bank: (s * PI) / 2,
          side,
          build(g) {
            if (modern) bank.cam(g, side)
            else {
              cylinder(g, M.steel, 0, 0, 0, 0.18, camLength, 'x')
              base.gear(group(g, station(s)), gearRadius * 2 - 0.035, 32, 0.22, 7)
              for (let n = skip + 1; n <= skip + count / 2; n++) {
                const x = centerX(n)
                for (const k of [-1, 1]) {
                  const lobe = group(g, x + 0.28 * k)
                  lobe.rotation.x = ((phaseOffset(n) + (k < 0 ? 90 : 630)) * PI) / 360 + (s * k * PI) / 2
                  disc(lobe, M.bright, 0, -0.118, 0, 0.355, 0.334, 'x')
                  disc(g, M.rim, x + k * 0.81, 0, 0, 0.25, 0.18, 'x')
                  ring(g, M.bronze, x + k * 0.81, 0, 0, 0.26, 0.246, 0.094, 'x')
                }
              }
            }
          },
        })
      }
    }
  }
  function chain(g, second = false) {
    if (pushrod) {
      const a = group(g, pulleyX - 0.81)
      const b = group(g, pulleyX - 0.81, -1.71)
      base.gear(a, 0.568, 18, 0.276, 5)
      base.gear(b, 1.136, 36, 0.28, 7)
      bake(a)
      bake(b)
      return (angle) => {
        a.rotation.x = (-angle * PI) / 180
        b.rotation.x = (angle * PI) / 360 + PI / 36
      }
    }
    const bank = group(g)
    bank.rotation.x = second ? -PI / 2 : PI / 2
    return base.chain(bank, second)
  }
  function pulley(g) {
    base.pulley(g)
    if (!pushrod)
      for (const s of [-1, 1]) base.gear(group(g, station(s) - pulleyX), gearRadius - 0.025, 16, 0.216, 5)
  }
  // The single cam runs along the centre of each classic 911 head.
  // Insert the plug obliquely to clear it and the two valve stems.
  function spark(g) {
    if (!c.fan) return base.spark(g)
    const socket = group(g, 0.65, 5.24)
    socket.rotation.x = -0.35
    base.spark(group(socket, 0, -5.24))
  }
  return { dimensions, moving: { ...base, crank, cams, chain, pulley, spark } }
}
