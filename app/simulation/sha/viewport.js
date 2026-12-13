import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { studio, V } from '../core/metal.js'
import { parseModel } from './model.js'
import { finish } from '../core/finish.js'

const directions = { exploded: [-0.82, 0.56, 1], full: [-0.86, 0.38, 1], cut: [-0.04, 0.05, 1] }
const chains = [
  ['body', 'sleeve'],
  ['body', 'clamp'],
  ['body', 'clampNut'],
  ['body', 'idleSpring', 'idle'],
  ['body', 'slide', 'slideSpring', 'lidSeal', 'lid', 'throttle', 'throttleAdjust', 'throttleBoot'],
  ['lid', 'coverScrewA'],
  ['lid', 'coverScrewB'],
  ['body', 'choke', 'chokeSpring', 'chokePivot'],
  ['choke', 'lock', 'starter', 'starterAdjust', 'starterBoot'],
  ['body', 'filterSeal', 'screen', 'cap', 'clip'],
  ['body', 'fuelMesh', 'banjo', 'fuelSeal', 'fuelBolt'],
  ['body', 'jet', 'float', 'bowlSeal', 'bowl'],
  ['body', 'needle', 'float', 'pin'],
  ['bowl', 'bowlScrewA'],
  ['bowl', 'bowlScrewB'],
]
const seats = {
  sleeve: [-30, 0, 0],
  clamp: [-23, 15.7, -10],
  clampNut: [-23, 15.7, 10],
  idleSpring: [-10, 6, -23],
  slide: [-10, 27, 0],
  choke: [21, 12, -2],
  filterSeal: [21, 0, 0],
  fuelMesh: [-2, 9, 17],
  jet: [-2, -27, 0],
  needle: [-2, -15, 11.8],
}

export async function loadCarburetor(signal) {
  const response = await fetch('/models/sha-02045.glb', { signal })
  if (!response.ok) throw new Error('SHA 02045 · HTTP ' + response.status)
  return parseModel(await response.arrayBuffer())
}

