import { Box3, Vector3 } from 'three'
import { viewport } from '../app/simulation/core/viewport.js'
import { repeated } from '../app/simulation/core/cycle.js'

export function init(spec) {
  const view = viewport(document.querySelector('main'), spec)
  const { engine, controls, camera } = view
  const { catalog: c } = spec
  window.ids = c.order
  const canvas = document.createElement('canvas'),
    ctx = canvas.getContext('2d')
  const plates = [
    ['full', 'intake'],
    ['cut', 'intake'],
    ['exploded', 'intake'],
  ]
  const feature =
    {
      'audi-quattro': 'camL',
      'audi-rs2': 'rotor',
      'audi-rs4': 'crank',
      'audi-r8': 'crank',
      'audi-tt': 'cover',
      'audi-rs6': 'turbo',
      'mercedes-300sl': 'pumps',
      'mercedes-190': 'crank',
      'mercedes-600': 'crank',
      'mercedes-e55': 'screws',
      'mercedes-gts': 'rotor',
      'mercedes-c63': 'intake',
      'porsche-356': 'intake',
      'porsche-917': 'fan',
      'porsche-rs': 'intake',
      'porsche-930': 'rotor',
      'porsche-gt': 'crank',
      'porsche-gt3': 'intake',
      'ferrari-f40': 'rotor',
      'ferrari-tr': 'lid',
      'ferrari-250': 'intake',
      'ferrari-365': 'intake',
      'ferrari-458': 'crank',
      'ferrari-laf': 'intake',
    }[c.id] ?? 'intake'
  window.draw = (type, n) => {
    const w = (canvas.width = innerWidth),
      h = (canvas.height = innerHeight)
    const thumb = type === 'thumb',
      film = type === 'film'
    const shots = [
      [0, 'full', 'intake', null, c.name, c.series],
      [5, 'full', 'intake', feature, c.parts[feature][0], c.name],
      [9, 'cut', 'intake', null, 'Cycle à quatre temps', c.firingOrder.join('  ·  ')],
      [17, 'cut', 'chains', null, 'Distribution', c.parts.chain[0]],
      [21, 'cut', 'intake', null, 'Échappement', 'Trajet des gaz brûlés'],
      [26, 'exploded', 'intake', null, 'Vue éclatée', engine.bodies.size + ' éléments démontables'],
    ]
    const shot = film ? shots.findLast(([start]) => n >= start) : null
    const [mode, face] = film ? shot.slice(1) : thumb ? plates[0] : (plates[n] ?? plates[0])
    const solo = thumb ? (repeated.has(n) ? n + '1' : n) : (shot?.[3] ?? null)
    const angle = film ? 75 + n * 90 : 428
    view.show({
      mode,
      face,
      isolated: solo,
      removed: new Set(),
      angle,
      showExhaust: film && shot[0] === 21,
      cyl: 1,
    })
    view.frame(true)
    if (mode === 'exploded') view.render(1.5, angle)
    if (thumb) {
      const body = engine.bodies.get(solo).base
      const bbox = new Box3().setFromObject(body, true),
        center = bbox.getCenter(new Vector3())
      const dir = camera.position.clone().sub(controls.target).normalize()
      const right = new Vector3().crossVectors(camera.up, dir).normalize(),
        up = new Vector3().crossVectors(dir, right)
      let d = 0
      const v = new Vector3()
      body.traverseVisible((o) => {
        if (!o.isMesh) return
        const a = o.geometry.attributes.position
        if (o.isInstancedMesh) {
          d = Math.max(d, bbox.getSize(v).length() * 2.38)
          return
        }
        for (let i = 0; i < a.count; i++) {
          v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld).sub(center)
          d = Math.max(
            d,
            v.dot(dir) + Math.max((Math.abs(v.dot(right)) * h) / w, Math.abs(v.dot(up))) / 0.198,
          )
        }
      })
      controls.target.copy(center)
      camera.position.copy(center).addScaledVector(dir, d)
    } else if (film) {
      const t = n - shot[0]
      camera.position
        .sub(controls.target)
        .applyAxisAngle(camera.up, 0.085 * t - 0.18)
        .multiplyScalar(1.12)
        .add(controls.target)
    }
    view.invalidate()
    view.render(0, angle)
    const grad = ctx.createRadialGradient(w / 2, h * 0.45, 0, w / 2, h * 0.49, w * 0.71)
    grad.addColorStop(0, '#2b3037')
    grad.addColorStop(1, '#101216')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, w, h)
    ctx.drawImage(view.el, 0, 0, w, h)
    if (film) {
      const fade = ctx.createLinearGradient(0, 0, 0, 178)
      fade.addColorStop(0, '#080c11e8')
      fade.addColorStop(1, '#080c1100')
      ctx.fillStyle = fade
      ctx.fillRect(0, 0, w, 178)
      ctx.fillStyle = '#ff9859'
      ctx.font = '700 18px Inter'
      ctx.fillText('MécaLab     /     ' + c.code, 44, 41)
      ctx.fillStyle = 'white'
      ctx.font = '670 35px Inter'
      ctx.fillText(shot[4], 42, 89)
      ctx.fillStyle = '#d5d9de'
      ctx.font = '490 20px Inter'
      ctx.fillText(shot[5], 44, 124)
      ctx.fillStyle = '#ff8641'
      ctx.fillRect(0, h - 5, (w * n) / 30, 5)
    }
    return thumb ? canvas.toDataURL('image/webp', 0.91) : canvas.toDataURL('image/jpeg', 0.94)
  }
}
