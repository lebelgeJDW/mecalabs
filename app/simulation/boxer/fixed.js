import { M, PI, TAU, group, disc, box, ring, bolt, cylinder, path, bake } from '../core/metal.js'
import { alloy, lightAlloy, belt } from '../core/hardware.js'
import { createBlock } from '../core/block.js'
import { mm } from './catalog.js'

export function boxerBlock(c, moving, dimensions) {
  const { count, span, top, modern, pushrod, centerX, sign, pulleyX, stagger } = c
  const bore = (c.bore * mm) / 2
  const base = 1.94
  const width = 2 * span + 2.9
  const half = span + 1.91
  const block = createBlock(c, moving, dimensions, {
    linerSize: {
      inner: bore,
      outer: bore + 0.062,
      height: top - base,
      center: (base + top) / 2,
      edgeWidth: 0.06,
      edgeY: (base + top) / 2,
      edgeX: bore + 0.031,
    },
  })
  function banks(g, fn) {
    for (const s of [-1, 1]) {
      const f = group(g, s * stagger)
      f.rotation.x = (s * PI) / 2
      fn(f, s)
    }
  }
  function each(g, fn) {
    for (let n = 1; n <= count; n++) {
      const f = group(g, centerX(n))
      f.rotation.x = (sign(n) * PI) / 2
      fn(f, n)
    }
  }
  function barrel(g) {
    each(g, (b) => {
      ring(b, alloy, 0, (base + top) / 2, 0, bore + 0.124, bore + 0.055, top - base)
      for (const y of [base + 0.09, top - 0.09]) ring(b, lightAlloy, 0, y, 0, 1.48, bore + 0.051, 0.18)
      if (!modern)
        for (let i = 1; i <= 13; i++)
          ring(
            b,
            i % 4 === 0 ? M.cast : alloy,
            0,
            base + 0.13 + (i * (top - base - 0.26)) / 14,
            0,
            1.49,
            bore + 0.103,
            0.076,
            'y',
            0.009,
            36,
          )
      for (const d of [-1, 1])
        for (const e of [-1, 1]) {
          cylinder(
            b,
            modern ? alloy : M.steel,
            1.038 * d,
            (top + base) / 2,
            e * 1.04,
            modern ? 0.31 : 0.073,
            top - base,
            'y',
            12,
          )
          disc(b, M.plate, 1.038 * d, base + 0.18, e * 1.04, 0.17, 0.22)
        }
    })
    if (modern)
      banks(g, (b) => {
        for (const s of [-1, 1]) {
          box(b, alloy, 0, (top + base) / 2, 1.445 * s, width, top - base, 0.22, 0.09)
          box(b, alloy, (width / 2 - 0.08) * s, (top + base) / 2, 0, 0.16, top - base, 2.95, 0.07)
          for (let i = 0; i < 5; i++) {
            const x = (i - 2) * 1.57
            box(b, lightAlloy, x, (top + base) / 2, 1.58 * s, 0.12, top - base, 0.16, 0.055)
            bolt(b, x, top - 0.26, 1.63 * s, 0.09, 'z')
          }
        }
      })
  }
  function casing(g) {
    for (const s of [-1, 1]) {
      box(g, alloy, 0, 0, 0.945 * s, half * 2, 3.8, 1.96, 0.34)
      box(g, M.cast, 0, 0, 0.085 * s, half * 2 + 0.08, 4.04, 0.16, 0.061)
      for (let j = 0; j <= count; j++) {
        const x = (j / count - 0.5) * (2 * half - 0.46)
        box(g, lightAlloy, x, 0, 0.9 * s, 0.135, 3.94, 1.91, 0.058)
        bolt(g, x, 2.002, 0.35 * s, 0.135, 'y')
        for (const y of [-1.4, 1.4]) {
          disc(g, alloy, x, y, s * 1.74, 0.24, 0.45, 'z')
          bolt(g, x, y, s * 1.965, 0.127, 'z').rotation.x = (s * PI) / 2
        }
      }
      disc(g, alloy, half * s, 0, 0, 1.84, 0.224, 'x')
      ring(g, M.rim, (half + 0.13) * s, 0, 0, 1.03, 0.55, 0.15, 'x')
      for (let j = 0; j < 10; j++) {
        const lug = group(g, s * half)
        lug.rotation.x = (TAU * j) / 10
        box(lug, M.cast, 0, 1.35, 0, 0.286, 0.92, 0.132, 0.05)
        bolt(lug, s * 0.16, 1.64, 0, 0.121, 'x').rotation.z = (-s * PI) / 2
      }
    }
  }
  function sump(g) {
    box(g, M.cast, 0, -1.96, 0, 2 * half, 0.23, 3.75, 0.105)
    box(g, alloy, 0, -2.14, 0, 2 * half - 0.36, 0.34, 3.42, 0.152)
    for (let j = -4; j <= 4; j++)
      box(g, lightAlloy, 0, -2.291, j * 0.31, 2 * half - 0.48, 0.13, 0.084, 0.038)
    disc(g, M.steel, 0, -2.352, 0, 1.006, 0.125)
    bolt(g, 0, -2.44, 0, 0.226, 'y').rotation.z = PI
    for (let i = 0; i < 8; i++)
      bolt(
        g,
        0.789 * Math.sin((i * PI) / 4),
        -2.423,
        0.789 * Math.cos((i * PI) / 4),
        0.103,
        'y',
      ).rotation.z = PI
  }
  function seal(g) {
    each(g, (b) => ring(b, M.bronze, 0, top + 0.026, 0, 1.47, bore, 0.052))
  }
  function head(g) {
    each(g, (b) => {
      box(b, alloy, 0, top + 0.79, 0, 2.87, 1.47, 3.09, 0.14)
      if (!modern)
        for (let i = 0; i < 8; i++)
          box(b, lightAlloy, 0, top + 0.16 + i * 0.16, 0, 2.986, 0.056, 3.22, 0.024)
      for (const s of [-1, 1]) {
        box(b, lightAlloy, 0, top + 0.78, 1.59 * s, 1.61, 0.98, 0.18, 0.088)
        ring(b, M.steel, 0, top + 0.78, 1.68 * s, 0.421, 0.317, 0.108, 'z')
        for (const d of [-1, 1])
          bolt(b, d * 0.648, top + 0.78 + d * 0.23, s * 1.69, 0.115, 'z').rotation.x = (s * PI) / 2
      }
      cylinder(b, M.oil, 0, top + 1.97, 0, 0.348, 0.92)
    })
    banks(g, (b) => {
      for (const s of [-1, 1]) {
        box(b, alloy, 0, top + 1.69, 0.93 * s, width, 0.72, 1.43, 0.155)
        box(b, M.plate, 0, top + 2.05, 0.93 * s, width, 0.09, 1.49, 0.037)
      }
    })
  }
  function lid(g) {
    banks(g, (b) => {
      for (const s of [-1, 1]) {
        const end = group(b, 0, top + 2.23, 0.94 * s)
        box(end, modern ? M.enamel : pushrod ? M.steel : M.cast, 0, 0, 0, width, 0.41, 1.452, 0.166)
        for (let i = -2; i <= 2; i++)
          box(end, modern ? M.dark : M.rim, 0, 0.213, i * 0.171, width - 0.34, 0.101, 0.072, 0.03)
        for (let j = 0; j <= count / 2; j++) {
          const x = ((j * 2) / count - 0.5) * (width - 0.35)
          for (const d of [-1, 1]) bolt(end, x, 0.206, 0.543 * d, 0.106, 'y')
        }
      }
      if (pushrod)
        path(
          b,
          M.bright,
          [
            [-width / 2, top + 1.55, 0],
            [-width / 2 - 0.12, top + 2.5, 0],
            [0, top + 2.556, 0],
            [width / 2 + 0.12, top + 2.5, 0],
            [width / 2, top + 1.55, 0],
          ],
          0.077,
        )
    })
  }
  function coil(g) {
    if (c.fan) {
      const socket = group(g, 0.65, top)
      socket.rotation.x = -0.35
      g = group(socket, 0, -top)
    }
    disc(g, M.rubber, 0, top + 2.815, 0, 0.272, 1.17)
    disc(g, M.deep, 0, top + 2.547, 0, 0.404, 0.189)
    for (let i = 0; i < 3; i++) ring(g, M.shadow, 0, top + 2.94 + i * 0.102, 0, 0.292, 0.252, 0.062)
    if (modern) {
      box(g, M.enamel, 0, top + 3.45, 0, 0.95, 0.55, 0.685, 0.12)
      box(g, M.rubber, 0.58, top + 3.54, 0, 0.42, 0.32, 0.446, 0.054)
      bolt(g, -0.328, top + 3.733, 0, 0.092, 'y')
    }
  }
  function distributor(g) {
    const x = span + 1.23
    disc(g, alloy, x, 1.35, 2.4, 0.432, 1.12)
    disc(g, M.gasket, x, 2.12, 2.4, 0.531, 0.715)
    for (let n = 1; n <= count; n++) {
      const s = sign(n),
        z = top + 3.395 * (c.fan ? Math.cos(0.35) : 1)
      const tipX = centerX(n) + (c.fan ? 0.65 : 0)
      const tipY = c.fan ? 3.395 * Math.sin(0.35) : 0
      const u = x + 0.388 * Math.cos((n * TAU) / count),
        v = 2.4 + 0.388 * Math.sin((n * TAU) / count)
      disc(g, M.rubber, u, 2.56, v, 0.137, 0.41)
      const route = [
        [u, 2.67, v],
        [u, 3.04, v + 0.21],
        [x - 0.55, 2.02, 3.13],
      ]
      if (s < 0) route.push([span + 0.24, 1.95, 1], [span + 0.42, 1.94, -2.83])
      path(
        g,
        n % 2 ? M.rubber : M.dark,
        [
          ...route,
          [centerX(n), 1.95, 4.26 * s],
          [centerX(n), 1.87, s * (z - 0.74)],
          [tipX, tipY + 0.58, s * (z + 0.32)],
          [tipX, tipY, s * (z + 0.32)],
          [tipX, tipY, z * s],
        ],
        0.078,
        48,
      )
    }
  }
  function timingCover(g) {
    if (pushrod) {
      disc(g, M.cast, pulleyX - 0.756, -1.37, 0, 1.54, 0.51, 'x')
      disc(g, alloy, pulleyX - 0.756, 0, 0, 1.17, 0.52, 'x')
    } else
      for (const s of [-1, 1]) {
        const x = pulleyX - (s > 0 ? 0.66 : 1.074)
        const len = top + 2.91
        const h = modern ? 4.21 : 2.41
        box(g, alloy, x, 0, (s * len) / 2, 0.614, h, len, 0.28)
        box(g, lightAlloy, x + 0.266, 0, (s * len) / 2, 0.196, h - 0.14, len - 0.17, 0.093)
        for (let i = 0; i < 6; i++) {
          const z = 0.76 + (i * (len - 1.08)) / 5
          box(g, M.cast, x + 0.373, 0, s * z, 0.076, h - 0.52, 0.108, 0.027)
          for (const d of [-1, 1]) bolt(g, x + 0.403, d * (h / 2 - 0.264), z * s, 0.127, 'x')
        }
      }
  }
  function pushrods(g) {
    each(g, (b) => {
      for (const s of [-1, 1]) {
        const a = [s * 0.236, 0.38, 1.71],
          end = [s * 0.236, top + 1.91, 1.36]
        path(b, M.steel, [a, end], 0.081)
        path(
          b,
          M.rim,
          [
            [a[0], 1.95, 1.61],
            [a[0], top, 1.428],
          ],
          0.156,
        )
        box(b, M.plate, a[0], top + 1.897, 0.14, 0.22, 0.236, 2.74, 0.094)
      }
    })
  }
  return {
    liner: block.liner,
    injector: block.injector,
    barrel,
    casing,
    sump,
    seal,
    head,
    lid,
    coil,
    distributor,
    timingCover,
    pushrods,
  }
}

