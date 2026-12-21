import{M as ve,V as Pe,B as We,a as Ve,S as R,A as Xe,P as Ye,D as je,L as ae,T as Ke,R as ge,b as Qe,N as He,c as Ze,O as Je,W as oe,d as Ue,e as $e,f as et,g as Z,h as Re,i as we,j as tt,k as ot,l as ze,C as Ie,m as I,n as Se,o as fe,F as at,p as rt,E as nt,q as _e,r as it,s as Be,Q as st,t as lt,u as ct,v as dt,w as ue,x as De,y as Fe,z as Ce}from"./three-rT-fAxXB.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))t(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&t(s)}).observe(document,{childList:!0,subtree:!0});function i(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function t(o){if(o.ep)return;o.ep=!0;const a=i(o);fetch(o.href,a)}})();function ft({width:n,length:e,level:i}){const t=new ve,o=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,c])=>new Pe(r*n/2,i,c*e/2,1)),a=o.map(r=>r.clone()),s=new Pe;return(r,c)=>{r.updateMatrixWorld(),t.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);let l=1,f=0,x=1,y=0;function k(w){const u=.5+.5*w.x/w.w,g=.5-.5*w.y/w.w;l=Math.min(l,u),f=Math.max(f,u),x=Math.min(x,g),y=Math.max(y,g)}for(let w=0;w<4;w++)a[w].copy(o[w]).applyMatrix4(t);for(let w=0;w<4;w++){const u=a[w],g=a[(w+1)%4];u.w>=r.near&&k(u),u.w<r.near!=g.w<r.near&&k(s.lerpVectors(u,g,(r.near-u.w)/(g.w-u.w)))}if(l>=1||x>=1||f<=0||y<=0||f<=l||y<=x)return!1;const{z:d,w:p}=c.viewport,m=Math.max(0,Math.floor((l-.045)*d)-2),v=Math.max(0,Math.floor((x-.065)*p)-2),P=Math.min(d,Math.ceil((f+.045)*d)+2),h=Math.min(p,Math.ceil((y+.065)*p)+2);return c.scissor.set(m,v,P-m,h-v),c.scissorTest=!0,!0}}const ut=`
varying vec2 st;
uniform sampler2D image,scatterMap;
uniform vec2 resolution;
float luma(vec3 c){return dot(c,vec3(.24,.64,.12));}
vec3 resolveEdge(vec2 p) {
  vec4 center=texture2D(image,p);
  if(center.a<.995)return center.rgb;
  vec2 px=1./resolution;
  vec4 a=texture2D(image,p+px*vec2(-1., 1.));
  vec4 b=texture2D(image,p+px);
  vec4 c=texture2D(image,p-px);
  vec4 d=texture2D(image,p+px*vec2(1.,-1.));
  if(min(min(a.a,b.a),min(c.a,d.a))<.995)return center.rgb;
  float nw=luma(a.rgb),ne=luma(b.rgb),sw=luma(c.rgb),se=luma(d.rgb);
  float y=luma(center.rgb);
  float lo=min(y,min(min(nw,ne),min(sw,se)));
  float hi=max(y,max(max(nw,ne),max(sw,se)));
  if(hi-lo<max(.048,.12*hi))return center.rgb;
  // Follow the tangent, not the normal, to avoid softening parallel mullions.
  vec2 tangent=vec2(nw+ne-sw-se,nw+sw-ne-se);
  float bias=.026*(nw+ne+sw+se)+.008;
  vec2 span=clamp(tangent/(min(abs(tangent.x),abs(tangent.y))+bias),-5.,5.)*px;
  vec3 middle=.5*(texture2D(image,p-span*.1667).rgb+texture2D(image,p+span*.1667).rgb);
  vec4 left=texture2D(image,p-span*.5);
  vec4 right=texture2D(image,p+span*.5);
  vec3 wide=.5*middle+.25*(left.rgb+right.rgb);
  float value=luma(wide);
  vec3 best=(value<lo||value>hi||min(left.a,right.a)<.995)?middle:wide;
  return mix(center.rgb,best,.89);
}
void main(){
  vec3 base=resolveEdge(st);
  vec3 veil=texture2D(scatterMap,st).rgb;
  gl_FragColor=vec4(base+veil*(1.-.67*base),1.);
}`;class mt{elapsed=0;times=[];reset(){this.elapsed=0,this.times.length=0}sample(e){if(e<=0){this.reset();return}if(this.elapsed+=e,this.times.push(e*1e3),this.elapsed<1.35)return;const i=this.times.length/this.elapsed;this.times.sort((o,a)=>o-a);const t=this.times[Math.ceil(.95*this.times.length)-1];return this.reset(),{fps:i,p95:t}}}function ht(n,e){const i=new Float32Array((e?640:1560)*3);let t=28;const o=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let r=0;r<i.length;r+=3)i.set([o()*16-8,o()*6.6+.56,o()*34-17],r);const a=new We;a.setAttribute("position",new Ve(i,3));const s=new R({uniforms:n,transparent:!0,blending:Xe,depthTest:!1,depthWrite:!1,vertexShader:`
    uniform float time,air;
    uniform vec2 resolution;
    uniform mat4 sunMatrix;
    uniform highp sampler2DShadow depthMap;
    varying float brightness;
    void main(){
      float phase=position.x*6.5+position.z*19.7;
      vec3 p=position+vec3(.18*sin(time*.25+phase),.36*cos(time*.18+phase),.19*sin(phase+time*.19));
      vec3 light=(sunMatrix*vec4(p,1.)).xyz*.5+.5;
      float lit=texture(depthMap,light);
      vec4 view=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*view;
      gl_PointSize=clamp(resolution.y*.008/max(1.,-view.z),1.15,5.);
      brightness=lit*air*(.56+.36*sin(time*.47+phase))*smoothstep(.4,1.2,-view.z)*(1.-smoothstep(7.,17.,-view.z));
    }`,fragmentShader:`
    uniform vec2 resolution,viewScale;
    uniform sampler2D backdropDepth;
    varying float brightness;
    void main(){
      if(texture2D(backdropDepth,viewScale*gl_FragCoord.xy/resolution).r<gl_FragCoord.z)discard;
      float fade=1.-smoothstep(.05,.48,length(gl_PointCoord-.5));
      gl_FragColor=vec4(1.,.89,.62,brightness*fade);
    }`});return new Ye(a,s)}const Te=`
