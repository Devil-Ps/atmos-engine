import { screenLightGLSL } from "./screen-light";
import { pbrGLSL } from "./pbr-shader";
import { materialGLSL, bumpGLSL } from "./materials";
import { lightingGLSL, shadeGLSL } from "./lighting";
import { hdrGLSL, displayGLSL } from "./hdr";
export const vertex = `
attribute vec4 surface;
varying vec4 mat;
varying vec2 st;
varying vec3 P,N;
void main(){
 mat=surface;st=uv;
 P=(modelMatrix*vec4(position,1.)).xyz;
 N=mat3(modelMatrix)*normal;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 #ifdef OPAQUE_PBR
 // Reject glass here so it produces no fragments in the opaque pass.
 if(abs(surface.w-16.)<.1)gl_Position=vec4(2.,2.,2.,1.);
 #endif
}`;
const common =
  `
varying vec3 P,N;
varying vec2 st;
varying vec4 mat;
uniform sampler2D grain;
float sat(float x){return clamp(x,0.,1.);}
float noise(vec2 q){return texture2D(grain,q/256.).r;}
float fbm(vec2 q){
 return .46*noise(q)+.28*noise(2.13*q)+.16*noise(5.31*q)+.1*noise(11.73*q);
}
float grout(vec2 u,float width){
 // Integrate a periodic mortar strip over the pixel footprint. Its
 // average coverage remains constant even when many tiles fit in a pixel.
 vec2 w=max(fwidth(u),vec2(.0002));
 vec2 x=u-.5*w+width*.5;
 vec2 y=x+w;
 vec2 coverage=((floor(y)-floor(x))*width+min(fract(y),width)-min(fract(x),width))/w;
 coverage=clamp(coverage,0.,1.);
 return 1.-(1.-coverage.x)*(1.-coverage.y);
}
` +
  hdrGLSL +
  lightingGLSL;
export function surfaceShader(pbr: boolean, onlyPBR = false) {
  return (
    common +
    (onlyPBR ? bumpGLSL : materialGLSL + shadeGLSL) +
    (pbr ? pbrGLSL : "") +
    `
void main(){
 if(P.y<clipWater)discard;
 // Alpha zero keeps the underwater backdrop out of the architecture history.
 if(basin.x>0.&&P.y<basin.z){gl_FragColor=vec4(0.);return;}
 vec3 n=normalize(N);
 vec3 v=normalize(cameraPosition-P);
 vec3 ax=abs(n);
 vec2 uv=ax.y>.7?P.xz:ax.x>.7?P.zy:P.xy;

 int k=int(mat.w+.5);
 ${onlyPBR ? `if(k==6){gl_FragColor=vec4(storeLight(haze(lampScale*vec3(3.16,1.62,.54),P)),1.);return;}` : ""}
 ${
   pbr
     ? `
 if(k>=13&&k<=19){
  gl_FragColor=vec4(storeLight(haze(pbrShade(k,n,v,uv),P)),1.);
  return;
 }`
     : ""
 }
 ${onlyPBR ? "" : legacyFinish}
}`
  );
}
const legacyFinish = `
 if(k==5||k==9){
   vec2 q=k==5?windowUV(P):vec2(P.x/7.76+.5,fract((P.z+.5*roomSize.z)/windows.x));
   vec3 pane=glazing>.5?texture2D(panel,q).rgb:vec3(1.);
   vec3 colored=skyRGB*pane*pane*vec3(1.53,1.61,1.65);
   if(k==5){
    float clear=1.-smoothstep(.42,.64,q.y);
    float trees=smoothstep(.38,.72,(fine>.5?fbm(uv*.69):noise(uv*.69))+.32*(3.55-P.y));
    vec3 sky=mix(useSky>.5?skyRadiance(-v):vec3(2.5,2.42,1.94),skyRGB*vec3(.14,.29,.15),trees);
    colored=mix(colored,sky,.84*clear);
   }
   if(fine>.5)colored*=.75+.44*noise(uv*65.)+.19*noise(uv*7.);
   gl_FragColor=vec4(storeLight(haze(colored,P)),1.);return;
 }
 vec3 geometric=n;

 vec3 radiance=shade(getFinish(k,n,uv),k,geometric,v);
 gl_FragColor=vec4(storeLight(haze(radiance,P)),1.);
`;
// Low-res scattering, only recomputed on a camera or lighting change.
// Stop rays on the first opaque surface or on the finite water plane.
export const atmosphere =
  common +
  `
uniform sampler2D backdropDepth;
uniform mat4 inverseVP;
uniform int samples;
${screenLightGLSL}
void main(){
 vec2 uv=st;
 float depth=texture2D(backdropDepth,uv*viewScale).r;
 vec4 world=inverseVP*vec4(uv*2.-1.,depth*2.-1.,1.);
 vec3 ray=world.xyz/world.w-cameraPosition;
 if(ray.y<-.001){
   float t=(basin.z-cameraPosition.y)/ray.y;
   vec2 hit=abs(cameraPosition.xz+t*ray.xz);
   if(t>0.&&t<1.&&all(lessThan(hit,basin.xy)))ray*=t;
 }
 float len=length(ray);
 vec3 start=shadowUV(cameraPosition);
 vec3 delta=(shadowUV(cameraPosition+ray)-start)/float(samples);
 float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))));
 float lit=0.;
 if(air>.0&&sunRGB.r>0.){
  for(int i=0;i<samples;i++)lit+=depthAt(start+(float(i)+jitter)*delta);
 }
 float phase=.94+2.56*pow(max(dot(normalize(ray),light),0.),5.);
 vec3 shafts=(sunPower/5.85)*solarTint()*vec3(1.,.745,.415)*phase*lit/float(samples)*(1.-exp(-.064*len))*air;

 // Four taps at reduced resolution. Keep bright windows luminous without
 // letting tiny specular outliers overwhelm the light shafts.
 vec2 pixel=vec2(5.5)/resolution;
 vec3 glow=vec3(0.);
 for(int j=0;j<4;j++){
   vec2 dir=vec2((j&1)==1?1.:-1.,(j&2)==2?1.:-1.);
   vec4 tap=texture2D(roomColor,clamp(uv+dir*pixel,0.,.999)*viewScale);
   vec3 c=readLight(tap.rgb);
   float luminance=dot(c,vec3(.23,.68,.09));
   glow+=min(c,vec3(3.))*smoothstep(.62,1.85,luminance)*step(.99,tap.a);
 }
 vec4 fill=vec4(0.,0.,0.,1.);
 #ifdef SCREEN_TAPS
 fill=gatherLight(uv,ray,depth);
 #endif
 gl_FragColor=vec4(shafts*.42+glow*(.25*bloom)+fill.rgb,fill.a);
}`;
export const copyScreen =
  hdrGLSL +
  displayGLSL +
  `
varying vec2 st;
uniform sampler2D image,scatterMap;
uniform vec2 viewScale;
void main(){
 vec4 c=texture2D(image,st*viewScale);
 if(c.a<.01){gl_FragColor=vec4(0.,0.,0.,1.);return;}
 vec4 fill=texture2D(scatterMap,st);
 gl_FragColor=vec4(displayLight(readLight(c.rgb)*fill.a+fill.rgb),1.);
}`;

export { common };
