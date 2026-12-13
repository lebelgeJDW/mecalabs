import { buildTransmission } from './gearbox.js'
import { enclosed, repeated } from './cycle.js'
import { sectionSurface, makeFlow } from './exhaust-flow.js'
import { makeSmoke } from './smoke.js'
import * as T from 'three'
import { PI, group, bake, V, mesh } from './metal.js'

// Pedagogical gas volume. Local noise follows the crank position, including when scrubbing.
function chamber(parent, x, radius) {
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { deg: { value: 0 } },
    vertexShader: `
      varying vec3 v;
      void main(){ v=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `
      varying vec3 v;
      uniform float deg;
      float hash(vec3 p){
        p=fract(p*vec3(.1031,.11369,.13787));
        p+=dot(p,p.yzx+19.19);
        return fract((p.x+p.y)*p.z);
      }
      float noise(vec3 p) {
        vec3 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        vec2 a=vec2(0.,1.);
        return mix(mix(mix(hash(i+a.xxx),hash(i+a.yxx),f.x),mix(hash(i+a.xyx),hash(i+a.yyx),f.x),f.y),
                   mix(mix(hash(i+a.xxy),hash(i+a.yxy),f.x),mix(hash(i+a.xyy),hash(i+a.yyy),f.x),f.y),f.z);
      }
      float fbm(vec3 p){
        float n=noise(p)*.54; p=p*2.15+4.;
        n+=.26*noise(p); p=p*2.05+9.;
        n+=.135*noise(p)+.065*noise(p*2.15);return n;
      }
      void main() {
        float t=deg*.026;
        float h=v.y+.5;
        vec3 q=v*vec3(3.,3.8,3.)+vec3(t*.5,-t,t*.3);
        float n=fbm(q);
        float pulse=fbm(q*1.72+3.*n+vec3(0.,t*.6,0.));
        float e=smoothstep(.0,.13,h)*(1.-smoothstep(.88,1.,h));
        vec3 col; float a;
        if(deg>=360. && deg<540.) {
          float energy=1.-smoothstep(66.,185.,deg-360.);
          float f=clamp(1.68*pulse+.55*n-.66+.135*e+.15*h-.16*abs(v.x),0.,1.);
          col=mix(vec3(.8,.055,.003),vec3(1.,.34,.008),smoothstep(.08,.51,f));
          col=mix(col,vec3(1.,.82,.21),smoothstep(.56,.86,f));
          col=mix(col,vec3(1.,.99,.84),smoothstep(.85,1.,f));
          col=mix(vec3(.64,.22,.11),col,energy);
          a=(.54+.45*f)*(.21+.79*energy)*(.68+.32*e);
        } else {
          col=deg<180.?vec3(.12,.62,1.):(deg<360.?vec3(.27,.47,.95):vec3(.65,.68,.75));
          col+=.23*pulse;
          a=(.09+.68*n*n+.29*pulse*e)*(deg>=540.?.58:1.);
        }
        if(deg>=360.&&deg<540.)col=pow(col,vec3(2.45))*2.22;else col=pow(col,vec3(2.2))*.7;
        gl_FragColor=vec4(col,a);
      }`,
  })
  const volume = mesh(parent, new T.CylinderGeometry(radius, radius, 1, 64), mat, x)
  volume.castShadow = false
  volume.receiveShadow = false
  volume.renderOrder = 2
  return volume
}

export function buildEngine(scene, spec) {
  const { catalog, moving, fixed: block, exterior, dimensions, routing } = spec
  if (dimensions.inclination) {
    // Keep gas, lights, moving parts and exhaust in the same engine frame.
    scene = group(scene)
    scene.rotation.x = dimensions.inclination
  }
  const { centerX, localAngle, phaseOffset, firingOrder, mechanism, parts, count, rotation } = catalog
  const bodies = new Map(),
    templates = new Map(),
    gas = [],
    front = [],
    root = group(scene)
  const banks = catalog.banks.map((keys, b) => {
    const route = routing.branch(b)
    return {
      keys,
      smoke: makeSmoke(scene, b, route, count / catalog.banks.length),
      flow: makeFlow(scene, b, spec, route),
    }
  })
  const flash = new T.PointLight(0xff650c, 1, 4, 1.65)
  scene.add(flash)
  function piece(id, n = 0) {
    const key = n ? id + n : id
    const base = group(root, n ? centerX(n) : 0)
    if (n && dimensions.bankAngle) base.rotation.x = dimensions.bankAngle(n)
    const pivot = group(base)
    const b = {
      id,
      n,
      key,
      base,
      pivot,
      offset:
        dimensions.radialExplosion && n
          ? V(...parts[id][2]).applyQuaternion(base.quaternion)
          : V(...parts[id][2]),
      orig: base.position.clone(),
      tip: V(...parts[id][3]),
    }
    bodies.set(key, b)
    base.userData.key = key
    return pivot
  }
  function model(p, fn, name = fn) {
    if (!templates.has(name)) {
      const sample = new T.Group()
      fn(sample)
      bake(sample)
      templates.set(name, sample)
    }
    const o = templates.get(name).clone()
    p.add(o)
    return o
  }
  function split(p, fn) {
    model(p, fn)
    const other = model(p, fn)
    other.rotation.y = PI
    front.push(other)
  }
  const cylinders = []
  for (let n = 1; n <= count; n++) {
    // The light follows the firing intervals, even with shared crankpins and uneven firing.
    const next = firingOrder[(firingOrder.indexOf(n) + 1) % count]
    const c = { interval: localAngle(phaseOffset(next), n) }
    const sideOfV = dimensions.bankAngle ? Math.sign(dimensions.bankAngle(n)) : 1
    for (const id of ['piston', 'pin', 'rings', 'rod', 'plug', 'plugB', 'injector', 'liner']) {
      if ((id === 'injector' || id === 'plugB') && !parts[id]) continue
      const p = piece(id, n)
      c[id] = p
      if (id === 'liner') {
        split(p, block.liner)
        if (dimensions.openTop ? sideOfV > 0 : sideOfV < 0) p.rotation.y = PI
      } else {
        const spark = id === 'plug' || id === 'plugB'
        const part = model(p, spark ? moving.spark : id === 'injector' ? block.injector : moving[id])
        if (spark) {
          p.position.y = dimensions.plugOffset ?? dimensions.headOffset
          if (parts.plugB) {
            p.position.x = (id === 'plug' ? -1 : 1) * (dimensions.plugSpacing ?? 0)
            p.position.z = sideOfV * (dimensions.plugZ ?? 0)
            p.rotation.x = sideOfV * (dimensions.plugTilt ?? 0)
          }
          if (dimensions.mirrorIgnition) part.scale.z = sideOfV
        }
        if (id === 'rod') part.scale.x = dimensions.rodWidthScale ?? 1
        if (id === 'rings' || id === 'piston') part.scale.set(...dimensions.pistonScale)
      }
    }
    const cap = model(piece('coil', n), exterior.coil)
    if (dimensions.mirrorIgnition) cap.scale.z = sideOfV
    front.push(cap)
    if (c.injector) {
      c.injector.position.set(...dimensions.injector)
      c.injector.position.z *= sideOfV
      c.injector.rotation.x = (dimensions.injectorTilt ?? -0.18) * sideOfV
    }
    const valveSign = dimensions.hotV ? -sideOfV : sideOfV
    c.valves = [-1, 1].flatMap((s, liftIndex) => {
      const pair = s < 0 ? parts.inletB : parts.outletB
      return (pair ? [-1, 1] : [0]).map((side) => {
        const suffix = side > 0 ? 'B' : ''
        const v = piece((s === -1 ? 'inlet' : 'outlet') + suffix, n)
        const spring = piece((s === -1 ? 'springL' : 'springR') + suffix, n)
        v.rotation.x = spring.rotation.x = moving.tilt * s * valveSign
        model(v, s < 0 ? (moving.inlet ?? moving.valve) : (moving.outlet ?? moving.valve))
        model(spring, moving.spring)
        const x = side ? side * (dimensions.valveSpacing ?? 0.496) : s * (dimensions.inlineValveOffset ?? 0)
        return { v, spring, side: s * valveSign, x, liftIndex }
      })
    })
    const chamberFrame = dimensions.bankAngle ? group(scene) : scene
    if (dimensions.bankAngle) chamberFrame.rotation.x = dimensions.bankAngle(n)
    gas.push(chamber(chamberFrame, centerX(n), dimensions.gasRadius))
    cylinders.push(c)
  }
  const cr = piece('crank')
  model(cr, moving.crank)
  const fly = piece('fly')
  fly.position.x = dimensions.flyX
  model(fly, moving.flywheel).scale.setScalar(dimensions.flyScale)
  const pulley = piece('pulley')
  pulley.position.x = dimensions.pulleyX
  model(pulley, moving.pulley)
  const cams = moving.cams
    ? moving.cams.map(({ id, bank, side, build, y = moving.camY, z = side * moving.camZ, ratio = 0.5 }) => {
        const p = piece(id)
        p.parent.rotation.x = bank
        p.position.set(0, y, z)
        p.userData.ratio = ratio
        model(p, build)
        return p
      })
    : [-1, 1].map((s) => {
        const p = piece(s < 0 ? 'camL' : 'camR')
        p.position.set(0, moving.camY, s * moving.camZ)
        model(p, (g) => moving.cam(g, s), 'cam' + s)
        return p
      })
  const timing = (moving.timingBelt ?? moving.chain)(piece('chain')),
    upperChain = parts.upper && moving.chain(piece('upper'), true)

  if (!dimensions.bankAngle) {
    // The intake and exhaust faces have distinct castings. Only the intake
    // side remains in the longitudinal section.
    for (const id of ['barrel', 'casing']) {
      const p = piece(id)
      model(p, (g) => block[id](g, -1))
      front.push(model(p, (g) => block[id](g, 1)))
    }
    for (const id of ['head', 'lid', 'seal'])
      split(piece(id), id === 'seal' ? block.gasket : id === 'lid' ? exterior.lid : block[id])
    for (const key of ['head', 'seal']) bodies.get(key).pivot.position.y = dimensions.headOffset
    front.push(model(bodies.get('casing').pivot, exterior.rearPlate))
  }
  const circuitKeys = banks.flatMap((b) => b.keys)
  const visibleInCut = new Set(
    dimensions.cutParts
      ? [...circuitKeys, ...dimensions.cutParts]
      : [
          ...circuitKeys,
          'intake',
          'sump',
          'rail',
          'throttle',
          'airDuct',
          'dipstick',
          'starter',
          ...dimensions.cutExtras,
        ],
  )
  const rotors = Object.entries(exterior.rotors ?? {}).map(([id, build]) => {
    const p = piece(id)
    const update = build(p)
    if (!visibleInCut.has(id)) front.push(p)
    return update
  })
  const drivetrain = buildTransmission(piece, catalog, dimensions, fly)
  // Model-specific accessories live in the geometry modules. Build the unregistered solids once.
  for (const id of catalog.order) {
    if (bodies.has(id) || exterior.wheels[id] || repeated.has(id)) continue
    const solid = model(piece(id), exterior[id] || block[id])
    if (!visibleInCut.has(id)) front.push(solid)
  }
  const circuit = [...circuitKeys, ...(dimensions.cutWithExhaust ?? [])].map((id) => {
    const pivot = bodies.get(id).pivot
    return { pivot, setSection: sectionSurface(pivot, id.startsWith('pipe')) }
  })
  const exhaustRotors = (dimensions.exhaustRotors ?? []).map((id) => bodies.get(id).pivot)
  const pulleys = []
  for (const [id, [, , r]] of Object.entries(exterior.wheels)) {
    if (id === 'pulley') continue
    const h = piece(id),
      fixed = group(h),
      rotor = exterior.accessory(fixed, id)
    h.add(rotor)
    bake(rotor)
    bake(fixed)
    pulleys.push({ rotor, ratio: exterior.wheels.pulley[2] / r })
    front.push(rotor, fixed)
  }
  let cut = true,
    solo = null,
    off = new Set(),
    separation = 0
  // Closed metal housings fully occlude these parts. Restore them before disassembly.
  let assembled = false
  function occlusion() {
    const closed =
      assembled &&
      !solo &&
      separation === 0 &&
      ['barrel', 'casing', 'head', 'lid', 'sump', 'seal', 'timingCover'].every((id) => !off.has(id))
    for (const b of bodies.values()) {
      if (enclosed.has(b.id)) b.pivot.visible = !closed || (b.id === 'crank' && off.has('fly'))
    }
  }

  function show(state) {
    const { mode, isolated, removed, face, showExhaust = true } = state
    drivetrain.show(state)
    highlight(null)
    assembled = mode === 'full'
    cut = mode === 'cut'
    solo = isolated
    off = removed
    occlusion()
    for (const b of bodies.values()) {
      b.base.visible = solo ? b.key === solo : !off.has(b.key)
    }
    // Some front drives run down into the sump. Uncover the sprockets only in the timing view.
    for (const id of dimensions.timingHidden ?? []) {
      const body = bodies.get(id)
      const hidden = !solo && cut && face === 'chains'
      if (enclosed.has(body.id)) {
        if (hidden) body.base.visible = false
      } else body.pivot.visible = !hidden
    }
    if (dimensions.rearDrive) fly.visible = !!solo || !cut || face !== 'chains'
    for (const o of front) o.visible = Boolean(solo) || !cut
    for (const bank of banks)
      bank.visible = !solo && (assembled || (cut && showExhaust)) && bank.keys.every((id) => !off.has(id))
    for (const rotor of exhaustRotors) rotor.visible = !cut || !!solo || showExhaust
    for (const { pivot, setSection } of circuit) {
      pivot.visible = !cut || !!solo || showExhaust
      setSection(cut && !solo)
    }
  }
  function explode(f) {
    separation = f
    occlusion()
    for (const b of bodies.values()) {
      b.base.position.copy(b.orig).addScaledVector(b.offset, f)
      if (b.n) b.base.position.x += f * centerX(b.n) * 0.25
    }
  }
  function run(angle) {
    const r = (rotation * (angle * PI)) / 180
    drivetrain.run(r)
    timing(angle)
    upperChain?.(angle)
    for (const rotate of rotors) rotate(r)
    for (const { rotor, ratio } of pulleys) rotor.rotation.x = ratio * r
    for (const { smoke, flow, visible } of banks) {
      smoke.visible = visible && separation < 0.004
      flow.root.visible = cut && smoke.visible
      flow.angle.value = angle % 720
      smoke.material.uniforms.cycle.value = angle / 720
    }
    cr.rotation.x = fly.rotation.x = pulley.rotation.x = r
    cams.forEach((c) => (c.rotation.x = r * (c.userData.ratio ?? 0.5)))
    flash.intensity = 0
    for (let i = 0; i < count; i++) {
      const c = cylinders[i],
        a = localAngle(angle, i + 1),
        k = mechanism(a)
      c.piston.position.y = c.rings.position.y = c.pin.position.y = k.pinY
      c.rod.position.set(0, k.y, k.x)
      c.rod.rotation.x = -k.rodAngle
      c.valves.forEach(({ v, spring, side, x, liftIndex }) => {
        const lift = k.lifts[liftIndex]
        v.position.set(x, moving.seatY, side * moving.seatZ)
        v.translateY(-lift)
        spring.position.set(x, moving.seatY, side * moving.seatZ)
        spring.translateY(dimensions.springBase ?? 0.75)
        spring.scale.y = ((dimensions.springLength ?? 0.783) - lift) / 0.783
      })
      const bottom = k.pinY + dimensions.crown,
        g = gas[i],
        height = dimensions.ceiling - bottom
      g.visible =
        !solo &&
        cut &&
        separation < 0.03 &&
        c.piston.parent.visible &&
        c.liner.parent.visible &&
        !off.has('head') &&
        !off.has('barrel')
      g.material.uniforms.deg.value = a
      g.scale.y = height
      g.position.y = bottom + height * 0.5
      if (g.visible && a >= 360 && a < 360 + c.interval) {
        flash.position.set(centerX(i + 1), g.position.y, 0.662)
        if (dimensions.bankAngle) flash.position.applyQuaternion(g.parent.quaternion)
        flash.intensity = 4.4 * (1 - T.MathUtils.smoothstep(a, 396, 350 + c.interval))
      }
    }
  }
  let highlighted,
    colored = []
  function highlight(key) {
    if (key === highlighted) return
    for (const o of colored) {
      o.material.dispose()
      o.material = o.userData.original
    }
    colored = []
    highlighted = key
    if (!key) return
    bodies.get(key).base.traverse((o) => {
      if (!o.isMesh) return
      o.userData.original = o.material
      o.material = o.material.clone()
      o.material.onBeforeCompile = o.userData.original.onBeforeCompile
      o.material.emissive.set(0xff650d)
      o.material.emissiveIntensity = 0.19
      colored.push(o)
    })
  }
  function anchor(b) {
    return b.pivot.localToWorld(b.tip.clone())
  }
  return {
    bodies,
    drivetrain,
    root,
    run,
    show,
    explode,
    highlight,
    anchor,
    banks,
    smoke: banks[0].smoke,
    flow: banks[0].flow,
  }
}
