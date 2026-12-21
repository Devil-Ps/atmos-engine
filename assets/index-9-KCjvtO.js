import{M as Z,V as ze,W as oe,a as ae,B as Ge,b as Be,S as V,A as Ze,P as Je,D as Oe,L as le,c as pe,R as Pe,d as Ne,e as $e,T as et,f as tt,N as ot,O as at,g as He,h as rt,i as it,j as Q,k as I,l as nt,m as st,n as qe,C as Xe,o as Re,F as lt,H as ct,U as dt,p as ht,E as ft,q as Ke,r as ut,s as Ye,Q as pt,t as mt,u as vt,v as gt,w as be,x as je,y as We,z as Ee}from"./three-CnRYHg4j.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))e(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&e(s)}).observe(document,{childList:!0,subtree:!0});function i(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function e(o){if(o.ep)return;o.ep=!0;const a=i(o);fetch(o.href,a)}})();function wt({width:r,length:t,level:i}){const e=new Z,o=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([n,h])=>new ze(n*r/2,i,h*t/2,1)),a=o.map(n=>n.clone()),s=new ze;return(n,h)=>{n.updateMatrixWorld(),e.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let c=1,d=0,m=1,b=0;function M(w){const l=.5+.5*w.x/w.w,v=.5-.5*w.y/w.w;c=Math.min(c,l),d=Math.max(d,l),m=Math.min(m,v),b=Math.max(b,v)}for(let w=0;w<4;w++)a[w].copy(o[w]).applyMatrix4(e);for(let w=0;w<4;w++){const l=a[w],v=a[(w+1)%4];l.w>=n.near&&M(l),l.w<n.near!=v.w<n.near&&M(s.lerpVectors(l,v,(n.near-l.w)/(v.w-l.w)))}if(c>=1||m>=1||d<=0||b<=0||d<=c||b<=m)return!1;const{z:f,w:u}=h.viewport,p=Math.max(0,Math.floor((c-.045)*f)-2),x=Math.max(0,Math.floor((m-.065)*u)-2),k=Math.min(f,Math.ceil((d+.045)*f)+2),F=Math.min(u,Math.ceil((b+.065)*u)+2);return h.scissor.set(p,x,k-p,F-x),h.scissorTest=!0,!0}}const Se=`
uniform float ev, packedLight, bloom;
vec3 storeLight(vec3 c){
 c=clamp(c,0.,64.);
 return packedLight>.5?sqrt(c*.125):c;
}
vec3 readLight(vec3 c){return packedLight>.5?c*c*8.:c;}
vec3 displayLight(vec3 light){
 vec3 v=max(light*ev-.006,0.);
 // Soft highlight shoulder with a small desaturation above diffuse white.
 float peak=max(v.r,max(v.g,v.b));
 v=mix(v,vec3(dot(v,vec3(.24,.68,.08))),.17*smoothstep(1.6,6.,peak));
 vec3 film=clamp((v*(2.51*v+.03))/(v*(2.43*v+.59)+.14),0.,1.);
 return mix(vec3(.013,.029,.04),vec3(1.,.972,.942),sqrt(film));
}
vec3 sceneColor(vec3 source,vec3 veil){
 return displayLight(readLight(source)+veil);
}
`,xt=[[-.29,-.22],[.29,.22],[-.22,.35],[.22,-.35],[.46,-.08],[-.46,.08],[.06,.46],[-.06,-.46],[0,0]];function yt(r,t){return t?9:r?3:5}class bt{targets=[0,1].map(()=>new oe(1,1,{depthBuffer:!1}));next=0;previous=new Z;vp=new Z;original=new Z;valid=!1;phase=0;count=0;uniforms={historyMap:{value:this.targets[1].texture},reprojection:{value:new Z},historyWeight:{value:0},reproject:{value:0},jitter:{value:new ae}};get pending(){return this.count>0}get target(){return this.targets[this.next]}reset(t=!1){if(this.valid=!1,this.phase=this.count=0,t)for(const i of this.targets)i.setSize(1,1)}begin(t,i,e,o,a){t.updateMatrixWorld(),this.original.copy(t.projectionMatrix),this.vp.multiplyMatrices(this.original,t.matrixWorldInverse);const s=this.uniforms,n=this.valid&&!this.vp.equals(this.previous);s.reproject.value=n?1:0,s.historyWeight.value=this.valid?n?.72:this.phase/(this.phase+1):0,n&&s.reprojection.value.copy(this.vp).invert().premultiply(this.previous),a?this.count=o:this.count===0&&(this.count=o);const h=a?this.phase%(o-1):o-this.count,[c,d]=xt[h===o-1?8:h];s.jitter.value.set(c/i,d/e),t.projectionMatrix.elements[8]+=2*c/i,t.projectionMatrix.elements[9]+=2*d/e,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),this.target.setSize(i,e),s.historyMap.value=this.targets[1-this.next].texture,a||this.count--,this.phase=a?(this.phase+1)%(o-1):Math.min(o-1,h+1)}finish(t){this.previous.copy(this.vp),this.valid=!0,this.next=1-this.next,t.projectionMatrix.copy(this.original),t.projectionMatrixInverse.copy(this.original).invert()}dispose(){for(const t of this.targets)t.dispose()}}const Mt=Se+`
varying vec2 st;
uniform sampler2D image,scatterMap,historyMap,backdropDepth;
uniform mat4 reprojection;
uniform float historyWeight,reproject;
uniform vec2 resolution,jitter;
float logDepth(float d){return clamp(-log2(max(1.-d+.000556,.000556))/11.,0.,1.);}
void main(){
 vec4 center=texture2D(image,st);
 // Water has its own animated shader. Never accumulate underwater light data.
 if(center.a<.995){gl_FragColor=vec4(0.);return;}
 float z=texture2D(backdropDepth,st).r;
 vec3 veil=texture2D(scatterMap,st).rgb;
 vec3 color=sceneColor(center.rgb,veil);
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
       vec3 c=tap.a>.99?sceneColor(tap.rgb,veil):color;
       lo=min(lo,c);hi=max(hi,c);
     }
     old.rgb=clamp(old.rgb,lo-.014,hi+.014);
   }
   color=mix(color,old.rgb,old.a>.001?weight:0.);
 }
 gl_FragColor=vec4(color,logDepth(z));
}`;class kt{elapsed=0;times=[];reset(){this.elapsed=0,this.times.length=0}sample(t){if(t<=0){this.reset();return}if(this.elapsed+=t,this.times.push(t*1e3),this.elapsed<1.35)return;const i=this.times.length/this.elapsed;this.times.sort((o,a)=>o-a);const e=this.times[Math.ceil(.95*this.times.length)-1];return this.reset(),{fps:i,p95:e}}}function zt(r,t){const i=new Float32Array((t?640:1560)*3);let e=28;const o=()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296);for(let n=0;n<i.length;n+=3)i.set([o()*16-8,o()*6.6+.56,o()*34-17],n);const a=new Ge;a.setAttribute("position",new Be(i,3));const s=new V({uniforms:r,transparent:!0,blending:Ze,depthTest:!1,depthWrite:!1,vertexShader:`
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
    }`});return new Je(a,s)}async function Pt(r,t){const i=new Uint8Array(await(await fetch(r)).arrayBuffer());if(i.length!==t[0]*t[1]*t[2]*4)throw Error("光照数据尺寸不符");const e=new Ne(i,...t);return e.magFilter=e.minFilter=le,e.needsUpdate=!0,e}function St(){let r=84211;const t=new Uint8Array(256*256*4);for(let e=0;e<t.length;e++)r=Math.imul(r,1664525)+1013904223>>>0,t[e]=r>>>24;const i=new Oe(t,256,256);return i.wrapS=i.wrapT=Pe,i.magFilter=le,i.minFilter=pe,i.generateMipmaps=!0,i.needsUpdate=!0,i}function Dt(r,t,i,e,o){const a=Math.ceil(.53*o.length()),s=new at(-a,a,a,-a,.1,3*a);s.position.copy(i).normalize().multiplyScalar(1.5*a),s.position.y+=o.y*.5,s.lookAt(0,o.y*.5,0),s.updateMatrixWorld();const n=new oe(e,e,{depthTexture:new He(e,e)});n.depthTexture.compareFunction=rt,n.depthTexture.minFilter=n.depthTexture.magFilter=le;const h=new V({side:it,vertexShader:`attribute vec4 surface;varying float kind;
 void main(){kind=surface.w;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:"varying float kind;void main(){if(abs(kind-5.)<.1 || abs(kind-7.)<.1)discard;gl_FragColor=vec4(1.);}"}),c=new Q(t.geometry,h);return r.setRenderTarget(n),r.render(c,s),r.setRenderTarget(null),h.dispose(),{target:n,matrix:new Z().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)}}function Ft(){const i=new Uint8Array(262144),e=new Float32Array(65536);let o=793;const a=()=>(o=Math.imul(o,16807)>>>0,o/4294967296);for(const c of[32,16,8,4]){const d=256/c,m=Float32Array.from({length:d*d},a),b=(f,u)=>m[f%d+u%d*d],M=f=>f*f*(3-2*f);for(let f=0;f<256;f++)for(let u=0;u<256;u++){const p=Math.floor(u/c),x=Math.floor(f/c),k=M(u/c-p),F=M(f/c-x);e[u+f*256]+=((b(p,x)*(1-k)+b(p+1,x)*k)*(1-F)+(b(p,x+1)*(1-k)+b(p+1,x+1)*k)*F)*Math.pow(c/32,.91)}}const s=(c,d)=>e[(c&255)+(d&255)*256],n=c=>Math.max(0,Math.min(255,128+1280*c));for(let c=0;c<256;c++)for(let d=0;d<256;d++){const m=4*(d+c*256);i[m]=n(s(d+1,c)-s(d-1,c)),i[m+1]=n(s(d,c+1)-s(d,c-1)),i[m+2]=255*Math.pow(Math.max(0,1-Math.abs(s(d,c)-1)*4),4),i[m+3]=255}const h=new Oe(i,256,256);return h.magFilter=le,h.minFilter=pe,h.generateMipmaps=!0,h.wrapS=h.wrapT=Pe,h.needsUpdate=!0,h}async function _e(r){const t=await new et().loadAsync(r);return t.wrapS=t.wrapT=Pe,t.minFilter=tt,t.colorSpace=ot,t}async function Tt(r){let t=new Uint8Array([255]),i=[1,1,1];if(typeof DecompressionStream<"u"){const o=await fetch(r);if(!o.ok||!o.body)throw new Error("无法读取遮蔽场");const a=o.body.pipeThrough(new DecompressionStream("gzip")),s=await new Response(a).arrayBuffer();if(s.byteLength!==8192*256)throw new Error("遮蔽场尺寸错误");t=new Uint8Array(s),i=[128,64,256]}const e=new Ne(t,...i);return e.format=$e,e.minFilter=e.magFilter=le,e.needsUpdate=!0,e}const Lt={plaster:1,tile:2,deck:3,metal:4,glass:5,lamp:6,print:7,wood:8,skylight:9,gilt:10,grate:11,ring:12};async function Ct(r){const[t,i]=await Promise.all([_e(r.age),_e(r.relief)]),e=St();return{uniforms:{ageMap:{value:t},reliefMap:{value:i},signMap:{value:r.sign??null},grain:{value:e},weather:{value:r.weathering??1},tileScale:{value:new ae(...r.tileMeters??[.16,1/2.72])}},dispose(){t.dispose(),i.dispose(),e.dispose(),r.sign?.dispose()}}}const At=`
uniform sampler2D signMap,reliefMap,ageMap;
uniform vec2 tileScale;
uniform float weather;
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

struct Finish {vec3 albedo;vec3 normal;float rough;float wet;float wear;float grit;float variation;};
Finish getFinish(int k,vec3 n,vec2 uv){
 vec3 ax=abs(n);
 vec3 albedo=mat.rgb;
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
   vec2 t=uv/(k==2?tileScale.x:tileScale.y);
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
    if(all(lessThan(abs(P.xz),basin.xy)))albedo=vec3(.09,.31,.33);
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

 return Finish(albedo,n,rough,wet,wear,grit,f);
}
`;async function qt(r,t,i,e){const o=i.irradiance,[a,s]=await Promise.all([o?Pt(o.url,o.size):null,i.visibility?Tt(i.visibility):null]),n=new I(...i.sun).normalize(),h=new I(...i.room),c=()=>Dt(r,t,n,e,h);let d=c();const m={openSky:{value:s},occlusion:{value:s?1:0},panel:{value:i.glass??null},glazing:{value:i.glass?1:0},windows:{value:new ze(...i.windows??[6,4.6,2.1,6.08])},depthMap:{value:d.target.depthTexture},sunMatrix:{value:d.matrix},probes:{value:a},light:{value:n},roomSize:{value:h},extent:{value:new I(...o?.extent??i.room)},gi:{value:a?1:0},air:{value:i.shafts??.45},ev:{value:i.exposure??1.02},sunPower:{value:i.sunPower??5.85},bloom:{value:i.bloom??.085},softness:{value:.48/e}};return{uniforms:m,restore(){d.target.dispose(),d=c(),m.depthMap.value=d.target.depthTexture,m.sunMatrix.value=d.matrix},dispose(){d.target.dispose(),a?.dispose(),s?.dispose(),i.glass?.dispose()}}}const Rt=`
uniform highp sampler2DShadow depthMap;
uniform float fine;
uniform highp sampler3D probes;
uniform mat4 sunMatrix;
uniform vec3 light,extent;
uniform float clipWater,time,air,gi,softness,sunPower,glazing;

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
 vec3 d=vec3(softness,softness,0.)*(.74+1.26*smoothstep(-8.,8.,p.x));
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
vec3 haze(vec3 color,vec3 p){
 float fog=1.-exp(-.004*distance(p,cameraPosition));
 return mix(color,vec3(.25,.32,.36),fog);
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
`,jt=`
vec3 shade(Finish m,int k,vec3 geometric,vec3 v){
 vec3 ax=abs(geometric),n=m.normal,albedo=m.albedo;
 float rough=m.rough,wet=m.wet,wear=m.wear,grit=m.grit,f=m.variation;
 vec3 halfRoom=.5*roomSize;
 float sun=shadow(P+.024*geometric);
 // Bound the highlight frequency at distance on thin curved metal.
 rough=max(rough,.16+.34*smoothstep(.02,.57,length(fwidth(geometric))));
 float nl=sat(dot(n,light));
 vec3 bounce=texture(probes,(P+vec3(0,-halfRoom.y,0))/extent+.5).rgb;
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
 vec3 ambient=vec3(.012,.018,.026)+bounce*gi*.41+vec3(.44,.59,.72)*skylight+vec3(.102,.138,.15)*max(n.y,0.);
 // Cool pool bounce below the sunny opening, warm light from the hanging shades.
 float poolSpill=step(.01,basin.x)*exp(-.67*abs(P.y-1.))*sat(-n.x*sign(P.x))*(1.-smoothstep(basin.y-2.,basin.y+1.,abs(P.z)));
 ambient+=vec3(.017,.124,.121)*poolSpill*gi;
 vec3 radiance=ambient*albedo*ao;
 if(sun*nl>0.)radiance+=sun*nl*sunPower*transmission(P)*(albedo+ggx(n,v,light,rough));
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
   radiance+=alloy*(.16+window*1.2+strip+.43*fres+1.45*glint)*(.49+grit*.32+.43*f);
  }else{
   wet=k==4?.62:wet;
   float polished=(k==4?.33:.014)+fres*.36;
   float gloss=(.28+.95*wet)*(.94-.62*rough)*(.43+.57*ao);
   radiance+=vec3(.97,.96,.84)*polished*(.094+window*1.9+strip*.42)*(.67+grit*.41)*gloss;
   if(k==3 && r.x<-.08 && window>.0){
    vec2 hit=windowUV(P+r*(-halfRoom.x-P.x)/r.x);
    vec2 lattice=abs(fract(hit*8.)-.5);
    float sash=1.-smoothstep(.31,.49,max(lattice.x,lattice.y));
    radiance+=textureLod(panel,hit,4.).rgb*sash*window*gloss*(.07+fres*.62);
   }
  }
 }
 if(k==6)radiance=vec3(3.16,1.62,.54);
 return radiance;
}
`,Ie=`
attribute vec4 surface;
varying vec4 mat;
varying vec2 st;
varying vec3 P,N;
void main(){
 mat=surface;st=uv;
 P=(modelMatrix*vec4(position,1.)).xyz;
 N=mat3(modelMatrix)*normal;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,me=`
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
 vec2 a=abs(fract(u)-.5);
 vec2 s=smoothstep(vec2(.5-width)-fwidth(u)*.5,vec2(.5)+fwidth(u)*.5,a);
 return max(s.x,s.y)*(1.-smoothstep(.27,.86,max(fwidth(u.x),fwidth(u.y))));
}
`+Se+Rt,Wt=me+At+jt+`
void main(){
 if(P.y<clipWater)discard;
 // Alpha zero keeps the underwater backdrop out of the architecture history.
 if(basin.x>0.&&P.y<basin.z){gl_FragColor=vec4(0.);return;}
 vec3 n=normalize(N);
 vec3 v=normalize(cameraPosition-P);
 vec3 ax=abs(n);
 vec2 uv=ax.y>.7?P.xz:ax.x>.7?P.zy:P.xy;

 int k=int(mat.w+.5);
 if(k==5||k==9){
   vec2 q=k==5?windowUV(P):vec2(P.x/7.76+.5,fract((P.z+.5*roomSize.z)/windows.x));
   vec3 pane=glazing>.5?texture2D(panel,q).rgb:vec3(1.);
   vec3 colored=pane*pane*vec3(1.53,1.61,1.65);
   if(k==5){
    float clear=1.-smoothstep(.42,.64,q.y);
    float trees=smoothstep(.38,.72,fbm(uv*.69)+.32*(3.55-P.y));
    vec3 sky=mix(vec3(2.5,2.42,1.94),vec3(.14,.29,.15),trees);
    colored=mix(colored,sky,.84*clear);
   }
   colored*=.75+.44*noise(uv*65.)+.19*noise(uv*7.);
   gl_FragColor=vec4(storeLight(haze(colored,P)),1.);return;
 }
 vec3 geometric=n;

 vec3 radiance=shade(getFinish(k,n,uv),k,geometric,v);
 gl_FragColor=vec4(storeLight(haze(radiance,P)),1.);
}`,Et=me+`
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
 gl_FragColor=vec4(shafts*.42+glow*(.25*bloom),1.);
}`,_t=Se+`
varying vec2 st;
uniform sampler2D image,scatterMap;
uniform vec2 viewScale;
void main(){
 gl_FragColor=vec4(sceneColor(texture2D(image,st*viewScale).rgb,texture2D(scatterMap,st).rgb),1.);
}`,It=me+`
void main(){
 vec2 q=(st*2.-1.)*basin.xy;
 vec3 p=vec3(q.x,basin.z,q.y);
 float sun=shadow(p);
 gl_FragColor=vec4(sun*transmission(p)*.6,sun);
}`,Ut=me+`
uniform sampler2D mirror,backdropDepth,slopes,sunOnPool;
uniform vec2 mirrorScale,sunSlope;
uniform float reflections,refraction,waterDepth,ior,lanePitch;
uniform vec3 absorption;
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
 // First intersection of a refracted ray with the finite, open-topped basin.
 vec3 d=refract(-v,n,1./ior);
 d=mix(-v,d,refraction);
 vec2 sides=(basin.xy-sign(d.xz)*u)/max(abs(d.xz),vec2(.0001));
 float bottom=waterDepth/max(.001,-d.y);
 float path=max(0.,min(bottom,min(sides.x,sides.y)));
 vec3 hit=vec3(u.x,0.,u.y)+d*path;
 bool wall=path<bottom;
 vec2 tile=wall?vec2(sides.x<sides.y?hit.z:hit.x,hit.y):hit.xz;
 float seam=grout(tile*6.,.043);
 float end=basin.y-abs(hit.z);
 float x=abs(mod(hit.x,lanePitch)-.5*lanePitch);
 // End bars and lanes in metres. Derivatives stay continuous at tile seams.
 vec2 aa=clamp(fwidth(hit.xz)*.55,.007,.44);
 float lane=(1.-smoothstep(.096-aa.x,.096+aa.x,x))*smoothstep(1.52-aa.y,1.52+aa.y,end);
 float bar=(1.-smoothstep(.43-aa.x,.43+aa.x,x))*(1.-smoothstep(.08-aa.y,.08+aa.y,abs(end-1.58)));
 lane=wall?0.:max(lane,bar);

 float rim=min(basin.x-abs(u.x),basin.y-abs(u.y));
 // Light travelling from the sun to the hit point has its own entry position.
 vec2 entry=hit.xz-sunSlope*hit.y;
 entry+=slope*(.48*hit.y);
 vec2 border=basin.xy-abs(entry);
 vec4 incident=texture2D(sunOnPool,.5+.5*entry/basin.xy);
 vec3 tint=incident.rgb*(smoothstep(.0,.065,min(border.x,border.y))/.6);

 float focus=a.b*b.b*2.85+.16*(a.b+b.b);
 #ifdef LIGHT_WATER
 float beam=incident.a;
 #else
 float beam=texture2D(sunOnPool,.5+.5*u/basin.xy).a;
 if(fine>.5){
   float c=texture2D(slopes,entry*.21+time*vec2(-.017,.024)).b;
   float e=texture2D(slopes,entry.yx*.32+time*vec2(.013,.019)).b;
   focus=.17*focus+2.9*c*e+.19*(c+e);
 }
 #endif
 float tileTone=wall?.71:1.;
 vec3 tileColor=mix(vec3(.051,.171,.168),vec3(.138,.302,.249),smoothstep(.05,.86,rim));
 vec3 floorLight=tileTone*tileColor*(.285+tint*(1.6+focus*1.7))*(1.-.76*lane-.21*seam);
 #ifdef LIGHT_WATER
 // Compact approximation of Beer attenuation over short paths.
 vec3 optical=absorption*path;
 vec3 through=1./(1.+optical*(1.+optical*(.5+.22*optical)));
 #else
 vec3 through=exp(-absorption*path);
 #endif
 vec3 under=mix(vec3(.011,.085,.096),floorLight,through);
 vec2 uv=vec2(screen.x,1.-screen.y)+slope*vec2(.29,.44)*(.48+v.y);
 vec3 reflected=mix(vec3(.07,.112,.138),readLight(texture2D(mirror,clamp(uv,.003,.997)*mirrorScale).rgb),reflections);
 float f0=(ior-1.)/(ior+1.);
 float grazing=1.-sat(dot(v,n));
 float g2=grazing*grazing;
 float fres=mix(f0*f0,1.,g2*g2*grazing);
 // Compensate for the finite distribution of wave slopes under a pixel.
 fres+=.068*(1.-fres)*(1.-smoothstep(.23,.85,v.y));
 float roughWater=mix(.19,.115,smoothstep(.03,.36,v.y));
 vec3 lightOut=mix(haze(under,P),reflected,fres);
 lightOut+=beam*vec3(2.7,2.35,1.72)*min(4.,ggx(n,v,light,roughWater))*.42;
 gl_FragColor=vec4(displayLight(lightOut+texture2D(scatterMap,screen).rgb),1.);
}`;async function Vt(r,t){const i=matchMedia("(pointer: coarse)").matches||innerWidth<700,e=t.pool??{width:0,length:0,level:-100,depth:1},o=new nt({canvas:r,powerPreference:"high-performance",alpha:!1,antialias:!1});o.info.autoReset=!1;const a=new st(64,1,.05,90),s=a.clone(),n=new qe;n.background=new Xe(11389646);const h=new Q(t.geometry,new V),[c,d]=await Promise.all([qt(o,h,t.lighting,i?1536:3072),Ct(t.materials)]),m=new bt,b=o.extensions.has("EXT_color_buffer_float")||o.extensions.has("EXT_color_buffer_half_float"),M={value:1},f=wt(e),u=new oe(1,1),p=new oe(1,1,{depthTexture:new He(1,1)}),x=new oe(1,1,{depthBuffer:!1}),k=new qe,F={value:new ae(1,1)},w=new Q(new Re(2,2),new V({uniforms:{viewScale:F,packedLight:M,ev:c.uniforms.ev,image:{value:p.texture},scatterMap:{value:x.texture}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:_t,depthTest:!1,depthWrite:!1}));w.frustumCulled=!1,w.renderOrder=-1,k.add(w);const l=new oe(i?256:512,i?640:1280,{depthBuffer:!1,generateMipmaps:!0,minFilter:pe}),v=e.ior??1.333;if(!(v>1&&e.depth>0))throw Error("Invalid water depth or refractive index");const z=c.uniforms.light.value,P=Math.sqrt(v*v-1+z.y*z.y),g={sunSlope:{value:new ae(z.x/P,z.z/P)},sunOnPool:{value:l.texture},viewScale:F,mirrorScale:{value:new ae(1,1)},...c.uniforms,...d.uniforms,packedLight:M,fine:{value:1},aa:{value:1},refraction:{value:1},waterDepth:{value:e.depth},ior:{value:v},lanePitch:{value:e.lanePitch??2.8},absorption:{value:new I(...e.absorption??[.44,.132,.075])},basin:{value:new I(e.width*.5,e.length*.5,e.level)},slopes:{value:Ft()},samples:{value:24},inverseVP:{value:new Z},roomColor:{value:p.texture},scatterMap:{value:x.texture},backdropDepth:{value:p.depthTexture},clipWater:{value:-100},time:{value:0},reflections:{value:1},resolution:{value:new ae},mirror:{value:u.texture}},J=new Q(w.geometry,new V({uniforms:{image:{value:p.texture},...m.uniforms,packedLight:M,ev:g.ev,backdropDepth:g.backdropDepth,resolution:g.resolution,scatterMap:g.scatterMap},vertexShader:w.material.vertexShader,fragmentShader:Mt,depthTest:!1,depthWrite:!1}));J.frustumCulled=!1;const A=new V({uniforms:{image:{value:m.target.texture}},vertexShader:w.material.vertexShader,fragmentShader:"varying vec2 st;uniform sampler2D image;void main(){gl_FragColor=vec4(texture2D(image,st).rgb,1.);}",depthTest:!1,depthWrite:!1}),De=w.material,ve=new Q(w.geometry,new V({vertexShader:w.material.vertexShader,fragmentShader:Et,uniforms:g,depthTest:!1,depthWrite:!1}));ve.frustumCulled=!1,h.material.dispose(),h.material=new V({uniforms:g,vertexShader:Ie,fragmentShader:Wt,side:lt}),n.add(h);const j=new Q(new Re(e.width,e.length),new V({uniforms:g,vertexShader:Ie,fragmentShader:Ut}));j.rotation.x=-Math.PI/2,j.position.y=e.level,t.pool&&k.add(j);const ce=zt(g,i);k.add(ce);const ge=new Q(w.geometry,new V({uniforms:g,vertexShader:w.material.vertexShader,fragmentShader:It,depthTest:!1,depthWrite:!1}));ge.frustumCulled=!1;function Fe(){t.pool&&(o.setRenderTarget(l),o.render(ge,a),o.setRenderTarget(null))}Fe();const we=new kt;let de=1,S="auto",N=1,$=0,xe=!1,H=!1;function he(){m.reset();const W=b&&S!=="eco"&&(!i||S==="high"),re=S==="eco"||i&&S!=="high";re!==!!j.material.defines.LIGHT_WATER&&(j.material.defines.LIGHT_WATER=re,j.material.needsUpdate=!0),M.value=W?0:1;for(const ne of[u,p]){const fe=W?ct:dt;ne.texture.type!==fe&&(ne.dispose(),ne.texture.type=fe)}const X=Math.max(1,r.clientWidth),U=Math.max(1,r.clientHeight);a.aspect=X/U,a.fov=a.aspect<.75?78:64,a.updateProjectionMatrix();const ie=Math.min(devicePixelRatio,2,Math.sqrt((S==="high"?33e5:S==="eco"?57e4:i?11e5:215e4)/X/U))*N;o.setSize(Math.round(X*ie),Math.round(U*ie),!1),o.getDrawingBufferSize(g.resolution.value),p.setSize(r.width,r.height);const q=S==="high"?.4:S==="eco"?.16:i?.225:.28;x.setSize(Math.max(1,Math.floor(r.width*q)),Math.max(1,Math.floor(r.height*q))),g.samples.value=S==="high"?44:S==="eco"?14:i?22:32;const E=S==="high"?.72:S==="eco"?.26:i?.415:.55;u.setSize(Math.max(1,Math.floor(r.width*E)),Math.max(1,Math.floor(r.height*E))),$=0}const Te=new ResizeObserver(he);Te.observe(r),he();function Le(W){W.preventDefault(),xe=!0}function Ce(){c.restore(),Fe(),m.reset(),$=0,xe=!1}r.addEventListener("webglcontextlost",Le),r.addEventListener("webglcontextrestored",Ce);const ye=new I;function Qe(W,re,X=!1){if(xe)return;de!==N&&(N=de,he()),g.time.value+=Math.min(W,.08),o.info.reset();const U=re||$===0||H;re&&!X&&m.reset();const Ae=!U&&m.pending;if(U){H=i&&X&&S!=="high";const q=H?S==="eco"?.66:.73:1;for(const E of[p,u]){const ne=Math.max(1,Math.round(E.width*q)),fe=Math.max(1,Math.round(E.height*q));E.viewport.set(0,0,ne,fe),E.scissor.copy(E.viewport),E.scissorTest=H}g.mirrorScale.value.set(u.viewport.z/u.width,u.viewport.w/u.height),F.value.set(p.viewport.z/p.width,p.viewport.w/p.height)}if(g.fine.value=H||S==="eco"?0:1,U&&(j.visible=!!t.pool&&f(a,u)),j.visible&&g.reflections.value&&U&&(s.copy(a),s.position.y=j.position.y*2-a.position.y,a.getWorldDirection(ye),ye.y*=-1,s.lookAt(ye.add(s.position)),g.clipWater.value=j.position.y,o.setRenderTarget(u),o.render(n,s),o.setRenderTarget(null),g.clipWater.value=-100),U||Ae){const q=g.aa.value>0&&!H&&S!=="eco";q?m.begin(a,r.width,r.height,yt(i,S==="high"),X):m.reset(g.aa.value===0),o.setRenderTarget(p),o.render(n,a),U&&(g.inverseVP.value.multiplyMatrices(a.matrixWorld,a.projectionMatrixInverse),o.setRenderTarget(x),o.render(ve,a)),q&&(o.setRenderTarget(m.target),o.render(J,a),A.uniforms.image.value=m.target.texture,m.finish(a)),w.material=q?A:De,o.setRenderTarget(null)}ce.visible=S!=="eco"&&g.air.value>0,o.render(k,a),$++;const ie=we.sample(W);if(ie){const{fps:q,p95:E}=ie;return S==="auto"&&$>8&&(de=q<42?Math.max(.62,N-.1):q>56&&E<22?Math.min(1,N+.05):N),{fps:Math.round(q),p95:E,shaded:[p.viewport.z,p.viewport.w],...o.info.render}}}return{camera:a,u:g,render:Qe,get hdrFormat(){return M.value?"HDR · 8 位压缩":"HDR · 16 位浮点"},get needsRedraw(){return $===0||H||m.pending},resetStats(){we.reset()},setQuality(W){we.reset(),de=1,S=W,m.reset(W==="eco"),N=1,he()},dispose(){Te.disconnect(),r.removeEventListener("webglcontextlost",Le),r.removeEventListener("webglcontextrestored",Ce);for(const W of[ge.material,l,d,c,m,u,p,ce.geometry,ce.material,x,ve.material,g.slopes.value,w.geometry,J.material,A,De,h.material,j.material,j.geometry,t.geometry,o])W.dispose()}}}function Gt(r,t,i,e){const o=new Set;let a=!1,s=0,n,h=0,c=0,d=0,m=0,b=0,M=0,f=!0;const u=new AbortController,p={signal:u.signal},x=()=>{r.rotation.set(m,d,0,"YXZ"),f=!0};function k(l){s=(l+i.length)%i.length;const{eye:v,target:z}=i[a?i[s].walkFrom??s:s];r.position.set(...v),r.lookAt(...z);const P=new ft().setFromQuaternion(r.quaternion,"YXZ");return d=P.y,m=P.x,x(),{index:s,name:i[s].name}}k(0),t.addEventListener("pointerdown",l=>{n===void 0&&(t.setPointerCapture(l.pointerId),n=l.pointerId,h=l.clientX,c=l.clientY)},p),t.addEventListener("pointermove",l=>{if(l.pointerId!==n)return;const v=1.65/Math.max(320,Math.min(t.clientHeight,t.clientWidth));d+=(l.clientX-h)*v,m=ht.clamp(m+(l.clientY-c)*v,-1.43,1.43),x(),h=l.clientX,c=l.clientY},p),t.addEventListener("lostpointercapture",l=>{n===l.pointerId&&(n=void 0)},p),window.addEventListener("keydown",l=>{a&&!l.altKey&&!l.metaKey&&!l.ctrlKey&&o.add(l.code)},p),window.addEventListener("keyup",l=>o.delete(l.code),p);function F(){o.clear(),b=M=0,n=void 0}window.addEventListener("blur",F,p);function w(l){if(a){const z=A=>Number(o.has(A)),P=z("KeyD")-z("KeyA")+b,g=z("KeyS")-z("KeyW")+M,J=Math.min(l,.075)*3/Math.max(1,Math.hypot(P,g));if(P||g){const A=r.position.clone();A.x+=(Math.cos(d)*P+Math.sin(d)*g)*J,e(A)&&(r.position.x=A.x),A.x=r.position.x,A.z+=(Math.cos(d)*g-Math.sin(d)*P)*J,e(A)&&(r.position.z=A.z),f=!0}}const v=f;return f=!1,v}return{show:k,step:w,get index(){return s},get walking(){return a},setWalk(l){F(),a=l,(!l||i[s].walkFrom!==void 0)&&k(s)},stick(l,v){b=l,M=v},dispose(){u.abort()}}}function Bt(){let r,t=!1;async function i(){if(!r){r=new AudioContext;const e=r.createBuffer(2,r.sampleRate*5,r.sampleRate);for(let c=0;c<2;c++){const d=e.getChannelData(c);for(let m=0;m<d.length;m++)d[m]=Math.random()*2-1}const o=r.createBufferSource();o.buffer=e,o.loop=!0;const a=r.createBiquadFilter();a.frequency.value=360;const s=r.createOscillator(),n=r.createGain(),h=r.createGain();s.frequency.value=.145,n.gain.value=136,h.gain.value=.17,s.connect(n).connect(a.frequency),s.start(),o.connect(a).connect(h).connect(r.destination),o.start()}return t=!t,t?await r.resume():await r.suspend(),t}return{toggle:i,background(){t&&(document.hidden?r?.suspend():r?.resume())},dispose(){r?.close()}}}function Ot(){const r=document.createElement("canvas");r.width=r.height=768;const t=r.getContext("2d");t.scale(1.5,1.5);const i="#29342e",e="#238589",o="#76ccbe",a="#efac42",s="#fff0c1",n="#d35b28",h="#255170";t.strokeStyle=i,t.lineWidth=2.3;function c(f,u){t.fillStyle=u,t.fill(f),t.stroke(f)}function d(f,u,p,x){const k=new Path2D;k.arc(f,u,p,0,2*Math.PI),c(k,x)}function m(f,u,p,x,k){const F=new Path2D;F.rect(f,u,p,x),c(F,k)}function b(f,u){const p=new Path2D;p.moveTo(f[0],f[1]);for(let x=2;x<f.length;x+=2)p.lineTo(f[x],f[x+1]);p.closePath(),c(p,u)}t.translate(256,256),m(-256,-256,512,512,e);for(let f=0;f<40;f++){t.rotate(Math.PI/20);const u=Math.tan(Math.PI/40);b([0,0,370,-370*u,370,370*u],[s,"#efc880","#f5e7ba","#f9d89e"][f%4])}for(const[f,u]of[[207,e],[201,s],[194,h],[182,o]])d(0,0,f,u);for(let f=0;f<32;f++)t.rotate(Math.PI/16),b([0,0,181,-17.8,181,17.8],[o,s,"#51acaa","#c9e7c4"][f%4]),b([42,-12,f%2?125:168,0,42,12],f%2?a:s),f%2===0&&d(188,0,5,a);d(0,0,87,h),d(0,0,80,a),d(0,0,72,n),d(0,0,64,"#ffba39"),d(0,0,55,"#fff196");for(let f=0;f<5;f++){const u=new Path2D,p=13+f*20;u.moveTo(-256,p+102),u.bezierCurveTo(-123,p+108,-105,p-10,0,p+10),u.bezierCurveTo(90,p+22,161,p+122,256,p+48),u.lineTo(256,256),u.lineTo(-256,256),u.closePath(),c(u,[s,e,o,h,"#509c94"][f])}for(let f=0;f<4;f++){t.rotate(Math.PI*.5),m(-256,215,512,41,h),m(-256,215,512,6,a);for(let u=-4;u<4;u++){const p=54*u+27;b([p-26,235,p,224,p+26,235,p,246],u%2===0?o:s)}m(-256,248,512,7,a)}for(let f=0;f<4;f++)t.rotate(Math.PI*.5),b([224,218,218,224,99,224,224,99],e),b([214,214,137,214,214,137],a),d(191,191,15,n),d(235,235,14,s);const M=new Ke(r);return M.minFilter=pe,M.anisotropy=2,M}class Nt{parts=[];add(t,i,e,o=0,a=[0,0,0]){if(t.rotateX(a[0]),t.rotateY(a[1]),t.rotateZ(a[2]),t.translate(...i),!t.attributes.position.array.every(Number.isFinite))throw Error(JSON.stringify([t.type,i,a]));const s=t.attributes.position.count,n=new Float32Array(s*4),h=new Xe(e);for(let c=0;c<s;c++)n.set([h.r,h.g,h.b,o],4*c);t.setAttribute("surface",new Be(n,4)),this.parts.push(t),t.index||t.setIndex(Array.from({length:s},(c,d)=>d))}box(t,i,e,o=0,a){this.add(new ut(...i),t,e,o,a)}bar(t,i,e,o,a=0,s=8){const n=new I(...i).sub(new I(...t)),h=new Ye(e,e,n.length(),s,1,e<.095);h.applyQuaternion(new pt().setFromUnitVectors(new I(0,1,0),n.normalize())),this.add(h,[(t[0]+i[0])/2,(t[1]+i[1])/2,(t[2]+i[2])/2],o,a)}finish(){const t=mt(this.parts);return this.parts.forEach(i=>i.dispose()),this.parts=[],t}}const D="#e6d8ba",B="#d7c8a3",K="#29706e",_="#143a3c",T="#39534f",C="#b67943",Me="#9a4727",ee="#121e21",Ue="#ea5623",{plaster:Y,tile:O,deck:Ve,metal:L,glass:Ht,lamp:Xt,print:Kt,wood:ke,skylight:Yt,gilt:R,grate:Qt,ring:Zt}=Lt,G=Math.PI;function Jt(){const r=new Nt,t=r.box.bind(r),i=r.bar.bind(r);t([0,-1.7,0],[18,.1,36],K,O);for(const e of[-1,1]){t([e*7.3,-.87,0],[3.4,1.74,36],D,Ve),t([0,-.87,e*16],[11.2,1.74,4],D,Ve),t([e*5.7,.03,0],[.28,.06,28.4],D,O),t([0,.03,e*14.1],[11.2,.06,.3],D,O),t([e*6.12,.003,0],[.16,.01,28.5],_,4),t([e*6.12,.011,0],[.18,.012,28.1],T,Qt),t([e*5.885,.006,0],[.062,.01,28.4],C,R),t([0,.006,e*14.37],[11.86,.01,.062],C,R);for(const o of[-8.99,8.99])t([o,1,e*9],[.18,2,18],K,O);t([0,1,e*18],[18,2,.22],K,O),t([0,5.5,e*18],[18,7,.22],D,Y);for(const o of[.14,1.78,2.01,6.6,8.45]){const a=o===1.78?D:o<2.1?_:B;t([0,o,e*17.84],[18,.105,.17],a);for(const s of[-8.84,8.84])(o<2.1||o>8)&&t([s,o,e*9],[.16,.105,18],a)}for(const o of[-6.7,-4.7,4.7,6.7]){t([o,1.28,e*17.72],[1.65,2.56,.32],B),t([o,1.23,e*17.53],[1.36,2.46,.1],ee),t([o,1.19,e*17.46],[1.24,2.36,.085],T,ke);for(let a=0;a<8;a++)t([o,1.51+a*.078,e*17.4],[.96,.044,.07],_);t([o+.45,1.04,e*17.37],[.16,.04,.14],C,L)}t([0,3.6,e*17.845],[8.6,1.6,.01],_,Kt),i([0,5.53,e*17.86],[0,5.53,e*17.62],.81,T,L,48),i([0,5.53,e*17.62],[0,5.53,e*17.6],.742,D,0,48);for(let o=0;o<12;o++){const a=o*G/6;i([.56*Math.sin(a),5.53+.56*Math.cos(a),e*17.56],[.67*Math.sin(a),5.53+.67*Math.cos(a),e*17.56],.029,ee)}i([0,5.53,e*17.54],[-.42,5.86,e*17.54],.031,ee),i([0,5.53,e*17.54],[.27,5.77,e*17.54],.05,ee);for(let o=-8;o<=8;o+=2)t([o,7.5,e*17.83],[1.51,1.27,.12],_,8)}t([0,9.17,0],[18,.34,36],B,Y);for(const e of[-1,1]){for(let o=4.8;o<=8;o+=1.2)t([e*o,8.9,0],[.12,.24,36],T);t([e*4,8.65,0],[.38,.55,36],_),t([e*4,8.35,0],[.49,.08,36],C,R),t([e*4,8.45,0],[.56,.044,36],C,R)}t([9,5.5,0],[.22,7,36],D,Y);for(let e=-15;e<=15;e+=6){t([0,8.81,e],[7.76,.1,5.86],D,Yt);for(const o of[-1,1])t([0,8.705,e+o*2.85],[7.8,.085,.08],C,R),t([o*3.71,8.705,e],[.07,.085,5.7],C,R);t([-9,5.5,e],[.09,7,6],D,Ht);for(const o of[-1,1]){let a=o*8.77;t([a,2.1,e],[.47,.21,5.28],B);for(const n of[-2.635,2.635])t([a,5.5,e+n],[.52,7,.75],D,Y);t([a,8.65,e],[.59,.71,5.2],D,Y);const s=new vt;s.moveTo(-2.25,5.9),s.absarc(0,5.9,2.25,G,0,!0),s.lineTo(2.25,8.4),s.lineTo(-2.25,8.4),s.closePath(),r.add(new gt(s,{depth:.4,bevelEnabled:!1}),[a-.2,0,e],D,Y,[0,G/2,0]),r.add(new be(2.25,.117,6,32,G),[a-o*.24,5.9,e],B,0,[0,G/2,0]);for(const n of[-2.25,2.25])t([a-o*.24,4,e+n],[.18,3.83,.18],B);r.add(new be(2.24,.044,5,32,G),[a-o*.353,5.9,e],C,R,[0,G/2,0]);for(const n of[-2.24,2.24])t([a-o*.353,4,e+n],[.07,3.82,.075],C,R);if(t([a-o*.14,2.005,e],[.34,.046,5.39],C,R),o===-1){for(let n=-3;n<=3;n++){let h=n*.5625,c=3.8+Math.sqrt(2.25**2-h*h);t([-8.81,2.1+c/2,e+h],[.105,c,n%2?.032:.065],T,L)}for(let n=2.85;n<8.1;n+=.76)t([-8.81,n,e],[.095,Math.abs(n-5.9)<.1?.1:.04,2*Math.sqrt(2.25**2-Math.max(0,n-5.9)**2)],T,L)}else{t([8.86,4,e],[.04,3.7,4.4],K,O);for(let n=-2;n<=2;n++)t([8.81,4,e+n*.84],[.06,3.7,.076],_);for(let n=-4;n<=4;n++){const h=2.04-Math.abs(n)*.078,c=n*.324;i([8.69,5.9,e],[8.69,5.9+h*Math.cos(c),e+h*Math.sin(c)],.034,C,R,5)}i([8.78,5.9,e],[8.62,5.9,e],.46,C,R,20),i([8.62,5.9,e],[8.6,5.9,e],.37,_,L,20),t([8.72,5.81,e],[.15,.13,4.52],C,R);for(let n=0;n<4;n++)t([8.8,2.55+n*.99,e],[.12,.036,4.37],C,R)}for(let n=0;n<3;n++)t([o*(8.04+n*.155),.48,e],[.141,.065,3.66],Me,ke),t([o*8.39,.72+.16*n,e],[.065,.135,3.66],Me,ke);for(let n of[-1.54,1.54]){for(let h of[8.04,8.34])t([o*h,.24,e+n],[.062,.48,.07],_);t([o*8.18,.425,e+n],[.56,.06,.07],_)}}for(const o of[-5.9,0,5.9])i([o,8.89,e],[o,6.8,e],.018,ee),r.add(new Ye(.09,.38,.29,14),[o,6.7,e],T,L),i([o,6.55,e],[o,6.51,e],.34,D,Xt,14)}for(let e=-17.78;e<=18;e+=5.92){for(const o of[-1,1]){t([o*8.29,4.5,e],[.48,9,.53],B,Y),t([o*8.29,1,e],[.61,2,.64],K,O);for(let a of[.17,1.95,6.54,6.78,8.51])t([o*8.29,a,e],[.75,.15,.72],a===1.95?_:D);i([o*8,5.5,e],[o*5.71,7.47,e],.083,T,L),i([o*7.97,6.25,e],[o*6.43,7.5,e],.044,T,L)}for(let o of[7.51,8.55])t([0,o,e],[16.5,.155,.18],T,L);for(let o=0;o<20;o++){const a=-8+o*.8;i([a,7.51+o%2,e],[a+.8,8.51-o%2,e],.043,T,L),o%2===0&&t([a,8.04,e],[.067,1,.07],T)}}for(let e of[-7.6,7.6,7.8])i([e,7.21,-18],[e,7.21,18],.074,Me,L);for(const[e,o]of[[-7.9,-5.94],[7.9,5.91],[7.9,-11.84],[-7.9,11.83],[7.9,0]]){r.add(new be(.44,.097,8,32),[e,1.47,o],Ue,Zt,[0,G/2,0]);const a=[];for(let s=0;s<32;s++){const n=2*G*s/32,h=Math.sin(2*n)**2,c=.531+.078*h;a.push(new I(-Math.sign(e)*.019,c*Math.sin(n)-h*.037,c*Math.cos(n)))}r.add(new je(new We(a,!0),32,.012,4,!0),[e,1.47,o],D),t([e+Math.sign(e)*.062,1.85,o],[.15,.26,.11],T,L),t([e,1.8,o],[.25,.035,.11],T,L)}for(const[e,o]of[[-1,10.4],[1,6.5],[-1,-7],[1,-12]]){for(const a of[-.34,.34]){const s=[[5.29,-1,o+a],[5.29,.43,o+a],[5.4,.69,o+a],[5.71,.74,o+a],[5.91,.59,o+a],[5.94,0,o+a]];r.add(new je(new We(s.map(([n,h,c])=>new I(e*n,h,c))),21,.037,8,!1),[0,0,0],"#b7cecb",L),i([e*5.94,0,o+a],[e*5.94,.08,o+a],.1,T,L)}for(const a of[.03,-.29,-.61])t([e*5.29,a,o],[.13,.046,.7],T,L)}for(let e=-4.2;e<5;e+=2.8)t([e,.28,-14.64],[.38,.56,.53],D,O),t([e,.615,-14.5],[.83,.12,.98],B),t([e,.692,-14.5],[.78,.04,.92],K),i([e-.29,.48,-14.05],[e+.29,.48,-14.05],.03,T,L);for(const e of[-9.5,8.6]){let o=function(a){return[a,3.32+a*a*.017,e]};for(let a=-14;a<=14;a++){const s=a*.55;i(o(s-.275),o(s+.275),.011,ee);const[n,h,c]=o(s),d=new Ge;d.setAttribute("position",new Ee([n-.225,h-.008*s,c,n,h-.53,c+.075*Math.sin(a),n+.225,h+.008*s,c],3)),d.setAttribute("uv",new Ee([0,1,.5,0,1,1],2)),d.computeVertexNormals(),d.setIndex([0,1,2,2,1,0]),r.add(d,[0,0,0],[Ue,D,K,D][(a+16)%4])}}return r.finish()}function $t(){const r=document.createElement("canvas");r.width=1536,r.height=288;const t=r.getContext("2d");t.fillStyle="#fff",t.font="bold 128px Georgia,serif",t.textAlign="center",t.fillText("B A I N S   D U   M I D I",768,182);for(const i of[39,226])t.fillRect(135,i,1266,5);return{geometry:Jt(),materials:{sign:new Ke(r),age:"./materials/age.webp",relief:"./materials/relief.webp"},lighting:{room:[18,9,36],visibility:"./midi.visibility",glass:Ot(),windows:[6,4.6,2.1,6.08],irradiance:{url:"./midi.rgb",size:[19,10,37],extent:[18.43,9.445,36.445]},sun:[-1,.49,.55]},pool:{depth:1.46,width:11.2,length:28,level:-.19}}}const ue=[{name:"池畔",eye:[-3.72,1.58,15.94],target:[1.2,1.92,-5]},{name:"拱窗",eye:[6.83,1.64,9.8],target:[-6.8,3.4,.1]},{name:"浅水端",eye:[1.35,1.42,-15.8],target:[-1,1.96,3]},{name:"长廊",eye:[-6.88,1.62,-11.2],target:[-4.2,1.85,1]},{name:"鸟瞰",eye:[5.08,7.22,7.15],target:[-1.65,0,-2.5],walkFrom:0},{name:"水线",eye:[-1.06,1.12,14.53],target:[-.58,-.46,11.7]},{name:"窗下",eye:[-6.53,1.24,13.77],target:[-8.78,1.5,10.88]}];function eo(r){const t=Math.abs(r.x),i=Math.abs(r.z);return!(t>7.49||i>17.04||t<6.36&&i<14.46||r.z<-14&&r.z>-15.55&&t<5.05)}const y=r=>document.querySelector(r),te=y("canvas"),se=r=>y("#"+r);async function to(){const r=await Vt(te,$t()),t=Gt(r.camera,te,ue,eo),i=Bt(),e=y("aside"),o=y("#joystick"),a=y("#hint");let s=!0,n=!0,h=!0;const c=y("#hdr");c.textContent=r.hdrFormat;const d=se("motion");d.checked=!matchMedia("(prefers-reduced-motion: reduce)").matches;function m(l){if(t.walking)return;s=!0;const{index:v,name:z}=t.show(t.index+l);y("#counter").textContent=String(v+1).padStart(2,"0"),y("#caption").textContent=z,y(".track span").style.width=(v+1)/ue.length*100+"%"}y("#count").textContent=String(ue.length).padStart(2,"0");const b=Number(new URLSearchParams(location.search).get("view"));m(Number.isInteger(b)&&b>=1&&b<=ue.length?b-1:0),y("#prev").onclick=()=>m(-1),y("#next").onclick=()=>m(1);function M(l){e.hidden=!l,y("#tune").setAttribute("aria-expanded",String(l))}y("#tune").onclick=()=>M(e.hidden),y("#close").onclick=()=>M(!1),te.addEventListener("pointerdown",()=>M(!1));for(const l of["ev","air","gi","reflections","refraction","bloom","weather","occlusion","aa"]){const v=se(l);v.oninput=()=>{r.u[l].value=l==="ev"?Number(v.value):v.checked?l==="bloom"?.085:l==="air"?.45:1:0,s=!0}}se("quality").onchange=()=>{const l=se("quality").value;se("aa").disabled=l==="eco",y("#aa-label").textContent=l==="eco"?"抗锯齿（节能档关闭）":"时间抗锯齿 TAA",r.setQuality(l),c.textContent=r.hdrFormat,s=!0},y("#audio").onclick=async()=>{y("#audio").setAttribute("aria-pressed",String(await i.toggle()))},y("#screen").hidden=!document.fullscreenEnabled,y("#screen").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()};const f=matchMedia("(any-pointer: coarse)").matches;let u;function p(){u=void 0,t.stick(0,0),y("#joystick div").style.transform=""}function x(){t.setWalk(!t.walking),s=!0;const l=t.walking;p(),document.body.classList.toggle("walking",l),o.hidden=!l,y("#walk span").textContent=l?"返回取景":"自由漫游",a.textContent=l?f?"左侧移动 · 右侧环顾":"W A S D 移动 · 拖动环顾":"拖动环顾"}y("#walk").onclick=x,window.addEventListener("keydown",l=>{l.key==="Escape"&&(e.hidden?t.walking&&x():M(!1)),e.hidden&&l.key==="ArrowLeft"&&m(-1),e.hidden&&l.key==="ArrowRight"&&m(1)}),o.onpointerdown=l=>{u===void 0&&(u=l.pointerId,o.setPointerCapture(u),k(l))};function k(l){if(u!==l.pointerId)return;const v=o.getBoundingClientRect();let z=l.clientX-v.left-v.width/2,P=l.clientY-v.top-v.height/2;const g=Math.max(1,Math.hypot(z,P)/34);z/=g,P/=g,t.stick(z/34,P/34),y("#joystick div").style.transform="translate("+z+"px,"+P+"px)"}o.onpointermove=k,o.onlostpointercapture=l=>{l.pointerId===u&&p()},window.addEventListener("blur",p);let F=performance.now();document.addEventListener("visibilitychange",()=>{n=!document.hidden,i.background(),r.resetStats(),F=performance.now(),s=!0}),window.addEventListener("resize",()=>s=!0),te.addEventListener("webglcontextrestored",()=>s=!0);function w(l){const v=(l-F)/1e3;if(F=l,n){const z=t.step(v);if(d.checked||s||z||r.needsRedraw){const P=r.render(d.checked?v:0,s||z,z&&!s);d.checked?P&&(y("#stats").textContent=P.fps+" FPS · P95 "+P.p95.toFixed(1)+` ms
建筑 `+P.shaded.join("×")+" · "+P.calls+" 次绘制"):y("#stats").textContent="静态按需渲染";const g=r.needsRedraw?"sampling":"ready";te.dataset.state!==g&&(te.dataset.state=g),s=!1,h&&(h=!1,y("#loading").hidden=!0)}}requestAnimationFrame(w)}d.onchange=()=>{s=!0,r.resetStats(),d.checked&&(y("#stats").textContent="正在采样…")},requestAnimationFrame(w)}to().catch(r=>{console.error(r),y("#loading span").textContent="无法启动三维场景，请确认浏览器已启用 WebGL 2，刷新后重试。"});
