import * as T from 'three'
import { M, PI, TAU, mesh, group, cylinder, bolt, bake, lathe } from './metal.js'
import { nickel } from './hardware.js'
// Local coordinates of the two wheels along a common shaft.
export function turboGeometry(y, z, hotX, coldX) {
  // Vary the cross-section through one turn of each scroll.
  function volute(g, m, x, start, sign) {
    const pos = [],
      uv = [],
      index = [],
      steps = 76,
      N = 24
    for (let i = 0; i <= steps; i++) {
      const u = i / steps,
        t = start + sign * u * TAU
      for (let j = 0; j < N; j++) {
        const a = (j * TAU) / N,
          r = 1.169 - 0.534 * u + (0.506 - 0.303 * u) * Math.cos(a)
        pos.push(x + (0.611 - 0.294 * u) * Math.sin(a), y + Math.cos(t) * r, z + Math.sin(t) * r)
        uv.push(u, j / N)
        if (!i) continue
        const k = i * N + j,
          l = i * N + ((j + 1) % N)
        if (sign === -1) index.push(k - N, l - N, k, k, l - N, l)
        else index.push(k - N, k, l - N, k, l, l - N)
      }
    }
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
    geo.setIndex(index)
    geo.computeVertexNormals()
    mesh(g, geo, m)
  }

  function rotor(g) {
    g.position.y += y
    g.position.z += z
    const axle = group(g)
    axle.name = 'turbo-shaft'
    cylinder(axle, M.polished, 0, 0, 0, 0.122, 3.966, 'x')
    for (const s of [-1, 1]) {
      const hub = group(axle, s > 0 ? hotX : coldX)
      if (s < 0) hub.rotation.y = PI
      const m = s > 0 ? nickel : M.bright
      lathe(
        hub,
        m,
        0,
        0,
        0,
        [
          [0, -0.353],
          [0.628, -0.353],
          [0.62, -0.28],
          [0.423, -0.239],
          [0.269, -0.129],
          [0.171, 0.184],
          [0.146, 0.529],
          [0, 0.529],
        ],
        'x',
      )
      const n = s > 0 ? 11 : 12
      for (let i = 0; i < n; i++) {
        const b = group(hub)
        b.rotation.x = (TAU * i) / n
        const pos = [],
          idx = []
        for (let j = 0; j <= 12; j++) {
          const u = j / 12,
            t = s * (u * 0.734 - 0.16),
            r = 0.616 - 0.117 * u
          const x = -0.287 + u * (s < 0 && i % 2 ? 0.473 : 0.706)
          for (const h of [0.147, r]) {
            const a = t - 0.36 * h
            pos.push(x, h * Math.cos(a), h * Math.sin(a))
          }
          const k = 2 * j
          if (j) idx.push(k - 2, k - 1, k, k, k - 1, k + 1, k - 2, k, k - 1, k, k + 1, k - 1)
        }
        const geo = new T.BufferGeometry()
        geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
        geo.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2))
        // Separate front and back vertices keep the two blade normals independent.
        geo.setIndex(idx)
        const blade = geo.toNonIndexed()
        blade.computeVertexNormals()
        mesh(b, blade, m)
      }
      bolt(hub, 0.525, 0, 0, 0.148, 'x', M.steel)
    }
    bake(axle)
    return (angle) => {
      axle.rotation.x = angle * 5
    }
  }

  return { volute, rotor }
}
