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
uniform sampler2D grain;
uniform highp sampler2DShadow depthMap;
uniform float fine;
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
 return texture(depthMap,vec3(coord.xy,coord.z-.00038));
}
vec3 shadowUV(vec3 p){return (sunMatrix*vec4(p,1.)).xyz*.5+.5;}
float shadow(vec3 p){
 vec3 q=shadowUV(p);
 if(fine<.5||clipWater> -10.)return depthAt(q);
 vec3 d=vec3(softness,softness,0.)*(.74+1.26*smoothstep(-8.,8.,p.x));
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
 return mix(color,vec3(.25,.32,.36),fog);
}
vec3 film(vec3 v){
 v*=ev; v=max(vec3(.0),v-.007);
 v=clamp((v*(2.51*v+.03))/(v*(2.43*v+.59)+.14),0.,1.);
 v=sqrt(v);
 return mix(vec3(.016,.034,.045),vec3(1.,.966,.928),v);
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
uniform sampler2D signMap,reliefMap,ageMap;
uniform highp sampler3D openSky;
uniform float weather,occlusion;
vec3 bump(vec3 n,vec2 slope){
 vec3 a=abs(n);
 vec3 d=a.y>.7?vec3(slope.x,0.,slope.y):a.x>.7?vec3(0.,slope.y,slope.x):vec3(slope,0.);
 return normalize(n+d-n*dot(d,n));
}
// Smooth masonry across the mip transition instead of dropping mortar
// when one pixel spans several tiles.
float checker(vec2 q){
 vec2 w=max(fwidth(q),vec2(.001));
 vec2 l=abs(fract((q-.5*w)*.5)*2.-1.);
 vec2 r=abs(fract((q+.5*w)*.5)*2.-1.);
 vec2 m=(r-l)/w;
 return .5-.5*m.x*m.y;
}
void main(){
 if(P.y<clipWater)discard;
 // Hidden surfaces under the water encode incident light for the composite.
 // Save the four shadow taps and projected glazing lookup on every idle frame.
 if(P.y<basin.z){
   vec3 ray=P-cameraPosition;
   vec3 surfacePoint=cameraPosition+ray*((basin.z-cameraPosition.y)/ray.y);
   float sun=shadow(surfacePoint);
   gl_FragColor=vec4(sun*transmission(surfacePoint)*.6,sun*.8);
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
 vec3 geometric=n;
 vec2 wallUV=uv/2.48;
 vec3 stone=texture2D(reliefMap,wallUV).rgb;
 vec2 ageUV=k==8?(ax.y>.7?P.zx:P.zy)/2.06:uv/2.17;
 vec3 damage=texture2D(ageMap,ageUV).rgb;
 vec4 fleck=texture2D(grain,uv*.39);
 float f=.58*noise(uv*1.14)+.42*stone.b;
 float grit=fleck.r;
 float grime=noise(uv*vec2(5.1,.49));
 float wear=weather*smoothstep(.49,.71,f*.51+grime*.28+grit*.21);
 float rough=.72, wet=0.;
 vec2 relief=stone.rg*2.-1.;
 float baseDamp=1.-smoothstep(.15,1.2,P.y+.34*(f-.5));
 if(k==12){
   float local=abs(fract(st.x*4.+.5)-.5);
   float fw=clamp(fwidth(st.x)*2.,.001,.12);
   float stripe=1.-smoothstep(.104-fw,.104+fw,local);
   albedo=mix(albedo,vec3(.89,.81,.64),stripe);
   float scuff=weather*sat(damage.r+smoothstep(.56,.75,f)*.6);
   albedo=mix(albedo,vec3(.38,.19,.088),scuff*.7);
   albedo*=.73+.34*stone.b+.16*grit;
   rough=.54+scuff*.27;
 }else if(k==1||k==7){
   float streak=smoothstep(.43,.78,grime)*smoothstep(.11,.69,f);
   float broken=weather*sat(damage.r*(.45+1.8*wear)+wear*.39);
   float fissure=1.-smoothstep(.24,.41,stone.b);
   albedo=mix(albedo,vec3(.235,.176,.108)*(.47+stone.b),broken);
   albedo*=1.+weather*(.9*(stone.b-.44)-.34*streak-.37*fissure);
   n=bump(n,relief*(.56+broken*1.2));
   if(k==7){
    float ink=texture2D(signMap,st).a;
    albedo=mix(vec3(.64,.54,.39)*(.65+f*.6),albedo,ink*(1.-.48*wear));
   }
 }else if(k==2||k==3){
   vec2 t=uv*(k==2?6.25:2.72);
   vec2 width=fwidth(t);
   float farFade=smoothstep(.20,.87,max(width.x,width.y));
   vec2 cell=fract(t)-.5;
   vec2 dist=.5-abs(cell);
   float edge=min(dist.x,dist.y);
   float id=mix(texelFetch(grain,ivec2(floor(t))&255,0).g,.5,farFade);
   float seam=mix(grout(t,.029),.057,farFade);
   float chip=weather*smoothstep(.60,.79,.36*grit+.25*grime+.39*id+damage.r*.22)
              *(1.-smoothstep(.02,.155,edge))*(1.-farFade);
   if(k==3){
    albedo=mix(vec3(.082,.145,.141),vec3(.56,.476,.321),checker(t));
    if(abs(P.x)<5.65&&abs(P.z)<14.2)albedo=vec3(.09,.31,.33);
   }
   albedo*=.76+id*.45;
   wet=smoothstep(.31,.62,.57*f+.43*grime+.08*baseDamp);
   float deposits=weather*(.21*baseDamp+.24*wear);
   float scale=weather*smoothstep(.48,.79,grime*.56+f*.44+.13*baseDamp);
   albedo=mix(albedo,vec3(.36,.32,.21),scale*(.08+.31*seam+.16*baseDamp));
   albedo*=vec3(1.-deposits,1.-deposits*.82,1.-deposits*.9);
   albedo=mix(albedo,vec3(.12,.102,.07)*(.45+stone.b),sat(chip+.88*seam));
   albedo*=.92+.16*grit+.41*(stone.b-.43);
   rough=clamp(.38+.18*f-.27*wet+seam*.18+chip*.38,.16,.87);
   vec2 bevel=sign(cell)*(1.-smoothstep(vec2(.004),vec2(.065),dist))*(1.-farFade);
   n=bump(n,bevel*.19+relief*(.15+.45*chip)+vec2(id-.5,f-.43)*.058);
 }else if(k==4||k==10){
   float oxide=weather*sat(smoothstep(.78,.92,damage.g)*(.35+.65*grime)+damage.r*.64+.25*wear);
   wear=oxide;
   rough=clamp(.139+.42*oxide+.12*stone.b,.15,.76);
   albedo=mix(albedo,vec3(.18,.052,.014)*(.65+stone.b),oxide);
   n=bump(n,relief*(.11+.74*oxide));
 }else if(k==8){
   // Sun-bleached board edges and abrasion around the hardware.
   float boundary=min(min(st.x,1.-st.x),min(st.y,1.-st.y));
   float rub=(1.-smoothstep(.0,.072,boundary))*(.24+.76*grit);
   albedo*=.12+2.31*damage.b;
   albedo=mix(albedo,vec3(.58,.364,.195),weather*rub*.52);
   albedo=mix(albedo,vec3(.25,.178,.109)*damage.b,wear*.88);
   rough=.43+wear*.29;
 }else {
   albedo*=.72+.38*stone.b+.15*grit;
   albedo=mix(albedo,vec3(.155,.103,.058),damage.r*weather*.48);
 }
 if(k==11){
   float slat=smoothstep(.22,.3,abs(fract(P.z/.085)-.5));
   albedo*=mix(.1+.9*slat,.54,smoothstep(.02,.12,fwidth(P.z)));
 }
 float sun=shadow(P+.024*geometric);
 // Bound the highlight frequency at distance on thin curved metal.
 rough=max(rough,.16+.34*smoothstep(.02,.57,length(fwidth(geometric))));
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
 // Offset into free space to avoid sampling the mesh's own voxel.
 float vis=texture(openSky,(P+.195*geometric)/vec3(18.,9.,36.)+vec3(.5,0.,.5)).r;
 float contact=smoothstep(.17,.91,vis);
 ao*=mix(1.,.24+.76*contact,occlusion);
 float skylight=pow(sat(.85*n.x+.18*n.y+.18),2.)*exp(-.13*(P.x+9.));
 vec3 ambient=vec3(.012,.018,.026)+bounce*gi*.41+vec3(.44,.59,.72)*skylight+vec3(.102,.138,.15)*max(n.y,0.);
 // Cool pool bounce below the sunny opening, warm light from the hanging shades.
 float poolSpill=exp(-.67*abs(P.y-1.))*sat(-n.x*sign(P.x))*(1.-smoothstep(12.,15.,abs(P.z)));
 ambient+=vec3(.017,.124,.121)*poolSpill*gi;
 vec3 radiance=ambient*albedo*ao;
 if(sun*nl>0.)radiance+=sun*nl*5.85*transmission(P)*(albedo+ggx(n,v,light,rough));
 if(clipWater < -10. && (k==2||k==3||k==4||k==10)){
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
   wet=k==4?.62:wet;
   float polished=(k==4?.33:.014)+fres*.36;
   float gloss=(.28+.95*wet)*(.94-.62*rough)*(.43+.57*ao);
   radiance+=vec3(.97,.96,.84)*polished*(.094+window*1.9+strip*.42)*(.67+grit*.41)*gloss;
   if(k==3 && r.x<-.08 && window>.0){
    vec2 hit=windowUV(P+r*(-9.-P.x)/r.x);
    vec2 lattice=abs(fract(hit*8.)-.5);
    float sash=1.-smoothstep(.31,.49,max(lattice.x,lattice.y));
    radiance+=textureLod(panel,hit,4.).rgb*sash*window*gloss*(.07+fres*.62);
   }
  }
 }
 if(k==6)radiance=vec3(3.16,1.62,.54);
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
 float phase=.94+2.56*pow(max(dot(normalize(ray),light),0.),5.);
 vec3 shafts=vec3(1.,.745,.415)*phase*lit/float(samples)*(1.-exp(-.064*len))*air;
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
 float aaWidth=min(.52,max(.015,.55*fwidth(floorUV.x)));
 float lane=1.-smoothstep(.098-aaWidth,.098+aaWidth,abs(mod(floorUV.x,2.8)-1.4));
 float seam=grout(floorUV*6.,.04);
 float caustic=a.b*b.b*3.+.16*(a.b+b.b);
 vec4 incident=texture2D(roomColor,screen*viewScale);
 float beam=min(1.,incident.a*1.25);
 vec3 lightTint=incident.rgb/0.6;
 float rim=min(basin.x-abs(u.x),basin.y-abs(u.y));
 vec3 poolLight=mix(vec3(.028,.165,.167),vec3(.041,.251,.228),smoothstep(.05,.82,rim));
 vec3 floorLight=poolLight*(.29+lightTint*(2.12+caustic*1.49))*(1.-.54*lane-.16*seam);
 floorLight*=.36+.64*smoothstep(0.,1.1,rim);
 floorLight+=beam*vec3(3.,2.5,1.5)*ggx(n,v,light,.14)*.44;
 vec3 base=film(haze(floorLight,P));
 vec2 uv=vec2(screen.x,1.-screen.y)+slope*vec2(.29,.44)*(.48+v.y);
 vec3 reflected=mix(vec3(.22,.36,.38),texture2D(mirror,clamp(uv,.003,.997)*mirrorScale).rgb,reflections);
 float fres=.334+.657*pow(1.-sat(dot(v,n)),2.7);
 gl_FragColor=vec4(illuminate(mix(base,reflected,fres),screen),1.);
}`;
