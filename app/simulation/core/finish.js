import * as T from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'

// Contact shading from the depth buffer. A small linear-space halo softens ignition.
export function finish(renderer, camera) {
  if (
    !renderer.extensions.has('EXT_color_buffer_float') ||
    renderer.capabilities.maxSamples < 2 ||
    !renderer.extensions.has('OES_texture_float_linear')
  )
    return null
  const target = new T.WebGLRenderTarget(1, 1, {
    type: T.HalfFloatType,
    samples: Math.min(4, renderer.capabilities.maxSamples),
    depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
  })
  const quad = new FullScreenQuad(
    new T.ShaderMaterial({
      defines: camera.isOrthographicCamera ? { SHA_ORTHO: 1 } : {},
      uniforms: {
        quick: { value: false },
        image: { value: target.texture },
        depth: { value: target.depthTexture },
        stepUV: { value: new T.Vector2() },
        projection: { value: camera.projectionMatrixInverse },
      },
      depthWrite: false,
      depthTest: false,
      vertexShader: `
      varying vec2 uv0;
      void main(){uv0=uv; gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader: `
      varying vec2 uv0;
      uniform sampler2D image,depth;
      uniform bool quick;
      uniform vec2 stepUV;
      uniform mat4 projection;
      vec3 pointAt(vec2 uv) {
        vec4 p=projection*vec4(vec3(uv,texture2D(depth,uv).r)*2.-1.,1.);
        return p.xyz/p.w;
      }
      vec3 least(vec3 a,vec3 b){return abs(a.z)<abs(b.z)?a:b;}
      void main() {
        vec4 pixel=texture2D(image,uv0);
        if(pixel.a<.0001){gl_FragColor=vec4(0.);return;}
        vec3 p=pointAt(uv0);
        vec2 dx=vec2(stepUV.x,0.),dy=vec2(0.,stepUV.y);
        vec3 u=least(p-pointAt(uv0-dx),pointAt(uv0+dx)-p);
        vec3 v=least(p-pointAt(uv0-dy),pointAt(uv0+dy)-p);
        vec3 n=normalize(cross(u,v));
        #ifdef SHA_ORTHO
        // The small-parts viewer works in millimetres at constant magnification.
        float r=3.0/projection[1][1];
        #else
        float r=.61/max(-p.z,1.);
        #endif
        float ao=0.;
        vec3 glow=vec3(0.);
        float theta=fract(52.982*.01*fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))))*2.;
        vec2 axis=vec2(cos(theta),sin(theta));
        for(int i=0;i<24;i++){
          if(quick && i>=10)break;
          float scale=.067+float(i)/(quick?10.:24.);
          vec2 offset=axis*vec2(projection[1][1]/projection[0][0],1.)*r*(.09+scale*scale);
          vec3 q=pointAt(uv0+offset)-p;
          #ifdef SHA_ORTHO
          q*=.06;
          #endif
          float d=length(q);
          ao+=max(dot(n,q)/max(.001,d)-.10,0.)*(1.-smoothstep(.06,.68,d));
          vec3 sampleC=texture2D(image,uv0+offset).rgb;
          glow+=max(sampleC-vec3(1.7),vec3(0.));
          axis=mat2(-.73737,.67549,-.67549,-.73737)*axis;
        }
        vec3 c=pixel.rgb/pixel.a;
        float contact=exp(-ao*(quick?.56:.24));
        c=c*contact+glow*.0023;
        gl_FragColor=vec4(c,pixel.a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb=clamp((gl_FragColor.rgb-.43)*1.12+.413,0.,1.);
        gl_FragColor.rgb*=pixel.a;
      }`,
    }),
  )
  const size = new T.Vector2()
  const render = (scene, quick) => {
    quad.material.uniforms.quick.value = quick
    renderer.getDrawingBufferSize(size)
    target.setSize(size.x, size.y)
    quad.material.uniforms.stepUV.value.set(1 / size.x, 1 / size.y)
    renderer.setRenderTarget(target)
    renderer.render(scene, camera)
    renderer.setRenderTarget(null)
    quad.render(renderer)
  }

  render.dispose = () => {
    target.dispose()
    quad.material.dispose()
    quad.dispose()
  }
  return render
}
