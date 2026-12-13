import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { V, mesh } from '../core/metal.js'
import { studio } from './studio.js'
import { makeClio } from './model.js'

const directions = {
  front: [-1.04, 0.3, 1.24],
  rear: [1.1, 0.42, 1.33],
  cooling: [-1, 0.51, 0.5],
  charge: [-0.26, 0.83, -1],
  start: [1, 1, 0.11],
  injection: [-0.54, 1.52, 0.62],
  harness: [-0.32, 1.27, 1],
  cams: [-0.23, 0.42, -1],
  side: [0, 0.055, 1],
  nose: [-1, 0.16, 0],
  top: [0, 1, 0.001],
  cut: [-0.71, 0.27, 1],
  exploded: [-0.54, 0.56, 1],
  solo: [-0.78, 0.5, 1],
  engine: [-1, 1.45, 0.31],
  cabin: [0.3, 0.51, 1],
  under: [-0.21, -1, 0.3],
}
function ground(scene) {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 256
  const ctx = c.getContext('2d')
  ctx.filter = 'blur(18px)'
  ctx.fillStyle = '#000'
  ctx.fillRect(53, 42, 405, 173)
  ctx.filter = 'blur(5px)'
  for (const x of [122, 394]) for (const y of [51, 205]) ctx.fillRect(x - 18, y - 12, 36, 24)
  const map = new T.CanvasTexture(c)
  const mat = new T.MeshBasicMaterial({ map, transparent: true, opacity: 0.85, depthWrite: false })
  const plane = mesh(scene, new T.PlaneGeometry(4600, 2300), mat, 0, -1, 0)
  plane.rotation.x = -Math.PI / 2
  plane.castShadow = plane.receiveShadow = false
  return plane
}
export function viewport(host, onLabels, thumbnail = false) {
  const model = makeClio()
  const { root, pieces, centers } = model
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(26, 1, 7, 64000)
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: thumbnail })
  const el = renderer.domElement
  el.tabIndex = 0
  el.setAttribute(
    'aria-label',
    'Renault Clio Williams en 3D. Glissez pour tourner, pincez ou utilisez la molette pour zoomer. Sélectionnez une pièce pour lire sa fiche.',
  )
  host.prepend(el)
  renderer.setPixelRatio(thumbnail ? 1 : Math.min(devicePixelRatio, 2))
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.86
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  const env = studio(renderer)
  scene.environment = env.texture
  scene.environmentIntensity = 0.78
  const lamp = new T.DirectionalLight(0xfff5ec, 1.9)
  lamp.position.set(-2700, 4710, 2350)
  lamp.castShadow = true
  lamp.shadow.mapSize.set(2048, 2048)
  Object.assign(lamp.shadow.camera, {
    left: -3200,
    right: 3200,
    top: 3200,
    bottom: -3200,
    near: 100,
    far: 11500,
  })
  lamp.shadow.camera.updateProjectionMatrix()
  lamp.shadow.normalBias = 3
  lamp.shadow.bias = -0.00015
  lamp.shadow.radius = 2
  const rim = new T.DirectionalLight(0xdeeaff, 1.07)
  rim.position.set(1, 2, -3)
  scene.add(root, lamp, rim, new T.HemisphereLight(0xe4eeff, 0x9ea5b8, 0.52))
  const floor = ground(scene)
  const controls = new OrbitControls(camera, el)
  controls.rotateSpeed = 0.75
  controls.minDistance = 95
  controls.maxDistance = 28500
  const ray = new T.Raycaster(),
    tints = new Map()
  const ghost = new T.MeshBasicMaterial({
    color: 0x96b7e5,
    transparent: true,
    opacity: 0.058,
    side: T.FrontSide,
    depthWrite: false,
  })
  function powered(m, live, inCircuit) {
    const { wire, lens } = m.userData
    if (!inCircuit && !lens) return m
    if (!live && wire && inCircuit) {
      const key = m.uuid + 'off'
      if (!tints.has(key)) {
        const jacket = m.clone()
        jacket.color.lerp(new T.Color(0x667488), 0.87)
        tints.set(key, jacket)
      }
      return tints.get(key)
    }
    if (!live || (!wire && !lens && !inCircuit) || lens === 'indicator') return m
    const id = m.uuid + (inCircuit ? 'active' : 'on')
    if (!tints.has(id)) {
      const mat = m.clone()
      mat.emissive.setHex(
        lens
          ? { headlight: 0xffe6be, tail: 0xff0904, fog: 0xffaf26 }[lens]
          : wire
            ? m.color.getHex()
            : 0x168993,
      )
      mat.emissiveIntensity = lens ? (lens === 'tail' ? 0.96 : 2.1) : wire ? 2.45 : 0.41
      if (lens) mat.emissiveMap = m.map
      tints.set(id, mat)
    }
    return tints.get(id)
  }
  function tint(m, hover) {
    const id = m.uuid + (hover ? 'h' : 's')
    if (!tints.has(id)) {
      const mat = m.clone()
      mat.emissive.setHex(hover ? 0xbb531b : 0xad400c)
      mat.emissiveIntensity = hover ? 0.53 : 0.35
      tints.set(id, mat)
    }
    return tints.get(id)
  }
  let w = 0,
    h = 0,
    frame = 0,
    config,
    prior = '',
    busy = false
  function redraw() {
    frame = 0
    if (!config || !w || !h) return
    floor.visible = !config.solo && !config.gap && camera.position.y > 0 && !config.assembly
    renderer.render(scene, camera)
    if (!config.marks) return
    const points = {}
    for (const [key, p] of Object.entries(pieces)) {
      if (!p.visible || p.userData.ghost) continue
      const pt = centers[key].clone().applyMatrix4(p.matrixWorld).project(camera)
      if (Math.abs(pt.z) < 1) points[key] = { x: ((1 + pt.x) * w) / 2, y: ((1 - pt.y) * h) / 2 }
    }
    onLabels(points, w, h)
  }
  function queue() {
    if (!busy && !frame) frame = requestAnimationFrame(redraw)
  }
  controls.addEventListener('change', queue)
  function fit(reset) {
    if (!config || !w || !h) return
    const { solo, mode, assembly, view } = config
    const preset = solo ? 'solo' : view !== 'front' ? view : mode === 'full' ? 'front' : mode
    const closeup = mode === 'cut' && preset === 'engine'
    const dir = reset
      ? (closeup ? V(-1, 0.16, 0.28) : V(...directions[preset])).normalize()
      : camera.position.clone().sub(controls.target).normalize()
    const right = V().crossVectors(camera.up, dir).normalize(),
      up = V().crossVectors(dir, right)
    const hull = new T.Box3(),
      corners = [],
      pt = V()
    root.traverseVisible((o) => {
      if (!o.isMesh || o.material === ghost) return
      const { min, max } = o.geometry.boundingBox
      for (let i = 0; i < 8; i++) {
        pt.set(i & 1 ? min.x : max.x, i & 2 ? min.y : max.y, i & 4 ? min.z : max.z).applyMatrix4(
          o.matrixWorld,
        )
        const v = V(pt.dot(right), pt.dot(up), pt.dot(dir))
        corners.push(v)
        hull.expandByPoint(v)
      }
    })
    if (hull.isEmpty()) return
    const mid = hull.getCenter(V())
    const target = right
      .clone()
      .multiplyScalar(mid.x)
      .addScaledVector(up, mid.y)
      .addScaledVector(dir, mid.z)
    const margin = thumbnail ? 0.93 : solo ? 0.8 : 0.935
    const tan = Math.tan((camera.fov * Math.PI) / 360)
    let dist = 0
    for (const v of corners) {
      v.sub(mid)
      dist = Math.max(dist, v.z + Math.max(Math.abs(v.x) / camera.aspect, Math.abs(v.y)) / (tan * margin))
    }
    // A close perspective shifts the projection towards the nearest corner.
    // Re-centre its screen-space bounds, leaving room below the contact patch.
    const screen = new T.Box2()
    for (const v of corners)
      screen.expandByPoint(new T.Vector2(v.x, v.y).multiplyScalar(dist / (dist - v.z)))
    const delta = screen.getCenter(new T.Vector2())
    target.addScaledVector(right, delta.x).addScaledVector(up, delta.y)
    if (!assembly && !solo && mode !== 'exploded' && ['engine', 'cabin'].includes(preset)) {
      if (preset === 'engine') target.set(-1200, 556, 0)
      else target.set(-10, 710, 0)
      dist = (preset === 'engine' ? 3200 : 4300) * Math.max(1, 1.37 / camera.aspect)
    }
    if (closeup && !solo && !assembly) {
      target.set(-1237, 468, -105)
      dist = 1440 * Math.max(1, 1.31 / camera.aspect)
    }
    busy = true
    controls.target.copy(target)
    camera.position.copy(target).addScaledVector(dir, dist * 1.005)
    controls.update()
    busy = false
    queue()
  }
  function show(next) {
    const { solo, visible, hover, selected } = next
    const reset =
      !config || ['solo', 'mode', 'assembly', 'recenter', 'view'].some((k) => config[k] !== next[k])
    const refit = !config || ['gap', 'hood', 'hatch', 'doors'].some((k) => config[k] !== next[k])
    config = next
    model.position(next)
    const { power = [], context = [] } = next
    const appearance = [solo, hover, selected, visible.join(','), power.join(','), context.join(',')].join(
      ':',
    )
    if (appearance !== prior) {
      for (const [key, g] of Object.entries(pieces)) {
        const dim = context.includes(key) && !visible.includes(key)
        g.userData.ghost = dim
        g.visible = dim || visible.includes(key)
        g.traverse((o) => {
          if (!o.isMesh) return
          const m = o.userData.original
          o.castShadow = !dim && !m.transparent
          o.material = dim
            ? ghost
            : !solo && (key === hover || key === selected)
              ? tint(m, key === hover)
              : powered(m, power.includes(key), context.length > 0)
        })
      }
      prior = appearance
    }
    if (thumbnail && next.shot) {
      const { target, distance, direction } = next.shot
      controls.target.set(...target)
      camera.position.copy(controls.target).addScaledVector(V(...direction).normalize(), distance)
      controls.update()
    } else if (reset || refit) fit(reset)
    if (thumbnail) redraw()
    else queue()
  }
  function resize() {
    w = host.clientWidth
    h = host.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    fit(false)
  }
  const obs = new ResizeObserver(resize)
  obs.observe(host)
  resize()
  function zoom(scale) {
    const v = camera.position.clone().sub(controls.target).divideScalar(scale)
    camera.position.copy(controls.target).add(v)
    controls.update()
  }
  function pick(x, y) {
    const r = el.getBoundingClientRect()
    ray.setFromCamera({ x: (2 * (x - r.left)) / r.width - 1, y: 1 - (2 * (y - r.top)) / r.height }, camera)
    const hits = []
    root.traverseVisible((o) => {
      if (o.isMesh && o.material !== ghost) ray.intersectObject(o, false, hits)
    })
    return hits[0]?.object.userData.key ?? null
  }
  function dispose() {
    obs.disconnect()
    cancelAnimationFrame(frame)
    controls.removeEventListener('change', queue)
    controls.dispose()
    const materials = new Set(tints.values())
    scene.traverse((o) => {
      o.geometry?.dispose()
      if (o.material) materials.add(o.userData.original ?? o.material)
    })
    for (const m of materials) {
      m.map?.dispose()
      m.dispose()
    }
    ghost.dispose()
    lamp.shadow.dispose()
    env.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
    el.remove()
  }
  return { show, zoom, pick, dispose, el, keys: Object.keys(pieces), resize }
}
