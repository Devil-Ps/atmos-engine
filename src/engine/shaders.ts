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
}`;
const common = `
varying vec3 P,N;
varying vec2 st;
varying vec4 mat;
uniform sampler2D grain,depthMap;
uniform highp sampler3D probes;
uniform mat4 sunMatrix;
uniform vec3 light,extent;
uniform float clipWater,time,air,gi,ev,softness;
float sat(float x){return clamp(x,0.,1.);}
float noise(vec2 q){return texture2D(grain,q/256.).r;}
float fbm(vec2 q){
 return .46*noise(q)+.28*noise(2.13*q)+.16*noise(5.31*q)+.1*noise(11.73*q);
}
float depthAt(vec3 coord){
 return step(coord.z-.00038,texture2D(depthMap,coord.xy).r);
}
vec3 shadowUV(vec3 p){return (sunMatrix*vec4(p,1.)).xyz*.5+.5;}
float shadow(vec3 p){
 vec3 q=shadowUV(p),d=vec3(softness,softness,0.);
 return .25*(depthAt(q+d.xyz)+depthAt(q-d.xyz)+depthAt(q+vec3(d.x,-d.y,0.))+depthAt(q+vec3(-d.x,d.y,0.)));
}
uniform sampler2D panel,scatterMap;
uniform vec2 resolution,viewScale;
uniform sampler2D roomColor;
uniform vec3 basin;
vec2 windowUV(vec3 p){
 return vec2((mod(p.z+18.,6.)-3.)/4.6+.5,(p.y-2.1)/6.08);
}
vec3 transmittedGlass(vec2 uv){
 vec3 t=textureLod(panel,uv,2.3).rgb;
 float strength=mix(.42,.98,smoothstep(.36,.66,uv.y));
 return mix(vec3(1.,.82,.57),t*t*1.57,strength);
}
vec3 transmission(vec3 p){
 vec3 w=p+light*((-9.-p.x)/light.x);
 vec2 uv=windowUV(w);
 return transmittedGlass(uv);
}
vec3 haze(vec3 color,vec3 p){
 float fog=1.-exp(-.004*distance(p,cameraPosition));
 return mix(color,vec3(.29,.38,.40),fog);
}
vec3 film(vec3 v){
 v*=ev; v=max(vec3(.0),v-.007);
 v=clamp((v*(2.51*v+.03))/(v*(2.43*v+.59)+.14),0.,1.);
 v=sqrt(v);
 return mix(vec3(.015,.03,.044),vec3(1.,.973,.935),v);
}
vec3 illuminate(vec3 col,vec2 uv){
 vec3 veil=texture2D(scatterMap,uv).rgb;
 return col+veil*(1.-.67*col);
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
float grout(vec2 u,float width){
 vec2 a=abs(fract(u)-.5);
 vec2 s=smoothstep(vec2(.5-width)-fwidth(u)*.5,vec2(.5)+fwidth(u)*.5,a);
 return max(s.x,s.y)*(1.-smoothstep(.27,.86,max(fwidth(u.x),fwidth(u.y))));
}
`;
export const surface =
  common +
  `
uniform sampler2D signMap;
void main(){
 if(P.y<clipWater)discard;
 // Hidden surfaces under the water encode incident light for the composite.
 // Save the four shadow taps and projected glazing lookup on every idle frame.
 if(P.y<basin.z){
   vec3 ray=P-cameraPosition;
   vec3 surfacePoint=cameraPosition+ray*((basin.z-cameraPosition.y)/ray.y);
   float sun=shadow(surfacePoint);
   gl_FragColor=vec4(sun*transmission(surfacePoint)*.6,sun);
   return;
 }
 vec3 n=normalize(N);
 vec3 v=normalize(cameraPosition-P);
 vec3 ax=abs(n);
 vec2 uv=ax.y>.7?P.xz:ax.x>.7?P.zy:P.xy;
 vec3 albedo=mat.rgb;
 int k=int(mat.w+.5);
 if(k==5||k==9){
   vec2 q=k==5?windowUV(P):vec2(P.x/7.76+.5,fract((P.z+18.)/6.));
   vec3 pane=texture2D(panel,q).rgb;
   vec3 colored=pane*pane*vec3(1.53,1.61,1.65);
   if(k==5){
    float clear=1.-smoothstep(.42,.64,q.y);
    float trees=smoothstep(.38,.72,fbm(uv*.69)+.32*(3.55-P.y));
    vec3 sky=mix(vec3(2.5,2.42,1.94),vec3(.14,.29,.15),trees);
    colored=mix(colored,sky,.84*clear);
   }
   colored*=.75+.44*noise(uv*65.)+.19*noise(uv*7.);
   gl_FragColor=vec4(film(haze(colored,P)),1.);return;
 }
 float f=fbm(uv*1.53),grit=noise(uv*123.);

 float rough=.78;
 float grime=.65*noise(uv*vec2(4.5,.54))+.35*noise(uv*vec2(17.,1.1));
 float wear=smoothstep(.56,.72,.62*f+.24*grime+.14*grit);
 if(k==1||k==7){
   float stain=smoothstep(.49,.75,grime)*(.3+.7*smoothstep(.2,.6,f));
   albedo=mix(albedo,vec3(.15,.11,.072),.56*wear);
   float erosion=smoothstep(.6,.73,f*.56+grime*.38+grit*.16);
   albedo=mix(albedo,vec3(.26,.145,.071),erosion*.65);
   albedo*=.89+.24*(grit-.5)-.44*stain+.51*(f-.5);
   if(k==7){
    float ink=texture2D(signMap,st).a;
    albedo=mix(vec3(.64,.54,.39)*(.65+f*.6),albedo,ink*(1.-.48*wear));
   }
 }else if(k==2||k==3){
   vec2 t=uv*(k==2?6.25:2.72);
   float id=texture2D(grain,(floor(t)+.5)/256.).g;
   float seam=grout(t,.036);
   if(k==3){
    float parity=mod(floor(t.x)+floor(t.y),2.);
    albedo=mix(vec3(.104,.185,.173),vec3(.54,.469,.334),parity);
    if(abs(P.x)<5.65&&abs(P.z)<14.2)albedo=vec3(.09,.31,.33);
   }
   albedo*=.64+id*.54;
   albedo=mix(albedo,vec3(.082,.069,.045),seam*.75+wear*.22);
   albedo*=.85+.23*grit+.56*(f-.5);
   rough=mix(.21,.63,f);
   n=normalize(n+vec3(grit-.5,f-.5,id-.5)*.083);
 }else if(k==4){
   rough=.23+.18*wear;
   albedo=mix(albedo,vec3(.195,.059,.023),wear*.61);
 }else if(k==8){
   albedo*=.62+.47*noise(uv*vec2(1.,113.))+.39*f;
 }else albedo*=.83+.22*f+.1*grit;
 if(k==11){
   float slat=smoothstep(.22,.3,abs(fract(P.z/.085)-.5));
   albedo*=mix(.1+.9*slat,.54,smoothstep(.02,.12,fwidth(P.z)));
 }
 float sun=shadow(P+.018*n);
 float nl=sat(dot(n,light));
 vec3 bounce=texture(probes,(P+vec3(0,-4.5,0))/extent+.5).rgb;
 float ao=mix(.46,1.,smoothstep(0.,.62,P.y+abs(n.y)));
 ao*=.45+.55*smoothstep(.0,.73,min(9.-abs(P.x)+ax.x,18.-abs(P.z)+ax.z));
 ao*=.47+.53*smoothstep(0.,1.2,9.-P.y+ax.y);
 if(ax.y>.86 && P.y<.12){
   // Local contact under benches and along raised coping.
   ao*=1.-.75*smoothstep(7.56,8.42,abs(P.x));
   ao*=.7+.3*smoothstep(.02,.3,abs(abs(P.x)-5.83));
 }
 if(k==1||k==2){
   ao*=1.-.39*exp(-4.*abs(P.y-2.05));
   ao*=1.-.45*exp(-3.6*abs(P.y-8.42));
 }
 float skylight=pow(sat(.85*n.x+.18*n.y+.18),2.)*exp(-.13*(P.x+9.));
 vec3 ambient=vec3(.018,.024,.03)+bounce*gi*.5+vec3(.40,.55,.66)*skylight+vec3(.069,.076,.089)*max(n.y,0.);
 vec3 radiance=ambient*albedo*ao;
 if(sun*nl>0.)radiance+=sun*nl*5.85*transmission(P)*(albedo+ggx(n,v,light,rough));
 if(k==2||k==3||k==4||k==10){
  vec3 r=reflect(-v,n);
  float fres=pow(1.-sat(dot(n,v)),4.);
  float window=0.;
  if(r.x<-.01){
   vec3 hit=P+r*(-9.-P.x)/r.x;
   vec2 w=vec2(mod(hit.z+18.,6.)-3.,max(0.,hit.y-5.9));
   window=(1.-smoothstep(1.8,2.55,length(w)))*smoothstep(1.3,2.8,hit.y)*(1.-smoothstep(17.,18.,abs(hit.z)));
  }
  float strip=smoothstep(.0,.26,r.y)*(1.-smoothstep(.3,.46,abs(r.x)))*smoothstep(-.5,.5,r.z);
  if(k==10){
   vec3 alloy=mix(vec3(.62,.28,.065),vec3(.063,.18,.13),.74*wear);
   float glint=pow(max(0.,r.y),12.)+pow(max(0.,r.x),18.);
   radiance+=alloy*(.16+window*1.2+strip+.43*fres+1.45*glint)*(.49+grit*.32+.43*f);
  }else{
   float wet=k==3?smoothstep(.22,.78,f+.15*grime):.56;
   radiance+=vec3(.93,.94,.82)*(.012+.26*fres+float(k==4)*.23)*(.13+window*1.7+strip*.46)*(.65+grit*.41)*(.5+wet);
  }
 }
 if(k==6)radiance=vec3(2.7,1.9,1.12);
 gl_FragColor=vec4(film(haze(radiance,P)),1.);
}`;
// Low-res scattering, only recomputed on a camera or lighting change.
// Stop rays on the first opaque surface or on the finite water plane.
export const atmosphere =
  common +
  `
uniform sampler2D backdropDepth;
uniform mat4 inverseVP;
uniform int samples;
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
 if(air>.0){
  for(int i=0;i<samples;i++)lit+=depthAt(start+(float(i)+jitter)*delta);
 }
 float phase=.71+1.85*pow(max(dot(normalize(ray),light),0.),5.);
 vec3 shafts=vec3(1.,.785,.49)*phase*lit/float(samples)*(1.-exp(-.064*len))*air;
 vec2 pixel=vec2(6.)/resolution;
 vec3 glow=vec3(0.);
 for(int j=0;j<4;j++){
  vec2 dir=vec2((j&1)==1?1.:-1.,(j&2)==2?1.:-1.);
  glow+=max(texture2D(roomColor,clamp(uv+dir*pixel,0.,.999)*viewScale).rgb-.74,0.);
 }
 gl_FragColor=vec4(shafts+glow*.146,1.);
}`;
export const copyScreen = `
varying vec2 st;
uniform sampler2D image,scatterMap;
uniform vec2 viewScale;
void main(){
 vec3 base=texture2D(image,st*viewScale).rgb;
 vec3 veil=texture2D(scatterMap,st).rgb;
 gl_FragColor=vec4(base+veil*(1.-.67*base),1.);
}`;
export const water =
  common +
  `
