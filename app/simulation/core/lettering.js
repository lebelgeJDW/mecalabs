import * as T from 'three'
import { mesh } from './metal.js'
export function lettering(g, text, w, h, font) {
  if (typeof document === 'undefined') return
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  ctx.font = font
  ctx.fillStyle = ctx.strokeStyle = 'white'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.lineWidth = 3
  ctx.strokeText(text, 512, 133, 994)
  ctx.fillText(text, 512, 133, 994)
  const map = new T.CanvasTexture(canvas)
  map.anisotropy = 8
  const m = new T.MeshStandardMaterial({
    map,
    alphaTest: 0.32,
    color: 0xffffff,
    metalness: 0.32,
    roughness: 0.34,
  })
  return mesh(g, new T.PlaneGeometry(w, h), m)
}
