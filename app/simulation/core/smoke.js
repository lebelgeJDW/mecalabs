import * as T from 'three'
import { transitDegrees } from './exhaust-flow.js'

// Gas parcels follow a jet, spread and rise. Time comes from the crank for reversible scrubbing.
export function makeSmoke(scene, b, { tail, jet, offset }, pulses) {
  const n = 96
  const geo = new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1, 1))
  geo.instanceCount = n
  const seeds = []
  for (let i = 0; i < n; i++)
    seeds.push(i / n, Math.sin(i * 37.067) * 13.2 + b * 2.17, Math.cos(i * 13.171) * 15.9)
  geo.setAttribute('seed', new T.InstancedBufferAttribute(new Float32Array(seeds), 3))
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      cycle: { value: 0 },
      delay: { value: (transitDegrees + offset) / 720 },
      direction: { value: jet },
      frequency: { value: Math.PI * pulses },
    },
    vertexShader: `
    attribute vec3 seed;
    uniform float cycle, delay, frequency;
    uniform vec3 direction;
    varying vec2 coord;
    varying vec3 info;
    void main(){
       float a=fract(cycle-seed.x);
       float u=a*2.7;
       float w=sin(frequency*(seed.x-delay));
       float pulse=.23+.77*w*w;
       float mass=smoothstep(0.,.034,u)*(1.-smoothstep(.17,.966,u));
       float radius=.17+.69*u+.085*sin(7.*u+seed.y);
       vec3 origin=direction*(.04+4.335*u+.21*mass*sin(3.*u+seed.y));
       origin.y+=2.225*u*u+radius*(.54*sin(seed.y+u*5.)+.284*cos(seed.z+u*8.));
       origin+=vec3(direction.z,0.,-direction.x)*radius*(.72*cos(seed.z+u*3.)+.32*sin(u*8.));
       vec4 mv=modelViewMatrix*vec4(origin,1.);
       float size=(.675+u*2.65)*(.95+.22*sin(seed.z));
       mv.xy+=position.xy*size;
       float b=seed.y+.86*u*sin(seed.z);
       coord=mat2(cos(b),-sin(b),sin(b),cos(b))*(2.*uv-1.);
       info=vec3(3.*seed.x+seed.y, u, mass*pulse);
       gl_Position=projectionMatrix*mv;
       if(u>1.)gl_Position=vec4(3.,3.,3.,1.);
    }`,
    fragmentShader: `
    varying vec2 coord;
    varying vec3 info;
    float hash(vec2 p){
       vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
       q+=dot(q,q.yzx+33.33);
       return fract((q.x+q.y)*q.z);
    }
    float noise(vec2 p){
       vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
       return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
    }
    void main(){
      float r=dot(coord,coord);if(r>1.)discard;
      vec2 uv=coord*2.8+vec2(info.x,info.y*1.84);
      float n=.46*noise(uv)+.29*noise(uv*2.05)+.16*noise(uv*4.2)+.09*noise(uv*8.45);
      float cloud=smoothstep(.04,.77,n)*(1.-smoothstep(.05,.96,r));
      float a=cloud*info.z*.306;
      gl_FragColor=vec4(mix(vec3(.29,.348,.41),vec3(.68,.704,.73),n),a);
    }`,
  })
  const o = new T.Mesh(geo, mat)
  o.name = 'Panache'
  o.frustumCulled = false
  o.position.copy(tail)
  o.renderOrder = 3
  scene.add(o)
  return o
}