uniform sampler2D mirror,backdropDepth,slopes;
uniform vec2 mirrorScale;
uniform float reflections;
void main(){
 vec2 screen=gl_FragCoord.xy/resolution;
 if(texture2D(backdropDepth,screen*viewScale).r<gl_FragCoord.z)discard;
 vec3 v=normalize(cameraPosition-P);
 vec2 u=P.xz;
 // Two independent travelling normal fields. The B channel stores light ridges.
 vec3 a=texture2D(slopes,u*vec2(.116,.205)+time*vec2(.009,-.025)).rgb;
 vec3 b=texture2D(slopes,u.yx*vec2(.372,.184)+time*vec2(.035,.013)).rgb;
 vec2 slope=(a.xy-.5)*.12+(b.yx-.5)*.062;
 vec3 n=normalize(vec3(slope.x,1.,slope.y));
 vec2 floorUV=u-(v.xz-n.xz*.87)*1.51/sqrt(.77+v.y*v.y);
 float lane=1.-smoothstep(.08,.111,abs(mod(floorUV.x,2.8)-1.4));
 float seam=grout(floorUV*6.,.04);
 float caustic=a.b*b.b*3.+.16*(a.b+b.b);
 vec4 incident=texture2D(roomColor,screen*viewScale);
 float beam=incident.a;
 vec3 lightTint=incident.rgb/0.6;
 float rim=min(basin.x-abs(u.x),basin.y-abs(u.y));
 vec3 poolLight=mix(vec3(.028,.165,.167),vec3(.051,.262,.229),smoothstep(.05,.82,rim));
 vec3 floorLight=poolLight*(.29+lightTint*(1.97+caustic*1.25))*(1.-.54*lane-.16*seam);
 floorLight*=.36+.64*smoothstep(0.,1.1,rim);
 floorLight+=beam*vec3(3.,2.5,1.5)*ggx(n,v,light,.14)*.44;
 vec3 base=film(haze(floorLight,P));
 vec2 uv=vec2(screen.x,1.-screen.y)+slope*vec2(.29,.44)*(.48+v.y);
 vec3 reflected=mix(vec3(.22,.36,.38),texture2D(mirror,clamp(uv,.003,.997)*mirrorScale).rgb,reflections);
 float fres=.286+.697*pow(1.-sat(dot(v,n)),2.7);
 gl_FragColor=vec4(illuminate(mix(base,reflected,fres),screen),1.);
}`;
