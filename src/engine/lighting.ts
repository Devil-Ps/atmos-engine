import * as T from "three";
import type { Point } from "./batch";
import { loadTransport, type Irradiance } from "./transport";
import type { SkySample } from "./environment";
import { skyGLSL } from "./sky";
import { sunDepth, visibility } from "./textures";

export interface LightingConfig {
  sun: Point;
  room: Point;
  irradiance?: Irradiance;
  visibility?: string;
  glass?: T.Texture;
  exposure?: number;
  bounceStrength?: number;
  directionality?: number;
  shadowRadius?: number;
  fogDensity?: number;
  skyTint?: Point;
  warmth?: number;
  ambient?: number;
  sunPower?: number;
  shafts?: number;
  bloom?: number;
  // horizontal pitch/width and vertical sill/height in metres
  windows?: [number, number, number, number];
}
export async function createLighting(
  renderer: T.WebGLRenderer,
  room: T.Mesh,
  config: LightingConfig,
  size: number,
) {
  const field = config.irradiance;
  const [transport, contact] = await Promise.all([
    field ? loadTransport(field) : null,
    config.visibility ? visibility(config.visibility) : null,
  ]);
  const bounce = transport?.bounce ?? null,
    direction = transport?.direction ?? null;
  const light = new T.Vector3(...config.sun).normalize();
  const bounds = new T.Vector3(...config.room);
  const shadow = sunDepth(renderer, room, light, size, bounds);
  const uniforms = {
    skyDirection: { value: light.clone() },
    moonDirection: { value: new T.Vector3(0, 1, 0) },
    sunRGB: { value: new T.Vector3(1, 1, 1) },
    moonRGB: { value: new T.Vector3() },
    skyRGB: { value: new T.Vector3(1, 1, 1) },
    weatherSky: { value: new T.Vector4(2, 0, 1, 0) },
    lampScale: { value: 1 },
    useSky: { value: 0 },
    probeTint: { value: new T.Vector3(1, 1, 1) },
    openSky: { value: contact },
    occlusion: { value: contact ? 1 : 0 },
    panel: { value: config.glass ?? null },
    glazing: { value: config.glass ? 1 : 0 },
    windows: {
      value: new T.Vector4(...(config.windows ?? [6, 4.6, 2.1, 6.08])),
    },
    depthMap: { value: shadow.target.depthTexture },
    sunMatrix: { value: shadow.matrix },
    probes: { value: bounce },
    momentMap: { value: direction },
    directionality: { value: direction ? (config.directionality ?? 1.28) : 0 },
    bounceStrength: { value: config.bounceStrength ?? 0.38 },
    warmth: { value: config.warmth ?? 0 },
    ambient: { value: config.ambient ?? 1 },
    skyTint: {
      value: new T.Vector3(...(config.skyTint ?? [0.44, 0.59, 0.72])),
    },
    fogDensity: { value: config.fogDensity ?? 0.004 },
    light: { value: light },
    roomSize: { value: bounds },
    extent: { value: new T.Vector3(...(field?.extent ?? config.room)) },
    gi: { value: bounce ? 1 : 0 },
    air: { value: config.shafts ?? 0.45 },
    ev: { value: config.exposure ?? 1.02 },
    sunPower: { value: config.sunPower ?? 5.85 },
    moonPower: { value: 1 },
    bloom: { value: config.bloom ?? 0.085 },
    softness: { value: (config.shadowRadius ?? 0.54) / size },
  };
  return {
    uniforms,
    applySky(sample: SkySample) {
      const { sun, moon, lunar, sky, solar, daylight, lamps, dusk, cloud, turbidity } =
        sample;
      uniforms.skyDirection.value.set(...sun);
      uniforms.moonDirection.value.set(...moon);
      uniforms.sunRGB.value.set(...solar);
      uniforms.moonRGB.value.set(...lunar);
      uniforms.skyRGB.value.set(...sky);
      uniforms.weatherSky.value.set(turbidity, cloud, daylight, dusk);
      uniforms.lampScale.value = lamps;
      uniforms.useSky.value = 1;
      if (!field?.daylight) uniforms.probeTint.value.set(...sky);
      transport?.update(sample);
      // No direct light below the horizon. Keep a valid projection and skip
      // all night-time shadow passes. The next sunrise refreshes it.
      if (
        solar[0] <= 0 ||
        light.distanceToSquared(uniforms.skyDirection.value) < 1e-10
      )
        return false;
      light.copy(uniforms.skyDirection.value);
      shadow.update();
      return true;
    },
    restore() {
      shadow.update();
    },
    dispose() {
      shadow.dispose();
      transport?.dispose();
      contact?.dispose();
      config.glass?.dispose();
    },
  };
}
export const lightingGLSL =
  skyGLSL +
  `
uniform vec3 probeTint;
uniform highp sampler2DShadow depthMap;
uniform float fine;
uniform highp sampler3D probes,momentMap;
uniform float directionality,bounceStrength,fogDensity;
uniform vec3 skyTint;
uniform float warmth;
uniform float ambient;
vec3 solarTint(){return sunRGB*vec3(1.+.32*warmth,1.-.1*abs(warmth),1.-.47*warmth);}
vec3 lunarTint(){return moonRGB*vec3(.86,.96,1.18);}
uniform mat4 sunMatrix;
uniform vec3 light,extent;
uniform float clipWater,time,air,gi,softness,sunPower,moonPower,glazing;

uniform highp sampler3D openSky;
uniform float occlusion;
uniform vec3 roomSize;
uniform vec4 windows;
float depthAt(vec3 coord){
 return texture(depthMap,vec3(coord.xy,coord.z-.00038));
}
vec3 shadowUV(vec3 p){return (sunMatrix*vec4(p,1.)).xyz*.5+.5;}
float shadow(vec3 p){
 vec3 q=shadowUV(p);
 if(fine<.5||clipWater> -10.)return depthAt(q);
 vec3 d=vec3(softness,softness,0.)*(.74+1.26*smoothstep(-.45*roomSize.x,.45*roomSize.x,p.x));
 return .25*(depthAt(q+d.xyz)+depthAt(q-d.xyz)+depthAt(q+vec3(d.x,-d.y,0.))+depthAt(q+vec3(-d.x,d.y,0.)));
}
uniform sampler2D panel,scatterMap;
uniform vec2 resolution,viewScale;
uniform sampler2D roomColor;
uniform vec3 basin;
vec2 windowUV(vec3 p){
 return vec2((mod(p.z+.5*roomSize.z,windows.x)-.5*windows.x)/windows.y+.5,(p.y-windows.z)/windows.w);
}
vec3 transmittedGlass(vec2 uv){
 vec3 t=textureLod(panel,uv,2.3).rgb;
 float strength=mix(.42,.98,smoothstep(.36,.66,uv.y));
 return mix(vec3(1.,.82,.57),t*t*1.57,strength);
}
vec3 transmission(vec3 p){
 if(glazing<.5||light.x>=-.001)return vec3(1.,.92,.8);
 vec3 w=p+light*((-.5*roomSize.x-p.x)/light.x);
 vec2 uv=windowUV(w);
 return transmittedGlass(uv);
}
#ifdef URBAN
uniform vec4 urbanWeights;
#endif
vec3 haze(vec3 color,vec3 p){
 #ifdef URBAN
 vec3 ray=p-cameraPosition;
 float d=max(.001,length(ray));
 float low=exp2(-.025*max(0.,(cameraPosition.y+p.y)*.5));
 float path=max(0.,d-24.)*smoothstep(26.,88.,d);
 float forward=max(0.,dot(ray/d,skyDirection));
 forward*=forward;
 float depth=fogDensity*path*(1.+low*(2.+weatherSky.x*.93));
 vec3 airColor=skyRGB*vec3(.31,.365,.428)+sunRGB*(.047+.62*forward*forward*forward);
 vec3 distant=mix(color,airColor,1.-exp(-depth));
 float baseFog=1.-exp(-fogDensity*d);
 return mix(mix(color,vec3(.25,.32,.36)*skyRGB,baseFog),distant,urbanWeights.w);
 #else
 float fog=1.-exp(-fogDensity*distance(p,cameraPosition));
 return mix(color,vec3(.25,.32,.36)*skyRGB,fog);
 #endif
}
float ggx(vec3 n,vec3 v,vec3 l,float rough){
 vec3 h=normalize(v+l);
 float nh=sat(dot(n,h)),nv=sat(dot(n,v)),nl=sat(dot(n,l));
 float a2=pow(rough,4.);
 float den=nh*nh*(a2-1.)+1.;
 float D=a2/(3.14159*den*den);
 float k=(rough+1.)*(rough+1.)*.125;
 float f=.04+.96*pow(1.-sat(dot(v,h)),5.);
 return D*f/max(.00001,4.*(nv*(1.-k)+k)*(nl*(1.-k)+k));
}
`;
export const shadeGLSL = `
vec3 shade(Finish m,int k,vec3 geometric,vec3 v){
 vec3 ax=abs(geometric),n=m.normal,albedo=m.albedo;
 float rough=m.rough,wet=m.wet,wear=m.wear,grit=m.grit,f=m.variation;
 vec3 halfRoom=.5*roomSize;
 float sun=shadow(P+.024*geometric);
 // Bound the highlight frequency at distance on thin curved metal.
 rough=max(rough,.16+.34*smoothstep(.02,.57,length(fwidth(geometric))));
 float nl=sat(dot(n,light));
 vec3 probeUV=(P+.13*geometric-vec3(0,halfRoom.y,0))/extent+.5;
 vec3 bounce=texture(probes,probeUV).rgb;
 if(directionality>0.){
    vec3 moment=texture(momentMap,probeUV).xyz*2.-1.;
    bounce*=clamp(1.+directionality*dot(moment,n),.48,1.62);
 }
 float ao=mix(.46,1.,smoothstep(0.,.62,P.y+abs(n.y)));
 ao*=.45+.55*smoothstep(.0,.73,min(halfRoom.x-abs(P.x)+ax.x,halfRoom.z-abs(P.z)+ax.z));
 ao*=.47+.53*smoothstep(0.,1.2,roomSize.y-P.y+ax.y);
 if(basin.x>0. && ax.y>.86 && P.y<.12){
   // Local contact under benches and along raised coping.
   ao*=1.-.75*smoothstep(halfRoom.x-1.44,halfRoom.x-.58,abs(P.x));
   ao*=.7+.3*smoothstep(.02,.3,abs(abs(P.x)-basin.x-.23));
 }
 if(glazing>.5&&(k==1||k==2)){
   ao*=1.-.39*exp(-4.*abs(P.y-windows.z+.05));
   ao*=1.-.45*exp(-3.6*abs(P.y-windows.z-windows.w-.24));
 }
 // Offset into free space to avoid sampling the mesh's own voxel.
 float vis=texture(openSky,(P+.195*geometric)/roomSize+vec3(.5,0.,.5)).r;
 float contact=smoothstep(.17,.91,vis);
 ao*=mix(1.,.24+.76*contact,occlusion);
 float skylight=pow(sat(.85*n.x+.18*n.y+.18),2.)*exp(-.13*(P.x+halfRoom.x));
 vec3 indirect=bounce*gi*bounceStrength*probeTint+skyRGB*(vec3(.012,.018,.026)+skyTint*skylight+vec3(.102,.138,.15)*max(n.y,0.));
 if(glazing<.5&&useSky>.5)indirect+=skyRGB*skyTint*(.14+.31*max(n.y,0.));
 // Cool pool bounce below the sunny opening, warm light from the hanging shades.
 float poolSpill=step(.01,basin.x)*exp(-.67*abs(P.y-1.))*sat(-n.x*sign(P.x))*(1.-smoothstep(basin.y-2.,basin.y+1.,abs(P.z)));
 indirect+=vec3(.017,.124,.121)*poolSpill*gi*skyRGB;
 vec3 radiance=indirect*ambient*albedo*ao;
 if(sun*nl>0.)radiance+=sun*nl*sunPower*solarTint()*transmission(P)*(albedo+ggx(n,v,light,rough));
 float moonNl=sat(dot(n,moonDirection));
 if(moonNl>0.&&moonRGB.r>0.)
   radiance+=moonNl*moonPower*lunarTint()*(albedo+ggx(n,v,moonDirection,rough));
 if(clipWater < -10. && (k==2||k==3||k==4||k==10)){
  vec3 r=reflect(-v,n);
  float fres=pow(1.-sat(dot(n,v)),4.);
  float window=0.;
  if(glazing>.5&&r.x<-.01){
   vec3 hit=P+r*(-halfRoom.x-P.x)/r.x;
   vec2 w=vec2(mod(hit.z+halfRoom.z,windows.x)-.5*windows.x,max(0.,hit.y-windows.z-.625*windows.w));
   window=(1.-smoothstep(windows.y*.39,windows.y*.555,length(w)))*smoothstep(windows.z-.8,windows.z+.7,hit.y)*(1.-smoothstep(halfRoom.z-1.,halfRoom.z,abs(hit.z)));
  }
  float strip=smoothstep(.0,.26,r.y)*(1.-smoothstep(.3,.46,abs(r.x)))*smoothstep(-.5,.5,r.z);
  if(k==10){
   vec3 alloy=mix(vec3(.62,.28,.065),vec3(.063,.18,.13),.74*wear);
   float glint=pow(max(0.,r.y),12.)+pow(max(0.,r.x),18.);
   radiance+=skyRGB*alloy*(.16+window*1.2+strip+.43*fres+1.45*glint)*(.49+grit*.32+.43*f);
  }else{
   wet=k==4?.62:wet;
   float polished=(k==4?.33:.014)+fres*.36;
   float gloss=(.28+.95*wet)*(.94-.62*rough)*(.43+.57*ao);
   radiance+=skyRGB*vec3(.97,.96,.84)*polished*(.094+window*1.9+strip*.42)*(.67+grit*.41)*gloss;
   if(k==3 && r.x<-.08 && window>.0){
    vec2 hit=windowUV(P+r*(-halfRoom.x-P.x)/r.x);
    vec2 lattice=abs(fract(hit*8.)-.5);
    float sash=1.-smoothstep(.31,.49,max(lattice.x,lattice.y));
    radiance+=skyRGB*textureLod(panel,hit,4.).rgb*sash*window*gloss*(.07+fres*.62);
   }
  }
 }
 if(k==6)radiance=lampScale*vec3(3.16,1.62,.54);
 return radiance;
}
`;
