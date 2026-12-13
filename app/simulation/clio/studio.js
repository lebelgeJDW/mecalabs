import * as T from 'three'

// Continuous cyclorama, with long reflected softboxes for the flanks and a darker ceiling.
export function studio(renderer) {
  const w = 1024,
    h = w / 2,
    data = new Float32Array(w * h * 4)
  const soft = (n) => Math.exp(-((n * n) ** 3))
  for (let i = 0; i < w * h; i++) {
    const u = (i % w) / w,
      v = Math.floor(i / w) / h
    const wave = Math.cos(4 * Math.PI * (u - 0.08))
    const horizon = soft((v - 0.525 - 0.018 * wave) / 0.028) * (0.3 + 0.23 * wave)
    const wall = soft((v - 0.398) / 0.095) * (0.36 + 0.2 * wave)
    const high = soft((v - 0.735 - 0.053 * wave) / 0.082) * (0.5 - 0.28 * wave)
    const panel = (x, y, a, b) => soft((u - x) / a) * soft((v - y) / b)
    const cool =
      high +
      horizon +
      2.3 * panel(0.76, 0.625, 0.098, 0.016) +
      2 * panel(0.185, 0.57, 0.061, 0.024) +
      4 * panel(0.46, 0.51, 0.015, 0.22) +
      3 * panel(0.94, 0.48, 0.012, 0.17)
    const warm =
      wall +
      3 * panel(0.065, 0.61, 0.038, 0.12) +
      0.44 * panel(0.314, 0.623, 0.046, 0.018) +
      5 * panel(0.565, 0.55, 0.009, 0.21) +
      2 * panel(0.87, 0.41, 0.063, 0.02)
    const fill = 0.045 + 0.12 * v + 0.35 * soft((v - 0.92) / 0.128)
    data.set(
      [fill + 0.72 * cool + warm, fill + 0.85 * cool + 0.945 * warm, fill + cool + 0.87 * warm, 1],
      4 * i,
    )
  }
  const map = new T.DataTexture(data, w, h, T.RGBAFormat, T.FloatType)
  map.mapping = T.EquirectangularReflectionMapping
  map.needsUpdate = true
  const gen = new T.PMREMGenerator(renderer)
  const env = gen.fromEquirectangular(map)
  map.dispose()
  gen.dispose()
  return env
}
