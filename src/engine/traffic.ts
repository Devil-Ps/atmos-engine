import * as T from "three";
import { common } from "./shaders";
import { displayVertex, displayGLSL } from "./hdr";
import { bumpGLSL } from "./materials";
import { pbrGLSL } from "./pbr-shader";

export type TrafficLane = {
  from: [number, number];
  to: [number, number];
  /** Times in seconds when each car passes the midpoint of the lane. */
  passes: { at: number; color: string }[];
};
export interface TrafficPlan {
  lanes: TrafficLane[];
  period: number;
  speed?: number;
  playing?: boolean;
  signals?: boolean;
}
export interface TrafficConfig extends TrafficPlan {
  geometry: T.BufferGeometry;
}

function speedOf(value: number) {
  if (!Number.isFinite(value) || value < 0.1 || value > 3)
    throw Error("Traffic speed must be 0.1–3");
  return value;
}
export function createTrafficController(plan: TrafficPlan) {
  const { lanes, period } = plan;
  if (
    (plan.playing !== undefined && typeof plan.playing !== "boolean") ||
    !Number.isFinite(period) ||
    period <= 0 ||
    !Array.isArray(lanes)
  )
    throw Error("Invalid traffic plan");
  const fleet = lanes.flatMap(({ from, to, passes }) => {
    if (
      from.length !== 2 ||
      to.length !== 2 ||
      ![...from, ...to].every(Number.isFinite) ||
      !Array.isArray(passes)
    )
      throw Error("Invalid lane");
    const dx = to[0] - from[0],
      dz = to[1] - from[1],
      angle = Math.atan2(dx, dz);
    if (Math.hypot(dx, dz) < 5) throw Error("Lane too short");
    return passes.map(({ at, color }) => {
      if (!Number.isFinite(at) || !/^#[a-f0-9]{6}$/i.test(color))
        throw Error("Invalid traffic pass");
      return { x: from[0], z: from[1], dx, dz, angle, at, color };
    });
  });
  if (!fleet.length || fleet.length > 128)
    throw Error("Expected 1–128 vehicles");
  let time = 0,
    playing = plan.playing ?? true,
    speed = speedOf(plan.speed ?? 1);
  const listeners = new Set<() => void>();
  function notify() {
    for (const fn of listeners) fn();
  }
  const wrap = (n: number) => n - Math.floor(n);
  function pose(index: number, out = { x: 0, z: 0, angle: 0 }) {
    const car = fleet[index],
      u = wrap((time - car.at) / period + 0.5);
    out.x = car.x + car.dx * u;
    out.z = car.z + car.dz * u;
    out.angle = car.angle;
    return out;
  }
  return {
    get playing() {
      return playing;
    },
    get seconds() {
      return time;
    },
    get speed() {
      return speed;
    },
    count: fleet.length,
    color: (i: number) => fleet[i].color,
    pose,
    play() {
      playing = true;
      notify();
    },
    pause() {
      playing = false;
      notify();
    },
    setSpeed(value: number) {
      speed = speedOf(value);
      notify();
    },
    seek(seconds: number) {
      if (!Number.isFinite(seconds)) throw Error("Invalid traffic time");
      time = wrap(seconds / period) * period;
      notify();
    },
    advance(dt: number) {
      if (!Number.isFinite(dt) || dt < 0) throw Error("Invalid step");
      if (playing) time = (time + dt * speed) % period;
    },
    subscribe(fn: () => void) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
}

// The architecture and its temporal history stay cached. The moving fleet reads
// the same static depth buffer as water, then depth-tests against itself.
const reject = `if(texture2D(backdropDepth,viewScale*gl_FragCoord.xy/resolution).r<gl_FragCoord.z)discard;`;
const bodyVertex = `
 attribute vec4 surface;
 varying vec3 P,N;
 varying vec4 mat;
 varying vec2 st;
 void main(){
  vec3 local=position,normalLocal=normal;
  // The kit wheels have a rolling radius of 345 mm. Rotate the hub and
  // tread around the axle using signed lane distance, also when seeking.
  vec2 axle=vec2(.345,position.z>0.?1.346:-1.357);
  if(abs(position.x)>.76&&length(position.yz-axle)<.346){
   float a=dot(instanceMatrix[3].xz,instanceMatrix[2].xz)/.345;
   mat2 spin=mat2(cos(a),sin(a),-sin(a),cos(a));
   local.yz=axle+spin*(position.yz-axle);
   normalLocal.yz=spin*normalLocal.yz;
  }
  P=(instanceMatrix*vec4(local,1.)).xyz;
  N=mat3(instanceMatrix)*normalLocal;
  st=uv;mat=surface;
  if(surface.w==15.&&surface.g>.15)mat.rgb*=instanceColor;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`;
const bodyFragment =
  common +
  bumpGLSL +
  pbrGLSL +
  displayGLSL +
  `
 uniform sampler2D backdropDepth;
 void main(){
  ${reject}
  vec3 n=normalize(N),v=normalize(cameraPosition-P);
  vec3 axis=abs(n);
  vec2 uv=axis.y>.7?P.xz:axis.x>.7?P.zy:P.xy;
  int k=int(mat.w+.5);
  vec3 c=k==6?vec3(.91,.75,.53)*(.46+lampScale*3.):pbrShade(k,n,v,uv);
  gl_FragColor=vec4(displayLight(haze(c,P)+texture2D(scatterMap,gl_FragCoord.xy/resolution).rgb),1.);
 }`;
const overlayVertex = `
 #ifndef LIGHTS
 uniform vec3 light,sunRGB;
 uniform mat4 sunMatrix;
 uniform highp sampler2DShadow depthMap;
 #endif
 varying vec2 panelUV;
 varying vec3 tint;
 void main(){
  vec3 local=position;
  #ifdef LIGHTS
   panelUV=uv;
   tint=instanceColor;
  #else
   vec3 center=instanceMatrix[3].xyz;
   vec3 uvz=(sunMatrix*vec4(center+vec3(0.,.73,0.),1.)).xyz*.5+.5;
   float visibility=texture(depthMap,vec3(uvz.xy,uvz.z-.00038));
   vec2 projectionOffset=-vec2(dot(light,instanceMatrix[0].xyz),dot(light,instanceMatrix[1].xyz))*1.24/max(.32,light.y);
   local.xy+=.5*projectionOffset+sign(local.xy)*abs(projectionOffset)*.5;
   panelUV=local.xy;
   tint=vec3(projectionOffset,visibility*min(1.,sunRGB.r*1.5));
  #endif
  gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(local,1.);
 }`;
const overlayFragment = `
 uniform sampler2D backdropDepth;
 uniform vec2 resolution,viewScale;
 varying vec2 panelUV;
 varying vec3 tint;
 void main(){
  ${reject}
  vec2 q=abs(panelUV-.5);
  #ifdef LIGHTS
  gl_FragColor=vec4(mix(vec3(.039,.053,.061),tint,1.-smoothstep(.32,.44,length(q))),1.);
  #else
  vec2 body=abs(panelUV)/vec2(1.54,2.87);
  float a=1.-smoothstep(.54,1.,max(body.x,body.y)+.14*min(body.x,body.y));
  // Sweep a softened footprint along the projected sunlight direction.
  float t=clamp(dot(panelUV,tint.xy)/max(.001,dot(tint.xy,tint.xy)),0.,1.);
  vec2 hit=abs(panelUV-t*tint.xy);
  float silhouette=1.-smoothstep(-.21,.25,max(hit.x-.92,hit.y-1.96));
  gl_FragColor=vec4(.022,.027,.033,max(.72*a,.49*silhouette*tint.z));
  #endif
 }`;

export function trafficLayer(
  config: TrafficConfig,
  screen: T.Scene,
  uniforms: Record<string, T.IUniform>,
  defines: Record<string, number>,
) {
  const control = createTrafficController(config);
  const matrix = new T.Matrix4(),
    flat = new T.Matrix4().makeRotationX(-Math.PI / 2);
  const fleet = new T.InstancedMesh(
    config.geometry,
    new T.ShaderMaterial({
      uniforms,
      defines,
      vertexShader: displayVertex(bodyVertex),
      fragmentShader: bodyFragment,
    }),
    control.count,
  );
  const contact = new T.InstancedMesh(
    new T.PlaneGeometry(3.16, 5.87),
    new T.ShaderMaterial({
      uniforms,
      vertexShader: overlayVertex,
      fragmentShader: overlayFragment,
      transparent: true,
      depthWrite: false,
    }),
    control.count,
  );
  const signals = config.signals
    ? new T.InstancedMesh(
        new T.PlaneGeometry(0.35, 0.35),
        new T.ShaderMaterial({
          uniforms,
          defines: { LIGHTS: 1 },
          vertexShader: overlayVertex,
          fragmentShader: overlayFragment,
        }),
        12,
      )
    : null;
  const meshes = signals ? [fleet, contact, signals] : [fleet, contact];
  for (const m of meshes) {
    m.frustumCulled = false;
    screen.add(m);
  }
  for (let i = 0; i < control.count; i++)
    fleet.setColorAt(i, new T.Color(control.color(i)));
  for (const mesh of [fleet, contact])
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  const dark = new T.Color(0.036, 0.046, 0.054),
    lights = [
      new T.Color(1, 0.043, 0.014),
      new T.Color(1, 0.66, 0.04),
      new T.Color(0.035, 0.9, 0.44),
    ];
  if (signals)
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      for (let j = 0; j < 3; j++) {
        matrix
          .makeRotationY(a)
          .multiply(
            new T.Matrix4().makeTranslation(-4.33, 5.73 - 0.39 * j, -9.778),
          );
        signals.setMatrixAt(i * 3 + j, matrix);
      }
    }
  const point = { x: 0, z: 0, angle: 0 };
  let previousTime = -1;
  function sync() {
    if (previousTime === control.seconds) return;
    previousTime = control.seconds;
    for (let i = 0; i < control.count; i++) {
      const { x, z, angle } = control.pose(i, point);
      matrix.makeRotationY(angle).setPosition(x, 0.025, z);
      fleet.setMatrixAt(i, matrix);
      contact.setMatrixAt(i, matrix.multiply(flat).setPosition(x, 0.046, z));
    }
    fleet.instanceMatrix.needsUpdate =
      contact.instanceMatrix.needsUpdate = true;
    if (signals) {
      for (let i = 0; i < 4; i++) {
        const phase =
          (control.seconds / config.period + 0.125 + (i % 2) * 0.5) % 1;
        const active = phase < 0.345 ? 2 : phase < 0.41 ? 1 : 0;
        for (let j = 0; j < 3; j++)
          signals.setColorAt(i * 3 + j, j === active ? lights[j] : dark);
      }
      signals.instanceColor!.needsUpdate = true;
    }
  }
  sync();
  return {
    control,
    sync,
    dispose() {
      for (const m of meshes) {
        screen.remove(m);
        m.dispose();
        m.material.dispose();
        m.geometry.dispose();
      }
    },
  };
}