export function viewport(host, model, onLabels, thumbnail = false) {
  const { root, pieces, bounds } = model
  root.traverse((o) => {
    if (o.isMesh && !o.geometry.boundingBox) o.geometry.computeBoundingBox()
  })
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 2400)
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: thumbnail })
  const el = renderer.domElement
  el.tabIndex = 0
  el.setAttribute(
    'aria-label',
    'Carburateur 3D. Glissez pour tourner, pincez ou utilisez la molette pour zoomer. Cliquez sur une pièce pour la sélectionner.',
  )
  host.prepend(el)
  renderer.setPixelRatio(thumbnail ? 1 : Math.min(devicePixelRatio, 2))
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.76
  const post = finish(renderer, camera)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  const env = studio(renderer)
  scene.environment = env.texture
  scene.environmentIntensity = 0.47
  const lamp = new T.DirectionalLight(0xfff6e8, 1.9)
  lamp.position.set(-215, 395, 272)
  lamp.castShadow = true
  lamp.shadow.mapSize.set(2048, 2048)
  lamp.shadow.normalBias = 0.075
  lamp.shadow.bias = -0.00006
  lamp.shadow.radius = 2
  lamp.shadow.camera.far = 1300
  const edge = new T.DirectionalLight(0xc0dbff, 1.85)
  edge.position.set(6, 7, -10)
  scene.add(root, lamp, edge, new T.HemisphereLight(0xfffbf4, 0xb4c9f8, 0.27))
  const controls = new OrbitControls(camera, el)
  controls.enableDamping = false
  controls.rotateSpeed = 0.75
  controls.zoomSpeed = 0.85
  controls.minZoom = 0.27
  controls.maxZoom = 22
  const ray = new T.Raycaster()
  const lines = new T.LineSegments(
    new T.BufferGeometry(),
    new T.LineDashedMaterial({
      color: thumbnail ? 0x4b5560 : 0xbacbdc,
      transparent: true,
      opacity: 0.43,
      dashSize: 2,
      gapSize: 2,
      depthWrite: false,
    }),
  )
  scene.add(lines)
  const highlighted = new Map()
  function glow(material, hover) {
    const id = material.uuid + (hover ? 'h' : 's')
    if (!highlighted.has(id)) {
      const tint = material.clone()
      tint.emissive.setHex(hover ? 0xc2521c : 0x9c390d)
      tint.emissiveIntensity = hover ? 0.65 : 0.47
      highlighted.set(id, tint)
    }
    return highlighted.get(id)
  }
  const center = (key) =>
    key === 'slideSpring'
      ? new T.Box3().setFromObject(pieces[key]).getCenter(V())
      : bounds[key].getCenter(V()).applyMatrix4(pieces[key].matrixWorld)
  // Target visible material instead of empty centres of rings and shells.
  const surfaces = {
    sleeve: [-29, 3, 9],
    cap: [36, 18, 23],
    bowl: [-4, -35, 7],
    float: [-13, -28, 3],
    filterSeal: [22, 15, 23],
    bowlSeal: [-2, -14, 21],
    clip: [45, 0, 0],
    throttle: [-14, 53, 0],
    starter: [12, 45, 10],
    banjo: [-2, 9, 21],
    fuelMesh: [-2, 17, 17],
    body: [-19, -12, 0],
    lidSeal: [-7, 27, 11],
    lock: [19, 32, 14],
    choke: [22, 0, 0],
    jet: [-4, -29, 0],
  }
  let width = 0,
    height = 0,
    frameId = 0,
    config,
    prior = '',
    busy = false
  function redraw() {
    frameId = 0
    if (!config || !width || !height) return
    controls.update()
    if (post) post(scene, controls.state !== -1)
    else renderer.render(scene, camera)
    const points = {}
    for (const [key, p] of Object.entries(pieces)) {
      if (!p.visible) continue
      const local =
        config.mode === 'cut'
          ? ({
              bowl: [-6, -37, 0],
              cap: [43, 4, 0],
              float: [-14, -28, 0],
              body: [10, -10, 0],
              sleeve: [-25, -10, 0],
              screen: [32, -13, 0],
              jet: [-4, -28.3, 0],
            }[key] ?? surfaces[key])
          : surfaces[key]
      const pt = (local ? V(...local).applyMatrix4(p.matrixWorld) : center(key)).project(camera)
      points[key] = { x: ((1 + pt.x) * width) / 2, y: ((1 - pt.y) * height) / 2 }
    }
    onLabels(points, width, height)
  }
  function queue() {
    if (!busy && !frameId) frameId = requestAnimationFrame(redraw)
  }
  controls.addEventListener('change', queue)
  controls.addEventListener('end', queue)
  function guideLines() {
    const points = []
    for (const chain of chains) {
      for (let i = 1; i < chain.length; i++) {
        const a = chain[i - 1],
          b = chain[i]
        if (!pieces[a].visible || !pieces[b].visible) continue
        points.push(a === 'body' ? V(...seats[b]) : center(a), center(b))
      }
    }
    lines.geometry.dispose()
    lines.geometry = new T.BufferGeometry().setFromPoints(points)
    lines.computeLineDistances()
  }
  function fit(reset = true) {
    if (!config || !width || !height) return
    busy = true
    const { mode, solo, gap } = config
    const dir = reset
      ? V(...(solo ? [-0.65, 0.7, 1] : directions[mode])).normalize()
      : camera.position.clone().sub(controls.target).normalize()
    const right = V().crossVectors(camera.up, dir).normalize()
    const up = V().crossVectors(dir, right)
    const hull = new T.Box3()
    const temp = V()
    // Project the individual mesh bounds in the camera basis. A global box
    // would leave large empty corners in the oblique exploded projection.
    for (const p of Object.values(pieces)) {
      p.traverseVisible((o) => {
        if (!o.isMesh) return
        const { min, max } = o.geometry.boundingBox
        for (let i = 0; i < 8; i++) {
          temp
            .set(i & 1 ? min.x : max.x, i & 2 ? min.y : max.y, i & 4 ? min.z : max.z)
            .applyMatrix4(o.matrixWorld)
          hull.expandByPoint(V(temp.dot(right), temp.dot(up), temp.dot(dir)))
        }
      })
    }
    if (hull.isEmpty()) {
      busy = false
      return
    }
    const size = hull.getSize(V()),
      mid = hull.getCenter(V())
    const margin = thumbnail ? 0.92 : solo ? 0.78 : width < 730 ? 0.81 : 0.93
    const h = Math.max(size.y, (size.x * height) / width) / margin
    const w = (h * width) / height
    controls.target.copy(right.multiplyScalar(mid.x)).addScaledVector(up, mid.y).addScaledVector(dir, mid.z)
    camera.position.copy(controls.target).addScaledVector(dir, 850)
    Object.assign(camera, { left: -w / 2, right: w / 2, top: h / 2, bottom: -h / 2 })
    if (reset) camera.zoom = 1
    camera.updateProjectionMatrix()
    const radius = solo ? size.length() * 0.7 : 95 + gap * 190
    Object.assign(lamp.shadow.camera, { left: -radius, right: radius, top: radius, bottom: -radius })
    lamp.shadow.camera.updateProjectionMatrix()
    controls.update()
    busy = false
    queue()
  }
  function show(next) {
    const reset =
      !config ||
      config.mode !== next.mode ||
      config.solo !== next.solo ||
      config.assembly !== next.assembly ||
      config.recenter !== next.recenter
    const { mode, solo, opening, choke, gap, visible, hover, selected } = next
    const cut = mode === 'cut' && !solo
    const movement = [mode, solo, opening, choke, gap, visible.join(',')].join(':')
    const moved = movement !== prior
    const refit = !config || config.gap !== gap
    config = next
    prior = movement
    if (moved) model.position(gap, opening, choke)
    for (const [key, p] of Object.entries(pieces)) {
      p.visible = visible.includes(key)
      p.traverse((o) => {
        if (!o.isMesh) return
        const { variant, original } = o.userData
        o.visible = variant !== (cut ? 'full' : 'cut')
        o.material =
          !solo && (hover === key || (selected === key && key !== 'body'))
            ? glow(original, hover === key)
            : original
      })
    }
    lines.visible = gap > 0.12 && !solo
    if (moved && lines.visible) guideLines()
    if (reset || refit) fit(reset)
    if (thumbnail) redraw()
    else queue()
  }
  function resize() {
    width = host.clientWidth
    height = host.clientHeight
    if (!width || !height) return
    renderer.setSize(width, height)
    fit(false)
  }
  const observer = new ResizeObserver(resize)
  observer.observe(host)
  resize()
  function zoom(scale) {
    camera.zoom = T.MathUtils.clamp(camera.zoom * scale, controls.minZoom, controls.maxZoom)
    camera.updateProjectionMatrix()
    queue()
  }
  function pick(x, y) {
    const r = el.getBoundingClientRect()
    ray.setFromCamera({ x: ((x - r.left) * 2) / r.width - 1, y: 1 - ((y - r.top) * 2) / r.height }, camera)
    const hits = []
    root.traverseVisible((o) => {
      if (o.isMesh) ray.intersectObject(o, false, hits)
    })
    return hits[0]?.object.userData.key ?? null
  }
  function dispose() {
    observer.disconnect()
    cancelAnimationFrame(frameId)
    controls.removeEventListener('change', queue)
    controls.removeEventListener('end', queue)
    controls.dispose()
    const materials = new Set(highlighted.values())
    scene.traverse((o) => {
      o.geometry?.dispose()
      if (o.material) materials.add(o.userData.original ?? o.material)
    })
    for (const m of materials) {
      m.map?.dispose()
      m.dispose()
    }
    post?.dispose()
    lamp.shadow.dispose()
    env.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
    el.remove()
  }
  return { show, zoom, pick, dispose, el }
}
