export type ScreenLight = { occlusion: number; bounce: number; radius: number };
export function screenLightSettings(
  settings: Partial<ScreenLight> = {},
): ScreenLight {
  const values = { occlusion: 0.52, bounce: 0.18, radius: 2.6, ...settings };
  for (const [k, v] of Object.entries(values)) {
    if (
      !["occlusion", "bounce", "radius"].includes(k) ||
      !Number.isFinite(v) ||
      (k === "radius" ? v < 0.1 || v > 10 : v < 0 || v > 1)
    )
      throw Error("Invalid screen light " + k);
  }
  return values;
}

// Estimate contact and colour bleed in the existing reduced-resolution HDR pass.
// Reject geometry outside the metric radius, the sky and offscreen taps.
export const screenLightGLSL = `
#ifdef SCREEN_TAPS
uniform vec3 screenLight;
vec4 gatherLight(vec2 uv,vec3 point,float z){
 vec3 dx=dFdx(point),dy=dFdy(point);
 vec3 n=cross(dx,dy);
 float area=length(n);
 vec2 footprint=vec2(length(dx)/dFdx(uv.x),length(dy)/dFdy(uv.y));
 if(fine<.5||z>=1.||area<.000001||max(length(dx),length(dy))>screenLight.z)return vec4(0.,0.,0.,1.);
 n*=sign(dot(-point,n))/area;
 float radius=screenLight.z;
 vec2 size=min(vec2(.12),radius/max(footprint,vec2(.01)));
 float ao=0.;
 vec3 bounce=vec3(0.);
 vec2 dir=vec2(.8,.6);
 for(int i=0;i<SCREEN_TAPS;i++){
  dir=mat2(-.737,.676,-.676,-.737)*dir;
  vec2 q=uv+dir*size*(float(i)+.65)/float(SCREEN_TAPS);
  if(any(lessThan(q,vec2(0.)))||any(greaterThan(q,vec2(1.))))continue;
  float depth=texture2D(backdropDepth,q*viewScale).r;
  if(depth>=1.)continue;
  vec4 wp=inverseVP*vec4(q*2.-1.,depth*2.-1.,1.);
  vec3 d=(wp.xyz/wp.w-cameraPosition)-point;
  float len=length(d);
  float w=max(0.,(dot(d,n)-.024)/max(len,.001))*(1.-smoothstep(.08*radius,radius,len));
  if(w>0.){
    vec3 radiance=readLight(texture2D(roomColor,q*viewScale).rgb);
    bounce+=min(radiance,vec3(1.6))*w;
    ao+=w;
  }
 }
 return vec4(bounce*(screenLight.y/float(SCREEN_TAPS)),1.-min(.48,ao*screenLight.x*2.6/float(SCREEN_TAPS)));
}
#endif
`;
