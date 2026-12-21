import{T as eo,R as ct,L as to,N as oo,D as Et,a as Le,b as Ue,c as Tt,d as ao,O as ro,W as he,e as jt,f as io,S as $,g as no,M as Q,h as ne,V as Z,i as E,j as ye,C as ut,B as Re,k as bt,P as it,l as so,F as nt,m as lo,n as co,o as dt,p as Pe,q as st,r as xt,s as At,A as uo,t as ho,u as fo,v as mo,w as wt,x as kt,H as po,U as vo,y as ie,E as go,z as qt,G as yo,Q as bo,I as xo,J as wo,K as ko,X as Mt}from"./three-DUh-Ny-L.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))t(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const c of i.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&t(c)}).observe(document,{childList:!0,subtree:!0});function a(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function t(o){if(o.ep)return;o.ep=!0;const i=a(o);fetch(o.href,i)}})();const Mo={hour:6.42,turbidity:3.2,cloud:.18},So={hour:12,turbidity:2.1,cloud:.04},Po={hour:15.75,turbidity:2.45,cloud:.08},zo={hour:14,turbidity:5.2,cloud:.91},Do={hour:17.43,turbidity:3.9,cloud:.13},Lo={hour:18.4,turbidity:2.7,cloud:.24},Ro={hour:22,turbidity:2.1,cloud:.05},ze={dawn:Mo,coast:So,afternoon:Po,marine:zo,sunset:Do,twilight:Lo,night:Ro},Bt={version:1,...ze.afternoon,latitude:43.8,day:81,north:0,autoExposure:!0,minEV:-1.65,maxEV:1.35,brighten:.55,darken:.21},St={hour:[0,24],latitude:[-90,90],day:[1,365],north:[-180,180],turbidity:[1,10],cloud:[0,1],minEV:[-4,4],maxEV:[-4,4],brighten:[.04,5],darken:[.04,5]};function We(r){const e=r;if(e?.version!==1||typeof e.autoExposure!="boolean"||e.minEV>e.maxEV||!Number.isInteger(e.day))throw Error("环境参数格式错误");const a={version:1,autoExposure:e.autoExposure};for(const t of Object.keys(St)){const[o,i]=St[t];if(!Number.isFinite(e[t])||e[t]<o||e[t]>i)throw Error("环境参数超出范围 "+t);a[t]=e[t]}return a}const Se=Math.PI/180,Fo=r=>Math.max(0,Math.min(1,r));function Pt(r){const e=Fo(r);return e*e*(3-2*e)}function Gt(r={}){const e=We({...Bt,...r}),a=e.latitude*Se,t=(e.hour-12)*15*Se,o=e.north*Se,i=23.44*Se*Math.sin((e.day-81)*2*Math.PI/365),c=-Math.cos(i)*Math.sin(t),n=Math.sin(a)*Math.sin(i)+Math.cos(a)*Math.cos(i)*Math.cos(t),u=Math.sin(a)*Math.cos(i)*Math.cos(t)-Math.cos(a)*Math.sin(i),l=[c*Math.cos(o)+u*Math.sin(o),n,u*Math.cos(o)-c*Math.sin(o)],s=Math.asin(Math.max(-1,Math.min(1,n)))/Se,f=1/(Math.max(0,n)+.50572*(Math.max(0,s)+6.07995)**-1.6364),d=.028*(e.turbidity-1),m=[.047,.109,.264].map((x,S)=>Math.exp(-(x+d*(1+S*.21))*f)),h=Pt((s+8)/18),p=Math.exp(-(((s-1)/6)**2)),b=Pt((s+.5)/3.5)*(1-.98*e.cloud*e.cloud)*1.23,v=(.024+.976*h*(.85+.36*Math.max(0,n)))*(1-.22*e.cloud),g=[v*(.97+.16*e.cloud)+.34*p,v+.055*p,v*1.06+.023*(1-h)+.018*p],w=.6+1.65*(1-h);return{sun:l,elevation:s,solar:m.map(x=>x*b),sky:g,lamps:w,dusk:p,daylight:h,cloud:e.cloud,turbidity:e.turbidity}}function Co(r={}){const e=We({...Bt,...r});let a=e,t=0,o=0;const i=new Set;function c(){for(const u of i)u()}function n(u){a=We({...a,...u}),c()}return{read:()=>({...a}),set:n,reset(){t=o=0,n(e)},sample:()=>Gt(a),play(u=.5){if(!Number.isFinite(u)||u<=0||u>24)throw Error("无效的播放速度");t=u,o=0,c()},pause(){t=o=0,c()},get playing(){return t>0},advance(u,l=10){if(!t||!Number.isFinite(u)||u<=0||(o+=u,o<1/l))return!1;const s=(a.hour+o*t)%24;return o=0,n({hour:s}),!0},subscribe(u){return i.add(u),()=>i.delete(u)}}}const Eo={dawn:"破晓",coast:"海岸正午",afternoon:"晴朗午后",marine:"海雾",sunset:"日落",twilight:"暮光",night:"夜晚"},Ot={hour:["当地太阳时",0,24,1/60],cloud:["云量",0,1,.01],turbidity:["浑浊度",1,10,.1],latitude:["纬度",-90,90,.1],day:["年内日序",1,365,1],north:["朝向",-180,180,1],brighten:["暗处适应 · 秒",.04,5,.01],darken:["亮处适应 · 秒",.04,5,.01]},tt=Object.keys(Ot);function To(r,e){const a=r.shadowRoot??r.attachShadow({mode:"open"});a.innerHTML=`<style>
 :host{display:block;font:13px/1.4 system-ui;color:#fff9ea;--lit:#f0c588}
 *{box-sizing:border-box}
 input,button,select{font:inherit;accent-color:var(--lit);color:inherit;cursor:pointer;min-width:0}
 button,select{background:#1f3939;border:1px solid #fff3;border-radius:8px;padding:6px 9px;min-height:38px}
 button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--lit)}
 label,header,footer{display:flex;align-items:center;gap:7px;justify-content:space-between;min-height:42px}
 footer{margin-top:8px}footer button{flex:1}
 input[type=range]{width:40%;height:30px;margin:0}
 input[type=checkbox]{width:20px;height:20px}
 span{flex:1}
 output{font:12px monospace;color:var(--lit);text-align:right;width:42px}
 svg{display:block;width:100%;margin:8px 0 2px}
 summary{padding:10px 0;cursor:pointer;color:#ddd7c9}
 small{color:#ccdad2} #play{background:var(--lit);color:#152825}
 </style>
 <header><select aria-label="环境预设" id="climate"><option value="">自定义</option>${Object.entries(Eo).map(([s,f])=>'<option value="'+s+'">'+f+"</option>").join("")}</select>
 <small id="angle"></small><button id="play">播放</button></header>
 <svg viewBox="0 0 288 68" role="img" aria-label="太阳高度与昼夜">
 <rect width="288" height="68" rx="8" fill="#14242b"/>
 <path d="M0 38H288" stroke="#fffb" stroke-dasharray="2 4"/>
 <path id="arc" fill="none" stroke="#f0c588" stroke-width="1.5"/>
 <circle id="sun" r="4.5" fill="#ffda96"/>
 <g fill="#fff9" font-family="monospace" font-size="9"><text x="8" y="62">00</text><text x="66" y="62">06</text><text x="138" y="62">12</text><text x="210" y="62">18</text><text x="269" y="62">24</text></g></svg>
 ${tt.map((s,f)=>{const[d,m,h,p]=Ot[s];return(f===3?'<label>自动曝光<input id="auto" type="checkbox"></label><details><summary>位置与适应速度</summary>':"")+`<label><span>${d}</span><input type="range" id="${s}" min="${m}" max="${h}" step="${p}"><output></output></label>`}).join("")}</details>
 <footer><button id="original">复位</button><button id="open">导入</button><button id="save">导出</button></footer>
 <input type="file" hidden accept=".json,application/json" id="profile"><small role="status"></small>`;const t=s=>a.querySelector("#"+s),o=a.querySelector("small[role]"),i=Object.entries(ze);let c="";const n=s=>38-(s>0?32:14)*Math.sin(s*Math.PI/180);function u(){const s=e.read(),f=e.sample().elevation;t("angle").textContent="太阳 "+f.toFixed(1)+"°",t("climate").value=i.find(([,m])=>m.hour===s.hour&&m.cloud===s.cloud&&m.turbidity===s.turbidity)?.[0]??"",t("play").textContent=e.playing?"暂停":"播放",t("auto").checked=s.autoExposure;for(const m of tt){const h=t(m);h.value=String(s[m]);const p=Math.round(s.hour*60);h.nextElementSibling.textContent=m==="hour"?[Math.floor(p/60),p%60].map(b=>String(b).padStart(2,"0")).join(":"):String(s[m])}const d=s.latitude+"-"+s.day;c!==d&&(t("arc").setAttribute("d",Array.from({length:97},(m,h)=>(h?"L":"M")+(6+h*2.875)+" "+n(Gt({...s,hour:h/4}).elevation).toFixed(2)).join(" ")),c=d),t("sun").setAttribute("cx",String(6+s.hour*11.5)),t("sun").setAttribute("cy",String(n(f))),t("sun").setAttribute("fill",f<0?"#96caff":"#ffda96")}t("play").onclick=()=>e.playing?e.pause():e.play(.5),t("climate").onchange=()=>{const s=t("climate").value;s&&(e.pause(),e.set(ze[s]))},t("auto").oninput=()=>e.set({autoExposure:t("auto").checked});for(const s of tt)t(s).oninput=()=>{const f=Number(t(s).value);s==="hour"&&e.playing&&e.pause(),e.set({[s]:s==="hour"?Math.min(24,f):f})};t("original").onclick=()=>{e.reset(),o.textContent=""},t("open").onclick=()=>t("profile").click(),t("profile").onchange=async()=>{const s=t("profile").files?.[0];if(s){try{if(s.size>65536)throw Error();const f=We(JSON.parse(await s.text()));e.pause(),e.set(f),o.textContent="已导入环境"}catch{o.textContent="环境参数无效，保留当前设置"}t("profile").value=""}},t("save").onclick=()=>{const s=document.createElement("a");s.href=URL.createObjectURL(new Blob([JSON.stringify(e.read(),null,2)],{type:"application/json"})),s.download="atmos-environment.json",s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),1e3)};const l=e.subscribe(u);return u(),{dispose(){l(),a.replaceChildren()}}}async function jo(r,e){const a=new Uint8Array(await(await fetch(r)).arrayBuffer());if(a.length!==e[0]*e[1]*e[2]*4)throw Error("光照数据尺寸不符");const t=new Tt(a,...e);return t.magFilter=t.minFilter=Le,t.needsUpdate=!0,t}function Ao(){let r=84211;const e=new Uint8Array(256*256*4);for(let t=0;t<e.length;t++)r=Math.imul(r,1664525)+1013904223>>>0,e[t]=r>>>24;const a=new Et(e,256,256);return a.wrapS=a.wrapT=ct,a.magFilter=Le,a.minFilter=Ue,a.generateMipmaps=!0,a.needsUpdate=!0,a}function qo(r,e,a,t,o){const i=Math.ceil(.53*o.length()),c=new ro(-i,i,i,-i,.1,3*i),n=new he(t,t,{depthTexture:new jt(t,t)});n.depthTexture.compareFunction=io,n.depthTexture.minFilter=n.depthTexture.magFilter=Le;const u=new $({side:no,vertexShader:`attribute vec4 surface;varying float kind;
 void main(){kind=surface.w;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:"varying float kind;void main(){if(abs(kind-5.)<.1 || abs(kind-7.)<.1 || abs(kind-16.)<.1)discard;gl_FragColor=vec4(1.);}"}),l=new Q(e.geometry,u),s=new ne;function f(){c.position.copy(a).normalize().multiplyScalar(1.5*i),c.position.y+=o.y*.5,c.lookAt(0,o.y*.5,0),c.updateMatrixWorld(),s.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);const d=r.getRenderTarget();r.setRenderTarget(n),r.render(l,c),r.setRenderTarget(d)}return f(),{target:n,matrix:s,update:f,dispose(){u.dispose(),n.dispose()}}}function Bo(){const a=new Uint8Array(262144),t=new Float32Array(65536);let o=793;const i=()=>(o=Math.imul(o,16807)>>>0,o/4294967296);for(const l of[32,16,8,4]){const s=256/l,f=Float32Array.from({length:s*s},i),d=(h,p)=>f[h%s+p%s*s],m=h=>h*h*(3-2*h);for(let h=0;h<256;h++)for(let p=0;p<256;p++){const b=Math.floor(p/l),v=Math.floor(h/l),g=m(p/l-b),w=m(h/l-v);t[p+h*256]+=((d(b,v)*(1-g)+d(b+1,v)*g)*(1-w)+(d(b,v+1)*(1-g)+d(b+1,v+1)*g)*w)*Math.pow(l/32,.91)}}const c=(l,s)=>t[(l&255)+(s&255)*256],n=l=>Math.max(0,Math.min(255,128+1280*l));for(let l=0;l<256;l++)for(let s=0;s<256;s++){const f=4*(s+l*256);a[f]=n(c(s+1,l)-c(s-1,l)),a[f+1]=n(c(s,l+1)-c(s,l-1)),a[f+2]=255*Math.pow(Math.max(0,1-Math.abs(c(s,l)-1)*4),4),a[f+3]=255}const u=new Et(a,256,256);return u.magFilter=Le,u.minFilter=Ue,u.generateMipmaps=!0,u.wrapS=u.wrapT=ct,u.needsUpdate=!0,u}async function lt(r){const e=await new eo().loadAsync(r);return e.wrapS=e.wrapT=ct,e.minFilter=to,e.colorSpace=oo,e}async function Go(r){let e=new Uint8Array([255]),a=[1,1,1];if(typeof DecompressionStream<"u"){const o=await fetch(r);if(!o.ok||!o.body)throw new Error("无法读取遮蔽场");const i=o.body.pipeThrough(new DecompressionStream("gzip")),c=await new Response(i).arrayBuffer();if(c.byteLength!==8192*256)throw new Error("遮蔽场尺寸错误");e=new Uint8Array(c),a=[128,64,256]}const t=new Tt(e,...a);return t.format=ao,t.minFilter=t.magFilter=Le,t.needsUpdate=!0,t}const ht={plain:0,plaster:1,tile:2,deck:3,metal:4,glass:5,lamp:6,print:7,wood:8,skylight:9,gilt:10,grate:11,ring:12};async function Oo(r,e=!1){const[a,t]=e?[null,null]:await Promise.all([lt(r.age),lt(r.relief)]),o=Ao();return{uniforms:{ageMap:{value:a},reliefMap:{value:t},signMap:{value:r.sign??null},grain:{value:o},finishStyles:{value:Array.from({length:13},()=>new ye(1,1,1,0))},finishControls:{value:new E(r.wetness??1,r.reliefStrength??1,r.roughnessBias??0)},textureMeters:{value:new Z(...r.textureMeters??[2.48,2.17])},weather:{value:r.weathering??1},tileScale:{value:new Z(...r.tileMeters??[.16,1/2.72])}},filter(i){const c=Math.max(1,Math.floor(i));for(const n of[a,t,r.sign])n&&n.anisotropy!==c&&(n.anisotropy=c,n.needsUpdate=!0)},dispose(){a?.dispose(),t?.dispose(),o.dispose(),r.sign?.dispose()}}}const Nt=`
vec3 bump(vec3 n,vec2 slope){
 vec3 a=abs(n);
 vec3 d=a.y>.7?vec3(slope.x,0.,slope.y):a.x>.7?vec3(0.,slope.y,slope.x):vec3(slope,0.);
 return normalize(n+d-n*dot(d,n));
}
`,No=`
uniform sampler2D signMap,reliefMap,ageMap;
uniform vec2 tileScale,textureMeters;
uniform vec3 finishControls;
uniform vec4 finishStyles[13];
uniform float weather;
`+Nt+`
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
 vec2 wallUV=uv/textureMeters.x;
 // Derivatives of the world position stay continuous at projection-axis seams.
 vec2 footprint=vec2(length(dFdx(P)),length(dFdy(P)));
 float span=max(footprint.x,footprint.y);
 float micro=1.-smoothstep(.013,.135,span);
 vec3 stone=texture2D(reliefMap,wallUV).rgb;
 vec2 ageUV=k==8?(ax.y>.7?P.zx:P.zy)/2.06:uv/textureMeters.y;
 vec3 damage=texture2D(ageMap,ageUV).rgb;
 vec4 fleck=texture2D(grain,uv*.39);
 bool fullDetail=fine>.5&&clipWater< -10.;
 float f=fullDetail?.58*noise(uv*1.14)+.42*stone.b:.29+.42*stone.b;
 float grit=fleck.r;
 float grime=fullDetail?noise(uv*vec2(5.1,.49)):fleck.g;
 float wear=weather*smoothstep(.49,.71,f*.51+grime*.28+grit*.21);
 float rough=.72, wet=0.;
 vec2 relief=(stone.rg*2.-1.)*finishControls.y*(.36+.64*micro);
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
   float seam=grout(t,.029);
   float chip=micro*weather*smoothstep(.60,.79,.36*grit+.25*grime+.39*id+damage.r*.22)
              *(1.-smoothstep(.02,.155,edge))*(1.-farFade);
   if(k==3){
    albedo=mix(vec3(.082,.145,.141),vec3(.56,.476,.321),checker(t));
    if(all(lessThan(abs(P.xz),basin.xy)))albedo=vec3(.09,.31,.33);
   }
   albedo*=.76+id*.45;
   wet=sat(finishControls.x*smoothstep(.31,.62,.57*f+.43*grime+.08*baseDamp));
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

 // Preserve specular energy as the microgeometry becomes subpixel.
 float variance=fullDetail?min(.12,.11*(dot(dFdx(n),dFdx(n))+dot(dFdy(n),dFdy(n)))):.008;
 vec4 style=finishStyles[clamp(k,0,12)];
 albedo*=style.rgb;
 rough=clamp(sqrt(rough*rough+variance+(1.-micro)*.018)+finishControls.z+style.w,.13,.985);
 return Finish(albedo,n,rough,wet,wear,grit,f);
}
`,Wo={sunPower:5.85,warmth:0,ambient:1,bounceStrength:.38,fogDensity:.004,air:.45,ev:1.02,bloom:.085,saturation:1,contrast:1},Io={sunPower:6.4,warmth:.78,ambient:.82,bounceStrength:.34,fogDensity:.006,air:.58,ev:1.08,bloom:.14,saturation:1.11,contrast:1.06},Uo={sunPower:1.5,warmth:-.23,ambient:1.43,bounceStrength:.52,fogDensity:.009,air:.15,ev:1.09,bloom:.04,saturation:.82,contrast:.94},Vo={sunPower:.86,warmth:-.8,ambient:.86,bounceStrength:.29,fogDensity:.007,air:.23,ev:.79,bloom:.16,saturation:1.12,contrast:1.04},_o={daylight:Wo,golden:Io,overcast:Uo,blueHour:Vo},Ie={sunPower:["日光强度",0,12,.05],warmth:["冷暖",-1,1,.01],ambient:["环境光",0,2.5,.01],bounceStrength:["间接光",0,1,.01],fogDensity:["空气透视",0,.04,5e-4],air:["光束",0,1,.01],ev:["曝光",.45,1.9,.01],bloom:["泛光",0,.35,.005],saturation:["饱和度",0,2,.01],contrast:["对比度",.65,1.5,.01],weather:["整体磨损",0,1,.01],wetness:["瓷砖湿度",0,2,.01],relief:["表面凹凸",0,2,.01],roughness:["整体粗糙度偏移",-.35,.35,.01]},$o=Object.keys(Ie),Wt=Object.keys(ht);function It(r){if(!r||typeof r!="object")throw Error("需要 JSON 对象");const e=r;if(e.version!==1||!e.materials||typeof e.materials!="object"||Array.isArray(e.materials))throw Error("不支持的参数格式");const a={version:1,materials:{}};for(const t of $o){const[,o,i]=Ie[t],c=e[t];if(!Number.isFinite(c)||c<o||c>i)throw Error("参数超出范围 · "+t);a[t]=c}for(const t of Object.keys(e.materials)){const o=e.materials[t];if(!Wt.includes(t)||!o||typeof o.tint!="string"||!/^#[0-9a-f]{6}$/i.test(o.tint)||!Number.isFinite(o.roughness)||Math.abs(o.roughness)>.5)throw Error("材质参数无效 · "+t);a.materials[t]={tint:o.tint,roughness:o.roughness}}return a}function Ho(r,e){const a=new Set;let t={};const o=()=>({version:1,materials:structuredClone(t),sunPower:r.sunPower.value,warmth:r.warmth.value,ambient:r.ambient.value,fogDensity:r.fogDensity.value,air:r.air.value,bounceStrength:r.bounceStrength.value,ev:r.ev.value,bloom:r.bloom.value,saturation:r.grade.value.y,contrast:r.grade.value.x,weather:r.weather.value,wetness:r.finishControls.value.x,relief:r.finishControls.value.y,roughness:r.finishControls.value.z}),i=o();function c(n){const u=It({...o(),...n});for(const l of["ev","sunPower","warmth","ambient","air","fogDensity","bounceStrength","bloom","weather"])r[l].value=u[l];r.grade.value.set(u.contrast,u.saturation),r.finishControls.value.set(u.wetness,u.relief,u.roughness),t=u.materials;for(const l of Wt){const s=t[l],f=r.finishStyles.value[ht[l]];if(!s){f.set(1,1,1,0);continue}const d=parseInt(s.tint.slice(1),16),m=h=>(h=(h&255)/255,h<=.04045?h/12.92:Math.pow((h+.055)/1.055,2.4));f.set(m(d>>16),m(d>>8),m(d),s.roughness)}e();for(const l of a)l()}return{read:o,set:c,reset:()=>c(i),subscribe(n){return a.add(n),()=>a.delete(n)}}}const Yo={daylight:"日光",golden:"金色时刻",overcast:"阴天",blueHour:"蓝调时刻"},Xo={plaster:"灰泥",tile:"墙砖",deck:"地砖",wood:"木材",metal:"金属",gilt:"黄铜",plain:"基础材质",grate:"格栅",ring:"织物"};function Ko(r,e){const a=r.shadowRoot??r.attachShadow({mode:"open"});a.innerHTML=`<style>
 :host{display:block;font:13px/1.4 system-ui;color:#fffbef;--accent:#ebc388}
 *{box-sizing:border-box}button,input,select{font:inherit;accent-color:var(--accent)}
 button,select,.file{border:1px solid #fff3;background:#1c3735;color:inherit;border-radius:7px;min-height:38px;padding:7px;cursor:pointer;text-align:center}
 .tools,nav{display:flex;gap:5px}nav button,.tools>*{flex:1}button[aria-selected=true]{background:var(--accent);color:#162b2b}
 label{display:flex;align-items:center;justify-content:space-between;gap:6px;min-height:43px}
 input[type=range]{min-width:0;width:41%;margin:0;height:32px}
 input[type=color]{width:45px;height:33px;border:0;background:none}
 b{font-weight:400;flex:1}output{min-width:38px;text-align:right;font:11px monospace;color:var(--accent)}
 nav,.tools{margin:11px 0}select{max-width:64%;padding-right:12px}
 small{display:block;color:#fffc;margin-top:6px} [hidden]{display:none}
 button:focus-visible,input:focus-visible{outline:2px solid var(--accent)}
 </style>
 <label>光色预设<select id="presets"><option value="">自定义</option>${Object.entries(Yo).map(([d,m])=>'<option value="'+d+'">'+m+"</option>").join("")}</select></label>
 <nav role="tablist"><button role="tab">灯光</button><button role="tab">后期</button><button role="tab">材质</button></nav>
 <section></section><section></section><section><label>材质<select id="surface">${Object.entries(Xo).map(([d,m])=>'<option value="'+d+'">'+m+"</option>").join("")}</select></label>
 <label>染色<input id="tint" type="color" value="#ffffff"></label>
 <label><b>粗糙度偏移</b><input id="offset" type="range" min="-.5" max=".5" step=".01"><output></output></label></section>
 <div class="tools"><button id="reset">复位</button><button id="import">导入</button><button id="export">导出</button></div>
 <input hidden type="file" id="file" accept=".json,application/json"><small role="status"></small>`;const t=d=>a.querySelector("#"+d),o=a.querySelectorAll("section"),i=a.querySelectorAll("nav button"),c=a.querySelector("small");function n(d){o.forEach((m,h)=>{m.hidden=d!==h,i[h].setAttribute("aria-selected",String(d===h))})}i.forEach((d,m)=>d.addEventListener("click",()=>n(m))),n(0);const u=Object.keys(Ie),l=()=>{t("presets").value="",c.textContent=""};for(const[d,m]of u.entries()){const[h,p,b,v]=Ie[m],g=document.createElement("label");g.innerHTML=`<b>${h}</b><input type="range" id="art-${m}" min="${p}" max="${b}" step="${v}"><output></output>`,o[d<6?0:d<10?1:2].append(g),t("art-"+m).oninput=()=>{l(),e.set({[m]:Number(t("art-"+m).value)})}}function s(){const d=e.read();for(const p of u){const b=t("art-"+p);b.value=String(d[p]),b.nextElementSibling.textContent=String(d[p])}const m=d.materials[t("surface").value];t("tint").value=m?.tint??"#ffffff";const h=t("offset");h.value=String(m?.roughness??0),h.nextElementSibling.textContent=h.value}t("tint").oninput=t("offset").oninput=()=>{l();const d=e.read().materials;d[t("surface").value]={tint:t("tint").value,roughness:Number(t("offset").value)},e.set({materials:d})},t("surface").onchange=s,t("presets").onchange=()=>{const d=t("presets").value;d&&e.set(_o[d]),c.textContent=""},t("reset").onclick=()=>{l(),e.reset()},t("import").onclick=()=>t("file").click(),t("file").onchange=async()=>{const d=t("file").files?.[0];if(d){try{if(d.size>65536)throw Error("参数文件过大");e.set(It(JSON.parse(await d.text()))),l(),c.textContent="已应用参数"}catch{c.textContent="无法读取，请使用 Atmos 导出的 JSON 文件"}t("file").value=""}},t("export").onclick=()=>{const d=document.createElement("a");d.href=URL.createObjectURL(new Blob([JSON.stringify(e.read(),null,2)],{type:"application/json"})),d.download="atmos-look.json",d.click(),setTimeout(()=>URL.revokeObjectURL(d.href),1e3)};const f=e.subscribe(s);return s(),{sync:s,dispose(){f(),a.replaceChildren()}}}const Jo={color:"#47464a",roughness:.73,metalness:0,scale:1.65,relief:1,wetness:.7,coverage:.34,coat:.14,coatRoughness:.19,transmission:0,ior:1.48,weathering:.72},Qo={color:"#32393e",roughness:.52,metalness:0,scale:1.8,relief:.86,wetness:1,coverage:.65,coat:.25,coatRoughness:.075,transmission:0,ior:1.333,weathering:.41},Zo={color:"#d35029",roughness:.26,metalness:.58,scale:.54,relief:.24,wetness:0,coverage:0,coat:1,coatRoughness:.095,transmission:0,ior:1.51,weathering:.06},ea={color:"#88c6ca",roughness:.09,metalness:0,scale:1.25,relief:.095,wetness:0,coverage:0,coat:0,coatRoughness:.1,transmission:.78,ior:1.52,weathering:.11},ta={color:"#bdc4c6",roughness:.25,metalness:.97,scale:.7,relief:.36,wetness:0,coverage:0,coat:.07,coatRoughness:.11,transmission:0,ior:1.5,weathering:.13},oa={color:"#cbbda8",roughness:.78,metalness:0,scale:2.25,relief:.86,wetness:.06,coverage:0,coat:0,coatRoughness:.17,transmission:0,ior:1.46,weathering:.45},aa={color:"#669442",roughness:.49,metalness:0,scale:.42,relief:.55,wetness:.16,coverage:0,coat:.09,coatRoughness:.13,transmission:.52,ior:1.42,weathering:.23},ra={wetAsphalt:Jo,puddle:Qo,carPaint:Zo,glass:ea,metal:ta,concrete:oa,foliage:aa},be=Object.freeze({wetAsphalt:13,puddle:14,carPaint:15,glass:16,metal:17,concrete:18,foliage:19}),De=Object.freeze(Object.keys(be)),Ut=Object.freeze(ra);for(const r of De)Object.freeze(Ut[r]);const zt={roughness:["粗糙度",.04,1,.01],metalness:["金属度",0,1,.01],scale:["贴图周期 · 米",.1,12,.01],relief:["法线强度",0,2,.01],wetness:["湿润度",0,1,.01],coverage:["积水覆盖",0,1,.01],coat:["清漆强度",0,1,.01],coatRoughness:["清漆粗糙度",.04,1,.005],transmission:["透射率",0,1,.01],ior:["折射率",1,2.5,.001],weathering:["风化",0,1,.01]};function Vt(r){const e=r;if(typeof e?.color!="string"||!/^#[a-f0-9]{6}$/i.test(e.color))throw Error("无效的 sRGB 颜色");const a={color:e.color};for(const t of Object.keys(zt)){const[o,i,c]=zt[t],n=e[t];if(!Number.isFinite(n)||n<i||n>c)throw Error(o+"超出范围");a[t]=n}return a}function Dt(r){const e=r;if(e?.version!==1||!e.surfaces||Object.keys(e.surfaces).length!==De.length)throw Error("需要完整的 Atmos 材质库");const a={};for(const t of De)a[t]=Vt(e.surfaces[t]);return{version:1,surfaces:a}}function ia(r={version:1,surfaces:Ut}){const e=Dt(r);let a=structuredClone(e);const t=new Set,o=()=>De.map(()=>new ye),i=o(),c=o(),n=o(),u=o(),l=new ut;function s(){for(const d of De){const m=a.surfaces[d],h=be[d]-13;l.set(m.color),i[h].set(l.r,l.g,l.b,m.roughness),c[h].set(m.metalness,1/m.scale,m.relief,m.weathering),n[h].set(m.wetness,m.coverage,m.coat,m.coatRoughness),u[h].set(m.transmission,((m.ior-1)/(m.ior+1))**2,m.ior,0)}for(const d of t)d()}s();function f(d,m){if(!Object.hasOwn(be,d))throw Error("未知材质");a.surfaces[d]=Vt({...a.surfaces[d],...m}),s()}return{uniforms:{pbrBase:{value:i},pbrSurface:{value:c},pbrLayer:{value:n},pbrOptics:{value:u}},read:()=>structuredClone(a),set:f,replace(d){a=Dt(d),s()},reset(d){d?f(d,e.surfaces[d]):(a=structuredClone(e),s())},subscribe(d){return t.add(d),()=>t.delete(d)}}}function na(r){const e=r.attributes.surface,a=r.index,t=[];for(let i=0;i<(a?.count??e.count);i+=3){const c=a?a.getX(i):i;e.getW(c)===be.glass&&t.push(c,a?a.getX(i+1):i+1,a?a.getX(i+2):i+2)}if(!t.length)return;const o=new Re;for(const[i,c]of Object.entries(r.attributes))o.setAttribute(i,c);return o.setIndex(t),o}const _t=`
uniform vec4 pbrBase[7],pbrSurface[7],pbrLayer[7],pbrOptics[7];
uniform sampler2D surfaceMap;
uniform float studioStrength;
float pow5(float v){float vv=v*v;return vv*vv*v;}
vec3 schlick(vec3 f0,float c){return mix(f0,vec3(1.),pow5(1.-sat(c)));}
// GGX distribution with height-correlated Smith visibility.
float specularDV(float nh,float nl,float nv,float rough){
 float a=rough*rough,a2=a*a;
 float den=nh*nh*(a2-1.)+1.;
 float visibility=.5/max(.0001,nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2));
 return min(64.,a2*visibility/max(.00000001,3.141593*den*den));
}
// Analytic sky and ground lobes plus optional softbox reflections. The white
// strips are studio lighting, separate from the sun and the planar mirror.
vec3 specularEnvironment(vec3 r,float rough){
 float blur=rough*rough;
 float above=smoothstep(-.055-blur,.075+blur,r.y);
 vec3 ground=vec3(.048,.054,.059)+.085*max(0.,1.+r.y);
 vec3 dome=mix(vec3(1.08,1.04,.99),vec3(.21,.375,.62),smoothstep(0.,.83,r.y));
 vec3 radiance=mix(ground,dome,above)*skyRGB;
 if(studioStrength>0.){
  float side=abs(dot(r,vec3(.916,0.,.401)));
  float panel=1.-smoothstep(.052,.068+blur*.34,abs(side-.69));
  float rim=1.-smoothstep(.011,.026+blur*.34,abs(r.y-.38));
  radiance+=studioStrength*(panel*2.7*max(r.y,0.)+rim*.82)*vec3(1.,.92,.78);
 }
 return mix(radiance,skyRGB*.31,rough*.72);
}
`,sa=_t+`
uniform sampler2D pavementMirror;
uniform vec2 mirrorScale;
uniform float planarActive,planarLevel;
vec3 pbrShade(int k,vec3 geometric,vec3 v,vec2 uv){
 int i=k-13;
 vec4 base=pbrBase[i],props=pbrSurface[i],layer=pbrLayer[i],opt=pbrOptics[i];
 float metal=props.x,scale=props.y,relief=props.z,age=props.w;
 float rough=base.a,wet=layer.x,coat=layer.z,coatR=layer.w;
 vec3 albedo=mat.rgb*base.rgb;
 bool road=k==13||k==14;
 bool leaf=k==19;
 vec2 q=uv*scale;
 vec2 footprint=fwidth(q);
 float fineDetail=1.-smoothstep(.006,.085,max(footprint.x,footprint.y));
 bool detailed=fine>.5&&clipWater< -10.;
 vec3 sampleData=texture2D(surfaceMap,q).rgb;
 float pattern=sampleData.b;
 vec2 grainNormal=sampleData.rg*2.-1.;
 float film=0.;
 vec3 n=geometric;
 if(road){
   float water=texture2D(surfaceMap,q*.27).b;
   float wetEdge=water+.105*(pattern-.5);
   float aa=max(.026,fwidth(wetEdge)*.64);
   film=smoothstep(1.-layer.y-aa,1.-layer.y+aa,wetEdge)*smoothstep(0.,.06,layer.y)*wet;
   float gravel=dot(grainNormal,vec2(.42,-.65));
   float pits=smoothstep(.34,.56,abs(gravel));
   albedo*=max(.16,.86+gravel*.83+pattern*.34-pits*age*.68);
   rough+=age*gravel*.18;
   n=bump(n,grainNormal*(.71-.69*film)*relief);
 }else if(k==15){
   // Metallic flake is filtered out before it becomes subpixel.
   float flakes=abs(grainNormal.x-grainNormal.y)*fineDetail;
   albedo*=.86+flakes*.41+age*(pattern-.62)*.7;
   n=bump(n,grainNormal*relief*.10);
   rough+=age*(.7-.45*pattern)*.32;
 }else if(k==17){
   float brush=detailed?texture2D(surfaceMap,q*vec2(.13,2.7)).r-.5:grainNormal.x*.18;
   float oxide=age*smoothstep(.43,.72,pattern+brush*.17);
   metal*=1.-oxide;
   albedo=mix(albedo*(1.+brush*.36),vec3(.18,.056,.022),oxide);
   rough+=oxide*.28+brush*.08;
   n=bump(n,vec2(.08*grainNormal.x,brush*.52)*relief);
 }else if(k==18){
   float streak=detailed?texture2D(surfaceMap,q*vec2(1.34,.26)).b:pattern;
   float holes=smoothstep(.52,.69,dot(grainNormal,grainNormal));
   albedo*=max(.16,.76+pattern*.4+age*((streak-.44)*.82-.55*holes));
   n=bump(n,grainNormal*.62*relief);
 }else if(leaf){
   float mid=abs(st.x-.5);
   float w=max(.001,fwidth(st.x));
   float rib=1.-smoothstep(.015,.026+w,mid);
   float wave=(st.y-mid*.24)*120.;
   float veins=sin(wave)*(1.-smoothstep(.7,3.1,fwidth(wave)));
   albedo*=.68+st.y*.42+rib*.33+veins*.081+pattern*.26;
   albedo=mix(albedo,vec3(.34,.16,.025),age*smoothstep(.62,1.,st.y+pattern*.17));
   n=bump(n,relief*(grainNormal*.085+vec2(veins*.07,0.)));
 }
 albedo*=mix(1.,.51,wet);
 rough=mix(rough,max(.09,rough*.49),wet);
 rough=mix(rough,.064,film);
 float variance=detailed?min(.08,.08*(dot(dFdx(geometric),dFdx(geometric))+dot(dFdy(geometric),dFdy(geometric)))):.003;
 rough=clamp(sqrt(rough*rough+variance+(.012-.011*film)*(1.-fineDetail)),.055,1.);
 coatR=clamp(sqrt(coatR*coatR+variance),.055,1.);
 float nv=max(.001,dot(n,v)),nl=sat(dot(n,light));
 vec3 h=normalize(v+light);
 float nh=sat(dot(n,h)),vh=sat(dot(v,h));
 float dielectric=mix(opt.y,.0204,film);
 vec3 f0=mix(vec3(dielectric),albedo,metal);
 vec3 F=schlick(f0,vh);
 float sunlight=shadow(P+geometric*.018)*sunPower;
 vec3 direct=solarTint()*sunlight;
 vec3 diffuse=albedo*(1.-metal);
 vec3 directBRDF=diffuse*(1.-F)+F*specularDV(nh,nl,nv,rough);
 vec3 reflected=reflect(-v,n);
 vec3 env=specularEnvironment(reflected,rough);
 if(road&&planarActive>.5&&abs(P.y-planarLevel)<.035&&geometric.y>.98){
   vec2 coord=gl_FragCoord.xy/(viewScale*resolution);
   coord.y=1.-coord.y;
   coord+=grainNormal*relief*mix(.021,.001,film)*fineDetail;
   vec3 mirrorLight=readLight(texture2D(pavementMirror,clamp(coord,.002,.998)*mirrorScale).rgb);
   env=mix(env,mirrorLight,sat(film+.78*wet*(1.-rough)));
 }
 vec3 giLight=skyRGB*skyTint*(.19+.33*max(n.y,0.));
 if(gi>.5){
   vec3 pos=(P+.13*geometric-vec3(0.,roomSize.y*.5,0.))/extent+.5;
   vec3 bounce=texture(probes,pos).rgb;
   if(directionality>0.&&detailed)bounce*=clamp(1.+directionality*dot(texture(momentMap,pos).xyz*2.-1.,n),.48,1.62);
   giLight+=bounce*bounceStrength*probeTint;
 }
 float ao=1.;
 if(occlusion>.5)ao=mix(.36,1.,smoothstep(.14,.88,texture(openSky,(P+.17*geometric)/roomSize+vec3(.5,0.,.5)).r));
 vec3 indirect=diffuse*giLight*ambient*ao+env*schlick(f0,nv)*(1.-rough*.71);
 vec3 lit=indirect+direct*nl*directBRDF;
 if(coat>.001){
   float Fc=coat*(.04+.96*pow5(1.-nv));
   vec3 sheen=detailed?specularEnvironment(reflected,coatR):env;
   lit=lit*(1.-Fc)+Fc*sheen*(1.-coatR*.58);
   lit+=direct*nl*coat*(.04+.96*pow5(1.-vh))*specularDV(nh,nl,nv,coatR);
 }
 if(leaf)lit+=albedo*opt.x*direct*max(0.,dot(-n,light))*.78;
 return lit;
}
`,la=_t+`
void main(){
 if(P.y<clipWater)discard;
 vec3 v=normalize(cameraPosition-P),n=normalize(N);
 vec4 b=pbrBase[3],s=pbrSurface[3],o=pbrOptics[3];
 vec2 uv=(abs(n.x)>.7?P.zy:P.xy)*s.y;
 vec3 dust=texture2D(surfaceMap,uv).rgb;
 n=normalize(n+vec3(dust.x-.5,dust.y-.5,0.)*s.z*.15);
 float nv=abs(dot(n,v));
 float F=o.y+(1.-o.y)*pow5(1.-nv);
 float opacity=clamp(1.-o.x*(1.-F)+s.w*dust.b*.22+b.w*.12,.015,1.);
 vec3 env=specularEnvironment(reflect(-v,n),b.w);
 float alpha=sat(F/opacity);
 vec3 color=mix(b.rgb*mat.rgb*(skyRGB*.55+.08),env,alpha);
 vec3 h=normalize(v+light);
 float nl=sat(dot(n,light));
 color+=solarTint()*sunPower*nl*shadow(P)*o.y*specularDV(sat(dot(h,n)),nl,nv,b.w)/opacity;
 gl_FragColor=vec4(storeLight(haze(color,P)),opacity);
}
`,$t=`
uniform sampler2D meterMap;
uniform vec3 meterTime;
uniform float autoMeter;
float adaptedEV(){
 vec4 pair=texture2D(meterMap,vec2(.5));
 vec2 stops=8.*(pair.rb+pair.ga/255.)-4.;
 float duration=stops.x<stops.y?meterTime.y:meterTime.z;
 float t=min(meterTime.x/duration,1.);
 return mix(stops.x,stops.y,(1.-exp(-4.*t))/.98168436);
}
`;function ca(){const r=[0,1].map(()=>new he(1,1,{depthBuffer:!1,minFilter:bt,magFilter:bt})),e={autoMeter:{value:0},meterMap:{value:r[1].texture},meterTime:{value:new E(0,.55,.21)}},a=new $({uniforms:{...e,source:{value:null},scale:{value:new Z},limits:{value:new Z},packedLight:{value:0},first:{value:1}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:$t+`
 uniform sampler2D source;
 uniform vec2 scale,limits;
 uniform float packedLight,first;
 vec2 packEV(float ev){
   float x=clamp(ev*.125+.5,0.,1.)*255.;
   return vec2(floor(x)/255.,fract(x));
 }
 void main(){
   float sum=0.,weights=0.;
   for(int j=0;j<7;j++)for(int i=0;i<9;i++){
     vec2 p=(vec2(float(i),float(j))+.5)/vec2(9.,7.);
     vec4 tap=texture2D(source,p*scale);
     vec3 c=packedLight>.5?tap.rgb*tap.rgb*8.:tap.rgb;
     // Bound specular outliers and omit the water mask in the dry cache.
     float w=smoothstep(.5,1.,tap.a)*exp(-6.*dot(p-.5,p-.5));
     float l=dot(c,vec3(.2126,.7152,.0722));
     sum+=w*log2(clamp(l,.018,2.8));weights+=w;
   }
   float key=weights>.1?sum/weights:log2(.16);
   float target=clamp(.65*(log2(.16)-key),limits.x,limits.y);
   float start=first>.5?target:adaptedEV();
   gl_FragColor=vec4(packEV(start),packEV(target));
 }`,depthTest:!1,depthWrite:!1}),t=new Q(new it(2,2),a);t.frustumCulled=!1;let o=0,i=!1,c=!1;const n=e.meterTime.value;function u(){i=c=!1,e.autoMeter.value=0}return{uniforms:e,reset:u,get pending(){return c},step(l){c&&(n.x+=Math.max(0,l),n.x>=Math.max(n.y,n.z)&&(c=!1))},measure(l,s,f,d,m,h){if(!h?.autoExposure){u();return}const p=a.uniforms;p.source.value=f,p.scale.value.copy(d),p.packedLight.value=m,p.limits.value.set(h.minEV,h.maxEV),p.first.value=i?0:1;const b=l.getRenderTarget();l.setRenderTarget(r[o]),l.render(t,s),l.setRenderTarget(b),e.autoMeter.value=1,e.meterMap.value=r[o].texture,n.set(0,h.brighten,h.darken),c=i,i=!0,o=1-o},dispose(){t.geometry.dispose(),a.dispose();for(const l of r)l.dispose()}}}function ua(r={}){const e={balance:{value:new E(1,1,1)},grade:{value:new Z(1,1)}};function a(t){const{balance:o,contrast:i,saturation:c}=t;o&&e.balance.value.set(...o),i!==void 0&&(e.grade.value.x=i),c!==void 0&&(e.grade.value.y=c)}return a(r),{uniforms:e,apply:a}}function Lt(r){return $t+`
varying float displayGain;
`+r.replace("void main(){","void main(){displayGain=autoMeter>.5?exp2(adaptedEV()):1.;")}const Fe=`
uniform float ev, packedLight, bloom;
uniform vec3 balance;
uniform vec2 grade;
vec3 storeLight(vec3 c){
 c=clamp(c,0.,64.);
 return packedLight>.5?sqrt(c*.125):c;
}
vec3 readLight(vec3 c){return packedLight>.5?c*c*8.:c;}
`,ft=`
varying float displayGain;
vec3 displayLight(vec3 light){

 vec3 v=max(light*balance*displayGain*ev-.006,0.);
 // Soft highlight shoulder with a small desaturation above diffuse white.
 float peak=max(v.r,max(v.g,v.b));
 v=mix(v,vec3(dot(v,vec3(.24,.68,.08))),.17*smoothstep(1.6,6.,peak));
 vec3 film=clamp((v*(2.51*v+.03))/(v*(2.43*v+.59)+.14),0.,1.);
 vec3 c=mix(vec3(.013,.029,.04),vec3(1.,.972,.942),sqrt(film));
 c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,grade.y);
 return clamp((c-.42)*grade.x+.42,0.,1.);
}
vec3 sceneColor(vec3 source,vec3 veil){
 return displayLight(readLight(source)+veil);
}
`,Ht=`
uniform vec3 sunRGB, skyRGB, skyDirection;
uniform vec4 weatherSky; // aerosol, cloud, daylight, twilight
uniform float lampScale, useSky;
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
 return mix(skyRGB*vec3(.09,.15,.2),c,smoothstep(-.23,0.,ray.y));
}
`;function da(r){const e=new $({uniforms:r,depthWrite:!1,depthFunc:so,vertexShader:`varying vec3 direction;
 void main(){
 vec2 xy=(position.xy+vec2(projectionMatrix[2].x,projectionMatrix[2].y))/vec2(projectionMatrix[0].x,projectionMatrix[1].y);
 direction=vec3(xy,-1.)*mat3(viewMatrix);
 gl_Position=vec4(position.xy,1.,1.);
 }`,fragmentShader:Fe+Ht+`varying vec3 direction;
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
 }`}),a=new Re;a.setAttribute("position",new nt([-1,-1,0,3,-1,0,-1,3,0],3));const t=new Q(a,e);return t.frustumCulled=!1,t.renderOrder=10,t}const Yt=new WeakMap;function ha(r){let e=0,a=0,t=0;if(r instanceof dt){const l=r.parameters;e=l.radialSegments,a=l.heightSegments,l.openEnded||(t=+(l.radiusTop>0)+ +(l.radiusBottom>0))}else if(r instanceof Pe)e=r.parameters.tubularSegments,a=r.parameters.radialSegments;else if(r instanceof st)e=r.parameters.radialSegments,a=r.parameters.tubularSegments;else if(r instanceof xt)e=r.parameters.widthSegments,a=r.parameters.heightSegments;else return[];const o=r.attributes.position;if((e+1)*(a+1)+t*(e*2+1)!==o.count)return[];const i=[],c=new E,n=new E,u=new E;for(const l of[2,4]){const s=e>=4*l?l:1,f=(r instanceof Pe||r instanceof xt)&&a>=4*l?l:1;if(s===1&&f===1)continue;const d=new Uint32Array(o.count);let m=0,h=0;const p=(g,w,x,S)=>(c.fromBufferAttribute(o,g-w*x),n.fromBufferAttribute(o,g+(S-w)*x),u.fromBufferAttribute(o,g).distanceTo(c.lerp(n,w/S)));for(let g=0;g<=a;g++)for(let w=0;w<=e;w++){const x=g*(e+1)+w,S=w===e?0:w%s,M=g===a?0:g%f;d[x]=x-S-M*(e+1),S&&(m=Math.max(m,p(x,S,1,Math.min(s,e-w+S)))),M&&(h=Math.max(h,p(x,M,e+1,Math.min(f,a-g+M))))}for(let g=0;g<t;g++){const w=(e+1)*(a+1)+g*(e*2+1);for(let x=0;x<e;x++)d[w+x]=w;for(let x=0;x<=e;x++)d[w+e+x]=w+e+x-(x===e?0:x%s)}const b=r.index.array,v=[];for(let g=0;g<b.length;g+=3){const w=d[b[g]],x=d[b[g+1]],S=d[b[g+2]];w!==x&&x!==S&&S!==w&&v.push(w,x,S)}v.length>0&&v.length<(i.at(-1)?.indices.length??b.length)&&i.push({indices:v,errorMeters:m+h})}return i}function fa(r,e,a){let t=0,o=0;const i=[];for(const[c,n]of e.entries()){n.computeBoundingSphere();const u=r.index.array.subarray(o,o+n.index.count),l=[{indices:u,errorMeters:0}];for(const s of a[c]??ha(n)){const{indices:f,errorMeters:d}=s;if(f.length%3||!f.length||f.length>=l.at(-1).indices.length||!Number.isFinite(d)||d<l.at(-1).errorMeters)throw Error("Invalid LOD level");const m=Uint32Array.from(f,h=>{if(!Number.isInteger(h)||h<0||h>=n.attributes.position.count)throw Error("Invalid LOD index");return h+t});l.push({indices:m,errorMeters:d})}i.push({bounds:n.boundingSphere,levels:l}),t+=n.attributes.position.count,o+=u.length}Yt.set(r,i)}function Rt(r,e={}){const a=Yt.get(r);if(!a||!r.index)return;const t=new Re;for(const[f,d]of Object.entries(r.attributes))t.setAttribute(f,d);const o=r.index.clone().setUsage(lo);t.setIndex(o);const i=new Int16Array(a.length).fill(-2),c=new co,n=new ne,u=new E,l=o.count/3,s={total:l,triangles:l,coarse:0,culled:0};return{geometry:t,stats:s,update(f,d,m=e.errorPixels??.72,h=!0){f.updateMatrixWorld(),n.copy(f.projectionMatrix),n.elements[0]*=.99,n.elements[5]*=.99,c.setFromProjectionMatrix(n.multiply(f.matrixWorldInverse));const p=.5*d*f.projectionMatrix.elements[5];let b=!1;s.culled=s.coarse=0;for(let v=0;v<a.length;v++){const{bounds:g,levels:w}=a[v];let x=0;if(h&&e.cull!==!1&&!c.intersectsSphere(g))x=-1,s.culled++;else if(h&&w.length>1&&m>0){u.copy(g.center).applyMatrix4(f.matrixWorldInverse);const S=Math.max(f.near,-u.z-g.radius),M=m*S/p;for(let k=1;k<w.length&&!(w[k].errorMeters>M*(i[v]>=k?1:.82));k++)x=k;x>0&&s.coarse++}x!==i[v]&&(b=!0,i[v]=x)}if(b){let v=0;for(let g=0;g<a.length;g++)if(i[g]>=0){const w=a[g].levels[i[g]].indices;o.array.set(w,v),v+=w.length}t.setDrawRange(0,v),o.clearUpdateRanges(),v&&o.addUpdateRange(0,v),o.needsUpdate=!0,s.triangles=v/3}return b},dispose(){t.dispose()}}}function ma({width:r,length:e,level:a}){const t=new ne,o=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([n,u])=>new ye(n*r/2,a,u*e/2,1)),i=o.map(n=>n.clone()),c=new ye;return(n,u)=>{n.updateMatrixWorld(),t.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let l=1,s=0,f=1,d=0;function m(x){const S=.5+.5*x.x/x.w,M=.5-.5*x.y/x.w;l=Math.min(l,S),s=Math.max(s,S),f=Math.min(f,M),d=Math.max(d,M)}for(let x=0;x<4;x++)i[x].copy(o[x]).applyMatrix4(t);for(let x=0;x<4;x++){const S=i[x],M=i[(x+1)%4];S.w>=n.near&&m(S),S.w<n.near!=M.w<n.near&&m(c.lerpVectors(S,M,(n.near-S.w)/(M.w-S.w)))}if(l>=1||f>=1||s<=0||d<=0||s<=l||d<=f)return!1;const{z:h,w:p}=u.viewport,b=Math.max(0,Math.floor((l-.045)*h)-2),v=Math.max(0,Math.floor((f-.065)*p)-2),g=Math.min(h,Math.ceil((s+.045)*h)+2),w=Math.min(p,Math.ceil((d+.065)*p)+2);return u.scissor.set(b,v,g-b,w-v),u.scissorTest=!0,!0}}const pa=[[-.29,-.22],[.29,.22],[-.22,.35],[.22,-.35],[.46,-.08],[-.46,.08],[.06,.46],[-.06,-.46],[0,0]];function va(r,e){return e?9:r?3:5}class ga{targets=[0,1].map(()=>new he(1,1,{depthBuffer:!1}));next=0;previous=new ne;vp=new ne;original=new ne;valid=!1;phase=0;count=0;uniforms={historyMap:{value:this.targets[1].texture},reprojection:{value:new ne},historyWeight:{value:0},reproject:{value:0},jitter:{value:new Z}};get pending(){return this.count>0}get target(){return this.targets[this.next]}reset(e=!1){if(this.valid=!1,this.phase=this.count=0,e)for(const a of this.targets)a.setSize(1,1)}begin(e,a,t,o,i){e.updateMatrixWorld(),this.original.copy(e.projectionMatrix),this.vp.multiplyMatrices(this.original,e.matrixWorldInverse);const c=this.uniforms,n=this.valid&&!this.vp.equals(this.previous);c.reproject.value=n?1:0,c.historyWeight.value=this.valid?n?.72:this.phase/(this.phase+1):0,n&&c.reprojection.value.copy(this.vp).invert().premultiply(this.previous),i?this.count=o:this.count===0&&(this.count=o);const u=i?this.phase%(o-1):o-this.count,[l,s]=pa[u===o-1?8:u];c.jitter.value.set(l/a,s/t),e.projectionMatrix.elements[8]+=2*l/a,e.projectionMatrix.elements[9]+=2*s/t,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),this.target.setSize(a,t),c.historyMap.value=this.targets[1-this.next].texture,i||this.count--,this.phase=i?(this.phase+1)%(o-1):Math.min(o-1,u+1)}finish(e){this.previous.copy(this.vp),this.valid=!0,this.next=1-this.next,e.projectionMatrix.copy(this.original),e.projectionMatrixInverse.copy(this.original).invert()}dispose(){for(const e of this.targets)e.dispose()}}const ya=Fe+`
varying vec2 st;
uniform sampler2D image,scatterMap,historyMap,backdropDepth;
uniform mat4 reprojection;
uniform float historyWeight,reproject;
uniform vec2 resolution,jitter;
// Compress linear HDR for the 8-bit history. Tone map after reconstruction
// so that a changing eye adaptation never invalidates static geometry.
vec3 historyColor(vec3 c,vec3 veil){
 vec3 v=readLight(c)+veil;
 return sqrt(v/(1.+v));
}
float logDepth(float d){return clamp(-log2(max(1.-d+.000556,.000556))/11.,0.,1.);}
void main(){
 vec4 center=texture2D(image,st);
 // Water has its own animated shader. Never accumulate underwater light data.
 if(center.a<.995){gl_FragColor=vec4(0.);return;}
 float z=texture2D(backdropDepth,st).r;
 vec3 veil=texture2D(scatterMap,st).rgb;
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
}`;class ba{elapsed=0;times=[];reset(){this.elapsed=0,this.times.length=0}sample(e){if(e<=0){this.reset();return}if(this.elapsed+=e,this.times.push(e*1e3),this.elapsed<1.35)return;const a=this.times.length/this.elapsed;this.times.sort((o,i)=>o-i);const t=this.times[Math.ceil(.95*this.times.length)-1];return this.reset(),{fps:a,p95:t}}}function xa(r,e){const a=new Float32Array((e?640:1560)*3);let t=28;const o=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let n=0;n<a.length;n+=3)a.set([o()*16-8,o()*6.6+.56,o()*34-17],n);const i=new Re;i.setAttribute("position",new At(a,3));const c=new $({uniforms:r,transparent:!0,blending:uo,depthTest:!1,depthWrite:!1,vertexShader:`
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
    }`});return new ho(i,c)}function wa(r,e){const a=e.map(o=>{const i=Math.hypot(...o);if(!i||!Number.isFinite(i))throw Error("无效的 GI 光线方向");const c=1-(r[0]*o[0]+r[1]*o[1]+r[2]*o[2])/i;return 1/Math.max(1e-4,c)**2}),t=a.reduce((o,i)=>o+i,0);return a.map(o=>o/t)}function ka(r,e,a){const{color:t,moment:o}=a;for(let i=0;i<t.length;i+=4){let c=0,n=0,u=0,l=0,s=0,f=0,d=0;for(let m=0;m<r.length;m++){const h=r[m],p=e[m],b=h.color[i]*p[0],v=h.color[i+1]*p[1],g=h.color[i+2]*p[2],w=.2126*b+.7152*v+.0722*g;c+=b,n+=v,u+=g,l+=w*h.moment[i],s+=w*h.moment[i+1],f+=w*h.moment[i+2],d+=w}t[i]=Math.min(255,Math.round(c)),t[i+1]=Math.min(255,Math.round(n)),t[i+2]=Math.min(255,Math.round(u)),t[i+3]=255,o[i]=d?Math.round(l/d):128,o[i+1]=d?Math.round(s/d):128,o[i+2]=d?Math.round(f/d):128,o[i+3]=255}}async function Ma(r){const e=r.daylight;if(e&&(!r.direction||!e.suns.length))throw Error("昼夜 GI 需要方向探针和太阳采样");const a=u=>jo(u,r.size),[t,o,...i]=await Promise.all([a(r.url),r.direction?a(r.direction):null,...e?[e.lamps,...e.suns].flatMap(u=>[a(u.url),a(u.direction)]):[]]),c=[],n=u=>u.image.data;if(e&&o){c.push({color:n(t).slice(),moment:n(o).slice()});for(let u=0;u<i.length;u+=2)c.push({color:n(i[u]),moment:n(i[u+1])})}return{bounce:t,direction:o,update(u){if(!e||!o)return;const l=wa(u.sun,[...e.suns.map(d=>d.sun),...e.occluded??[]]),s=u.lamps,f=[u.sky,[s,s,s],...l.slice(0,e.suns.length).map(d=>u.solar.map(m=>d*m))];ka(c,f,{color:n(t),moment:n(o)}),t.needsUpdate=o.needsUpdate=!0},dispose(){t.dispose(),o?.dispose();for(const u of i)u.dispose()}}}function Sa(r,e,a,t,o=[]){const i=c=>({url:r+c+".rgb",direction:r+c+".dir"});return{...i(""),size:e,extent:a,daylight:{occluded:o,lamps:i("-lamps"),suns:t.map((c,n)=>({sun:c,...i("-sun"+n)}))}}}async function Pa(r,e,a,t){const o=a.irradiance,[i,c]=await Promise.all([o?Ma(o):null,a.visibility?Go(a.visibility):null]),n=i?.bounce??null,u=i?.direction??null,l=new E(...a.sun).normalize(),s=new E(...a.room),f=qo(r,e,l,t,s),d={skyDirection:{value:l.clone()},sunRGB:{value:new E(1,1,1)},skyRGB:{value:new E(1,1,1)},weatherSky:{value:new ye(2,0,1,0)},lampScale:{value:1},useSky:{value:0},probeTint:{value:new E(1,1,1)},openSky:{value:c},occlusion:{value:c?1:0},panel:{value:a.glass??null},glazing:{value:a.glass?1:0},windows:{value:new ye(...a.windows??[6,4.6,2.1,6.08])},depthMap:{value:f.target.depthTexture},sunMatrix:{value:f.matrix},probes:{value:n},momentMap:{value:u},directionality:{value:u?a.directionality??1.28:0},bounceStrength:{value:a.bounceStrength??.38},warmth:{value:a.warmth??0},ambient:{value:a.ambient??1},skyTint:{value:new E(...a.skyTint??[.44,.59,.72])},fogDensity:{value:a.fogDensity??.004},light:{value:l},roomSize:{value:s},extent:{value:new E(...o?.extent??a.room)},gi:{value:n?1:0},air:{value:a.shafts??.45},ev:{value:a.exposure??1.02},sunPower:{value:a.sunPower??5.85},bloom:{value:a.bloom??.085},softness:{value:(a.shadowRadius??.54)/t}};return{uniforms:d,applySky(m){const{sun:h,sky:p,solar:b,daylight:v,lamps:g,dusk:w,cloud:x,turbidity:S}=m;return d.skyDirection.value.set(...h),d.sunRGB.value.set(...b),d.skyRGB.value.set(...p),d.weatherSky.value.set(S,x,v,w),d.lampScale.value=g,d.useSky.value=1,o?.daylight||d.probeTint.value.set(...p),i?.update(m),b[0]<=0||l.distanceToSquared(d.skyDirection.value)<1e-10?!1:(l.copy(d.skyDirection.value),f.update(),!0)},restore(){f.update()},dispose(){f.dispose(),i?.dispose(),c?.dispose(),a.glass?.dispose()}}}const za=Ht+`
uniform vec3 probeTint;
uniform highp sampler2DShadow depthMap;
uniform float fine;
uniform highp sampler3D probes,momentMap;
uniform float directionality,bounceStrength,fogDensity;
uniform vec3 skyTint;
uniform float warmth;
uniform float ambient;
vec3 solarTint(){return sunRGB*vec3(1.+.32*warmth,1.-.1*abs(warmth),1.-.47*warmth);}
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
vec3 haze(vec3 color,vec3 p){
 float fog=1.-exp(-fogDensity*distance(p,cameraPosition));
 return mix(color,vec3(.25,.32,.36)*skyRGB,fog);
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
`,Da=`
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
`,ot=`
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
}`,Ce=`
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
`+Fe+za;function La(r,e=!1){return Ce+(e?Nt:No+Da)+(r?sa:"")+`
void main(){
 if(P.y<clipWater)discard;
 // Alpha zero keeps the underwater backdrop out of the architecture history.
 if(basin.x>0.&&P.y<basin.z){gl_FragColor=vec4(0.);return;}
 vec3 n=normalize(N);
 vec3 v=normalize(cameraPosition-P);
 vec3 ax=abs(n);
 vec2 uv=ax.y>.7?P.xz:ax.x>.7?P.zy:P.xy;

 int k=int(mat.w+.5);
 ${e?"if(k==6){gl_FragColor=vec4(storeLight(haze(lampScale*vec3(3.16,1.62,.54),P)),1.);return;}":""}
 ${r?`
 if(k>=13&&k<=19){
  gl_FragColor=vec4(storeLight(haze(pbrShade(k,n,v,uv),P)),1.);
  return;
 }`:""}
 ${e?"":Ra}
}`}const Ra=`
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
`,Fa=Ce+`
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
 gl_FragColor=vec4(shafts*.42+glow*(.25*bloom),1.);
}`,Ca=Fe+ft+`
varying vec2 st;
uniform sampler2D image,scatterMap;
uniform vec2 viewScale;
void main(){
 vec4 c=texture2D(image,st*viewScale);
 if(c.a<.01){gl_FragColor=vec4(0.,0.,0.,1.);return;}
 gl_FragColor=vec4(sceneColor(c.rgb,texture2D(scatterMap,st).rgb),1.);
}`,Ea=Ce+`
void main(){
 vec2 q=(st*2.-1.)*basin.xy;
 vec3 p=vec3(q.x,basin.z,q.y);
 float sun=shadow(p);
 gl_FragColor=vec4(sun*transmission(p)*.6,sun);
}`,Ta=Ce+ft+`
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
 vec3 tint=solarTint()*(sunPower/5.85)*incident.rgb*(smoothstep(.0,.065,min(border.x,border.y))/.6);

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
 vec3 floorLight=tileTone*tileColor*(.285*skyRGB+tint*(1.6+focus*1.7))*(1.-.76*lane-.21*seam);
 #ifdef LIGHT_WATER
 // Compact approximation of Beer attenuation over short paths.
 vec3 optical=absorption*path;
 vec3 through=1./(1.+optical*(1.+optical*(.5+.22*optical)));
 #else
 vec3 through=exp(-absorption*path);
 #endif
 vec3 under=mix(skyRGB*vec3(.011,.085,.096),floorLight,through);
 vec2 uv=vec2(screen.x,1.-screen.y)+slope*vec2(.29,.44)*(.48+v.y);
 vec3 reflected=mix(skyRGB*vec3(.07,.112,.138),readLight(texture2D(mirror,clamp(uv,.003,.997)*mirrorScale).rgb),reflections);
 float f0=(ior-1.)/(ior+1.);
 float grazing=1.-sat(dot(v,n));
 float g2=grazing*grazing;
 float fres=mix(f0*f0,1.,g2*g2*grazing);
 // Compensate for the finite distribution of wave slopes under a pixel.
 fres+=.068*(1.-fres)*(1.-smoothstep(.23,.85,v.y));
 float roughWater=mix(.19,.115,smoothstep(.03,.36,v.y));
 vec3 lightOut=mix(haze(under,P),reflected,fres);
 lightOut+=solarTint()*(sunPower/5.85)*beam*vec3(2.7,2.35,1.72)*min(4.,ggx(n,v,light,roughWater))*.42;
 gl_FragColor=vec4(displayLight(lightOut+texture2D(scatterMap,screen).rgb),1.);
}`;async function ja(r,e){const a=e.pbr?.reflection;if(a&&(e.pool||!Number.isFinite(a.width)||!Number.isFinite(a.length)||!(a.width>0&&a.length>0&&Number.isFinite(a.level))))throw Error("需要单个有效水平反射面，不能与水池同时启用");const t=e.pbr?ia(e.pbr.profile):void 0,o=new Set;if(t){const D=e.geometry.attributes.surface;for(let W=0;W<D.count;W++)o.add(D.getW(W))}const i=!!t&&[...o].every(D=>D===6||D>=13&&D<=19);function c(){const D=t?.uniforms.pbrLayer.value;return D&&(o.has(be.wetAsphalt)&&D[0].x>0||o.has(be.puddle)&&D[1].x>0)}const n=matchMedia("(pointer: coarse)").matches||innerWidth<700,u=e.pool??{width:0,length:0,level:-100,depth:1},l=new fo({canvas:r,powerPreference:"high-performance",alpha:!1,antialias:!1});l.info.autoReset=!1;const s=new mo(64,1,.05,90),f=s.clone(),d=new wt;d.background=new ut(11389646);const m=new Q(e.geometry,new $),h=Co(e.environment),p=e.environment?h.sample():null,b=p&&p.solar[0]>0?{...e.lighting,sun:p.sun}:e.lighting,[v,g,w]=await Promise.all([Pa(l,m,b,n?1536:3072),Oo(e.materials,i&&!!e.pbr?.map),e.pbr?.map?lt(e.pbr.map):null]),x=e.detail===!1?void 0:Rt(e.geometry,e.detail),S=(e.pool||a)&&e.detail!==!1?Rt(e.geometry,e.detail):void 0;x&&(m.geometry=x.geometry);const M=new ga,k=l.extensions.has("EXT_color_buffer_float")||l.extensions.has("EXT_color_buffer_half_float"),R=ca();let j=e.environment?h.read():null,A=!!j;const q=ua(e.look),y={value:1},L=ma(a??u);let B=!1;const C=new he(1,1),T=new he(1,1,{depthTexture:new jt(1,1)}),xe=new he(1,1,{depthBuffer:!1}),Ee=new wt,Te={value:new Z(1,1)},H=new Q(new it(2,2),new $({uniforms:{viewScale:Te,packedLight:y,...q.uniforms,...R.uniforms,ev:v.uniforms.ev,image:{value:T.texture},scatterMap:{value:xe.texture}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Ca,depthTest:!1,depthWrite:!1}));H.frustumCulled=!1,H.renderOrder=-1,Ee.add(H);const Ve=new he(n?256:512,n?640:1280,{depthBuffer:!1,generateMipmaps:!0,minFilter:Ue}),fe=u.ior??1.333;if(!(fe>1&&u.depth>0))throw Error("Invalid water depth or refractive index");const oe=v.uniforms.light.value,mt=Math.sqrt(fe*fe-1+oe.y*oe.y),P={sunSlope:{value:new Z(oe.x/mt,oe.z/mt)},sunOnPool:{value:Ve.texture},viewScale:Te,mirrorScale:{value:new Z(1,1)},...q.uniforms,...R.uniforms,...v.uniforms,...g.uniforms,...t?.uniforms,surfaceMap:{value:w??g.uniforms.reliefMap.value},planarActive:{value:0},planarLevel:{value:a?.level??-100},pavementMirror:{value:null},studioStrength:{value:e.pbr?.studio??0},packedLight:y,fine:{value:1},aa:{value:1},refraction:{value:1},waterDepth:{value:u.depth},ior:{value:fe},lanePitch:{value:u.lanePitch??2.8},absorption:{value:new E(...u.absorption??[.44,.132,.075])},basin:{value:new E(u.width*.5,u.length*.5,u.level)},slopes:{value:Bo()},samples:{value:24},inverseVP:{value:new ne},roomColor:{value:T.texture},scatterMap:{value:xe.texture},backdropDepth:{value:T.depthTexture},clipWater:{value:-100},time:{value:0},reflections:{value:1},resolution:{value:new Z},mirror:{value:C.texture}},je=new Q(H.geometry,new $({uniforms:{image:{value:T.texture},...M.uniforms,packedLight:y,...q.uniforms,ev:P.ev,backdropDepth:P.backdropDepth,resolution:P.resolution,scatterMap:P.scatterMap},vertexShader:H.material.vertexShader,fragmentShader:ya,depthTest:!1,depthWrite:!1}));je.frustumCulled=!1;const Ae=new $({uniforms:{...q.uniforms,...R.uniforms,ev:P.ev,image:{value:M.target.texture}},vertexShader:H.material.vertexShader,fragmentShader:Fe+ft+`varying vec2 st;uniform sampler2D image;
       void main(){
         vec3 v=texture2D(image,st).rgb;v*=v;
         gl_FragColor=vec4(displayLight(v/max(vec3(.015625),1.-v)),1.);
       }`,depthTest:!1,depthWrite:!1}),we=H.material,_e=new Q(H.geometry,new $({vertexShader:H.material.vertexShader,fragmentShader:Fa,uniforms:P,depthTest:!1,depthWrite:!1}));_e.frustumCulled=!1,we.vertexShader=Lt(we.vertexShader),Ae.vertexShader=we.vertexShader,m.material.dispose(),m.material=new $({uniforms:P,vertexShader:ot,defines:t?{OPAQUE_PBR:1}:{},fragmentShader:La(!!t,i),side:kt});const me=da(P);me.visible=!!j,d.add(m);const $e=t?na(e.geometry):void 0,He=$e?new Q($e,new $({uniforms:P,vertexShader:ot,fragmentShader:Ce+la,transparent:!0,depthWrite:!1,side:kt})):void 0;He&&d.add(He),e.skyBackground!==!1&&d.add(me);const J=new Q(new it(u.width,u.length),new $({uniforms:P,vertexShader:Lt(ot),fragmentShader:Ta}));J.rotation.x=-Math.PI/2,J.position.y=u.level,e.pool&&Ee.add(J);const qe=xa(P,n);Ee.add(qe);const Ye=new Q(H.geometry,new $({uniforms:P,vertexShader:je.material.vertexShader,fragmentShader:Ea,depthTest:!1,depthWrite:!1}));Ye.frustumCulled=!1;function Xe(){e.pool&&(l.setRenderTarget(Ve),l.render(Ye,s),l.setRenderTarget(null))}j||Xe();const Ke=new ba;let Be=1,F="auto",se=1,Y=0,Je=!1,Qe=!1;const Xt=t?.subscribe(()=>{Qe=!0,Y=0,M.reset()}),Kt=h.subscribe(()=>{const D=h.read();j&&Object.keys(D).every(W=>D[W]===j[W])||(j=D,A=!0)});function Jt(){if(!A)return;if(A=!1,v.applySky(h.sample())||!me.visible||Y===0){const W=Math.sqrt(fe*fe-1+oe.y*oe.y);P.sunSlope.value.set(oe.x/W,oe.z/W),Xe()}me.visible=!0,M.reset(),Y=0}let le=!1,Ze=!!x;function Ge(){M.reset();const D=k&&F!=="eco"&&(!n||F==="high"),W=Math.min(l.capabilities.getMaxAnisotropy()||1,F==="eco"?1:F==="high"?8:n?2:4,e.materials.anisotropy??8);g.filter(W),w&&w.anisotropy!==W&&(w.anisotropy=W,w.needsUpdate=!0);const pe=F==="eco"||n&&F!=="high";pe!==!!J.material.defines.LIGHT_WATER&&(J.material.defines.LIGHT_WATER=pe,J.material.needsUpdate=!0),y.value=D?0:1;for(const V of[C,T]){const Oe=D?po:vo;V.texture.type!==Oe&&(V.dispose(),V.texture.type=Oe)}const ve=Math.max(1,r.clientWidth),X=Math.max(1,r.clientHeight);s.aspect=ve/X,s.fov=s.aspect<.75?78:64,s.updateProjectionMatrix();const ke=Math.min(devicePixelRatio,2,Math.sqrt((F==="high"?33e5:F==="eco"?57e4:n?11e5:215e4)/ve/X))*se;l.setSize(Math.round(ve*ke),Math.round(X*ke),!1),l.getDrawingBufferSize(P.resolution.value),T.setSize(r.width,r.height);const Me=F==="high"?.4:F==="eco"?.16:n?.225:.28;xe.setSize(Math.max(1,Math.floor(r.width*Me)),Math.max(1,Math.floor(r.height*Me))),P.samples.value=F==="high"?44:F==="eco"?14:n?22:32;const U=F==="high"?.72:F==="eco"?.26:n?.415:.55;C.setSize(Math.max(1,Math.floor(r.width*U)),Math.max(1,Math.floor(r.height*U))),Y=0}const pt=new ResizeObserver(Ge);pt.observe(r),Ge();function vt(D){D.preventDefault(),Je=!0}function gt(){m.geometry=e.geometry,R.reset(),v.restore(),x&&(m.geometry=x.geometry),Xe(),M.reset(),Y=0,Je=!1}r.addEventListener("webglcontextlost",vt),r.addEventListener("webglcontextrestored",gt);const et=new E;function Qt(D,W,pe=!1,ve=D||1/60){if(Je)return;Be!==se&&(se=Be,Ge()),h.advance(Math.min(ve,.25),F==="eco"?3:n?5:10),R.step(ve),Jt(),P.time.value+=Math.min(D,.08),l.info.reset();const X=W||Y===0||le;W&&!pe&&M.reset();const yt=!X&&M.pending;if(X){le=n&&(pe||Qe)&&F!=="high",Qe=!1;const U=le?F==="eco"?.66:.73:1;for(const V of[T,C]){const Oe=Math.max(1,Math.round(V.width*U)),Zt=Math.max(1,Math.round(V.height*U));V.viewport.set(0,0,Oe,Zt),V.scissor.copy(V.viewport),V.scissorTest=le}P.mirrorScale.value.set(C.viewport.z/C.width,C.viewport.w/C.height),Te.value.set(T.viewport.z/T.width,T.viewport.w/T.height)}P.fine.value=le||F==="eco"?0:1,X&&(B=!!(e.pool||a&&c())&&s.position.y>(a??u).level&&L(s,C),J.visible=!!e.pool&&B,P.planarActive.value=0,P.pavementMirror.value=null);const ke=(e.detail?e.detail.errorPixels:void 0)??(F==="high"?.45:F==="eco"?1:.72);if(X&&x?.update(s,r.height,ke,Ze),B&&P.reflections.value&&X&&(f.copy(s),f.position.y=(a??u).level*2-s.position.y,s.getWorldDirection(et),et.y*=-1,f.lookAt(et.add(f.position)),P.clipWater.value=a?a.level+.002:J.position.y,S&&(S.update(f,C.height,ke,Ze),m.geometry=S.geometry),l.setRenderTarget(C),l.render(d,f),m.geometry=x?.geometry??e.geometry,l.setRenderTarget(null),P.clipWater.value=-100,a&&(P.planarActive.value=1,P.pavementMirror.value=C.texture)),X||yt){const U=P.aa.value>0&&!le&&F!=="eco";U?M.begin(s,r.width,r.height,va(n,F==="high"),pe):M.reset(P.aa.value===0),l.setRenderTarget(T),l.render(d,s),X&&(P.inverseVP.value.multiplyMatrices(s.matrixWorld,s.projectionMatrixInverse),R.measure(l,s,T.texture,Te.value,y.value,j),l.setRenderTarget(xe),l.render(_e,s)),U&&(l.setRenderTarget(M.target),l.render(je,s),Ae.uniforms.image.value=M.target.texture,M.finish(s)),H.material=U?Ae:we,l.setRenderTarget(null)}qe.visible=P.sunRGB.value.x>.05&&F!=="eco"&&P.air.value>0,l.render(Ee,s),Y++;const Me=Ke.sample(D);if(Me){const{fps:U,p95:V}=Me;return F==="auto"&&Y>8&&(Be=U<42?Math.max(.62,se-.1):U>56&&V<22?Math.min(1,se+.05):se),{fps:Math.round(U),p95:V,shaded:[T.viewport.z,T.viewport.w],...l.info.render}}}return{camera:s,u:P,render:Qt,environment:h,pbr:t,art:Ho(P,()=>{Y=0,M.reset()}),setLook(D){q.apply(D),Y=0,M.reset()},setDetail(D){Ze=D,Y=0,M.reset()},get details(){return{primary:x?.stats,reflection:B&&P.reflections.value?S?.stats:void 0}},get hdrFormat(){return y.value?"HDR · 8 位压缩":"HDR · 16 位浮点"},get needsRedraw(){return Y===0||le||M.pending||R.pending||A||h.playing},resetStats(){Ke.reset()},setQuality(D){Ke.reset(),Be=1,F=D,M.reset(D==="eco"),se=1,Ge()},dispose(){Kt(),Xt?.(),He?.material.dispose(),$e?.dispose(),w?.dispose(),pt.disconnect(),x?.dispose(),S?.dispose(),r.removeEventListener("webglcontextlost",vt),r.removeEventListener("webglcontextrestored",gt);for(const D of[R,me.geometry,me.material,Ye.material,Ve,g,v,M,C,T,qe.geometry,qe.material,xe,_e.material,P.slopes.value,H.geometry,je.material,Ae,we,m.material,J.material,J.geometry,e.geometry,l])D.dispose()}}}class Aa{constructor(e,a,t={}){this.options=t,this.focus.set(...a);const o=this.direction.set(...e).sub(this.focus);if(this.minPitch=ie.degToRad(t.elevation?.[0]??4),this.maxPitch=ie.degToRad(t.elevation?.[1]??88),[this.minDistance,this.maxDistance]=t.distance??[.5,80],!(this.minDistance>0&&this.maxDistance>=this.minDistance&&this.minPitch<=this.maxPitch&&this.minPitch>-Math.PI/2&&this.maxPitch<Math.PI/2&&o.length()>0))throw Error("Invalid orbit limits or camera");const i=t.bounds;if(i&&a.some((c,n)=>c<i.min[n]||c>i.max[n]))throw Error("Orbit focus outside bounds");this.yaw=this.goalYaw=Math.atan2(o.x,o.z),this.pitch=this.goalPitch=ie.clamp(Math.atan2(o.y,Math.hypot(o.x,o.z)),this.minPitch,this.maxPitch),this.distance=this.goalDistance=ie.clamp(o.length(),this.minDistance,this.maxDistance),this.initial=[this.yaw,this.pitch,this.distance]}options;focus=new E;direction=new E;yaw;pitch;distance;goalYaw;goalPitch;goalDistance;minPitch;maxPitch;minDistance;maxDistance;initial;rotate(e,a){this.options.onChange?.(),this.goalYaw-=e,this.goalPitch=ie.clamp(this.goalPitch+a,this.minPitch,this.maxPitch)}zoom(e){this.options.onChange?.(),!(!Number.isFinite(e)||e<=0)&&(this.goalDistance=ie.clamp(this.goalDistance*e,this.minDistance,this.maxDistance))}reset(){this.options.onChange?.(),[this.goalYaw,this.goalPitch,this.goalDistance]=this.initial,this.goalYaw+=Math.round((this.yaw-this.goalYaw)/(Math.PI*2))*Math.PI*2}step(e,a,t=!1){if(!t&&this.yaw===this.goalYaw&&this.pitch===this.goalPitch&&this.distance===this.goalDistance)return!1;const o=this.options.damping??.078,i=t||o<=0?1:1-Math.exp(-Math.min(.1,Math.max(0,a))/o),c=(s,f)=>Math.abs(s-f)<8e-5?f:s+(f-s)*i;this.yaw=c(this.yaw,this.goalYaw),this.pitch=c(this.pitch,this.goalPitch),this.distance=c(this.distance,this.goalDistance);const n=this.direction.setFromSphericalCoords(1,Math.PI/2-this.pitch,this.yaw),u=this.options.bounds;let l=this.distance;if(u)for(let s=0;s<3;s++){const f=n.getComponent(s);Math.abs(f)>1e-7&&(l=Math.min(l,((f>0?u.max:u.min)[s]-this.focus.getComponent(s))/f))}return e.position.copy(this.focus).addScaledVector(n,Math.max(1e-4,l)),e.lookAt(this.focus),!0}}function qa(r,e,a,t,o){const i=new Set;let c=!1,n=0,u;const l=new Map,s=window.matchMedia("(prefers-reduced-motion: reduce)");let f=0,d=0,m=0,h=0,p=!0;const b=new AbortController,v={signal:b.signal},g=()=>{r.rotation.set(d,f,0,"YXZ"),p=!0};function w(k){n=(k+a.length)%a.length;const{eye:R,target:j}=a[c?a[n].walkFrom??n:n];l.clear();const A=a[n].orbit;u=!c&&A?new Aa(R,j,{...A,onChange:A.onChange,damping:s.matches?0:A.damping}):void 0,r.position.set(...R),r.lookAt(...j);const q=new go().setFromQuaternion(r.quaternion,"YXZ");return f=q.y,d=q.x,g(),u?.step(r,0,!0),{index:n,name:a[n].name}}w(0),e.addEventListener("pointerdown",k=>{l.size>=(u?2:1)||(e.setPointerCapture(k.pointerId),l.set(k.pointerId,{x:k.clientX,y:k.clientY}))},v),e.addEventListener("pointermove",k=>{const R=l.get(k.pointerId);if(!R)return;const j=1.65/Math.max(320,Math.min(e.clientHeight,e.clientWidth)),A=(k.clientX-R.x)*j,q=(k.clientY-R.y)*j;if(u&&l.size===2){for(const y of l.values())if(y!==R){const L=Math.hypot(R.x-y.x,R.y-y.y),B=Math.hypot(k.clientX-y.x,k.clientY-y.y);L>5&&B>5&&u.zoom(L/B)}}else u?u.rotate(A,q):(f+=A,d=ie.clamp(d+q,-1.43,1.43),g());R.x=k.clientX,R.y=k.clientY},v);const x=k=>{l.delete(k.pointerId)};e.addEventListener("lostpointercapture",x,v),e.addEventListener("pointerup",x,v),e.addEventListener("pointercancel",x,v),e.addEventListener("wheel",k=>{if(!u||k.ctrlKey)return;k.preventDefault();const R=k.deltaMode===1?16:k.deltaMode===2?e.clientHeight:1;u.zoom(Math.exp(ie.clamp(k.deltaY*R*.0012,-.65,.65)))},{...v,passive:!1}),e.addEventListener("dblclick",()=>u?.reset(),v),window.addEventListener("keydown",k=>{c&&!k.altKey&&!k.metaKey&&!k.ctrlKey&&i.add(k.code)},v),window.addEventListener("keyup",k=>i.delete(k.code),v);function S(){i.clear(),m=h=0,l.clear()}window.addEventListener("blur",S,v);function M(k){if(u?.step(r,k)&&(p=!0),c){const j=L=>Number(i.has(L)),A=j("KeyD")-j("KeyA")+m,q=j("KeyS")-j("KeyW")+h,y=Math.min(k,.075)*3/Math.max(1,Math.hypot(A,q));if(A||q){const L=r.position.clone();L.x+=(Math.cos(f)*A+Math.sin(f)*q)*y,t(L)&&(r.position.x=L.x),L.x=r.position.x,L.z+=(Math.cos(f)*q-Math.sin(f)*A)*y,t(L)&&(r.position.z=L.z),p=!0}}const R=p;return p=!1,R}return{show:w,step:M,get index(){return n},get orbit(){return u},get walking(){return c},setWalk(k){S(),c=k,(!k||a[n].walkFrom!==void 0)&&w(n)},stick(k,R){m=k,h=R},dispose(){b.abort()}}}function Ba(){let r,e=!1;async function a(){if(!r){r=new AudioContext;const t=r.createBuffer(2,r.sampleRate*5,r.sampleRate);for(let l=0;l<2;l++){const s=t.getChannelData(l);for(let f=0;f<s.length;f++)s[f]=Math.random()*2-1}const o=r.createBufferSource();o.buffer=t,o.loop=!0;const i=r.createBiquadFilter();i.frequency.value=360;const c=r.createOscillator(),n=r.createGain(),u=r.createGain();c.frequency.value=.145,n.gain.value=136,u.gain.value=.17,c.connect(n).connect(i.frequency),c.start(),o.connect(i).connect(u).connect(r.destination),o.start()}return e=!e,e?await r.resume():await r.suspend(),e}return{toggle:a,background(){e&&(document.hidden?r?.suspend():r?.resume())},dispose(){r?.close()}}}function Ga(){const r=document.createElement("canvas");r.width=r.height=768;const e=r.getContext("2d");e.scale(1.5,1.5);const a="#29342e",t="#238589",o="#76ccbe",i="#efac42",c="#fff0c1",n="#d35b28",u="#255170";e.strokeStyle=a,e.lineWidth=2.3;function l(h,p){e.fillStyle=p,e.fill(h),e.stroke(h)}function s(h,p,b,v){const g=new Path2D;g.arc(h,p,b,0,2*Math.PI),l(g,v)}function f(h,p,b,v,g){const w=new Path2D;w.rect(h,p,b,v),l(w,g)}function d(h,p){const b=new Path2D;b.moveTo(h[0],h[1]);for(let v=2;v<h.length;v+=2)b.lineTo(h[v],h[v+1]);b.closePath(),l(b,p)}e.translate(256,256),f(-256,-256,512,512,t);for(let h=0;h<40;h++){e.rotate(Math.PI/20);const p=Math.tan(Math.PI/40);d([0,0,370,-370*p,370,370*p],[c,"#efc880","#f5e7ba","#f9d89e"][h%4])}for(const[h,p]of[[207,t],[201,c],[194,u],[182,o]])s(0,0,h,p);for(let h=0;h<32;h++)e.rotate(Math.PI/16),d([0,0,181,-17.8,181,17.8],[o,c,"#51acaa","#c9e7c4"][h%4]),d([42,-12,h%2?125:168,0,42,12],h%2?i:c),h%2===0&&s(188,0,5,i);s(0,0,87,u),s(0,0,80,i),s(0,0,72,n),s(0,0,64,"#ffba39"),s(0,0,55,"#fff196");for(let h=0;h<5;h++){const p=new Path2D,b=13+h*20;p.moveTo(-256,b+102),p.bezierCurveTo(-123,b+108,-105,b-10,0,b+10),p.bezierCurveTo(90,b+22,161,b+122,256,b+48),p.lineTo(256,256),p.lineTo(-256,256),p.closePath(),l(p,[c,t,o,u,"#509c94"][h])}for(let h=0;h<4;h++){e.rotate(Math.PI*.5),f(-256,215,512,41,u),f(-256,215,512,6,i);for(let p=-4;p<4;p++){const b=54*p+27;d([b-26,235,b,224,b+26,235,b,246],p%2===0?o:c)}f(-256,248,512,7,i)}for(let h=0;h<4;h++)e.rotate(Math.PI*.5),d([224,218,218,224,99,224,224,99],t),d([214,214,137,214,214,137],i),s(191,191,15,n),s(235,235,14,c);const m=new qt(r);return m.minFilter=Ue,m.anisotropy=2,m}class Oa{details=[];parts=[];add(e,a,t,o=0,i=[0,0,0],c){if(e.rotateX(i[0]),e.rotateY(i[1]),e.rotateZ(i[2]),e.translate(...a),!e.attributes.position.array.every(Number.isFinite))throw Error(JSON.stringify([e.type,a,i]));const n=e.attributes.position.count,u=new Float32Array(n*4),l=new ut(t);for(let s=0;s<n;s++)u.set([l.r,l.g,l.b,o],4*s);e.setAttribute("surface",new At(u,4)),this.parts.push(e),this.details.push(c),e.index||e.setIndex(Array.from({length:n},(s,f)=>f))}box(e,a,t,o=0,i){this.add(new yo(...a),e,t,o,i)}bar(e,a,t,o,i=0,c=8){const n=new E(...a).sub(new E(...e)),u=new dt(t,t,n.length(),c,1,t<.095);u.applyQuaternion(new bo().setFromUnitVectors(new E(0,1,0),n.normalize())),this.add(u,[(e[0]+a[0])/2,(e[1]+a[1])/2,(e[2]+a[2])/2],o,i)}finish(){const e=xo(this.parts);return fa(e,this.parts,this.details),this.details=[],this.parts.forEach(a=>a.dispose()),this.parts=[],e}}const G="#e6d8ba",ae="#d7c8a3",ce="#29706e",K="#143a3c",O="#39534f",I="#b67943",at="#9a4727",ge="#121e21",Ft="#ea5623",{plaster:ue,tile:re,deck:Ct,metal:N,glass:Na,lamp:Wa,print:Ia,wood:rt,skylight:Ua,gilt:_,grate:Va,ring:_a}=ht,ee=Math.PI;function $a(){const r=new Oa,e=r.box.bind(r),a=r.bar.bind(r);e([0,-1.7,0],[18,.1,36],ce,re);for(const t of[-1,1]){e([t*7.3,-.87,0],[3.4,1.74,36],G,Ct),e([0,-.87,t*16],[11.2,1.74,4],G,Ct),e([t*5.7,.03,0],[.28,.06,28.4],G,re),e([0,.03,t*14.1],[11.2,.06,.3],G,re),e([t*6.12,.003,0],[.16,.01,28.5],K,4),e([t*6.12,.011,0],[.18,.012,28.1],O,Va),e([t*5.885,.006,0],[.062,.01,28.4],I,_),e([0,.006,t*14.37],[11.86,.01,.062],I,_);for(const o of[-8.99,8.99])e([o,1,t*9],[.18,2,18],ce,re);e([0,1,t*18],[18,2,.22],ce,re),e([0,5.5,t*18],[18,7,.22],G,ue);for(const o of[.14,1.78,2.01,6.6,8.45]){const i=o===1.78?G:o<2.1?K:ae;e([0,o,t*17.84],[18,.105,.17],i);for(const c of[-8.84,8.84])(o<2.1||o>8)&&e([c,o,t*9],[.16,.105,18],i)}for(const o of[-6.7,-4.7,4.7,6.7]){e([o,1.28,t*17.72],[1.65,2.56,.32],ae),e([o,1.23,t*17.53],[1.36,2.46,.1],ge),e([o,1.19,t*17.46],[1.24,2.36,.085],O,rt);for(let i=0;i<8;i++)e([o,1.51+i*.078,t*17.4],[.96,.044,.07],K);e([o+.45,1.04,t*17.37],[.16,.04,.14],I,N)}e([0,3.6,t*17.845],[8.6,1.6,.01],K,Ia),a([0,5.53,t*17.86],[0,5.53,t*17.62],.81,O,N,48),a([0,5.53,t*17.62],[0,5.53,t*17.6],.742,G,0,48);for(let o=0;o<12;o++){const i=o*ee/6;a([.56*Math.sin(i),5.53+.56*Math.cos(i),t*17.56],[.67*Math.sin(i),5.53+.67*Math.cos(i),t*17.56],.029,ge)}a([0,5.53,t*17.54],[-.42,5.86,t*17.54],.031,ge),a([0,5.53,t*17.54],[.27,5.77,t*17.54],.05,ge);for(let o=-8;o<=8;o+=2)e([o,7.5,t*17.83],[1.51,1.27,.12],K,8)}e([0,9.17,0],[18,.34,36],ae,ue);for(const t of[-1,1]){for(let o=4.8;o<=8;o+=1.2)e([t*o,8.9,0],[.12,.24,36],O);e([t*4,8.65,0],[.38,.55,36],K),e([t*4,8.35,0],[.49,.08,36],I,_),e([t*4,8.45,0],[.56,.044,36],I,_)}e([9,5.5,0],[.22,7,36],G,ue);for(let t=-15;t<=15;t+=6){e([0,8.81,t],[7.76,.1,5.86],G,Ua);for(const o of[-1,1])e([0,8.705,t+o*2.85],[7.8,.085,.08],I,_),e([o*3.71,8.705,t],[.07,.085,5.7],I,_);e([-9,5.5,t],[.09,7,6],G,Na);for(const o of[-1,1]){let i=o*8.77;e([i,2.1,t],[.47,.21,5.28],ae);for(const n of[-2.635,2.635])e([i,5.5,t+n],[.52,7,.75],G,ue);e([i,8.65,t],[.59,.71,5.2],G,ue);const c=new wo;c.moveTo(-2.25,5.9),c.absarc(0,5.9,2.25,ee,0,!0),c.lineTo(2.25,8.4),c.lineTo(-2.25,8.4),c.closePath(),r.add(new ko(c,{depth:.4,bevelEnabled:!1}),[i-.2,0,t],G,ue,[0,ee/2,0]),r.add(new Pe(2.25,.117,6,32,ee),[i-o*.24,5.9,t],ae,0,[0,ee/2,0]);for(const n of[-2.25,2.25])e([i-o*.24,4,t+n],[.18,3.83,.18],ae);r.add(new Pe(2.24,.044,5,32,ee),[i-o*.353,5.9,t],I,_,[0,ee/2,0]);for(const n of[-2.24,2.24])e([i-o*.353,4,t+n],[.07,3.82,.075],I,_);if(e([i-o*.14,2.005,t],[.34,.046,5.39],I,_),o===-1){for(let n=-3;n<=3;n++){let u=n*.5625,l=3.8+Math.sqrt(2.25**2-u*u);e([-8.81,2.1+l/2,t+u],[.105,l,n%2?.032:.065],O,N)}for(let n=2.85;n<8.1;n+=.76)e([-8.81,n,t],[.095,Math.abs(n-5.9)<.1?.1:.04,2*Math.sqrt(2.25**2-Math.max(0,n-5.9)**2)],O,N)}else{e([8.86,4,t],[.04,3.7,4.4],ce,re);for(let n=-2;n<=2;n++)e([8.81,4,t+n*.84],[.06,3.7,.076],K);for(let n=-4;n<=4;n++){const u=2.04-Math.abs(n)*.078,l=n*.324;a([8.69,5.9,t],[8.69,5.9+u*Math.cos(l),t+u*Math.sin(l)],.034,I,_,5)}a([8.78,5.9,t],[8.62,5.9,t],.46,I,_,20),a([8.62,5.9,t],[8.6,5.9,t],.37,K,N,20),e([8.72,5.81,t],[.15,.13,4.52],I,_);for(let n=0;n<4;n++)e([8.8,2.55+n*.99,t],[.12,.036,4.37],I,_)}for(let n=0;n<3;n++)e([o*(8.04+n*.155),.48,t],[.141,.065,3.66],at,rt),e([o*8.39,.72+.16*n,t],[.065,.135,3.66],at,rt);for(let n of[-1.54,1.54]){for(let u of[8.04,8.34])e([o*u,.24,t+n],[.062,.48,.07],K);e([o*8.18,.425,t+n],[.56,.06,.07],K)}}for(const o of[-5.9,0,5.9])a([o,8.89,t],[o,6.8,t],.018,ge),r.add(new dt(.09,.38,.29,14),[o,6.7,t],O,N),a([o,6.55,t],[o,6.51,t],.34,G,Wa,14)}for(let t=-17.78;t<=18;t+=5.92){for(const o of[-1,1]){e([o*8.29,4.5,t],[.48,9,.53],ae,ue),e([o*8.29,1,t],[.61,2,.64],ce,re);for(let i of[.17,1.95,6.54,6.78,8.51])e([o*8.29,i,t],[.75,.15,.72],i===1.95?K:G);a([o*8,5.5,t],[o*5.71,7.47,t],.083,O,N),a([o*7.97,6.25,t],[o*6.43,7.5,t],.044,O,N)}for(let o of[7.51,8.55])e([0,o,t],[16.5,.155,.18],O,N);for(let o=0;o<20;o++){const i=-8+o*.8;a([i,7.51+o%2,t],[i+.8,8.51-o%2,t],.043,O,N),o%2===0&&e([i,8.04,t],[.067,1,.07],O)}}for(let t of[-7.6,7.6,7.8])a([t,7.21,-18],[t,7.21,18],.074,at,N);for(const[t,o]of[[-7.9,-5.94],[7.9,5.91],[7.9,-11.84],[-7.9,11.83],[7.9,0]]){r.add(new Pe(.44,.097,8,32),[t,1.47,o],Ft,_a,[0,ee/2,0]);const i=[];for(let c=0;c<32;c++){const n=2*ee*c/32,u=Math.sin(2*n)**2,l=.531+.078*u;i.push(new E(-Math.sign(t)*.019,l*Math.sin(n)-u*.037,l*Math.cos(n)))}r.add(new st(new Mt(i,!0),32,.012,4,!0),[t,1.47,o],G),e([t+Math.sign(t)*.062,1.85,o],[.15,.26,.11],O,N),e([t,1.8,o],[.25,.035,.11],O,N)}for(const[t,o]of[[-1,10.4],[1,6.5],[-1,-7],[1,-12]]){for(const i of[-.34,.34]){const c=[[5.29,-1,o+i],[5.29,.43,o+i],[5.4,.69,o+i],[5.71,.74,o+i],[5.91,.59,o+i],[5.94,0,o+i]];r.add(new st(new Mt(c.map(([n,u,l])=>new E(t*n,u,l))),21,.037,8,!1),[0,0,0],"#b7cecb",N),a([t*5.94,0,o+i],[t*5.94,.08,o+i],.1,O,N)}for(const i of[.03,-.29,-.61])e([t*5.29,i,o],[.13,.046,.7],O,N)}for(let t=-4.2;t<5;t+=2.8)e([t,.28,-14.64],[.38,.56,.53],G,re),e([t,.615,-14.5],[.83,.12,.98],ae),e([t,.692,-14.5],[.78,.04,.92],ce),a([t-.29,.48,-14.05],[t+.29,.48,-14.05],.03,O,N);for(const t of[-9.5,8.6]){let o=function(i){return[i,3.32+i*i*.017,t]};for(let i=-14;i<=14;i++){const c=i*.55;a(o(c-.275),o(c+.275),.011,ge);const[n,u,l]=o(c),s=new Re;s.setAttribute("position",new nt([n-.225,u-.008*c,l,n,u-.53,l+.075*Math.sin(i),n+.225,u+.008*c,l],3)),s.setAttribute("uv",new nt([0,1,.5,0,1,1],2)),s.computeVertexNormals(),s.setIndex([0,1,2,2,1,0]),r.add(s,[0,0,0],[Ft,G,ce,G][(i+16)%4])}}return r.finish()}const Ha=[[1,.49,.55],[0,1,.96]],Ya=[[-1,.49,.55],[-.5,.625,.6]];function Xa(){const r=document.createElement("canvas");r.width=1536,r.height=288;const e=r.getContext("2d");e.fillStyle="#fff",e.font="bold 128px Georgia,serif",e.textAlign="center",e.fillText("B A I N S   D U   M I D I",768,182);for(const a of[39,226])e.fillRect(135,a,1266,5);return{geometry:$a(),environment:{},skyBackground:!1,materials:{sign:new qt(r),age:"./materials/age.webp",relief:"./materials/relief.webp"},lighting:{room:[18,9,36],visibility:"./midi.visibility",glass:Ga(),windows:[6,4.6,2.1,6.08],irradiance:Sa("./midi",[19,10,37],[18.43,9.445,36.445],Ya,Ha),sun:[-1,.49,.55]},pool:{depth:1.46,width:11.2,length:28,level:-.19}}}const Ne=[{name:"池畔",eye:[-3.72,1.58,15.94],target:[1.2,1.92,-5]},{name:"拱窗",eye:[6.83,1.64,9.8],target:[-6.8,3.4,.1]},{name:"浅水端",eye:[1.35,1.42,-15.8],target:[-1,1.96,3]},{name:"长廊",eye:[-6.88,1.62,-11.2],target:[-4.2,1.85,1]},{name:"鸟瞰",eye:[5.08,7.22,7.15],target:[-1.65,0,-2.5],walkFrom:0,orbit:{distance:[2.6,15],elevation:[9,87],bounds:{min:[-7.35,-.1,-16.6],max:[7.35,7.25,16.6]}}},{name:"水线",eye:[-1.06,1.12,14.53],target:[-.58,-.46,11.7]},{name:"窗下",eye:[-6.53,1.24,13.77],target:[-8.78,1.5,10.88]}];function Ka(r){const e=Math.abs(r.x),a=Math.abs(r.z);return!(e>7.49||a>17.04||e<6.36&&a<14.46||r.z<-14&&r.z>-15.55&&e<5.05)}const z=r=>document.querySelector(r),de=z("canvas"),te=r=>z("#"+r);async function Ja(){const r=Xa(),e=new URLSearchParams(location.search),a=e.get("sky");if(Object.hasOwn(ze,a)&&(r.environment=ze[a]),e.has("hour")){const y=Number(e.get("hour"));Number.isFinite(y)&&y>=0&&y<=24&&(r.environment={...r.environment,hour:y})}const t=await ja(de,r),o=qa(t.camera,de,Ne,Ka),i=Ba(),c=z("aside"),n=z("#joystick"),u=z("#hint");let l=!0,s=!0,f=!0;const d=z("#hdr");d.textContent=t.hdrFormat;const m=te("motion");m.checked=!matchMedia("(prefers-reduced-motion: reduce)").matches;function h(y){if(o.walking)return;l=!0;const{index:L,name:B}=o.show(o.index+y);z("#counter").textContent=String(L+1).padStart(2,"0"),z("#caption").textContent=B,u.textContent=o.orbit?"拖动环绕 · 滚轮或双指缩放":"拖动环顾",de.setAttribute("aria-label",B+"，"+u.textContent),document.body.classList.toggle("orbit",!!o.orbit),z(".track span").style.width=(L+1)/Ne.length*100+"%"}z("#count").textContent=String(Ne.length).padStart(2,"0");const p=Number(new URLSearchParams(location.search).get("view"));h(Number.isInteger(p)&&p>=1&&p<=Ne.length?p-1:0),z("#prev").onclick=()=>h(-1),z("#next").onclick=()=>h(1);let b=-1;function v(){const y=t.details.primary;!y||y.triangles===b||(b=y.triangles,z("#detail").textContent="LOD · "+y.triangles.toLocaleString()+" / "+y.total.toLocaleString()+" 三角形")}te("lod").oninput=()=>{t.setDetail(te("lod").checked),l=!0};function g(y){c.hidden=!y,y&&v(),z("#tune").setAttribute("aria-expanded",String(y))}To(z("#environment"),t.environment),e.get("environment")==="1"&&(z("#daylight").open=!0,g(!0));const w=Ko(z("#controls"),t.art);t.art.subscribe(()=>{te("ev").value=String(t.u.ev.value);for(const y of["air","bloom","weather"])te(y).checked=t.u[y].value>0;l=!0});const x=z("#studio");new URLSearchParams(location.search).get("studio")==="1"&&(x.open=!0,g(!0)),z("#tune").onclick=()=>g(c.hidden),z("#close").onclick=()=>g(!1),de.addEventListener("pointerdown",()=>g(!1));for(const y of["ev","air","gi","reflections","refraction","bloom","weather","occlusion","aa"]){const L=te(y);L.oninput=()=>{t.u[y].value=y==="ev"?Number(L.value):L.checked?y==="bloom"?.085:y==="air"?.45:1:0,w.sync(),l=!0}}te("quality").onchange=()=>{const y=te("quality").value;te("aa").disabled=y==="eco",z("#aa-label").textContent=y==="eco"?"抗锯齿（节能档关闭）":"时间抗锯齿 TAA",t.setQuality(y),d.textContent=t.hdrFormat,l=!0},z("#audio").onclick=async()=>{z("#audio").setAttribute("aria-pressed",String(await i.toggle()))},z("#screen").hidden=!document.fullscreenEnabled,z("#screen").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()};const S=matchMedia("(any-pointer: coarse)").matches;let M;function k(){M=void 0,o.stick(0,0),z("#joystick div").style.transform=""}function R(){o.setWalk(!o.walking),l=!0;const y=o.walking;k(),document.body.classList.toggle("walking",y),n.hidden=!y,z("#walk span").textContent=y?"返回取景":"自由漫游",document.body.classList.toggle("orbit",!!o.orbit),u.textContent=y?S?"左侧移动 · 右侧环顾":"W A S D 移动 · 拖动环顾":o.orbit?"拖动环绕 · 滚轮或双指缩放":"拖动环顾"}z("#walk").onclick=R,window.addEventListener("keydown",y=>{y.key==="Escape"&&(c.hidden?o.walking&&R():g(!1)),c.hidden&&y.key==="ArrowLeft"&&h(-1),c.hidden&&y.key==="ArrowRight"&&h(1)}),n.onpointerdown=y=>{M===void 0&&(M=y.pointerId,n.setPointerCapture(M),j(y))};function j(y){if(M!==y.pointerId)return;const L=n.getBoundingClientRect();let B=y.clientX-L.left-L.width/2,C=y.clientY-L.top-L.height/2;const T=Math.max(1,Math.hypot(B,C)/34);B/=T,C/=T,o.stick(B/34,C/34),z("#joystick div").style.transform="translate("+B+"px,"+C+"px)"}n.onpointermove=j,n.onlostpointercapture=y=>{y.pointerId===M&&k()},window.addEventListener("blur",k);let A=performance.now();document.addEventListener("visibilitychange",()=>{s=!document.hidden,i.background(),t.resetStats(),A=performance.now(),l=!0}),window.addEventListener("resize",()=>l=!0),de.addEventListener("webglcontextrestored",()=>l=!0);function q(y){const L=(y-A)/1e3;if(A=y,s){const B=o.step(L);if(m.checked||l||B||t.needsRedraw){const C=t.render(m.checked?L:0,l||B,B&&!l,L);c.hidden||v(),m.checked?C&&(z("#stats").textContent=C.fps+" FPS · P95 "+C.p95.toFixed(1)+` ms
建筑 `+C.shaded.join("×")+" · "+C.calls+" 次绘制"):z("#stats").textContent="静态按需渲染";const T=t.needsRedraw?"sampling":"ready";de.dataset.state!==T&&(de.dataset.state=T),l=!1,f&&(f=!1,z("#loading").hidden=!0)}}requestAnimationFrame(q)}m.onchange=()=>{l=!0,t.resetStats(),m.checked&&(z("#stats").textContent="正在采样…")},requestAnimationFrame(q)}Ja().catch(r=>{console.error(r),z("#loading span").textContent="无法启动三维场景，请确认浏览器已启用 WebGL 2，刷新后重试。"});
