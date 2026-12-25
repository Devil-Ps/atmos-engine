import * as T from "three";
import { hdrGLSL } from "./hdr";

// Analytic single-scattering approximation. Integrate optical depth along
// the view ray, with a smooth finite path length at the horizon.
export const skyGLSL = `
uniform vec3 sunRGB, skyRGB, skyDirection, moonDirection, moonRGB;
uniform vec4 weatherSky; // aerosol, cloud, daylight, twilight
uniform float lampScale, useSky;
float starField(vec3 ray){
 if(ray.y<=.015)return 0.;
 vec2 grid=vec2(atan(ray.z,ray.x)*57.29578*1.8,
                asin(clamp(ray.y,-1.,1.))*57.29578*1.1);
 vec2 cell=floor(grid);
 float h=fract(sin(dot(cell,vec2(127.1,311.7)))*43758.5453);
 float h2=fract(sin(dot(cell,vec2(269.5,183.3)))*18357.3121);
 return smoothstep(.994,.9998,h)*(.58+.42*h2);
}
vec3 skyRadiance(vec3 ray){
 float mu=clamp(dot(ray,skyDirection),-1.,1.);
 float h=max(ray.y,0.);
 float airMass=inversesqrt(h*h+.003);
 vec3 betaR=vec3(.047,.109,.264);
 float betaM=.028*(weatherSky.x-1.);
 float clouds=weatherSky.y;
 vec3 optical=betaR+betaM;
 vec3 trans=exp(-optical*airMass);
 float g=.76;
 float mie=(1.-g*g)/pow(max(.01,1.+g*g-2.*g*mu),1.5);
 vec3 phase=(betaR*(.75+.75*mu*mu)+betaM*mie)/optical;
 vec3 horizon=vec3(1.24,1.14,1.04);
 vec3 c=(1.-trans)*phase*skyRGB*1.67;
 c+=skyRGB*mix(horizon*1.12,vec3(.04,.12,.3),smoothstep(0.,.47,h));
 c+=weatherSky.w*vec3(2.45,.53,.10)*exp(-h*7.)*(.14+.86*pow(max(0.,mu),4.));
 // At low sun angles the long path to the scattering point selectively
 // extinguishes blue light. Limit the forward lobe before the display curve.
 float low=(1.-smoothstep(.015,.36,skyDirection.y))*smoothstep(-.18,.01,skyDirection.y);
 vec3 evening=mix(vec3(1.65,.46,.12),vec3(.11,.16,.32),smoothstep(0.,.64,h));
 evening*=.36+.64*pow(max(mu,0.),3.);
 evening+=min(c,vec3(3.))*vec3(.16,.079,.042);
 c=mix(c,evening,low);
 c=mix(c,skyRGB*(1.05+1.42*h),clouds*.92);
 float radius=length(ray-skyDirection);
 float aa=max(.0004,fwidth(radius)*.55);
 c+=sunRGB*(22.*(1.-smoothstep(.00465-aa,.00465+aa,radius))+.48*exp(-radius*10.));
 float night=1.-smoothstep(-.16,.04,skyDirection.y);
 float stars=starField(ray)*(1.-.74*clouds)*night;
 c+=vec3(.72,.84,1.12)*stars;
 float moonDistance=length(ray-moonDirection);
 float moonDisk=1.-smoothstep(.0015,.006,moonDistance);
 float moonHalo=pow(max(0.,dot(ray,moonDirection)),64.)*.055;
 c+=moonRGB*(8.*moonDisk+moonHalo)*night;
 return mix(skyRGB*vec3(.09,.15,.2),c,smoothstep(-.23,0.,ray.y));
}
`;
export function skyMesh(uniforms: Record<string, T.IUniform>) {
  const material = new T.ShaderMaterial({
    uniforms,
    depthWrite: false,
    depthFunc: T.LessEqualDepth,
    vertexShader: `varying vec3 direction;
 void main(){
 vec2 xy=(position.xy+vec2(projectionMatrix[2].x,projectionMatrix[2].y))/vec2(projectionMatrix[0].x,projectionMatrix[1].y);
 direction=vec3(xy,-1.)*mat3(viewMatrix);
 gl_Position=vec4(position.xy,1.,1.);
 }`,
    fragmentShader:
      hdrGLSL +
      skyGLSL +
      `varying vec3 direction;
 uniform sampler2D grain;
 float layer(vec2 x){
   vec2 f=fract(x);
   return texture2D(grain,(floor(x)+f*f*(3.-2.*f)+.5)/256.).r;
 }
 void main(){
   vec3 ray=normalize(direction);
   vec3 c=skyRadiance(ray);
   // A thin cloud layer on the sky dome. Reuse the existing mipmapped noise.
   vec2 q=ray.xz*vec2(2.7,3.5)/(.18+max(0.,ray.y));
   float n=.5*layer(q)+.28*layer(q*2.26)+.15*layer(q*5.3)+.07*layer(q*12.);
   float cloud=smoothstep(.69,.91,n+weatherSky.y*.33)*smoothstep(.008,.12,ray.y);
   float edge=pow(max(0.,dot(ray,skyDirection)),7.);
   vec3 lit=skyRGB*vec3(.67,.71,.8)+sunRGB*(.58+edge*2.);
   c=mix(c,lit,cloud*.74);
   c*=mix(.46,1.,smoothstep(-.18,.1,skyDirection.y));
   gl_FragColor=vec4(storeLight(c),1.);
 }`,
  });
  // A single oversized triangle avoids shading a shared diagonal twice.
  const dome = new T.BufferGeometry();
  dome.setAttribute(
    "position",
    new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3),
  );
  const mesh = new T.Mesh(dome, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = 10;
  return mesh;
}
