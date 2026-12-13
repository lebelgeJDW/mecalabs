import * as T from 'three'
import { V, M, path, group, bake } from './metal.js'
// The shell is the physical part itself. Swap only its finish for the cutaway.
// Thicker edges keep the contour visible over the piston and the bright flame.
export function sectionSurface(pivot, pipe) {
  const finishes = []
  pivot.traverse((o) => {
    if (!o.isMesh) return
    const solid = o.material
    // Keep the steel outlet lip opaque, including the dark inner wall.
    if (pipe && [M.steel, M.rim, M.oil, M.shadow, M.bright].includes(solid)) return
    const glass = solid.clone()
    glass.transparent = true
    glass.depthWrite = false
    glass.opacity = pipe ? 0.515 : 0.24
    if (!pipe) glass.color.set(0xa78870)
    glass.metalness = 0.78
    glass.roughness = 0.29
    glass.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
        float rim = pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),1.8);
        diffuseColor.a = mix(diffuseColor.a,.89,rim);
        outgoingLight+=rim*vec3(.39,.29,.2);
        #include <opaque_fragment>
      `,
      )
    }
    finishes.push({ o, solid, glass })
  })
  return (cut) => {
    for (const { o, solid, glass } of finishes) {
      o.material = cut ? glass : solid
      o.castShadow = !cut
      o.receiveShadow = !cut
      o.renderOrder = cut ? 5 : 0
    }
  }
}

// A pulse starts at each pair of exhaust valves. Its travel is measured in
// crank degrees so dragging the timeline back also reverses the gas flow.
export const transitDegrees = 90
export function makeFlow(scene, b, model, route) {
  const {
    catalog: { centerX, phaseOffset },
    dimensions: { portRadius, portY, pipeRadius },
    moving: { seatY, seatZ },
    routing: { exhaustPoints },
  } = model
  const size = model.catalog.count / model.catalog.banks.length
  const { junction, mid, main, tail, offset: phase } = route
  const mergeAngle = route.mergeAngle ?? 32

  const root = new T.Group()
  root.name = 'Gaz d’échappement'
  root.visible = false
  scene.add(root)
  const angle = { value: 0 }
  const ports = group(root)
  function stream(points, radius, start, end, offset, common = false) {
    const curve = new T.CatmullRomCurve3(points.map((pt) => V(...pt)))
    const geo = new T.TubeGeometry(curve, Math.max(14, points.length * 7), radius, 14, false)
    const mat = new T.ShaderMaterial({
      depthWrite: false,
      transparent: true,
      uniforms: {
        angle,
        begin: { value: start },
        finish: { value: end },
        offset: { value: offset },
        period: { value: common ? 720 / size : 720 },
      },
      vertexShader: `
        varying vec2 coord;
        varying float view;
        void main(){
          coord=uv;
          vec4 pos=modelViewMatrix*vec4(position,1.);
          view=dot(normalMatrix*normal,normalize(-pos.xyz));
          gl_Position=projectionMatrix*pos;
        }`,
      fragmentShader: `
        uniform float angle, begin, finish, offset, period;
        varying vec2 coord;
        varying float view;
        void main(){
          float t=mod(angle-mix(begin,finish,coord.x)-offset,period);
          if(t>180.) discard;
          float w=sin(.01745329252*t);
          float mass=smoothstep(.0,.45,w);
          float ripple=.5+.5*cos(.266*t+1.24*sin(12.566*coord.y+.154*t)+.45*sin(.47*t));
          float edge=smoothstep(.02,.84,view);
          float bright=pow(ripple,2.);
          vec3 gas=mix(vec3(.44,.55,.63),vec3(1.89,1.96,2.04),bright);
          gl_FragColor=vec4(gas, mass*edge*(.34+.63*bright));
        }`,
    })
    const tube = new T.Mesh(geo, mat)
    tube.renderOrder = 4
    root.add(tube)
  }
  for (let n = 1 + size * b; n <= size * (b + 1); n++) {
    const x = centerX(n)
    const port = exhaustPoints(n)
    const offset = phaseOffset(n) + 540
    for (const side of model.catalog.parts.outletB ? [-1, 1] : [0]) {
      const passage = route.passage
        ? route.passage(n, side)
        : [
            [x + side * 0.496, seatY, seatZ],
            [x + side * 0.44, portY[0], 1.06],
            [x + side * 0.22, portY[1], 1.51],
            port[0],
          ]
      path(ports, M.plate, passage, 0.194, 14, 16)
      stream(passage, 0.159, 0, 6, offset)
    }
    stream([...port, ...(route.inlet?.(n) ?? []), junction], portRadius, 6, mergeAngle, offset)
  }
  bake(ports)
  sectionSurface(ports, false)(true)
  stream([junction, mid, ...main, tail.toArray()], pipeRadius, mergeAngle, transitDegrees, phase, true)
  return { root, angle }
}