export function airCooling(c) {
  const rs = c.id === 'porsche-rs'
  const ratio = rs ? 1.3 : 1.68
  const wheels = { pulley: [0, 0, 1.2], fan: [0, 3.8, 1.2 / ratio] }
  return {
    alternator(g) {
      disc(g, M.steel, 3.52, 3.8, 0, 0.865, 2.29, 'x')
      for (let i = 0; i < 8; i++) ring(g, M.rim, 2.67 + 0.186 * i, 3.8, 0, 0.93, 0.85, 0.08, 'x')
    },
    shroud(g) {
      const paint = rs ? M.red : M.enamel
      cylinder(g, paint, 0.56, 3.8, 0, 2.07, 5.46, 'x', 56, 1.43)
      box(g, paint, 0, 2.42, 0, 6.11, 1.04, 4.06, 0.41)
      ring(g, paint, 3.87, 3.8, 0, 2.15, 1.98, 1.68, 'x')
      for (const x of [3.39, 4.74]) ring(g, M.rim, x, 3.8, 0, 2.17, 1.96, 0.102, 'x')
      for (let i = 0; i < 12; i++) {
        const p = group(g, 4.791, 3.8)
        p.rotation.x = (TAU * i) / 12
        bolt(p, 0, 2.078, 0, 0.073, 'x')
      }
    },
    belt(g) {
      belt(g, wheels, ['pulley', 'fan'], c.pulleyX, 0.188, 0.045)
    },
    rotors: {
      fan(g) {
        const f = group(g, 4.42, 3.8)
        for (let i = 0; i < 11; i++) {
          const blade = group(f)
          blade.rotation.x = (TAU * i) / 11
          const vane = box(blade, M.bright, 0, 1.32, 0, 0.632, 1.23, 0.092, 0.039)
          vane.rotation.y = 0.72
          vane.rotation.x = 0.195
        }
        disc(f, M.rim, 0.04, 0, 0, 0.924, 0.71, 'x')
        cylinder(f, M.steel, 0.87, 0, 0, 0.394, 1.21, 'x')
        const d = c.pulleyX - 4.42,
          r = wheels.fan[2]
        disc(f, M.steel, d, 0, 0, r, 0.147, 'x')
        for (const s of [-1, 1]) disc(f, M.rim, d + 0.105 * s, 0, 0, r + 0.07, 0.076, 'x')
        bolt(f, d + 0.177, 0, 0, 0.217, 'x')
        for (let i = 0; i < 6; i++)
          bolt(f, d + 0.152, 0.47 * Math.sin((i * PI) / 3), 0.47 * Math.cos((i * PI) / 3), 0.068, 'x')
        bake(f)
        return (angle) => {
          f.rotation.x = angle * ratio
        }
      },
    },
  }
}
