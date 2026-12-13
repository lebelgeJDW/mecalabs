import * as T from 'three'
import { material } from './surfaces.js'

// A small procedural prismatic lens. Displace the reflector image under each rib.
export function optics(kind) {
  const lens = material(0xffffff, 0.16, 0.22, { envMapIntensity: 0.35 })
  lens.userData.lens = kind
  if (typeof document === 'undefined') return lens
  const canvas = document.createElement('canvas'),
    w = (canvas.width = 512),
    h = (canvas.height = 256)
  const ctx = canvas.getContext('2d')
  const image = ctx.createImageData(w, h)
  const pulse = (x, r) => Math.exp(-((x / r) ** 2))
  for (let i = 0; i < w * h; i++) {
    const u = (i % w) / w,
      v = Math.floor(i / w) / h
    const prism = Math.sin(u * 2 * Math.PI * (kind === 'indicator' ? 16 : 39))
    const x = (u - 0.51) * 1.6 + 0.044 * prism
    const y = (v - 0.5) * 1.28 + 0.014 * Math.sin(v * 50)
    const r = Math.hypot(x, y)
    const reflection =
      0.57 +
      0.09 * Math.cos(8 * r) +
      0.27 * pulse(y - 0.31 + 0.3 * x * x, 0.14) +
      0.13 * pulse(x + 0.53, 0.13) +
      0.14 * pulse(y + 0.32, 0.1) -
      0.25 * pulse(y + 0.13, 0.09) * pulse(x, 0.49) +
      0.11 * prism +
      0.11 * Math.sin(v * 414) +
      0.21 * pulse(v - 0.54, 0.016) +
      0.14 * pulse(v - 0.73, 0.014) -
      0.25 * pulse(r, 0.08)
    const border = 0.7 + 0.3 * Math.min(1, 23 * Math.min(u, 1 - u, v, 1 - v))
    let color = [225, 236, 249],
      f = reflection
    if (kind === 'indicator') {
      color = [251, 248 - 111 * pulse(r, 0.415), 242 - 228 * pulse(r, 0.43)]
      f = 0.68 + 0.25 * pulse(r, 0.38) + 0.12 * prism + 0.09 * Math.sin(v * 202)
    } else if (kind === 'fog') {
      color = [255, 196, 57]
      f = 0.16 + reflection
    } else if (kind === 'tail') {
      color = v < 0.66 ? [207, 10, 20] : [116, 122, 127]
      f =
        0.64 +
        0.18 * Math.cos(17 * u) +
        0.11 * prism +
        0.22 * pulse(v - 0.48, 0.16) +
        0.16 * Math.sin(v * 143)
    }
    for (let c = 0; c < 3; c++) image.data[4 * i + c] = color[c] * border * f + 31 * pulse(v - 0.14, 0.035)
    image.data[4 * i + 3] = 255
  }
  ctx.putImageData(image, 0, 0)
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  lens.map = map
  return lens
}
