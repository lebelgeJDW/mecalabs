import * as T from 'three'
import { M, PI, box, cylinder, disc, bolt, extrusion } from './metal.js'

// Shared head, gasket and liner geometry. Each model supplies its own block casting.
export function createBlock({ count, centerX, pitch }, moving, dimensions, { linerSize, headSize }) {
  const { camZ } = moving
  const camY = moving.camY - dimensions.headOffset
  // Align the openings in the head and gasket with each liner.
  function deck(g, m, base, h, w, d, r, bev = 0.022) {
    const shape = new T.Shape()
    shape.moveTo(-w / 2, 0)
    // Trace bores from left to right, regardless of the numbering convention.
    for (let i = 0; i < count; i++) {
      const x = (i - (count - 1) / 2) * pitch
      shape.lineTo(x - r, 0)
      shape.absarc(x, 0, r, PI, 0, true)
    }
    shape.lineTo(w / 2, 0)
    shape.lineTo(w / 2, d - 0.28)
    shape.lineTo(w / 2 - 0.23, d)
    shape.lineTo(-w / 2 + 0.23, d)
    shape.lineTo(-w / 2, d - 0.28)
    shape.closePath()
    const o = extrusion(g, m, shape, h, 0, 0, 0, bev, 1)
    o.rotation.x = -PI / 2
    // ExtrudeGeometry starts at local z = 0. Rotation sends +Z to +Y.
    o.position.set(0, base, 0)
  }
  function liner(g) {
    const a = new T.Shape()
    a.absarc(0, 0, linerSize.outer, 0, PI, false)
    a.absarc(0, 0, linerSize.inner, PI, 0, true)
    a.closePath()
    const o = extrusion(g, M.plate, a, linerSize.height, 0, 0, 0, 0.005)
    o.rotation.x = -PI / 2
    o.position.set(0, linerSize.center - linerSize.height / 2, 0)
    for (const s of [-1, 1])
      box(
        g,
        M.polished,
        s * linerSize.edgeX,
        linerSize.edgeY,
        0.005,
        linerSize.edgeWidth,
        linerSize.height,
        0.016,
        0.006,
      )
  }
  function gasket(g) {
    deck(g, M.gasket, 5.237, 0.054, headSize.gasketWidth, headSize.gasketDepth, headSize.gasketBore, 0.005)
    for (let i = 0; i <= count; i++)
      box(g, M.copper, pitch * (i - count / 2), 5.265, 0.042, 0.442, 0.057, 0.092, 0.008)
  }
  function head(g) {
    deck(g, M.cast, 5.31, 0.815, headSize.width, 1.885, headSize.bore)
    deck(g, M.rim, 5.307, 0.09, headSize.rim, 1.9, headSize.rimBore, 0.012)
    deck(g, M.plate, 6.055, 0.18, headSize.top, 1.93, 0.772)
    for (let i = 0; i <= count; i++) {
      const x = pitch * (i - count / 2)
      box(g, M.rim, x, 5.745, 0.022, 0.552, 0.815, 0.035, 0.01)
      bolt(g, x, 5.72, 0.071, 0.156, 'z', M.steel)
      box(g, M.cast, x, 6.677, -1.086, 0.366, 1.117, 1.483, 0.098)
      cylinder(g, M.cast, x, camY, -camZ, 0.436, 0.347, 'x')
      box(g, M.steel, x, camY, -camZ, 0.47, 0.105, 1.12, 0.04)
      box(g, M.rim, x, camY + 0.169, -camZ, 0.442, 0.32, 1.045, 0.14)
      for (const s of [-1, 1]) bolt(g, x, camY + 0.329, -camZ + s * 0.406, 0.106, 'y', M.steel)
    }
    for (let n = 1; n <= count; n++) {
      const x = centerX(n)
      box(g, M.cast, x, 6.148, -0.197, 0.76, 0.283, 0.388, 0.058)
      for (const s of [-1, 1]) {
        box(g, M.plate, x + s * 0.915, 5.955, -0.141, 0.435, 0.521, 0.271, 0.068)
        cylinder(g, M.shadow, x + s * 0.958, 5.99, 0.007, 0.108, 0.021, 'z')
      }
      box(g, M.iron, x, 5.821, -1.872, 1.431, 0.805, 0.184, 0.174)
      cylinder(g, M.shadow, x, 5.79, -1.969, 0.362, 0.039, 'z')
      for (const s of [-1, 1]) bolt(g, x + s * 0.533, 5.741, -1.991, 0.118, 'z')
    }
    for (const s of [-1, 1]) {
      for (let i = 0; i < 4; i++)
        box(g, M.cast, headSize.endX * s, 5.456 + i * 0.195, -0.896, 0.105, 0.068, 1.762, 0.021)
    }
  }
  function injector(g) {
    disc(g, M.steel, 0, 0.061, 0, 0.128, 0.432)
    disc(g, M.copper, 0, 0.27, 0, 0.184, 0.088)
    cylinder(g, M.rubber, 0, 0.506, 0, 0.175, 0.391)
    box(g, M.enamel, 0, 0.589, 0.113, 0.311, 0.374, 0.383, 0.05)
    disc(g, M.red, 0, 0.729, 0, 0.181, 0.076)
    disc(g, M.rim, 0, 0.918, 0, 0.156, 0.323)
  }

  return { deck, liner, gasket, head, injector }
}