attribute vec4 surface;
varying vec4 mat;
varying vec2 st;
varying vec3 P,N;
void main(){
 mat=surface;st=uv;
 P=(modelMatrix*vec4(position,1.)).xyz;
 N=mat3(modelMatrix)*normal;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,xe=`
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
`,pt=xe+`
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
}`,vt=xe+`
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
}`,gt=`
varying vec2 st;
uniform sampler2D image,scatterMap;
uniform vec2 viewScale;
void main(){
 vec3 base=texture2D(image,st*viewScale).rgb;
 vec3 veil=texture2D(scatterMap,st).rgb;
 gl_FragColor=vec4(base+veil*(1.-.67*base),1.);
}`,wt=xe+`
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
}`;async function xt(n,e){const i=new Uint8Array(await(await fetch(n)).arrayBuffer());if(i.length!==e[0]*e[1]*e[2]*4)throw Error("光照数据尺寸不符");const t=new je(i,...e);return t.magFilter=t.minFilter=ae,t.needsUpdate=!0,t}function bt(){let n=84211;const e=new Uint8Array(256*256*4);for(let t=0;t<e.length;t++)n=Math.imul(n,1664525)+1013904223>>>0,e[t]=n>>>24;const i=new Re(e,256,256);return i.wrapS=i.wrapT=ge,i.magFilter=ae,i.minFilter=we,i.generateMipmaps=!0,i.needsUpdate=!0,i}function qe(n,e,i,t){const o=new Je(-22,22,22,-22,1,68);o.position.copy(i).normalize().multiplyScalar(32),o.position.y+=4,o.lookAt(0,4,0),o.updateMatrixWorld();const a=new oe(t,t,{depthTexture:new Ue(t,t)});a.depthTexture.compareFunction=$e,a.depthTexture.minFilter=a.depthTexture.magFilter=ae;const s=new R({side:et,vertexShader:`attribute vec4 surface;varying float kind;
 void main(){kind=surface.w;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:"varying float kind;void main(){if(abs(kind-5.)<.1 || abs(kind-7.)<.1)discard;gl_FragColor=vec4(1.);}"}),r=new Z(e.geometry,s);return n.setRenderTarget(a),n.render(r,o),n.setRenderTarget(null),s.dispose(),{target:a,matrix:new ve().multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse)}}function yt(){const i=new Uint8Array(262144),t=new Float32Array(65536);let o=793;const a=()=>(o=Math.imul(o,16807)>>>0,o/4294967296);for(const l of[32,16,8,4]){const f=256/l,x=Float32Array.from({length:f*f},a),y=(d,p)=>x[d%f+p%f*f],k=d=>d*d*(3-2*d);for(let d=0;d<256;d++)for(let p=0;p<256;p++){const m=Math.floor(p/l),v=Math.floor(d/l),P=k(p/l-m),h=k(d/l-v);t[p+d*256]+=((y(m,v)*(1-P)+y(m+1,v)*P)*(1-h)+(y(m,v+1)*(1-P)+y(m+1,v+1)*P)*h)*Math.pow(l/32,.91)}}const s=(l,f)=>t[(l&255)+(f&255)*256],r=l=>Math.max(0,Math.min(255,128+1280*l));for(let l=0;l<256;l++)for(let f=0;f<256;f++){const x=4*(f+l*256);i[x]=r(s(f+1,l)-s(f-1,l)),i[x+1]=r(s(f,l+1)-s(f,l-1)),i[x+2]=255*Math.pow(Math.max(0,1-Math.abs(s(f,l)-1)*4),4),i[x+3]=255}const c=new Re(i,256,256);return c.magFilter=ae,c.minFilter=we,c.generateMipmaps=!0,c.wrapS=c.wrapT=ge,c.needsUpdate=!0,c}async function Ae(n){const e=await new Ke().loadAsync(n);return e.wrapS=e.wrapT=ge,e.minFilter=Qe,e.colorSpace=He,e}async function Mt(n){let e=new Uint8Array([255]),i=[1,1,1];if(typeof DecompressionStream<"u"){const o=await fetch(n);if(!o.ok||!o.body)throw new Error("无法读取遮蔽场");const a=o.body.pipeThrough(new DecompressionStream("gzip")),s=await new Response(a).arrayBuffer();if(s.byteLength!==8192*256)throw new Error("遮蔽场尺寸错误");e=new Uint8Array(s),i=[128,64,256]}const t=new je(e,...i);return t.format=Ze,t.minFilter=t.magFilter=ae,t.needsUpdate=!0,t}async function kt(n,e){const i=matchMedia("(pointer: coarse)").matches||innerWidth<700,[t,o,a,s]=await Promise.all([xt(e.field.url,e.field.size),Ae(e.maps.relief),Ae(e.maps.age),Mt(e.maps.visibility)]),r=new tt({canvas:n,powerPreference:"high-performance",alpha:!1,antialias:!1});r.info.autoReset=!1;const c=new ot(64,1,.05,90),l=c.clone(),f=new ze;f.background=new Ie(11389646);const x=new I(...e.sun).normalize(),y=new Z(e.geometry,new R),k=i?1536:3072,d=qe(r,y,x,k),p=ft(e.pool),m=new oe(1,1),v=new oe(1,1,{depthTexture:new Ue(1,1),samples:i?0:2}),P=new oe(1,1,{depthBuffer:!1}),h=new oe(1,1,{depthBuffer:!1}),w=new ze,u={value:new fe(1,1)},g=new Z(new Se(2,2),new R({uniforms:{viewScale:u,image:{value:v.texture},scatterMap:{value:P.texture}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:gt,depthTest:!1,depthWrite:!1}));g.frustumCulled=!1,g.renderOrder=-1,w.add(g);const b={viewScale:u,mirrorScale:{value:new fe(1,1)},ageMap:{value:a},reliefMap:{value:o},openSky:{value:s},weather:{value:1},occlusion:{value:1},fine:{value:1},aa:{value:1},panel:{value:e.glass},basin:{value:new I(e.pool.width*.5,e.pool.length*.5,e.pool.level)},slopes:{value:yt()},samples:{value:24},inverseVP:{value:new ve},roomColor:{value:v.texture},scatterMap:{value:P.texture},backdropDepth:{value:v.depthTexture},grain:{value:bt()},signMap:{value:e.map},depthMap:{value:d.target.depthTexture},sunMatrix:{value:d.matrix},probes:{value:t},light:{value:x},extent:{value:new I(...e.field.extent)},clipWater:{value:-100},time:{value:0},gi:{value:1},air:{value:.45},ev:{value:1.02},reflections:{value:1},softness:{value:.48/k},resolution:{value:new fe},mirror:{value:m.texture}},E=new Z(g.geometry,new R({uniforms:{image:{value:v.texture},resolution:b.resolution,scatterMap:b.scatterMap},vertexShader:g.material.vertexShader,fragmentShader:ut,depthTest:!1,depthWrite:!1}));E.frustumCulled=!1;const G=new R({uniforms:{image:{value:h.texture}},vertexShader:g.material.vertexShader,fragmentShader:"varying vec2 st;uniform sampler2D image;void main(){gl_FragColor=texture2D(image,st);}",depthTest:!1,depthWrite:!1}),J=g.material,q=new Z(g.geometry,new R({vertexShader:g.material.vertexShader,fragmentShader:vt,uniforms:b,depthTest:!1,depthWrite:!1}));q.frustumCulled=!1,y.material.dispose(),y.material=new R({uniforms:b,vertexShader:Te,fragmentShader:pt,side:at}),f.add(y);const V=new Z(new Se(e.pool.width,e.pool.length),new R({uniforms:b,vertexShader:Te,fragmentShader:wt}));V.rotation.x=-Math.PI/2,V.position.y=e.pool.level,w.add(V);const re=ht(b,i);w.add(re);const le=new mt;let ne=1,C="auto",N=1,Q=0,ce=!1,O=!1;function ie(){const F=Math.max(1,n.clientWidth),$=Math.max(1,n.clientHeight);c.aspect=F/$,c.fov=c.aspect<.75?78:64,c.updateProjectionMatrix();const X=Math.min(devicePixelRatio,2,Math.sqrt((C==="high"?33e5:C==="eco"?57e4:i?11e5:215e4)/F/$))*N;r.setSize(Math.round(F*X),Math.round($*X),!1),r.getDrawingBufferSize(b.resolution.value),v.setSize(n.width,n.height);const ee=C==="high"?.4:C==="eco"?.16:i?.225:.28;P.setSize(Math.max(1,Math.floor(n.width*ee)),Math.max(1,Math.floor(n.height*ee))),b.samples.value=C==="high"?44:C==="eco"?14:i?22:32;const L=C==="high"?.72:C==="eco"?.26:i?.415:.55;m.setSize(Math.max(1,Math.floor(n.width*L)),Math.max(1,Math.floor(n.height*L))),Q=0}const be=new ResizeObserver(ie);be.observe(n),ie();function ye(F){F.preventDefault(),ce=!0}function Me(){const F=qe(r,y,x,k);d.target.dispose(),d.target=F.target,b.depthMap.value=F.target.depthTexture,Q=0,ce=!1}n.addEventListener("webglcontextlost",ye),n.addEventListener("webglcontextrestored",Me);const de=new I;function Ge(F,$,ke=!1){if(ce)return;ne!==N&&(N=ne,ie()),b.time.value+=Math.min(F,.08),r.info.reset();const X=$||Q===0||O;if(X){O=i&&ke&&C!=="high";const L=O?C==="eco"?.66:.79:1;for(const j of[v,m]){const Ne=Math.max(1,Math.round(j.width*L)),Oe=Math.max(1,Math.round(j.height*L));j.viewport.set(0,0,Ne,Oe),j.scissor.copy(j.viewport),j.scissorTest=O}b.mirrorScale.value.set(m.viewport.z/m.width,m.viewport.w/m.height),u.value.set(v.viewport.z/v.width,v.viewport.w/v.height)}if(b.fine.value=O||C==="eco"?0:1,X&&(V.visible=p(c,m)),V.visible&&b.reflections.value&&X&&(l.copy(c),l.position.y=V.position.y*2-c.position.y,c.getWorldDirection(de),de.y*=-1,l.lookAt(de.add(l.position)),b.clipWater.value=V.position.y,r.setRenderTarget(m),r.render(f,l),r.setRenderTarget(null),b.clipWater.value=-100),X){r.setRenderTarget(v),r.render(f,c),b.inverseVP.value.multiplyMatrices(c.matrixWorld,c.projectionMatrixInverse),r.setRenderTarget(P),r.render(q,c);const L=b.aa.value>0&&!O&&C!=="eco";L&&(h.setSize(n.width,n.height),r.setRenderTarget(h),r.render(E,c)),g.material=L?G:J,r.setRenderTarget(null)}re.visible=C!=="eco"&&b.air.value>0,r.render(w,c),Q++;const ee=le.sample(F);if(ee){const{fps:L,p95:j}=ee;return C==="auto"&&Q>8&&(ne=L<42?Math.max(.62,N-.1):L>56&&j<22?Math.min(1,N+.05):N),{fps:Math.round(L),p95:j,shaded:[v.viewport.z,v.viewport.w],...r.info.render}}}return{camera:c,u:b,render:Ge,get needsRedraw(){return Q===0||O},resetStats(){le.reset()},setQuality(F){le.reset(),ne=1,C=F,F==="eco"&&h.setSize(1,1),N=1,ie()},dispose(){be.disconnect(),n.removeEventListener("webglcontextlost",ye),n.removeEventListener("webglcontextrestored",Me);for(const F of[d.target,m,a,o,s,v,re.geometry,re.material,P,q.material,b.slopes.value,e.glass,g.geometry,h,E.material,G,J,y.material,V.material,V.geometry,e.geometry,e.map,b.grain.value,t,r])F.dispose()}}}function Pt(n,e,i,t){const o=new Set;let a=!1,s=0,r,c=0,l=0,f=0,x=0,y=0,k=0,d=!0;const p=new AbortController,m={signal:p.signal},v=()=>{n.rotation.set(x,f,0,"YXZ"),d=!0};function P(u){s=(u+i.length)%i.length;const{eye:g,target:b}=i[s];n.position.set(...g),n.lookAt(...b);const E=new nt().setFromQuaternion(n.quaternion,"YXZ");return f=E.y,x=E.x,v(),{index:s,name:i[s].name}}P(0),e.addEventListener("pointerdown",u=>{r===void 0&&(e.setPointerCapture(u.pointerId),r=u.pointerId,c=u.clientX,l=u.clientY)},m),e.addEventListener("pointermove",u=>{if(u.pointerId!==r)return;const g=1.65/Math.max(320,Math.min(e.clientHeight,e.clientWidth));f+=(u.clientX-c)*g,x=rt.clamp(x+(u.clientY-l)*g,-1.43,1.43),v(),c=u.clientX,l=u.clientY},m),e.addEventListener("lostpointercapture",u=>{r===u.pointerId&&(r=void 0)},m),window.addEventListener("keydown",u=>{a&&!u.altKey&&!u.metaKey&&!u.ctrlKey&&o.add(u.code)},m),window.addEventListener("keyup",u=>o.delete(u.code),m);function h(){o.clear(),y=k=0,r=void 0}window.addEventListener("blur",h,m);function w(u){if(a){const b=q=>Number(o.has(q)),E=b("KeyD")-b("KeyA")+y,G=b("KeyS")-b("KeyW")+k,J=Math.min(u,.075)*3/Math.max(1,Math.hypot(E,G));if(E||G){const q=n.position.clone();q.x+=(Math.cos(f)*E+Math.sin(f)*G)*J,t(q)&&(n.position.x=q.x),q.x=n.position.x,q.z+=(Math.cos(f)*G-Math.sin(f)*E)*J,t(q)&&(n.position.z=q.z),d=!0}}const g=d;return d=!1,g}return{show:P,step:w,get index(){return s},get walking(){return a},setWalk(u){h(),a=u,u||P(s)},stick(u,g){y=u,k=g},dispose(){p.abort()}}}function zt(){let n,e=!1;async function i(){if(!n){n=new AudioContext;const t=n.createBuffer(2,n.sampleRate*5,n.sampleRate);for(let l=0;l<2;l++){const f=t.getChannelData(l);for(let x=0;x<f.length;x++)f[x]=Math.random()*2-1}const o=n.createBufferSource();o.buffer=t,o.loop=!0;const a=n.createBiquadFilter();a.frequency.value=360;const s=n.createOscillator(),r=n.createGain(),c=n.createGain();s.frequency.value=.145,r.gain.value=136,c.gain.value=.17,s.connect(r).connect(a.frequency),s.start(),o.connect(a).connect(c).connect(n.destination),o.start()}return e=!e,e?await n.resume():await n.suspend(),e}return{toggle:i,background(){e&&(document.hidden?n?.suspend():n?.resume())},dispose(){n?.close()}}}function St(){const n=document.createElement("canvas");n.width=n.height=768;const e=n.getContext("2d");e.scale(1.5,1.5);const i="#29342e",t="#238589",o="#76ccbe",a="#efac42",s="#fff0c1",r="#d35b28",c="#255170";e.strokeStyle=i,e.lineWidth=2.3;function l(d,p){e.fillStyle=p,e.fill(d),e.stroke(d)}function f(d,p,m,v){const P=new Path2D;P.arc(d,p,m,0,2*Math.PI),l(P,v)}function x(d,p,m,v,P){const h=new Path2D;h.rect(d,p,m,v),l(h,P)}function y(d,p){const m=new Path2D;m.moveTo(d[0],d[1]);for(let v=2;v<d.length;v+=2)m.lineTo(d[v],d[v+1]);m.closePath(),l(m,p)}e.translate(256,256),x(-256,-256,512,512,t);for(let d=0;d<40;d++){e.rotate(Math.PI/20);const p=Math.tan(Math.PI/40);y([0,0,370,-370*p,370,370*p],[s,"#efc880","#f5e7ba","#f9d89e"][d%4])}for(const[d,p]of[[207,t],[201,s],[194,c],[182,o]])f(0,0,d,p);for(let d=0;d<32;d++)e.rotate(Math.PI/16),y([0,0,181,-17.8,181,17.8],[o,s,"#51acaa","#c9e7c4"][d%4]),y([42,-12,d%2?125:168,0,42,12],d%2?a:s),d%2===0&&f(188,0,5,a);f(0,0,87,c),f(0,0,80,a),f(0,0,72,r),f(0,0,64,"#ffba39"),f(0,0,55,"#fff196");for(let d=0;d<5;d++){const p=new Path2D,m=13+d*20;p.moveTo(-256,m+102),p.bezierCurveTo(-123,m+108,-105,m-10,0,m+10),p.bezierCurveTo(90,m+22,161,m+122,256,m+48),p.lineTo(256,256),p.lineTo(-256,256),p.closePath(),l(p,[s,t,o,c,"#509c94"][d])}for(let d=0;d<4;d++){e.rotate(Math.PI*.5),x(-256,215,512,41,c),x(-256,215,512,6,a);for(let p=-4;p<4;p++){const m=54*p+27;y([m-26,235,m,224,m+26,235,m,246],p%2===0?o:s)}x(-256,248,512,7,a)}for(let d=0;d<4;d++)e.rotate(Math.PI*.5),y([224,218,218,224,99,224,224,99],t),y([214,214,137,214,214,137],a),f(191,191,15,r),f(235,235,14,s);const k=new _e(n);return k.minFilter=we,k.anisotropy=2,k}class Dt{parts=[];add(e,i,t,o=0,a=[0,0,0]){if(e.rotateX(a[0]),e.rotateY(a[1]),e.rotateZ(a[2]),e.translate(...i),!e.attributes.position.array.every(Number.isFinite))throw Error(JSON.stringify([e.type,i,a]));const s=e.attributes.position.count,r=new Float32Array(s*4),c=new Ie(t);for(let l=0;l<s;l++)r.set([c.r,c.g,c.b,o],4*l);e.setAttribute("surface",new Ve(r,4)),this.parts.push(e),e.index||e.setIndex(Array.from({length:s},(l,f)=>f))}box(e,i,t,o=0,a){this.add(new it(...i),e,t,o,a)}bar(e,i,t,o,a=0,s=8){const r=new I(...i).sub(new I(...e)),c=new Be(t,t,r.length(),s,1,t<.095);c.applyQuaternion(new st().setFromUnitVectors(new I(0,1,0),r.normalize())),this.add(c,[(e[0]+i[0])/2,(e[1]+i[1])/2,(e[2]+i[2])/2],o,a)}finish(){const e=lt(this.parts);return this.parts.forEach(i=>i.dispose()),this.parts=[],e}}const z="#e6d8ba",_="#d7c8a3",Y="#29706e",W="#143a3c",S="#39534f",T="#b67943",me="#9a4727",H="#121e21",Le="#ea5623",K=1,B=2,Ee=3,D=4,Ft=5,Ct=6,Tt=7,he=8,qt=9,A=10,At=11,Lt=12,U=Math.PI;function Et(){const n=new Dt,e=n.box.bind(n),i=n.bar.bind(n);e([0,-1.7,0],[18,.1,36],Y,B);for(const t of[-1,1]){e([t*7.3,-.87,0],[3.4,1.74,36],z,Ee),e([0,-.87,t*16],[11.2,1.74,4],z,Ee),e([t*5.7,.03,0],[.28,.06,28.4],z,B),e([0,.03,t*14.1],[11.2,.06,.3],z,B),e([t*6.12,.003,0],[.16,.01,28.5],W,4),e([t*6.12,.011,0],[.18,.012,28.1],S,At),e([t*5.885,.006,0],[.062,.01,28.4],T,A),e([0,.006,t*14.37],[11.86,.01,.062],T,A);for(const o of[-8.99,8.99])e([o,1,t*9],[.18,2,18],Y,B);e([0,1,t*18],[18,2,.22],Y,B),e([0,5.5,t*18],[18,7,.22],z,K);for(const o of[.14,1.78,2.01,6.6,8.45]){const a=o===1.78?z:o<2.1?W:_;e([0,o,t*17.84],[18,.105,.17],a);for(const s of[-8.84,8.84])(o<2.1||o>8)&&e([s,o,t*9],[.16,.105,18],a)}for(const o of[-6.7,-4.7,4.7,6.7]){e([o,1.28,t*17.72],[1.65,2.56,.32],_),e([o,1.23,t*17.53],[1.36,2.46,.1],H),e([o,1.19,t*17.46],[1.24,2.36,.085],S,he);for(let a=0;a<8;a++)e([o,1.51+a*.078,t*17.4],[.96,.044,.07],W);e([o+.45,1.04,t*17.37],[.16,.04,.14],T,D)}e([0,3.6,t*17.845],[8.6,1.6,.01],W,Tt),i([0,5.53,t*17.86],[0,5.53,t*17.62],.81,S,D,48),i([0,5.53,t*17.62],[0,5.53,t*17.6],.742,z,0,48);for(let o=0;o<12;o++){const a=o*U/6;i([.56*Math.sin(a),5.53+.56*Math.cos(a),t*17.56],[.67*Math.sin(a),5.53+.67*Math.cos(a),t*17.56],.029,H)}i([0,5.53,t*17.54],[-.42,5.86,t*17.54],.031,H),i([0,5.53,t*17.54],[.27,5.77,t*17.54],.05,H);for(let o=-8;o<=8;o+=2)e([o,7.5,t*17.83],[1.51,1.27,.12],W,8)}e([0,9.17,0],[18,.34,36],_,K);for(const t of[-1,1]){for(let o=4.8;o<=8;o+=1.2)e([t*o,8.9,0],[.12,.24,36],S);e([t*4,8.65,0],[.38,.55,36],W),e([t*4,8.35,0],[.49,.08,36],T,A),e([t*4,8.45,0],[.56,.044,36],T,A)}e([9,5.5,0],[.22,7,36],z,K);for(let t=-15;t<=15;t+=6){e([0,8.81,t],[7.76,.1,5.86],z,qt);for(const o of[-1,1])e([0,8.705,t+o*2.85],[7.8,.085,.08],T,A),e([o*3.71,8.705,t],[.07,.085,5.7],T,A);e([-9,5.5,t],[.09,7,6],z,Ft);for(const o of[-1,1]){let a=o*8.77;e([a,2.1,t],[.47,.21,5.28],_);for(const r of[-2.635,2.635])e([a,5.5,t+r],[.52,7,.75],z,K);e([a,8.65,t],[.59,.71,5.2],z,K);const s=new ct;s.moveTo(-2.25,5.9),s.absarc(0,5.9,2.25,U,0,!0),s.lineTo(2.25,8.4),s.lineTo(-2.25,8.4),s.closePath(),n.add(new dt(s,{depth:.4,bevelEnabled:!1}),[a-.2,0,t],z,K,[0,U/2,0]),n.add(new ue(2.25,.117,6,32,U),[a-o*.24,5.9,t],_,0,[0,U/2,0]);for(const r of[-2.25,2.25])e([a-o*.24,4,t+r],[.18,3.83,.18],_);n.add(new ue(2.24,.044,5,32,U),[a-o*.353,5.9,t],T,A,[0,U/2,0]);for(const r of[-2.24,2.24])e([a-o*.353,4,t+r],[.07,3.82,.075],T,A);if(e([a-o*.14,2.005,t],[.34,.046,5.39],T,A),o===-1){for(let r=-3;r<=3;r++){let c=r*.5625,l=3.8+Math.sqrt(2.25**2-c*c);e([-8.81,2.1+l/2,t+c],[.105,l,r%2?.032:.065],S,D)}for(let r=2.85;r<8.1;r+=.76)e([-8.81,r,t],[.095,Math.abs(r-5.9)<.1?.1:.04,2*Math.sqrt(2.25**2-Math.max(0,r-5.9)**2)],S,D)}else{e([8.86,4,t],[.04,3.7,4.4],Y,B);for(let r=-2;r<=2;r++)e([8.81,4,t+r*.84],[.06,3.7,.076],W);for(let r=-4;r<=4;r++){const c=2.04-Math.abs(r)*.078,l=r*.324;i([8.69,5.9,t],[8.69,5.9+c*Math.cos(l),t+c*Math.sin(l)],.034,T,A,5)}i([8.78,5.9,t],[8.62,5.9,t],.46,T,A,20),i([8.62,5.9,t],[8.6,5.9,t],.37,W,D,20),e([8.72,5.81,t],[.15,.13,4.52],T,A);for(let r=0;r<4;r++)e([8.8,2.55+r*.99,t],[.12,.036,4.37],T,A)}for(let r=0;r<3;r++)e([o*(8.04+r*.155),.48,t],[.141,.065,3.66],me,he),e([o*8.39,.72+.16*r,t],[.065,.135,3.66],me,he);for(let r of[-1.54,1.54]){for(let c of[8.04,8.34])e([o*c,.24,t+r],[.062,.48,.07],W);e([o*8.18,.425,t+r],[.56,.06,.07],W)}}for(const o of[-5.9,0,5.9])i([o,8.89,t],[o,6.8,t],.018,H),n.add(new Be(.09,.38,.29,14),[o,6.7,t],S,D),i([o,6.55,t],[o,6.51,t],.34,z,Ct,14)}for(let t=-17.78;t<=18;t+=5.92){for(const o of[-1,1]){e([o*8.29,4.5,t],[.48,9,.53],_,K),e([o*8.29,1,t],[.61,2,.64],Y,B);for(let a of[.17,1.95,6.54,6.78,8.51])e([o*8.29,a,t],[.75,.15,.72],a===1.95?W:z);i([o*8,5.5,t],[o*5.71,7.47,t],.083,S,D),i([o*7.97,6.25,t],[o*6.43,7.5,t],.044,S,D)}for(let o of[7.51,8.55])e([0,o,t],[16.5,.155,.18],S,D);for(let o=0;o<20;o++){const a=-8+o*.8;i([a,7.51+o%2,t],[a+.8,8.51-o%2,t],.043,S,D),o%2===0&&e([a,8.04,t],[.067,1,.07],S)}}for(let t of[-7.6,7.6,7.8])i([t,7.21,-18],[t,7.21,18],.074,me,D);for(const[t,o]of[[-7.9,-5.94],[7.9,5.91],[7.9,-11.84],[-7.9,11.83],[7.9,0]]){n.add(new ue(.44,.097,8,32),[t,1.47,o],Le,Lt,[0,U/2,0]);const a=[];for(let s=0;s<32;s++){const r=2*U*s/32,c=Math.sin(2*r)**2,l=.531+.078*c;a.push(new I(-Math.sign(t)*.019,l*Math.sin(r)-c*.037,l*Math.cos(r)))}n.add(new De(new Fe(a,!0),32,.012,4,!0),[t,1.47,o],z),e([t+Math.sign(t)*.062,1.85,o],[.15,.26,.11],S,D),e([t,1.8,o],[.25,.035,.11],S,D)}for(const[t,o]of[[-1,10.4],[1,6.5],[-1,-7],[1,-12]]){for(const a of[-.34,.34]){const s=[[5.29,-1,o+a],[5.29,.43,o+a],[5.4,.69,o+a],[5.71,.74,o+a],[5.91,.59,o+a],[5.94,0,o+a]];n.add(new De(new Fe(s.map(([r,c,l])=>new I(t*r,c,l))),21,.037,8,!1),[0,0,0],"#b7cecb",D),i([t*5.94,0,o+a],[t*5.94,.08,o+a],.1,S,D)}for(const a of[.03,-.29,-.61])e([t*5.29,a,o],[.13,.046,.7],S,D)}for(let t=-4.2;t<5;t+=2.8)e([t,.28,-14.64],[.38,.56,.53],z,B),e([t,.615,-14.5],[.83,.12,.98],_),e([t,.692,-14.5],[.78,.04,.92],Y),i([t-.29,.48,-14.05],[t+.29,.48,-14.05],.03,S,D);for(const t of[-9.5,8.6]){let o=function(a){return[a,3.32+a*a*.017,t]};for(let a=-14;a<=14;a++){const s=a*.55;i(o(s-.275),o(s+.275),.011,H);const[r,c,l]=o(s),f=new We;f.setAttribute("position",new Ce([r-.225,c-.008*s,l,r,c-.53,l+.075*Math.sin(a),r+.225,c+.008*s,l],3)),f.setAttribute("uv",new Ce([0,1,.5,0,1,1],2)),f.computeVertexNormals(),f.setIndex([0,1,2,2,1,0]),n.add(f,[0,0,0],[Le,z,Y,z][(a+16)%4])}}return n.finish()}function Wt(){const n=document.createElement("canvas");n.width=1536,n.height=288;const e=n.getContext("2d");e.fillStyle="#fff",e.font="bold 128px Georgia,serif",e.textAlign="center",e.fillText("B A I N S   D U   M I D I",768,182);for(const i of[39,226])e.fillRect(135,i,1266,5);return{geometry:Et(),maps:{age:"./materials/age.webp",relief:"./materials/relief.webp",visibility:"./midi.visibility"},map:new _e(n),glass:St(),field:{url:"./midi.rgb",size:[19,10,37],extent:[18.43,9.445,36.445]},sun:[-1,.49,.55],pool:{width:11.2,length:28,level:-.19}}}const pe=[{name:"池畔",eye:[-3.72,1.58,15.94],target:[1.2,1.92,-5]},{name:"拱窗",eye:[6.83,1.64,9.8],target:[-6.8,3.4,.1]},{name:"浅水端",eye:[1.35,1.42,-15.8],target:[-1,1.96,3]},{name:"长廊",eye:[-6.88,1.62,-11.2],target:[-4.2,1.85,1]},{name:"窗下",eye:[-6.53,1.24,13.77],target:[-8.78,1.5,10.88]}];function Vt(n){const e=Math.abs(n.x),i=Math.abs(n.z);return!(e>7.49||i>17.04||e<6.36&&i<14.46||n.z<-14&&n.z>-15.55&&e<5.05)}const M=n=>document.querySelector(n),se=M("canvas"),te=n=>M("#"+n);async function jt(){const n=await kt(se,Wt()),e=Pt(n.camera,se,pe,Vt),i=zt(),t=M("aside"),o=M("#joystick"),a=M("#hint");let s=!0,r=!0,c=!0;const l=te("motion");l.checked=!matchMedia("(prefers-reduced-motion: reduce)").matches;function f(h){if(e.walking)return;s=!0;const{index:w,name:u}=e.show(e.index+h);M("#counter").textContent=String(w+1).padStart(2,"0"),M("#caption").textContent=u,M(".track span").style.width=(w+1)/pe.length*100+"%"}M("#count").textContent=String(pe.length).padStart(2,"0"),f(0),M("#prev").onclick=()=>f(-1),M("#next").onclick=()=>f(1);function x(h){t.hidden=!h,M("#tune").setAttribute("aria-expanded",String(h))}M("#tune").onclick=()=>x(t.hidden),M("#close").onclick=()=>x(!1),se.addEventListener("pointerdown",()=>x(!1));for(const h of["ev","air","gi","reflections","weather","occlusion","aa"]){const w=te(h);w.oninput=()=>{n.u[h].value=h==="ev"?Number(w.value):w.checked?h==="air"?.45:1:0,s=!0}}te("quality").onchange=()=>{const h=te("quality").value;te("aa").disabled=h==="eco",M("#aa-label").textContent=h==="eco"?"抗锯齿（节能档关闭）":"边缘抗锯齿",n.setQuality(h),s=!0},M("#audio").onclick=async()=>{M("#audio").setAttribute("aria-pressed",String(await i.toggle()))},M("#screen").hidden=!document.fullscreenEnabled,M("#screen").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()};const y=matchMedia("(any-pointer: coarse)").matches;let k;function d(){k=void 0,e.stick(0,0),M("#joystick div").style.transform=""}function p(){e.setWalk(!e.walking);const h=e.walking;d(),document.body.classList.toggle("walking",h),o.hidden=!h,M("#walk span").textContent=h?"返回取景":"自由漫游",a.textContent=h?y?"左侧移动 · 右侧环顾":"W A S D 移动 · 拖动环顾":"拖动环顾"}M("#walk").onclick=p,window.addEventListener("keydown",h=>{h.key==="Escape"&&(t.hidden?e.walking&&p():x(!1)),t.hidden&&h.key==="ArrowLeft"&&f(-1),t.hidden&&h.key==="ArrowRight"&&f(1)}),o.onpointerdown=h=>{k===void 0&&(k=h.pointerId,o.setPointerCapture(k),m(h))};function m(h){if(k!==h.pointerId)return;const w=o.getBoundingClientRect();let u=h.clientX-w.left-w.width/2,g=h.clientY-w.top-w.height/2;const b=Math.max(1,Math.hypot(u,g)/34);u/=b,g/=b,e.stick(u/34,g/34),M("#joystick div").style.transform="translate("+u+"px,"+g+"px)"}o.onpointermove=m,o.onlostpointercapture=h=>{h.pointerId===k&&d()},window.addEventListener("blur",d);let v=performance.now();document.addEventListener("visibilitychange",()=>{r=!document.hidden,i.background(),n.resetStats(),v=performance.now(),s=!0}),window.addEventListener("resize",()=>s=!0),se.addEventListener("webglcontextrestored",()=>s=!0);function P(h){const w=(h-v)/1e3;if(v=h,r){const u=e.step(w);if(l.checked||s||u||n.needsRedraw){const g=n.render(l.checked?w:0,s||u,u&&!s);l.checked?g&&(M("#stats").textContent=g.fps+" FPS · P95 "+g.p95.toFixed(1)+` ms
建筑 `+g.shaded.join("×")+" · "+g.calls+" 次绘制"):M("#stats").textContent="静态按需渲染",s=!1,c&&(c=!1,M("#loading").hidden=!0)}}requestAnimationFrame(P)}l.onchange=()=>{s=!0,n.resetStats(),l.checked&&(M("#stats").textContent="正在采样…")},requestAnimationFrame(P)}jt().catch(n=>{console.error(n),M("#loading span").textContent="无法启动三维场景，请确认浏览器已启用 WebGL 2，刷新后重试。"});
