import { finish } from './finish.js'
import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { studio, V } from './metal.js'
import { buildEngine } from './engine.js'

export function viewport(host, model) {
  const layout = model.cameraProfile
  const renderer = new T.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  })
  const el = renderer.domElement
  el.setAttribute(
    'aria-label',
    'Moteur 3D. Faites glisser pour tourner, utilisez la molette pour zoomer et cliquez sur une pièce pour la sélectionner.',
  )
  el.tabIndex = 0
  host.prepend(el)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.85
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(26, 1, 0.05, 320)
  const studioTarget = studio(renderer)
  scene.environment = studioTarget.texture
  scene.environmentIntensity = 0.53
  const light = new T.DirectionalLight(0xfff7ee, 1.81)
  light.position.set(-6, 12, 8)
  light.castShadow = true
  light.shadow.mapSize.set(1536, 1536)
  Object.assign(light.shadow.camera, { left: -17, right: 17, bottom: -14, top: 17, near: 0.1, far: 34 })
  light.shadow.normalBias = 0.021
  light.shadow.bias = -0.00015
  light.shadow.radius = 2.2
  const edge = new T.DirectionalLight(0xb7d3ff, 1.97)
  edge.position.set(7, 8, -9)
  scene.add(light, edge, new T.HemisphereLight(0xfffbf4, 0xb4c4e3, 0.23))
  const engine = buildEngine(scene, model),
    post = finish(renderer, camera)
  const controls = new OrbitControls(camera, el)
  controls.enableDamping = false

  controls.minDistance = 0.7
  controls.maxDistance = 270
  controls.zoomSpeed = 0.8
  controls.rotateSpeed = 0.65
  controls.screenSpacePanning = true
  const defaultDir = V(0.58, 0.307, 1).normalize()
  let face = 'intake'
  let bank = 1,
    upperView = false,
    transmission = false
  const dct = model.catalog.id === 'lamborghini'
  function direction() {
    if (solo === 'upper' && layout.directions.upper) return V(...layout.directions.upper).normalize()
    if (
      (layout.timingSide === -1 || layout.directions.chains[0] < 0) &&
      ['chain', 'upper', 'guides', 'timingCover', 'ancillary', 'intermediate'].includes(solo)
    )
      return V(-1, 0.13, 0.22).normalize()
    if (solo && engine.drivetrain.parts[solo]) {
      if (['clutch', 'pressure', 'release', 'evenClutch', 'converter', 'packs', 'output'].includes(solo))
        return V(-1, 0.41, 0.58).normalize()
      return (dct ? V(-1, 0.47, 0.42) : V(-0.59, 0.48, 1)).normalize()
    }
    if (solo === 'fly') return V(-1, 0.34, 0.52).normalize()
    if (solo === 'pipe' || solo === 'pipeB') return V(-1, 0.43, 0.51).normalize()
    if (
      solo &&
      ['belt', 'acBelt', 'chain', 'upper', 'vanos', 'timingCover', 'guides', 'phaser'].includes(solo)
    )
      return V(1, 0.123, 0.285).normalize()
    if (solo)
      return [
        'intake',
        'throttle',
        'dipstick',
        'rail',
        'alternator',
        'ac',
        'oilFilter',
        'cover',
        'coil',
        'airDuct',
        'belt',
        'harness',
        'coolant',
        'starter',
        'vent',
      ].includes(solo.replace(/\d/g, ''))
        ? V(0.48, 0.65, -1).normalize()
        : V(0.63, 0.39, 1).normalize()
    if (transmission) {
      if (mode === 'exploded') return V(-0.54, 0.463, 1).normalize()
      if (mode === 'cut') return (dct ? V(-0.84, 0.49, 1) : V(-0.34, 0.265, 1)).normalize()
      return V(dct ? -0.92 : -0.53, 0.47, face === 'out' ? 1 : -1).normalize()
    }
    if (mode === 'exploded')
      return layout.directions.exploded ? V(...layout.directions.exploded).normalize() : defaultDir
    if (viewKey() === 'cut' && bank < 0) return V(...layout.directions.cutB).normalize()
    return V(...layout.directions[viewKey()]).normalize()
  }
  let width = 0,
    height = 0,
    mode = 'cut',
    solo = null,
    dirty = true,
    split = 0
  let lastRender = -1,
    slow = 0,
    scaled = false,
    needsShadow = true
  const invalidate = () => (dirty = true)
  const nativeScale = Math.min(window.devicePixelRatio, 2)
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.needsUpdate = true
  controls.addEventListener('change', invalidate)
  const ray = new T.Raycaster()
  function pick(x, y) {
    const r = el.getBoundingClientRect()
    ray.setFromCamera({ x: ((x - r.left) * 2) / r.width - 1, y: 1 - ((y - r.top) * 2) / r.height }, camera)
    const hits = []
    engine.root.traverseVisible((o) => {
      if (o.isMesh) ray.intersectObject(o, false, hits)
    })
    if (!hits.length) return null
    let o = hits[0].object
    while (o && !o.userData.key) o = o.parent
    return o?.userData.key
  }
  const desired = () => (mode === 'exploded' && !solo ? 1 : 0)
  const viewKey = () => {
    if (mode === 'full') return face
    if (mode === 'cut' && face === 'chains') return upperView ? 'upper' : 'chains'
    return mode
  }
  // The added length is measured on the mounted parts, including the offset differential.
  const extent = new T.Box3()
  for (const p of Object.values(engine.drivetrain.parts)) extent.expandByObject(p, true)
  const transmissionHull = []
  for (const x of [extent.min.x, extent.max.x])
    for (const y of [extent.min.y, extent.max.y])
      for (const z of [extent.min.z, extent.max.z]) transmissionHull.push(V(x, y, z))
  const center = () => {
    if (!transmission) return V(...layout.centers[viewKey()])
    return V((extent.min.x + model.dimensions.pulleyX) * 0.5 - split * 5.9, 2, 0)
  }
  // Preserve the user's zoom while leaving room for the corners in oblique views.
  const hull = []
  function hullBox(x1, x2, y1, y2, z1, z2) {
    for (const x of [x1, x2])
      for (const y of [y1, y2])
        for (const z of [z1, z2]) {
          hull.push(V(x, y, z))
        }
  }
  for (const box of layout.hull) hullBox(...box)
  const right = V(),
    up = V(),
    out = V(),
    move = V()
  // A camera rotation needs only projections onto its three axes.
  // Cache the sample points so turning the engine creates no arrays in the render loop.
  const fullSamples = [...layout.full, ...layout.tail].map((point) => V(...point))
  const cutSamples = layout.tail.map((point) => V(...point))
  const relative = V()
  const half = Math.tan(T.MathUtils.degToRad(camera.fov / 2))
  function clearance(points, focus, vertical, horizontal) {
    let result = 0
    for (const point of points) {
      relative.copy(point).sub(focus)
      const height = Math.abs(relative.dot(up)) / vertical
      const width = Math.abs(relative.dot(right)) / horizontal / camera.aspect
      result = Math.max(result, relative.dot(out) + Math.max(height, width) / half)
    }
    return result
  }
  let priorFactor = 1
  function fitAngle(dir) {
    if (solo || split > 0.0001) return 1
    out.copy(dir).normalize()
    right.crossVectors(camera.up, out).normalize()
    up.crossVectors(out, right).normalize()
    const focus = center()
    if (transmission) {
      const samples = mode === 'cut' ? cutSamples : fullSamples
      return (
        Math.max(
          clearance(transmissionHull, focus, 0.9, 0.925),
          clearance(hull, focus, 0.912, 0.924),
          clearance(samples, focus, 0.92, 0.92),
        ) / distance(0)
      )
    }
    const shell = clearance(hull, focus, 0.938, 0.936)
    const extras =
      mode === 'exploded' ? 0 : clearance(mode === 'cut' ? cutSamples : fullSamples, focus, 0.928, 0.921)
    return Math.max(1, Math.max(shell, extras) / distance(0))
  }
  function distance(f) {
    const [cutH, fullH, cutW, fullW, explodeW] = layout.fit
    if (transmission) {
      const length = model.dimensions.pulleyX - extent.min.x
      return Math.max(19 + 19 * f, (length + 6 + 24 * f) / camera.aspect) / (2 * half)
    }
    return Math.max(
      ((mode === 'cut' ? cutH : fullH) + 16.15 * f) / (2 * half),
      ((mode === 'cut' ? cutW : fullW) + explodeW * f) / (camera.aspect * 2 * half),
    )
  }
  function frame(reset = false) {
    const dir = reset ? direction() : camera.position.clone().sub(controls.target).normalize()
    priorFactor = fitAngle(dir)
    if (solo) {
      const o = engine.bodies.get(solo).base
      const bounds = new T.Box3().setFromObject(o, true),
        size = bounds.getSize(V())
      controls.target.copy(bounds.getCenter(V()))
      camera.position
        .copy(controls.target)
        .addScaledVector(
          dir,
          Math.max(size.y, size.z * 0.71, size.x / camera.aspect, size.z / camera.aspect, size.x * 0.46) *
            3.35,
        )
    } else {
      controls.target.copy(center())
      controls.target.y += split * 1.35
      camera.position.copy(controls.target).addScaledVector(dir, distance(split) * priorFactor)
    }
    controls.update()
    if (reset) {
      const d = camera.position.distanceTo(controls.target)
      camera.position.copy(controls.target).addScaledVector(dir, d)
      controls.update()
    }
    dirty = true
  }
  function resize() {
    const w = host.clientWidth,
      h = host.clientHeight
    if (!w || !h || (w === width && h === height)) return
    const init = !width
    width = w
    height = h
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setSize(w, h)
    frame(init)
  }
  const observer = new ResizeObserver(resize)
  observer.observe(host)
  resize()
  function zoom(factor) {
    const u = camera.position.clone().sub(controls.target)
    camera.position.copy(controls.target).addScaledVector(u, factor)
    controls.update()
    dirty = true
  }
  let moving = false,
    followCenter = null
  let previousAngle = null
  function show(s) {
    const change = solo !== s.isolated || transmission !== !!s.transmission,
      next = s.mode !== mode
    const newBank = layout.directions.cutB && s.cyl > model.catalog.count / 2 ? -1 : 1
    // On the RS 2, the belt and the cam-to-cam chain are on opposite ends.
    const upper =
      s.mode === 'cut' && s.face === 'chains' && s.selected === 'upper' && !!layout.directions.upper
    const turned =
      face !== s.face ||
      upper !== upperView ||
      (newBank !== bank && s.mode === 'cut' && s.face !== 'chains' && !s.isolated)
    upperView = upper
    transmission = !!s.transmission
    bank = newBank
    face = s.face || 'intake'
    mode = s.mode
    solo = s.isolated
    if (change) followCenter = null
    engine.show(s)
    engine.run(s.angle)
    needsShadow = true
    if (change) {
      split = desired()
      engine.explode(split)
      frame(true)
    } else if (next && desired() !== split) {
      moving = true
      frame(true)
    } else if (next || turned) frame(true)
    dirty = true
  }
  function render(dt, angle, run = false) {
    if (moving) {
      split = T.MathUtils.damp(split, desired(), 7, dt)
      if (Math.abs(split - desired()) < 0.005 || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        split = desired()
        moving = false
      }
      engine.explode(split)
      frame(false)
    }
    controls.update()
    if (!dirty && !run && !scaled) return false
    // Keep the full-detail still image, reduce pixel cost during sustained slow motion.
    const now = performance.now(),
      elapsed = now - lastRender
    if (lastRender >= 0 && elapsed < 2500 && (run || moving || controls.state !== -1)) {
      slow = Math.min(6, Math.max(0, slow + (elapsed > 47 ? 1 : -1)))
    }
    const fast = !!(run || moving || controls.state !== -1)
    if (!fast) slow = 0
    if (fast && slow >= 2 && !scaled) {
      renderer.setPixelRatio(Math.min(1, nativeScale * 0.74))
      scaled = true
    }
    if (!fast && scaled) {
      renderer.setPixelRatio(nativeScale)
      scaled = false
    }
    lastRender = now
    if (needsShadow || moving || (angle !== previousAngle && mode !== 'full') || solo || split !== 0) {
      renderer.shadowMap.needsUpdate = true
      needsShadow = false
    }
    engine.run(angle)
    if (solo && (!followCenter || angle !== previousAngle)) {
      const ctr = new T.Box3().setFromObject(engine.bodies.get(solo).base, true).getCenter(V())
      if (followCenter) {
        const delta = ctr.clone().sub(followCenter)
        camera.position.add(delta)
        controls.target.add(delta)
      }
      followCenter = ctr
    }
    previousAngle = angle
    if (!moving && !solo && split === 0) {
      move.copy(camera.position).sub(controls.target)
      const factor = fitAngle(move)
      if (Math.abs(factor - priorFactor) > 0.0001) {
        camera.position.copy(controls.target).addScaledVector(move, factor / priorFactor)
        priorFactor = factor
      }
    }
    if (post) post(scene, scaled)
    else renderer.render(scene, camera)
    dirty = false
    return true
  }
  function project(v) {
    const p = v.clone().project(camera)
    return { x: ((1 + p.x) * width) / 2, y: ((1 - p.y) * height) / 2, z: p.z }
  }
  function dispose() {
    observer.disconnect()
    controls.removeEventListener('change', invalidate)
    controls.dispose()
    engine.highlight(null)
    engine.show({ mode: 'full', isolated: null, removed: new Set() })
    const resources = new Set()
    scene.traverse((o) => {
      if (o.isInstancedMesh) resources.add(o)
      if (o.geometry) resources.add(o.geometry)
      if (o.material) {
        resources.add(o.material)
        for (const value of Object.values(o.material)) if (value?.isTexture) resources.add(value)
      }
    })
    for (const r of resources) r.dispose()
    post?.dispose()
    light.shadow.dispose()
    studioTarget.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
    el.remove()
  }
  function visibleFace() {
    if (mode === 'full' && !solo) {
      const z = (camera.position.z - controls.target.z) / camera.position.distanceTo(controls.target)
      if (Math.abs(z) < 0.19) face = camera.position.x < controls.target.x ? 'fly' : 'drive'
      else if (Math.abs(z) > 0.2) face = z > 0 ? 'out' : 'intake'
    }
    return face
  }
  return {
    engine,
    el,
    camera,
    controls,
    render,
    frame,
    zoom,
    invalidate,
    pick,
    show,
    project,
    dispose,
    visibleFace,
  }
}
