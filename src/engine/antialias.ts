import * as T from "three";
import { hdrGLSL } from "./hdr";

// A balanced pattern ending at the pixel centre so the cached depth aligns
// exactly with the non-jittered water and dust when accumulation finishes.
const offsets = [
  [-0.29, -0.22],
  [0.29, 0.22],
  [-0.22, 0.35],
  [0.22, -0.35],
  [0.46, -0.08],
  [-0.46, 0.08],
  [0.06, 0.46],
  [-0.06, -0.46],
  [0, 0],
];
export function temporalSamples(mobile: boolean, high: boolean) {
  return high ? 9 : mobile ? 3 : 5;
}
export class TemporalHistory {
  private targets = [0, 1].map(
    () => new T.WebGLRenderTarget(1, 1, { depthBuffer: false }),
  );
  private next = 0;
  private previous = new T.Matrix4();
  private vp = new T.Matrix4();
  private original = new T.Matrix4();
  private valid = false;
  private phase = 0;
  private count = 0;
  readonly uniforms = {
    historyMap: { value: this.targets[1].texture },
    reprojection: { value: new T.Matrix4() },
    historyWeight: { value: 0 },
    reproject: { value: 0 },
    jitter: { value: new T.Vector2() },
  };
  get pending() {
    return this.count > 0;
  }
  get target() {
    return this.targets[this.next];
  }
  reset(release = false) {
    this.valid = false;
    this.phase = this.count = 0;
    if (release) for (const t of this.targets) t.setSize(1, 1);
  }
  begin(
    camera: T.PerspectiveCamera,
    w: number,
    h: number,
    samples: number,
    interactive: boolean,
  ) {
    camera.updateMatrixWorld();
    this.original.copy(camera.projectionMatrix);
    this.vp.multiplyMatrices(this.original, camera.matrixWorldInverse);
    const u = this.uniforms;
    const moving = this.valid && !this.vp.equals(this.previous);
    u.reproject.value = moving ? 1 : 0;
    u.historyWeight.value = !this.valid
      ? 0
      : moving
        ? 0.72
        : this.phase / (this.phase + 1);
    if (moving)
      u.reprojection.value.copy(this.vp).invert().premultiply(this.previous);
    if (interactive) this.count = samples;
    else if (this.count === 0) this.count = samples;
    const index = interactive
      ? this.phase % (samples - 1)
      : samples - this.count;
    const [x, y] = offsets[index === samples - 1 ? 8 : index];
    u.jitter.value.set(x / w, y / h);
    camera.projectionMatrix.elements[8] += (2 * x) / w;
    camera.projectionMatrix.elements[9] += (2 * y) / h;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    this.target.setSize(w, h);
    u.historyMap.value = this.targets[1 - this.next].texture;
    if (!interactive) this.count--;
    this.phase = interactive
      ? (this.phase + 1) % (samples - 1)
      : Math.min(samples - 1, index + 1);
  }
  finish(camera: T.PerspectiveCamera) {
    this.previous.copy(this.vp);
    this.valid = true;
    this.next = 1 - this.next;
    camera.projectionMatrix.copy(this.original);
    camera.projectionMatrixInverse.copy(this.original).invert();
  }
  dispose() {
    for (const t of this.targets) t.dispose();
  }
}

export const resolveArchitecture =
  hdrGLSL +
  `
varying vec2 st;
uniform sampler2D image,scatterMap,historyMap,backdropDepth;
uniform mat4 reprojection;
uniform float historyWeight,reproject;
uniform vec2 resolution,jitter;
// Compress linear HDR for the 8-bit history. Tone map after reconstruction
// so that a changing eye adaptation never invalidates static geometry.
vec3 historyColor(vec3 c,vec4 veil){
 vec3 v=readLight(c)*veil.a+veil.rgb;
 return sqrt(v/(1.+v));
}
float logDepth(float d){return clamp(-log2(max(1.-d+.000556,.000556))/11.,0.,1.);}
void main(){
 vec4 center=texture2D(image,st);
 // Water has its own animated shader. Never accumulate underwater light data.
 if(center.a<.995){gl_FragColor=vec4(0.);return;}
 float z=texture2D(backdropDepth,st).r;
 vec4 veil=texture2D(scatterMap,st);
 vec3 color=historyColor(center.rgb,veil);
 float weight=historyWeight;
 vec2 prev=st;
 float expected=z;
 if(reproject>.5){
   vec4 p=reprojection*vec4((st+jitter)*2.-1.,z*2.-1.,1.);
   vec3 ndc=p.xyz/max(p.w,.00001);
   prev=ndc.xy*.5+.5;
   expected=ndc.z*.5+.5;
   if(p.w<=0.||any(greaterThan(abs(ndc),vec3(1.))))weight=0.;
 }
 if(weight>0.){
   vec4 old=texture2D(historyMap,prev);
   if(reproject>.5){
     weight*=1.-smoothstep(.004,.014,abs(logDepth(expected)-old.a));
     weight*=1.-smoothstep(.025,.19,length(prev-st));
     vec3 lo=color,hi=color;
     for(int i=0;i<4;i++){
       vec2 dir=i<2?vec2(i==0?1.:-1.,0.):vec2(0.,i==2?1.:-1.);
       vec4 tap=texture2D(image,st+dir/resolution);
       vec3 c=tap.a>.99?historyColor(tap.rgb,veil):color;
       lo=min(lo,c);hi=max(hi,c);
     }
     old.rgb=clamp(old.rgb,lo-.014,hi+.014);
   }
   color=mix(color,old.rgb,old.a>.001?weight:0.);
 }
 gl_FragColor=vec4(color,logDepth(z));
}`;
