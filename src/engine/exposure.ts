import * as T from "three";
import type { EnvironmentProfile } from "./environment";

// Two EV values per texel. Using 16-bit fixed point prevents adaptation from
// stalling on small steps, even without floating point color attachments.
export const adaptationGLSL = `
uniform sampler2D meterMap;
uniform vec3 meterTime;
uniform float autoMeter;
float adaptedEV(){
 vec4 pair=texture2D(meterMap,vec2(.5));
 vec2 stops=8.*(pair.rb+pair.ga/255.)-4.;
 float duration=stops.x<stops.y?meterTime.y:meterTime.z;
 float t=min(meterTime.x/duration,1.);
 return mix(stops.x,stops.y,(1.-exp(-4.*t))/.98168436);
}
`;
export function createExposureMeter() {
  const targets = [0, 1].map(
    () =>
      new T.WebGLRenderTarget(1, 1, {
        depthBuffer: false,
        minFilter: T.NearestFilter,
        magFilter: T.NearestFilter,
      }),
  );
  const uniforms = {
    autoMeter: { value: 0 },
    meterMap: { value: targets[1].texture },
    meterTime: { value: new T.Vector3(0, 0.55, 0.21) },
  };
  const material = new T.ShaderMaterial({
    uniforms: {
      ...uniforms,
      source: { value: null as T.Texture | null },
      scale: { value: new T.Vector2() },
      limits: { value: new T.Vector2() },
      packedLight: { value: 0 },
      first: { value: 1 },
    },
    vertexShader: "void main(){gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader:
      adaptationGLSL +
      `
 uniform sampler2D source;
 uniform vec2 scale,limits;
 uniform float packedLight,first;
 vec2 packEV(float ev){
   float x=clamp(ev*.125+.5,0.,1.)*255.;
   return vec2(floor(x)/255.,fract(x));
 }
 void main(){
   float sum=0.,weights=0.;
   for(int j=0;j<7;j++)for(int i=0;i<9;i++){
     vec2 p=(vec2(float(i),float(j))+.5)/vec2(9.,7.);
     vec4 tap=texture2D(source,p*scale);
     vec3 c=packedLight>.5?tap.rgb*tap.rgb*8.:tap.rgb;
     // Bound specular outliers and omit the water mask in the dry cache.
     float w=smoothstep(.5,1.,tap.a)*exp(-6.*dot(p-.5,p-.5));
     float l=dot(c,vec3(.2126,.7152,.0722));
     sum+=w*log2(clamp(l,.018,2.8));weights+=w;
   }
   float key=weights>.1?sum/weights:log2(.16);
   float target=clamp(.65*(log2(.16)-key),limits.x,limits.y);
   float start=first>.5?target:adaptedEV();
   gl_FragColor=vec4(packEV(start),packEV(target));
 }`,
    depthTest: false,
    depthWrite: false,
  });
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), material);
  quad.frustumCulled = false;
  let next = 0,
    valid = false,
    pending = false;
  const clock = uniforms.meterTime.value;
  function reset() {
    valid = pending = false;
    uniforms.autoMeter.value = 0;
  }
  return {
    uniforms,
    reset,
    get pending() {
      return pending;
    },
    step(dt: number) {
      if (pending) {
        clock.x += Math.max(0, dt);
        if (clock.x >= Math.max(clock.y, clock.z)) pending = false;
      }
    },
    measure(
      renderer: T.WebGLRenderer,
      camera: T.Camera,
      source: T.Texture,
      scale: T.Vector2,
      packed: number,
      p: EnvironmentProfile | null,
    ) {
      if (!p?.autoExposure) {
        reset();
        return;
      }
      const u = material.uniforms;
      u.source.value = source;
      u.scale.value.copy(scale);
      u.packedLight.value = packed;
      u.limits.value.set(p.minEV, p.maxEV);
      u.first.value = valid ? 0 : 1;
      const previous = renderer.getRenderTarget();
      renderer.setRenderTarget(targets[next]);
      renderer.render(quad, camera);
      renderer.setRenderTarget(previous);
      uniforms.autoMeter.value = 1;
      uniforms.meterMap.value = targets[next].texture;
      clock.set(0, p.brighten, p.darken);
      pending = valid;
      valid = true;
      next = 1 - next;
    },
    dispose() {
      quad.geometry.dispose();
      material.dispose();
      for (const target of targets) target.dispose();
    },
  };
}
