import{T as ao,R as ht,L as ro,N as io,D as At,a as Fe,b as Ye,c as qt,d as no,O as so,W as me,e as Bt,f as lo,S as $,g as co,M as ee,h as se,V as te,i as C,j as xe,C as ft,B as Ee,k as kt,P as lt,l as uo,F as ct,m as ho,n as fo,o as mt,p as De,q as ut,r as Mt,s as Gt,A as mo,t as po,u as vo,v as go,w as St,x as Pt,H as yo,U as bo,y as K,E as xo,z as Ot,G as wo,Q as ko,I as Mo,J as So,K as Po,X as zt}from"./three-DUh-Ny-L.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))t(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&t(s)}).observe(document,{childList:!0,subtree:!0});function i(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function t(o){if(o.ep)return;o.ep=!0;const a=i(o);fetch(o.href,a)}})();const zo={hour:6.42,turbidity:3.2,cloud:.18},Do={hour:12,turbidity:2.1,cloud:.04},Ro={hour:15.75,turbidity:2.45,cloud:.08},Lo={hour:14,turbidity:5.2,cloud:.91},Fo={hour:17.43,turbidity:3.9,cloud:.13},Eo={hour:18.4,turbidity:2.7,cloud:.24},Co={hour:22,turbidity:2.1,cloud:.05},Re={dawn:zo,coast:Do,afternoon:Ro,marine:Lo,sunset:Fo,twilight:Eo,night:Co},Nt={version:1,...Re.afternoon,latitude:43.8,day:81,north:0,autoExposure:!0,minEV:-1.65,maxEV:1.35,brighten:.55,darken:.21},Dt={hour:[0,24],latitude:[-90,90],day:[1,365],north:[-180,180],turbidity:[1,10],cloud:[0,1],minEV:[-4,4],maxEV:[-4,4],brighten:[.04,5],darken:[.04,5]};function Ve(r){const e=r;if(e?.version!==1||typeof e.autoExposure!="boolean"||e.minEV>e.maxEV||!Number.isInteger(e.day))throw Error("环境参数格式错误");const i={version:1,autoExposure:e.autoExposure};for(const t of Object.keys(Dt)){const[o,a]=Dt[t];if(!Number.isFinite(e[t])||e[t]<o||e[t]>a)throw Error("环境参数超出范围 "+t);i[t]=e[t]}return i}const ze=Math.PI/180,To=r=>Math.max(0,Math.min(1,r));function Rt(r){const e=To(r);return e*e*(3-2*e)}function It(r={}){const e=Ve({...Nt,...r}),i=e.latitude*ze,t=(e.hour-12)*15*ze,o=e.north*ze,a=23.44*ze*Math.sin((e.day-81)*2*Math.PI/365),s=-Math.cos(a)*Math.sin(t),n=Math.sin(i)*Math.sin(a)+Math.cos(i)*Math.cos(a)*Math.cos(t),d=Math.sin(i)*Math.cos(a)*Math.cos(t)-Math.cos(i)*Math.sin(a),u=[s*Math.cos(o)+d*Math.sin(o),n,d*Math.cos(o)-s*Math.sin(o)],l=Math.asin(Math.max(-1,Math.min(1,n)))/ze,m=1/(Math.max(0,n)+.50572*(Math.max(0,l)+6.07995)**-1.6364),c=.028*(e.turbidity-1),f=[.047,.109,.264].map((x,M)=>Math.exp(-(x+c*(1+M*.21))*m)),h=Rt((l+8)/18),p=Math.exp(-(((l-1)/6)**2)),v=Rt((l+.5)/3.5)*(1-.98*e.cloud*e.cloud)*1.23,g=(.024+.976*h*(.85+.36*Math.max(0,n)))*(1-.22*e.cloud),b=[g*(.97+.16*e.cloud)+.34*p,g+.055*p,g*1.06+.023*(1-h)+.018*p],k=.6+1.65*(1-h);return{sun:u,elevation:l,solar:f.map(x=>x*v),sky:b,lamps:k,dusk:p,daylight:h,cloud:e.cloud,turbidity:e.turbidity}}function jo(r={}){const e=Ve({...Nt,...r});let i=e,t=0,o=0;const a=new Set;function s(){for(const d of a)d()}function n(d){i=Ve({...i,...d}),s()}return{read:()=>({...i}),set:n,reset(){t=o=0,n(e)},sample:()=>It(i),play(d=.5){if(!Number.isFinite(d)||d<=0||d>24)throw Error("无效的播放速度");t=d,o=0,s()},pause(){t=o=0,s()},get playing(){return t>0},advance(d,u=10){if(!t||!Number.isFinite(d)||d<=0||(o+=d,o<1/u))return!1;const l=(i.hour+o*t)%24;return o=0,n({hour:l}),!0},subscribe(d){return a.add(d),()=>a.delete(d)}}}const Ao={dawn:"破晓",coast:"海岸正午",afternoon:"晴朗午后",marine:"海雾",sunset:"日落",twilight:"暮光",night:"夜晚"},Wt={hour:["当地太阳时",0,24,1/60],cloud:["云量",0,1,.01],turbidity:["浑浊度",1,10,.1],latitude:["纬度",-90,90,.1],day:["年内日序",1,365,1],north:["朝向",-180,180,1],brighten:["暗处适应 · 秒",.04,5,.01],darken:["亮处适应 · 秒",.04,5,.01]},rt=Object.keys(Wt);function qo(r,e){const i=r.shadowRoot??r.attachShadow({mode:"open"});i.innerHTML=`<style>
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
 <header><select aria-label="环境预设" id="climate"><option value="">自定义</option>${Object.entries(Ao).map(([l,m])=>'<option value="'+l+'">'+m+"</option>").join("")}</select>
 <small id="angle"></small><button id="play">播放</button></header>
 <svg viewBox="0 0 288 68" role="img" aria-label="太阳高度与昼夜">
 <rect width="288" height="68" rx="8" fill="#14242b"/>
 <path d="M0 38H288" stroke="#fffb" stroke-dasharray="2 4"/>
 <path id="arc" fill="none" stroke="#f0c588" stroke-width="1.5"/>
 <circle id="sun" r="4.5" fill="#ffda96"/>
 <g fill="#fff9" font-family="monospace" font-size="9"><text x="8" y="62">00</text><text x="66" y="62">06</text><text x="138" y="62">12</text><text x="210" y="62">18</text><text x="269" y="62">24</text></g></svg>
 ${rt.map((l,m)=>{const[c,f,h,p]=Wt[l];return(m===3?'<label>自动曝光<input id="auto" type="checkbox"></label><details><summary>位置与适应速度</summary>':"")+`<label><span>${c}</span><input type="range" id="${l}" min="${f}" max="${h}" step="${p}"><output></output></label>`}).join("")}</details>
 <footer><button id="original">复位</button><button id="open">导入</button><button id="save">导出</button></footer>
 <input type="file" hidden accept=".json,application/json" id="profile"><small role="status"></small>`;const t=l=>i.querySelector("#"+l),o=i.querySelector("small[role]"),a=Object.entries(Re);let s="";const n=l=>38-(l>0?32:14)*Math.sin(l*Math.PI/180);function d(){const l=e.read(),m=e.sample().elevation;t("angle").textContent="太阳 "+m.toFixed(1)+"°",t("climate").value=a.find(([,f])=>f.hour===l.hour&&f.cloud===l.cloud&&f.turbidity===l.turbidity)?.[0]??"",t("play").textContent=e.playing?"暂停":"播放",t("auto").checked=l.autoExposure;for(const f of rt){const h=t(f);h.value=String(l[f]);const p=Math.round(l.hour*60);h.nextElementSibling.textContent=f==="hour"?[Math.floor(p/60),p%60].map(v=>String(v).padStart(2,"0")).join(":"):String(l[f])}const c=l.latitude+"-"+l.day;s!==c&&(t("arc").setAttribute("d",Array.from({length:97},(f,h)=>(h?"L":"M")+(6+h*2.875)+" "+n(It({...l,hour:h/4}).elevation).toFixed(2)).join(" ")),s=c),t("sun").setAttribute("cx",String(6+l.hour*11.5)),t("sun").setAttribute("cy",String(n(m))),t("sun").setAttribute("fill",m<0?"#96caff":"#ffda96")}t("play").onclick=()=>e.playing?e.pause():e.play(.5),t("climate").onchange=()=>{const l=t("climate").value;l&&(e.pause(),e.set(Re[l]))},t("auto").oninput=()=>e.set({autoExposure:t("auto").checked});for(const l of rt)t(l).oninput=()=>{const m=Number(t(l).value);l==="hour"&&e.playing&&e.pause(),e.set({[l]:l==="hour"?Math.min(24,m):m})};t("original").onclick=()=>{e.reset(),o.textContent=""},t("open").onclick=()=>t("profile").click(),t("profile").onchange=async()=>{const l=t("profile").files?.[0];if(l){try{if(l.size>65536)throw Error();const m=Ve(JSON.parse(await l.text()));e.pause(),e.set(m),o.textContent="已导入环境"}catch{o.textContent="环境参数无效，保留当前设置"}t("profile").value=""}},t("save").onclick=()=>{const l=document.createElement("a");l.href=URL.createObjectURL(new Blob([JSON.stringify(e.read(),null,2)],{type:"application/json"})),l.download="atmos-environment.json",l.click(),setTimeout(()=>URL.revokeObjectURL(l.href),1e3)};const u=e.subscribe(d);return d(),{dispose(){u(),i.replaceChildren()}}}async function Bo(r,e){const i=new Uint8Array(await(await fetch(r)).arrayBuffer());if(i.length!==e[0]*e[1]*e[2]*4)throw Error("光照数据尺寸不符");const t=new qt(i,...e);return t.magFilter=t.minFilter=Fe,t.needsUpdate=!0,t}function Go(){let r=84211;const e=new Uint8Array(256*256*4);for(let t=0;t<e.length;t++)r=Math.imul(r,1664525)+1013904223>>>0,e[t]=r>>>24;const i=new At(e,256,256);return i.wrapS=i.wrapT=ht,i.magFilter=Fe,i.minFilter=Ye,i.generateMipmaps=!0,i.needsUpdate=!0,i}function Oo(r,e,i,t,o){const a=Math.ceil(.53*o.length()),s=new so(-a,a,a,-a,.1,3*a),n=new me(t,t,{depthTexture:new Bt(t,t)});n.depthTexture.compareFunction=lo,n.depthTexture.minFilter=n.depthTexture.magFilter=Fe;const d=new $({side:co,vertexShader:`attribute vec4 surface;varying float kind;
 void main(){kind=surface.w;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:"varying float kind;void main(){if(abs(kind-5.)<.1 || abs(kind-7.)<.1 || abs(kind-16.)<.1)discard;gl_FragColor=vec4(1.);}"}),u=new ee(e.geometry,d),l=new se;function m(){s.position.copy(i).normalize().multiplyScalar(1.5*a),s.position.y+=o.y*.5,s.lookAt(0,o.y*.5,0),s.updateMatrixWorld(),l.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);const c=r.getRenderTarget();r.setRenderTarget(n),r.render(u,s),r.setRenderTarget(c)}return m(),{target:n,matrix:l,update:m,dispose(){d.dispose(),n.dispose()}}}function No(){const i=new Uint8Array(262144),t=new Float32Array(65536);let o=793;const a=()=>(o=Math.imul(o,16807)>>>0,o/4294967296);for(const u of[32,16,8,4]){const l=256/u,m=Float32Array.from({length:l*l},a),c=(h,p)=>m[h%l+p%l*l],f=h=>h*h*(3-2*h);for(let h=0;h<256;h++)for(let p=0;p<256;p++){const v=Math.floor(p/u),g=Math.floor(h/u),b=f(p/u-v),k=f(h/u-g);t[p+h*256]+=((c(v,g)*(1-b)+c(v+1,g)*b)*(1-k)+(c(v,g+1)*(1-b)+c(v+1,g+1)*b)*k)*Math.pow(u/32,.91)}}const s=(u,l)=>t[(u&255)+(l&255)*256],n=u=>Math.max(0,Math.min(255,128+1280*u));for(let u=0;u<256;u++)for(let l=0;l<256;l++){const m=4*(l+u*256);i[m]=n(s(l+1,u)-s(l-1,u)),i[m+1]=n(s(l,u+1)-s(l,u-1)),i[m+2]=255*Math.pow(Math.max(0,1-Math.abs(s(l,u)-1)*4),4),i[m+3]=255}const d=new At(i,256,256);return d.magFilter=Fe,d.minFilter=Ye,d.generateMipmaps=!0,d.wrapS=d.wrapT=ht,d.needsUpdate=!0,d}async function dt(r){const e=await new ao().loadAsync(r);return e.wrapS=e.wrapT=ht,e.minFilter=ro,e.colorSpace=io,e}async function Io(r){let e=new Uint8Array([255]),i=[1,1,1];if(typeof DecompressionStream<"u"){const o=await fetch(r);if(!o.ok||!o.body)throw new Error("无法读取遮蔽场");const a=o.body.pipeThrough(new DecompressionStream("gzip")),s=await new Response(a).arrayBuffer();if(s.byteLength!==8192*256)throw new Error("遮蔽场尺寸错误");e=new Uint8Array(s),i=[128,64,256]}const t=new qt(e,...i);return t.format=no,t.minFilter=t.magFilter=Fe,t.needsUpdate=!0,t}const pt={plain:0,plaster:1,tile:2,deck:3,metal:4,glass:5,lamp:6,print:7,wood:8,skylight:9,gilt:10,grate:11,ring:12};async function Wo(r,e=!1){const[i,t]=e?[null,null]:await Promise.all([dt(r.age),dt(r.relief)]),o=Go();return{uniforms:{ageMap:{value:i},reliefMap:{value:t},signMap:{value:r.sign??null},grain:{value:o},finishStyles:{value:Array.from({length:13},()=>new xe(1,1,1,0))},finishControls:{value:new C(r.wetness??1,r.reliefStrength??1,r.roughnessBias??0)},textureMeters:{value:new te(...r.textureMeters??[2.48,2.17])},weather:{value:r.weathering??1},tileScale:{value:new te(...r.tileMeters??[.16,1/2.72])}},filter(a){const s=Math.max(1,Math.floor(a));for(const n of[i,t,r.sign])n&&n.anisotropy!==s&&(n.anisotropy=s,n.needsUpdate=!0)},dispose(){i?.dispose(),t?.dispose(),o.dispose(),r.sign?.dispose()}}}const Ut=`
vec3 bump(vec3 n,vec2 slope){
 vec3 a=abs(n);
 vec3 d=a.y>.7?vec3(slope.x,0.,slope.y):a.x>.7?vec3(0.,slope.y,slope.x):vec3(slope,0.);
 return normalize(n+d-n*dot(d,n));
}
`,Uo=`
uniform sampler2D signMap,reliefMap,ageMap;
uniform vec2 tileScale,textureMeters;
uniform vec3 finishControls;
uniform vec4 finishStyles[13];
uniform float weather;
`+Ut+`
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
`,Vo={sunPower:5.85,warmth:0,ambient:1,bounceStrength:.38,fogDensity:.004,air:.45,ev:1.02,bloom:.085,saturation:1,contrast:1},_o={sunPower:6.4,warmth:.78,ambient:.82,bounceStrength:.34,fogDensity:.006,air:.58,ev:1.08,bloom:.14,saturation:1.11,contrast:1.06},Yo={sunPower:1.5,warmth:-.23,ambient:1.43,bounceStrength:.52,fogDensity:.009,air:.15,ev:1.09,bloom:.04,saturation:.82,contrast:.94},$o={sunPower:.86,warmth:-.8,ambient:.86,bounceStrength:.29,fogDensity:.007,air:.23,ev:.79,bloom:.16,saturation:1.12,contrast:1.04},Ho={daylight:Vo,golden:_o,overcast:Yo,blueHour:$o},_e={sunPower:["日光强度",0,12,.05],warmth:["冷暖",-1,1,.01],ambient:["环境光",0,2.5,.01],bounceStrength:["间接光",0,1,.01],fogDensity:["空气透视",0,.04,5e-4],air:["光束",0,1,.01],ev:["曝光",.45,1.9,.01],bloom:["泛光",0,.35,.005],saturation:["饱和度",0,2,.01],contrast:["对比度",.65,1.5,.01],weather:["整体磨损",0,1,.01],wetness:["瓷砖湿度",0,2,.01],relief:["表面凹凸",0,2,.01],roughness:["整体粗糙度偏移",-.35,.35,.01]},Xo=Object.keys(_e),Vt=Object.keys(pt);function _t(r){if(!r||typeof r!="object")throw Error("需要 JSON 对象");const e=r;if(e.version!==1||!e.materials||typeof e.materials!="object"||Array.isArray(e.materials))throw Error("不支持的参数格式");const i={version:1,materials:{}};for(const t of Xo){const[,o,a]=_e[t],s=e[t];if(!Number.isFinite(s)||s<o||s>a)throw Error("参数超出范围 · "+t);i[t]=s}for(const t of Object.keys(e.materials)){const o=e.materials[t];if(!Vt.includes(t)||!o||typeof o.tint!="string"||!/^#[0-9a-f]{6}$/i.test(o.tint)||!Number.isFinite(o.roughness)||Math.abs(o.roughness)>.5)throw Error("材质参数无效 · "+t);i.materials[t]={tint:o.tint,roughness:o.roughness}}return i}function Ko(r,e){const i=new Set;let t={};const o=()=>({version:1,materials:structuredClone(t),sunPower:r.sunPower.value,warmth:r.warmth.value,ambient:r.ambient.value,fogDensity:r.fogDensity.value,air:r.air.value,bounceStrength:r.bounceStrength.value,ev:r.ev.value,bloom:r.bloom.value,saturation:r.grade.value.y,contrast:r.grade.value.x,weather:r.weather.value,wetness:r.finishControls.value.x,relief:r.finishControls.value.y,roughness:r.finishControls.value.z}),a=o();function s(n){const d=_t({...o(),...n});for(const u of["ev","sunPower","warmth","ambient","air","fogDensity","bounceStrength","bloom","weather"])r[u].value=d[u];r.grade.value.set(d.contrast,d.saturation),r.finishControls.value.set(d.wetness,d.relief,d.roughness),t=d.materials;for(const u of Vt){const l=t[u],m=r.finishStyles.value[pt[u]];if(!l){m.set(1,1,1,0);continue}const c=parseInt(l.tint.slice(1),16),f=h=>(h=(h&255)/255,h<=.04045?h/12.92:Math.pow((h+.055)/1.055,2.4));m.set(f(c>>16),f(c>>8),f(c),l.roughness)}e();for(const u of i)u()}return{read:o,set:s,reset:()=>s(a),subscribe(n){return i.add(n),()=>i.delete(n)}}}const Jo={daylight:"日光",golden:"金色时刻",overcast:"阴天",blueHour:"蓝调时刻"},Qo={plaster:"灰泥",tile:"墙砖",deck:"地砖",wood:"木材",metal:"金属",gilt:"黄铜",plain:"基础材质",grate:"格栅",ring:"织物"};function Zo(r,e){const i=r.shadowRoot??r.attachShadow({mode:"open"});i.innerHTML=`<style>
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
 <label>光色预设<select id="presets"><option value="">自定义</option>${Object.entries(Jo).map(([c,f])=>'<option value="'+c+'">'+f+"</option>").join("")}</select></label>
 <nav role="tablist"><button role="tab">灯光</button><button role="tab">后期</button><button role="tab">材质</button></nav>
 <section></section><section></section><section><label>材质<select id="surface">${Object.entries(Qo).map(([c,f])=>'<option value="'+c+'">'+f+"</option>").join("")}</select></label>
 <label>染色<input id="tint" type="color" value="#ffffff"></label>
 <label><b>粗糙度偏移</b><input id="offset" type="range" min="-.5" max=".5" step=".01"><output></output></label></section>
 <div class="tools"><button id="reset">复位</button><button id="import">导入</button><button id="export">导出</button></div>
 <input hidden type="file" id="file" accept=".json,application/json"><small role="status"></small>`;const t=c=>i.querySelector("#"+c),o=i.querySelectorAll("section"),a=i.querySelectorAll("nav button"),s=i.querySelector("small");function n(c){o.forEach((f,h)=>{f.hidden=c!==h,a[h].setAttribute("aria-selected",String(c===h))})}a.forEach((c,f)=>c.addEventListener("click",()=>n(f))),n(0);const d=Object.keys(_e),u=()=>{t("presets").value="",s.textContent=""};for(const[c,f]of d.entries()){const[h,p,v,g]=_e[f],b=document.createElement("label");b.innerHTML=`<b>${h}</b><input type="range" id="art-${f}" min="${p}" max="${v}" step="${g}"><output></output>`,o[c<6?0:c<10?1:2].append(b),t("art-"+f).oninput=()=>{u(),e.set({[f]:Number(t("art-"+f).value)})}}function l(){const c=e.read();for(const p of d){const v=t("art-"+p);v.value=String(c[p]),v.nextElementSibling.textContent=String(c[p])}const f=c.materials[t("surface").value];t("tint").value=f?.tint??"#ffffff";const h=t("offset");h.value=String(f?.roughness??0),h.nextElementSibling.textContent=h.value}t("tint").oninput=t("offset").oninput=()=>{u();const c=e.read().materials;c[t("surface").value]={tint:t("tint").value,roughness:Number(t("offset").value)},e.set({materials:c})},t("surface").onchange=l,t("presets").onchange=()=>{const c=t("presets").value;c&&e.set(Ho[c]),s.textContent=""},t("reset").onclick=()=>{u(),e.reset()},t("import").onclick=()=>t("file").click(),t("file").onchange=async()=>{const c=t("file").files?.[0];if(c){try{if(c.size>65536)throw Error("参数文件过大");e.set(_t(JSON.parse(await c.text()))),u(),s.textContent="已应用参数"}catch{s.textContent="无法读取，请使用 Atmos 导出的 JSON 文件"}t("file").value=""}},t("export").onclick=()=>{const c=document.createElement("a");c.href=URL.createObjectURL(new Blob([JSON.stringify(e.read(),null,2)],{type:"application/json"})),c.download="atmos-look.json",c.click(),setTimeout(()=>URL.revokeObjectURL(c.href),1e3)};const m=e.subscribe(l);return l(),{sync:l,dispose(){m(),i.replaceChildren()}}}const ea={color:"#47464a",roughness:.73,metalness:0,scale:1.65,relief:1,wetness:.7,coverage:.34,coat:.14,coatRoughness:.19,transmission:0,ior:1.48,weathering:.72},ta={color:"#32393e",roughness:.52,metalness:0,scale:1.8,relief:.86,wetness:1,coverage:.65,coat:.25,coatRoughness:.075,transmission:0,ior:1.333,weathering:.41},oa={color:"#d35029",roughness:.26,metalness:.58,scale:.54,relief:.24,wetness:0,coverage:0,coat:1,coatRoughness:.095,transmission:0,ior:1.51,weathering:.06},aa={color:"#88c6ca",roughness:.09,metalness:0,scale:1.25,relief:.095,wetness:0,coverage:0,coat:0,coatRoughness:.1,transmission:.78,ior:1.52,weathering:.11},ra={color:"#bdc4c6",roughness:.25,metalness:.97,scale:.7,relief:.36,wetness:0,coverage:0,coat:.07,coatRoughness:.11,transmission:0,ior:1.5,weathering:.13},ia={color:"#cbbda8",roughness:.78,metalness:0,scale:2.25,relief:.86,wetness:.06,coverage:0,coat:0,coatRoughness:.17,transmission:0,ior:1.46,weathering:.45},na={color:"#669442",roughness:.49,metalness:0,scale:.42,relief:.55,wetness:.16,coverage:0,coat:.09,coatRoughness:.13,transmission:.52,ior:1.42,weathering:.23},sa={wetAsphalt:ea,puddle:ta,carPaint:oa,glass:aa,metal:ra,concrete:ia,foliage:na},we=Object.freeze({wetAsphalt:13,puddle:14,carPaint:15,glass:16,metal:17,concrete:18,foliage:19}),Le=Object.freeze(Object.keys(we)),Yt=Object.freeze(sa);for(const r of Le)Object.freeze(Yt[r]);const Lt={roughness:["粗糙度",.04,1,.01],metalness:["金属度",0,1,.01],scale:["贴图周期 · 米",.1,12,.01],relief:["法线强度",0,2,.01],wetness:["湿润度",0,1,.01],coverage:["积水覆盖",0,1,.01],coat:["清漆强度",0,1,.01],coatRoughness:["清漆粗糙度",.04,1,.005],transmission:["透射率",0,1,.01],ior:["折射率",1,2.5,.001],weathering:["风化",0,1,.01]};function $t(r){const e=r;if(typeof e?.color!="string"||!/^#[a-f0-9]{6}$/i.test(e.color))throw Error("无效的 sRGB 颜色");const i={color:e.color};for(const t of Object.keys(Lt)){const[o,a,s]=Lt[t],n=e[t];if(!Number.isFinite(n)||n<a||n>s)throw Error(o+"超出范围");i[t]=n}return i}function Ft(r){const e=r;if(e?.version!==1||!e.surfaces||Object.keys(e.surfaces).length!==Le.length)throw Error("需要完整的 Atmos 材质库");const i={};for(const t of Le)i[t]=$t(e.surfaces[t]);return{version:1,surfaces:i}}function la(r={version:1,surfaces:Yt}){const e=Ft(r);let i=structuredClone(e);const t=new Set,o=()=>Le.map(()=>new xe),a=o(),s=o(),n=o(),d=o(),u=new ft;function l(){for(const c of Le){const f=i.surfaces[c],h=we[c]-13;u.set(f.color),a[h].set(u.r,u.g,u.b,f.roughness),s[h].set(f.metalness,1/f.scale,f.relief,f.weathering),n[h].set(f.wetness,f.coverage,f.coat,f.coatRoughness),d[h].set(f.transmission,((f.ior-1)/(f.ior+1))**2,f.ior,0)}for(const c of t)c()}l();function m(c,f){if(!Object.hasOwn(we,c))throw Error("未知材质");i.surfaces[c]=$t({...i.surfaces[c],...f}),l()}return{uniforms:{pbrBase:{value:a},pbrSurface:{value:s},pbrLayer:{value:n},pbrOptics:{value:d}},read:()=>structuredClone(i),set:m,replace(c){i=Ft(c),l()},reset(c){c?m(c,e.surfaces[c]):(i=structuredClone(e),l())},subscribe(c){return t.add(c),()=>t.delete(c)}}}function ca(r){const e=r.attributes.surface,i=r.index,t=[];for(let a=0;a<(i?.count??e.count);a+=3){const s=i?i.getX(a):a;e.getW(s)===we.glass&&t.push(s,i?i.getX(a+1):a+1,i?i.getX(a+2):a+2)}if(!t.length)return;const o=new Ee;for(const[a,s]of Object.entries(r.attributes))o.setAttribute(a,s);return o.setIndex(t),o}const Ht=`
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
`,ua=Ht+`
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
`,da=Ht+`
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
`,Xt=`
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
`;function ha(){const r=[0,1].map(()=>new me(1,1,{depthBuffer:!1,minFilter:kt,magFilter:kt})),e={autoMeter:{value:0},meterMap:{value:r[1].texture},meterTime:{value:new C(0,.55,.21)}},i=new $({uniforms:{...e,source:{value:null},scale:{value:new te},limits:{value:new te},packedLight:{value:0},first:{value:1}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Xt+`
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
 }`,depthTest:!1,depthWrite:!1}),t=new ee(new lt(2,2),i);t.frustumCulled=!1;let o=0,a=!1,s=!1;const n=e.meterTime.value;function d(){a=s=!1,e.autoMeter.value=0}return{uniforms:e,reset:d,get pending(){return s},step(u){s&&(n.x+=Math.max(0,u),n.x>=Math.max(n.y,n.z)&&(s=!1))},measure(u,l,m,c,f,h){if(!h?.autoExposure){d();return}const p=i.uniforms;p.source.value=m,p.scale.value.copy(c),p.packedLight.value=f,p.limits.value.set(h.minEV,h.maxEV),p.first.value=a?0:1;const v=u.getRenderTarget();u.setRenderTarget(r[o]),u.render(t,l),u.setRenderTarget(v),e.autoMeter.value=1,e.meterMap.value=r[o].texture,n.set(0,h.brighten,h.darken),s=a,a=!0,o=1-o},dispose(){t.geometry.dispose(),i.dispose();for(const u of r)u.dispose()}}}function fa(r={}){const e={balance:{value:new C(1,1,1)},grade:{value:new te(1,1)}};function i(t){const{balance:o,contrast:a,saturation:s}=t;o&&e.balance.value.set(...o),a!==void 0&&(e.grade.value.x=a),s!==void 0&&(e.grade.value.y=s)}return i(r),{uniforms:e,apply:i}}function Et(r){return Xt+`
varying float displayGain;
`+r.replace("void main(){","void main(){displayGain=autoMeter>.5?exp2(adaptedEV()):1.;")}const Ce=`
uniform float ev, packedLight, bloom;
uniform vec3 balance;
uniform vec2 grade;
vec3 storeLight(vec3 c){
 c=clamp(c,0.,64.);
 return packedLight>.5?sqrt(c*.125):c;
}
vec3 readLight(vec3 c){return packedLight>.5?c*c*8.:c;}
`,vt=`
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
`,Kt=`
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
`;function ma(r){const e=new $({uniforms:r,depthWrite:!1,depthFunc:uo,vertexShader:`varying vec3 direction;
 void main(){
 vec2 xy=(position.xy+vec2(projectionMatrix[2].x,projectionMatrix[2].y))/vec2(projectionMatrix[0].x,projectionMatrix[1].y);
 direction=vec3(xy,-1.)*mat3(viewMatrix);
 gl_Position=vec4(position.xy,1.,1.);
 }`,fragmentShader:Ce+Kt+`varying vec3 direction;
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
 }`}),i=new Ee;i.setAttribute("position",new ct([-1,-1,0,3,-1,0,-1,3,0],3));const t=new ee(i,e);return t.frustumCulled=!1,t.renderOrder=10,t}const Jt=new WeakMap;function pa(r){let e=0,i=0,t=0;if(r instanceof mt){const u=r.parameters;e=u.radialSegments,i=u.heightSegments,u.openEnded||(t=+(u.radiusTop>0)+ +(u.radiusBottom>0))}else if(r instanceof De)e=r.parameters.tubularSegments,i=r.parameters.radialSegments;else if(r instanceof ut)e=r.parameters.radialSegments,i=r.parameters.tubularSegments;else if(r instanceof Mt)e=r.parameters.widthSegments,i=r.parameters.heightSegments;else return[];const o=r.attributes.position;if((e+1)*(i+1)+t*(e*2+1)!==o.count)return[];const a=[],s=new C,n=new C,d=new C;for(const u of[2,4]){const l=e>=4*u?u:1,m=(r instanceof De||r instanceof Mt)&&i>=4*u?u:1;if(l===1&&m===1)continue;const c=new Uint32Array(o.count);let f=0,h=0;const p=(b,k,x,M)=>(s.fromBufferAttribute(o,b-k*x),n.fromBufferAttribute(o,b+(M-k)*x),d.fromBufferAttribute(o,b).distanceTo(s.lerp(n,k/M)));for(let b=0;b<=i;b++)for(let k=0;k<=e;k++){const x=b*(e+1)+k,M=k===e?0:k%l,L=b===i?0:b%m;c[x]=x-M-L*(e+1),M&&(f=Math.max(f,p(x,M,1,Math.min(l,e-k+M)))),L&&(h=Math.max(h,p(x,L,e+1,Math.min(m,i-b+L))))}for(let b=0;b<t;b++){const k=(e+1)*(i+1)+b*(e*2+1);for(let x=0;x<e;x++)c[k+x]=k;for(let x=0;x<=e;x++)c[k+e+x]=k+e+x-(x===e?0:x%l)}const v=r.index.array,g=[];for(let b=0;b<v.length;b+=3){const k=c[v[b]],x=c[v[b+1]],M=c[v[b+2]];k!==x&&x!==M&&M!==k&&g.push(k,x,M)}g.length>0&&g.length<(a.at(-1)?.indices.length??v.length)&&a.push({indices:g,errorMeters:f+h})}return a}function va(r,e,i){let t=0,o=0;const a=[];for(const[s,n]of e.entries()){n.computeBoundingSphere();const d=r.index.array.subarray(o,o+n.index.count),u=[{indices:d,errorMeters:0}];for(const l of i[s]??pa(n)){const{indices:m,errorMeters:c}=l;if(m.length%3||!m.length||m.length>=u.at(-1).indices.length||!Number.isFinite(c)||c<u.at(-1).errorMeters)throw Error("Invalid LOD level");const f=Uint32Array.from(m,h=>{if(!Number.isInteger(h)||h<0||h>=n.attributes.position.count)throw Error("Invalid LOD index");return h+t});u.push({indices:f,errorMeters:c})}a.push({bounds:n.boundingSphere,levels:u}),t+=n.attributes.position.count,o+=d.length}Jt.set(r,a)}function Ct(r,e={}){const i=Jt.get(r);if(!i||!r.index)return;const t=new Ee;for(const[m,c]of Object.entries(r.attributes))t.setAttribute(m,c);const o=r.index.clone().setUsage(ho);t.setIndex(o);const a=new Int16Array(i.length).fill(-2),s=new fo,n=new se,d=new C,u=o.count/3,l={total:u,triangles:u,coarse:0,culled:0};return{geometry:t,stats:l,update(m,c,f=e.errorPixels??.72,h=!0){m.updateMatrixWorld(),n.copy(m.projectionMatrix),n.elements[0]*=.99,n.elements[5]*=.99,s.setFromProjectionMatrix(n.multiply(m.matrixWorldInverse));const p=.5*c*m.projectionMatrix.elements[5];let v=!1;l.culled=l.coarse=0;for(let g=0;g<i.length;g++){const{bounds:b,levels:k}=i[g];let x=0;if(h&&e.cull!==!1&&!s.intersectsSphere(b))x=-1,l.culled++;else if(h&&k.length>1&&f>0){d.copy(b.center).applyMatrix4(m.matrixWorldInverse);const M=Math.max(m.near,-d.z-b.radius),L=f*M/p;for(let w=1;w<k.length&&!(k[w].errorMeters>L*(a[g]>=w?1:.82));w++)x=w;x>0&&l.coarse++}x!==a[g]&&(v=!0,a[g]=x)}if(v){let g=0;for(let b=0;b<i.length;b++)if(a[b]>=0){const k=i[b].levels[a[b]].indices;o.array.set(k,g),g+=k.length}t.setDrawRange(0,g),o.clearUpdateRanges(),g&&o.addUpdateRange(0,g),o.needsUpdate=!0,l.triangles=g/3}return v},dispose(){t.dispose()}}}function ga({width:r,length:e,level:i}){const t=new se,o=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([n,d])=>new xe(n*r/2,i,d*e/2,1)),a=o.map(n=>n.clone()),s=new xe;return(n,d)=>{n.updateMatrixWorld(),t.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let u=1,l=0,m=1,c=0;function f(x){const M=.5+.5*x.x/x.w,L=.5-.5*x.y/x.w;u=Math.min(u,M),l=Math.max(l,M),m=Math.min(m,L),c=Math.max(c,L)}for(let x=0;x<4;x++)a[x].copy(o[x]).applyMatrix4(t);for(let x=0;x<4;x++){const M=a[x],L=a[(x+1)%4];M.w>=n.near&&f(M),M.w<n.near!=L.w<n.near&&f(s.lerpVectors(M,L,(n.near-M.w)/(L.w-M.w)))}if(u>=1||m>=1||l<=0||c<=0||l<=u||c<=m)return!1;const{z:h,w:p}=d.viewport,v=Math.max(0,Math.floor((u-.045)*h)-2),g=Math.max(0,Math.floor((m-.065)*p)-2),b=Math.min(h,Math.ceil((l+.045)*h)+2),k=Math.min(p,Math.ceil((c+.065)*p)+2);return d.scissor.set(v,g,b-v,k-g),d.scissorTest=!0,!0}}const ya=[[-.29,-.22],[.29,.22],[-.22,.35],[.22,-.35],[.46,-.08],[-.46,.08],[.06,.46],[-.06,-.46],[0,0]];function ba(r,e){return e?9:r?3:5}class xa{targets=[0,1].map(()=>new me(1,1,{depthBuffer:!1}));next=0;previous=new se;vp=new se;original=new se;valid=!1;phase=0;count=0;uniforms={historyMap:{value:this.targets[1].texture},reprojection:{value:new se},historyWeight:{value:0},reproject:{value:0},jitter:{value:new te}};get pending(){return this.count>0}get target(){return this.targets[this.next]}reset(e=!1){if(this.valid=!1,this.phase=this.count=0,e)for(const i of this.targets)i.setSize(1,1)}begin(e,i,t,o,a){e.updateMatrixWorld(),this.original.copy(e.projectionMatrix),this.vp.multiplyMatrices(this.original,e.matrixWorldInverse);const s=this.uniforms,n=this.valid&&!this.vp.equals(this.previous);s.reproject.value=n?1:0,s.historyWeight.value=this.valid?n?.72:this.phase/(this.phase+1):0,n&&s.reprojection.value.copy(this.vp).invert().premultiply(this.previous),a?this.count=o:this.count===0&&(this.count=o);const d=a?this.phase%(o-1):o-this.count,[u,l]=ya[d===o-1?8:d];s.jitter.value.set(u/i,l/t),e.projectionMatrix.elements[8]+=2*u/i,e.projectionMatrix.elements[9]+=2*l/t,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),this.target.setSize(i,t),s.historyMap.value=this.targets[1-this.next].texture,a||this.count--,this.phase=a?(this.phase+1)%(o-1):Math.min(o-1,d+1)}finish(e){this.previous.copy(this.vp),this.valid=!0,this.next=1-this.next,e.projectionMatrix.copy(this.original),e.projectionMatrixInverse.copy(this.original).invert()}dispose(){for(const e of this.targets)e.dispose()}}const wa=Ce+`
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
}`;class ka{elapsed=0;times=[];reset(){this.elapsed=0,this.times.length=0}sample(e){if(e<=0){this.reset();return}if(this.elapsed+=e,this.times.push(e*1e3),this.elapsed<1.35)return;const i=this.times.length/this.elapsed;this.times.sort((o,a)=>o-a);const t=this.times[Math.ceil(.95*this.times.length)-1];return this.reset(),{fps:i,p95:t}}}function Ma(r,e){const i=new Float32Array((e?640:1560)*3);let t=28;const o=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let n=0;n<i.length;n+=3)i.set([o()*16-8,o()*6.6+.56,o()*34-17],n);const a=new Ee;a.setAttribute("position",new Gt(i,3));const s=new $({uniforms:r,transparent:!0,blending:mo,depthTest:!1,depthWrite:!1,vertexShader:`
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
    }`});return new po(a,s)}function Sa(r,e){const i=e.map(o=>{const a=Math.hypot(...o);if(!a||!Number.isFinite(a))throw Error("无效的 GI 光线方向");const s=1-(r[0]*o[0]+r[1]*o[1]+r[2]*o[2])/a;return 1/Math.max(1e-4,s)**2}),t=i.reduce((o,a)=>o+a,0);return i.map(o=>o/t)}function Pa(r,e,i){const{color:t,moment:o}=i;for(let a=0;a<t.length;a+=4){let s=0,n=0,d=0,u=0,l=0,m=0,c=0;for(let f=0;f<r.length;f++){const h=r[f],p=e[f],v=h.color[a]*p[0],g=h.color[a+1]*p[1],b=h.color[a+2]*p[2],k=.2126*v+.7152*g+.0722*b;s+=v,n+=g,d+=b,u+=k*h.moment[a],l+=k*h.moment[a+1],m+=k*h.moment[a+2],c+=k}t[a]=Math.min(255,Math.round(s)),t[a+1]=Math.min(255,Math.round(n)),t[a+2]=Math.min(255,Math.round(d)),t[a+3]=255,o[a]=c?Math.round(u/c):128,o[a+1]=c?Math.round(l/c):128,o[a+2]=c?Math.round(m/c):128,o[a+3]=255}}async function za(r){const e=r.daylight;if(e&&(!r.direction||!e.suns.length))throw Error("昼夜 GI 需要方向探针和太阳采样");const i=d=>Bo(d,r.size),[t,o,...a]=await Promise.all([i(r.url),r.direction?i(r.direction):null,...e?[e.lamps,...e.suns].flatMap(d=>[i(d.url),i(d.direction)]):[]]),s=[],n=d=>d.image.data;if(e&&o){s.push({color:n(t).slice(),moment:n(o).slice()});for(let d=0;d<a.length;d+=2)s.push({color:n(a[d]),moment:n(a[d+1])})}return{bounce:t,direction:o,update(d){if(!e||!o)return;const u=Sa(d.sun,[...e.suns.map(c=>c.sun),...e.occluded??[]]),l=d.lamps,m=[d.sky,[l,l,l],...u.slice(0,e.suns.length).map(c=>d.solar.map(f=>c*f))];Pa(s,m,{color:n(t),moment:n(o)}),t.needsUpdate=o.needsUpdate=!0},dispose(){t.dispose(),o?.dispose();for(const d of a)d.dispose()}}}function Da(r,e,i,t,o=[]){const a=s=>({url:r+s+".rgb",direction:r+s+".dir"});return{...a(""),size:e,extent:i,daylight:{occluded:o,lamps:a("-lamps"),suns:t.map((s,n)=>({sun:s,...a("-sun"+n)}))}}}async function Ra(r,e,i,t){const o=i.irradiance,[a,s]=await Promise.all([o?za(o):null,i.visibility?Io(i.visibility):null]),n=a?.bounce??null,d=a?.direction??null,u=new C(...i.sun).normalize(),l=new C(...i.room),m=Oo(r,e,u,t,l),c={skyDirection:{value:u.clone()},sunRGB:{value:new C(1,1,1)},skyRGB:{value:new C(1,1,1)},weatherSky:{value:new xe(2,0,1,0)},lampScale:{value:1},useSky:{value:0},probeTint:{value:new C(1,1,1)},openSky:{value:s},occlusion:{value:s?1:0},panel:{value:i.glass??null},glazing:{value:i.glass?1:0},windows:{value:new xe(...i.windows??[6,4.6,2.1,6.08])},depthMap:{value:m.target.depthTexture},sunMatrix:{value:m.matrix},probes:{value:n},momentMap:{value:d},directionality:{value:d?i.directionality??1.28:0},bounceStrength:{value:i.bounceStrength??.38},warmth:{value:i.warmth??0},ambient:{value:i.ambient??1},skyTint:{value:new C(...i.skyTint??[.44,.59,.72])},fogDensity:{value:i.fogDensity??.004},light:{value:u},roomSize:{value:l},extent:{value:new C(...o?.extent??i.room)},gi:{value:n?1:0},air:{value:i.shafts??.45},ev:{value:i.exposure??1.02},sunPower:{value:i.sunPower??5.85},bloom:{value:i.bloom??.085},softness:{value:(i.shadowRadius??.54)/t}};return{uniforms:c,applySky(f){const{sun:h,sky:p,solar:v,daylight:g,lamps:b,dusk:k,cloud:x,turbidity:M}=f;return c.skyDirection.value.set(...h),c.sunRGB.value.set(...v),c.skyRGB.value.set(...p),c.weatherSky.value.set(M,x,g,k),c.lampScale.value=b,c.useSky.value=1,o?.daylight||c.probeTint.value.set(...p),a?.update(f),v[0]<=0||u.distanceToSquared(c.skyDirection.value)<1e-10?!1:(u.copy(c.skyDirection.value),m.update(),!0)},restore(){m.update()},dispose(){m.dispose(),a?.dispose(),s?.dispose(),i.glass?.dispose()}}}const La=Kt+`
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
`,Fa=`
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
`,it=`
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
}`,Te=`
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
`+Ce+La;function Ea(r,e=!1){return Te+(e?Ut:Uo+Fa)+(r?ua:"")+`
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
 ${e?"":Ca}
}`}const Ca=`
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
`,Ta=Te+`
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
}`,ja=Ce+vt+`
varying vec2 st;
uniform sampler2D image,scatterMap;
uniform vec2 viewScale;
void main(){
 vec4 c=texture2D(image,st*viewScale);
 if(c.a<.01){gl_FragColor=vec4(0.,0.,0.,1.);return;}
 gl_FragColor=vec4(sceneColor(c.rgb,texture2D(scatterMap,st).rgb),1.);
}`,Aa=Te+`
void main(){
 vec2 q=(st*2.-1.)*basin.xy;
 vec3 p=vec3(q.x,basin.z,q.y);
 float sun=shadow(p);
 gl_FragColor=vec4(sun*transmission(p)*.6,sun);
}`,qa=Te+vt+`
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
}`;async function Ba(r,e){const{fov:i=64,portraitFov:t=e.lens?i:78,far:o=90}=e.lens??{};if(![i,t].every(S=>S>0&&S<180&&Number.isFinite(S))||!(o>0&&Number.isFinite(o)))throw Error("Invalid lens");const a=e.pbr?.reflection;if(a&&(e.pool||!Number.isFinite(a.width)||!Number.isFinite(a.length)||!(a.width>0&&a.length>0&&Number.isFinite(a.level))))throw Error("需要单个有效水平反射面，不能与水池同时启用");const s=e.pbr?la(e.pbr.profile):void 0,n=new Set;if(s){const S=e.geometry.attributes.surface;for(let I=0;I<S.count;I++)n.add(S.getW(I))}const d=!!s&&[...n].every(S=>S===6||S>=13&&S<=19);function u(){const S=s?.uniforms.pbrLayer.value;return S&&(n.has(we.wetAsphalt)&&S[0].x>0||n.has(we.puddle)&&S[1].x>0)}const l=matchMedia("(pointer: coarse)").matches||innerWidth<700,m=e.pool??{width:0,length:0,level:-100,depth:1},c=new vo({canvas:r,powerPreference:"high-performance",alpha:!1,antialias:!1});c.info.autoReset=!1;const f=new go(i,1,o/1800,o),h=f.clone(),p=new St;p.background=new ft(11389646);const v=new ee(e.geometry,new $),g=jo(e.environment),b=e.environment?g.sample():null,k=b&&b.solar[0]>0?{...e.lighting,sun:b.sun}:e.lighting,[x,M,L]=await Promise.all([Ra(c,v,k,l?1536:3072),Wo(e.materials,d&&!!e.pbr?.map),e.pbr?.map?dt(e.pbr.map):null]),w=e.detail===!1?void 0:Ct(e.geometry,e.detail),F=(e.pool||a)&&e.detail!==!1?Ct(e.geometry,e.detail):void 0;w&&(v.geometry=w.geometry);const D=new xa,q=c.extensions.has("EXT_color_buffer_float")||c.extensions.has("EXT_color_buffer_half_float"),T=ha();let y=e.environment?g.read():null,R=!!y;const j=fa(e.look),B={value:1},le=ga(a??m);let je=!1;const U=new me(1,1),N=new me(1,1,{depthTexture:new Bt(1,1)}),ke=new me(1,1,{depthBuffer:!1}),Ae=new St,qe={value:new te(1,1)},H=new ee(new lt(2,2),new $({uniforms:{viewScale:qe,packedLight:B,...j.uniforms,...T.uniforms,ev:x.uniforms.ev,image:{value:N.texture},scatterMap:{value:ke.texture}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:ja,depthTest:!1,depthWrite:!1}));H.frustumCulled=!1,H.renderOrder=-1,Ae.add(H);const $e=new me(l?256:512,l?640:1280,{depthBuffer:!1,generateMipmaps:!0,minFilter:Ye}),pe=m.ior??1.333;if(!(pe>1&&m.depth>0))throw Error("Invalid water depth or refractive index");const re=x.uniforms.light.value,gt=Math.sqrt(pe*pe-1+re.y*re.y),P={sunSlope:{value:new te(re.x/gt,re.z/gt)},sunOnPool:{value:$e.texture},viewScale:qe,mirrorScale:{value:new te(1,1)},...j.uniforms,...T.uniforms,...x.uniforms,...M.uniforms,...s?.uniforms,surfaceMap:{value:L??M.uniforms.reliefMap.value},planarActive:{value:0},planarLevel:{value:a?.level??-100},pavementMirror:{value:null},studioStrength:{value:e.pbr?.studio??0},packedLight:B,fine:{value:1},aa:{value:1},refraction:{value:1},waterDepth:{value:m.depth},ior:{value:pe},lanePitch:{value:m.lanePitch??2.8},absorption:{value:new C(...m.absorption??[.44,.132,.075])},basin:{value:new C(m.width*.5,m.length*.5,m.level)},slopes:{value:No()},samples:{value:24},inverseVP:{value:new se},roomColor:{value:N.texture},scatterMap:{value:ke.texture},backdropDepth:{value:N.depthTexture},clipWater:{value:-100},time:{value:0},reflections:{value:1},resolution:{value:new te},mirror:{value:U.texture}},Be=new ee(H.geometry,new $({uniforms:{image:{value:N.texture},...D.uniforms,packedLight:B,...j.uniforms,ev:P.ev,backdropDepth:P.backdropDepth,resolution:P.resolution,scatterMap:P.scatterMap},vertexShader:H.material.vertexShader,fragmentShader:wa,depthTest:!1,depthWrite:!1}));Be.frustumCulled=!1;const Ge=new $({uniforms:{...j.uniforms,...T.uniforms,ev:P.ev,image:{value:D.target.texture}},vertexShader:H.material.vertexShader,fragmentShader:Ce+vt+`varying vec2 st;uniform sampler2D image;
       void main(){
         vec3 v=texture2D(image,st).rgb;v*=v;
         gl_FragColor=vec4(displayLight(v/max(vec3(.015625),1.-v)),1.);
       }`,depthTest:!1,depthWrite:!1}),Me=H.material,He=new ee(H.geometry,new $({vertexShader:H.material.vertexShader,fragmentShader:Ta,uniforms:P,depthTest:!1,depthWrite:!1}));He.frustumCulled=!1,Me.vertexShader=Et(Me.vertexShader),Ge.vertexShader=Me.vertexShader,v.material.dispose(),v.material=new $({uniforms:P,vertexShader:it,defines:s?{OPAQUE_PBR:1}:{},fragmentShader:Ea(!!s,d),side:Pt});const ve=ma(P);ve.visible=!!y,p.add(v);const Xe=s?ca(e.geometry):void 0,Ke=Xe?new ee(Xe,new $({uniforms:P,vertexShader:it,fragmentShader:Te+da,transparent:!0,depthWrite:!1,side:Pt})):void 0;Ke&&p.add(Ke),e.skyBackground!==!1&&p.add(ve);const Z=new ee(new lt(m.width,m.length),new $({uniforms:P,vertexShader:Et(it),fragmentShader:qa}));Z.rotation.x=-Math.PI/2,Z.position.y=m.level,e.pool&&Ae.add(Z);const Oe=Ma(P,l);Ae.add(Oe);const Je=new ee(H.geometry,new $({uniforms:P,vertexShader:Be.material.vertexShader,fragmentShader:Aa,depthTest:!1,depthWrite:!1}));Je.frustumCulled=!1;function Qe(){e.pool&&(c.setRenderTarget($e),c.render(Je,f),c.setRenderTarget(null))}y||Qe();const Ze=new ka;let Ne=1,E="auto",ce=1,X=0,et=!1,tt=!1;const Qt=s?.subscribe(()=>{tt=!0,X=0,D.reset()}),Zt=g.subscribe(()=>{const S=g.read();y&&Object.keys(S).every(I=>S[I]===y[I])||(y=S,R=!0)});function eo(){if(!R)return;if(R=!1,x.applySky(g.sample())||!ve.visible||X===0){const I=Math.sqrt(pe*pe-1+re.y*re.y);P.sunSlope.value.set(re.x/I,re.z/I),Qe()}ve.visible=!0,D.reset(),X=0}let ue=!1,ot=!!w;function Ie(){D.reset();const S=q&&E!=="eco"&&(!l||E==="high"),I=Math.min(c.capabilities.getMaxAnisotropy()||1,E==="eco"?1:E==="high"?8:l?2:4,e.materials.anisotropy??8);M.filter(I),L&&L.anisotropy!==I&&(L.anisotropy=I,L.needsUpdate=!0);const ge=E==="eco"||l&&E!=="high";ge!==!!Z.material.defines.LIGHT_WATER&&(Z.material.defines.LIGHT_WATER=ge,Z.material.needsUpdate=!0),B.value=S?0:1;for(const _ of[U,N]){const We=S?yo:bo;_.texture.type!==We&&(_.dispose(),_.texture.type=We)}const ye=Math.max(1,r.clientWidth),J=Math.max(1,r.clientHeight);f.aspect=ye/J,f.fov=f.aspect<.75?t:i,f.updateProjectionMatrix();const Se=Math.min(devicePixelRatio,2,Math.sqrt((E==="high"?33e5:E==="eco"?57e4:l?11e5:215e4)/ye/J))*ce;c.setSize(Math.round(ye*Se),Math.round(J*Se),!1),c.getDrawingBufferSize(P.resolution.value),N.setSize(r.width,r.height);const Pe=E==="high"?.4:E==="eco"?.16:l?.225:.28;ke.setSize(Math.max(1,Math.floor(r.width*Pe)),Math.max(1,Math.floor(r.height*Pe))),P.samples.value=E==="high"?44:E==="eco"?14:l?22:32;const V=E==="high"?.72:E==="eco"?.26:l?.415:.55;U.setSize(Math.max(1,Math.floor(r.width*V)),Math.max(1,Math.floor(r.height*V))),X=0}const yt=new ResizeObserver(Ie);yt.observe(r),Ie();function bt(S){S.preventDefault(),et=!0}function xt(){v.geometry=e.geometry,T.reset(),x.restore(),w&&(v.geometry=w.geometry),Qe(),D.reset(),X=0,et=!1}r.addEventListener("webglcontextlost",bt),r.addEventListener("webglcontextrestored",xt);const at=new C;function to(S,I,ge=!1,ye=S||1/60){if(et)return;Ne!==ce&&(ce=Ne,Ie()),g.advance(Math.min(ye,.25),E==="eco"?3:l?5:10),T.step(ye),eo(),P.time.value+=Math.min(S,.08),c.info.reset();const J=I||X===0||ue;I&&!ge&&D.reset();const wt=!J&&D.pending;if(J){ue=l&&(ge||tt)&&E!=="high",tt=!1;const V=ue?E==="eco"?.66:.73:1;for(const _ of[N,U]){const We=Math.max(1,Math.round(_.width*V)),oo=Math.max(1,Math.round(_.height*V));_.viewport.set(0,0,We,oo),_.scissor.copy(_.viewport),_.scissorTest=ue}P.mirrorScale.value.set(U.viewport.z/U.width,U.viewport.w/U.height),qe.value.set(N.viewport.z/N.width,N.viewport.w/N.height)}P.fine.value=ue||E==="eco"?0:1,J&&(je=!!(e.pool||a&&u())&&f.position.y>(a??m).level&&le(f,U),Z.visible=!!e.pool&&je,P.planarActive.value=0,P.pavementMirror.value=null);const Se=(e.detail?e.detail.errorPixels:void 0)??(E==="high"?.45:E==="eco"?1:.72);if(J&&w?.update(f,r.height,Se,ot),je&&P.reflections.value&&J&&(h.copy(f),h.position.y=(a??m).level*2-f.position.y,f.getWorldDirection(at),at.y*=-1,h.lookAt(at.add(h.position)),P.clipWater.value=a?a.level+.002:Z.position.y,F&&(F.update(h,U.height,Se,ot),v.geometry=F.geometry),c.setRenderTarget(U),c.render(p,h),v.geometry=w?.geometry??e.geometry,c.setRenderTarget(null),P.clipWater.value=-100,a&&(P.planarActive.value=1,P.pavementMirror.value=U.texture)),J||wt){const V=P.aa.value>0&&!ue&&E!=="eco";V?D.begin(f,r.width,r.height,ba(l,E==="high"),ge):D.reset(P.aa.value===0),c.setRenderTarget(N),c.render(p,f),J&&(P.inverseVP.value.multiplyMatrices(f.matrixWorld,f.projectionMatrixInverse),T.measure(c,f,N.texture,qe.value,B.value,y),c.setRenderTarget(ke),c.render(He,f)),V&&(c.setRenderTarget(D.target),c.render(Be,f),Ge.uniforms.image.value=D.target.texture,D.finish(f)),H.material=V?Ge:Me,c.setRenderTarget(null)}Oe.visible=P.sunRGB.value.x>.05&&E!=="eco"&&P.air.value>0,c.render(Ae,f),X++;const Pe=Ze.sample(S);if(Pe){const{fps:V,p95:_}=Pe;return E==="auto"&&X>8&&(Ne=V<42?Math.max(.62,ce-.1):V>56&&_<22?Math.min(1,ce+.05):ce),{fps:Math.round(V),p95:_,shaded:[N.viewport.z,N.viewport.w],...c.info.render}}}return{camera:f,u:P,render:to,environment:g,pbr:s,art:Ko(P,()=>{X=0,D.reset()}),setLook(S){j.apply(S),X=0,D.reset()},setDetail(S){ot=S,X=0,D.reset()},get details(){return{primary:w?.stats,reflection:je&&P.reflections.value?F?.stats:void 0}},get hdrFormat(){return B.value?"HDR · 8 位压缩":"HDR · 16 位浮点"},get needsRedraw(){return X===0||ue||D.pending||T.pending||R||g.playing},resetStats(){Ze.reset()},setQuality(S){Ze.reset(),Ne=1,E=S,D.reset(S==="eco"),ce=1,Ie()},dispose(){Zt(),Qt?.(),Ke?.material.dispose(),Xe?.dispose(),L?.dispose(),yt.disconnect(),w?.dispose(),F?.dispose(),r.removeEventListener("webglcontextlost",bt),r.removeEventListener("webglcontextrestored",xt);for(const S of[T,ve.geometry,ve.material,Je.material,$e,M,x,D,U,N,Oe.geometry,Oe.material,ke,He.material,P.slopes.value,H.geometry,Be.material,Ge,Me,v.material,Z.material,Z.geometry,e.geometry,c])S.dispose()}}}class Ga{constructor(e,i,t={}){this.options=t,this.focus.set(...i);const o=this.direction.set(...e).sub(this.focus);if(this.minPitch=K.degToRad(t.elevation?.[0]??4),this.maxPitch=K.degToRad(t.elevation?.[1]??88),[this.minDistance,this.maxDistance]=t.distance??[.5,80],!(this.minDistance>0&&this.maxDistance>=this.minDistance&&this.minPitch<=this.maxPitch&&this.minPitch>-Math.PI/2&&this.maxPitch<Math.PI/2&&o.length()>0))throw Error("Invalid orbit limits or camera");const a=t.bounds;if(a&&i.some((s,n)=>s<a.min[n]||s>a.max[n]))throw Error("Orbit focus outside bounds");if(t.azimuth){const[s,n]=t.azimuth;if(!(s>=-180&&s<=n&&n<=180))throw Error("Invalid orbit azimuth");this.minYaw=K.degToRad(s),this.maxYaw=K.degToRad(n)}this.yaw=this.goalYaw=K.clamp(Math.atan2(o.x,o.z),this.minYaw,this.maxYaw),this.pitch=this.goalPitch=K.clamp(Math.atan2(o.y,Math.hypot(o.x,o.z)),this.minPitch,this.maxPitch),this.distance=this.goalDistance=K.clamp(o.length(),this.minDistance,this.maxDistance),this.initial=[this.yaw,this.pitch,this.distance]}options;focus=new C;direction=new C;yaw;pitch;distance;goalYaw;goalPitch;goalDistance;minYaw=-1/0;maxYaw=1/0;minPitch;maxPitch;minDistance;maxDistance;initial;rotate(e,i){this.options.onChange?.(),this.goalYaw=K.clamp(this.goalYaw-e,this.minYaw,this.maxYaw),this.goalPitch=K.clamp(this.goalPitch+i,this.minPitch,this.maxPitch)}zoom(e){this.options.onChange?.(),!(!Number.isFinite(e)||e<=0)&&(this.goalDistance=K.clamp(this.goalDistance*e,this.minDistance,this.maxDistance))}reset(){this.options.onChange?.(),[this.goalYaw,this.goalPitch,this.goalDistance]=this.initial,this.options.azimuth||(this.goalYaw+=Math.round((this.yaw-this.goalYaw)/(Math.PI*2))*Math.PI*2)}step(e,i,t=!1){if(!t&&this.yaw===this.goalYaw&&this.pitch===this.goalPitch&&this.distance===this.goalDistance)return!1;const o=this.options.damping??.078,a=t||o<=0?1:1-Math.exp(-Math.min(.1,Math.max(0,i))/o),s=(l,m)=>Math.abs(l-m)<8e-5?m:l+(m-l)*a;this.yaw=s(this.yaw,this.goalYaw),this.pitch=s(this.pitch,this.goalPitch),this.distance=s(this.distance,this.goalDistance);const n=this.direction.setFromSphericalCoords(1,Math.PI/2-this.pitch,this.yaw),d=this.options.bounds;let u=this.distance;if(d)for(let l=0;l<3;l++){const m=n.getComponent(l);Math.abs(m)>1e-7&&(u=Math.min(u,((m>0?d.max:d.min)[l]-this.focus.getComponent(l))/m))}return e.position.copy(this.focus).addScaledVector(n,Math.max(1e-4,u)),e.lookAt(this.focus),!0}}function Oa(r,e,i,t,o){const a=new Set;let s=!1,n=0,d;const u=new Map,l=window.matchMedia("(prefers-reduced-motion: reduce)");let m=0,c=0,f=0,h=0,p=!0;const v=new AbortController,g={signal:v.signal},b=()=>{r.rotation.set(c,m,0,"YXZ"),p=!0};function k(w){n=(w+i.length)%i.length;const{eye:F,target:D}=i[s?i[n].walkFrom??n:n];u.clear();const q=i[n].orbit;d=!s&&q?new Ga(F,D,{...q,onChange:q.onChange,damping:l.matches?0:q.damping}):void 0,r.position.set(...F),r.lookAt(...D);const T=new xo().setFromQuaternion(r.quaternion,"YXZ");return m=T.y,c=T.x,b(),d?.step(r,0,!0),{index:n,name:i[n].name}}k(0),e.addEventListener("pointerdown",w=>{u.size>=(d?2:1)||(e.setPointerCapture(w.pointerId),u.set(w.pointerId,{x:w.clientX,y:w.clientY}))},g),e.addEventListener("pointermove",w=>{const F=u.get(w.pointerId);if(!F)return;const D=1.65/Math.max(320,Math.min(e.clientHeight,e.clientWidth)),q=(w.clientX-F.x)*D,T=(w.clientY-F.y)*D;if(d&&u.size===2){for(const y of u.values())if(y!==F){const R=Math.hypot(F.x-y.x,F.y-y.y),j=Math.hypot(w.clientX-y.x,w.clientY-y.y);R>5&&j>5&&d.zoom(R/j)}}else d?d.rotate(q,T):(m+=q,c=K.clamp(c+T,-1.43,1.43),b());F.x=w.clientX,F.y=w.clientY},g);const x=w=>{u.delete(w.pointerId)};e.addEventListener("lostpointercapture",x,g),e.addEventListener("pointerup",x,g),e.addEventListener("pointercancel",x,g),e.addEventListener("wheel",w=>{if(!d||w.ctrlKey)return;w.preventDefault();const F=w.deltaMode===1?16:w.deltaMode===2?e.clientHeight:1;d.zoom(Math.exp(K.clamp(w.deltaY*F*.0012,-.65,.65)))},{...g,passive:!1}),e.addEventListener("dblclick",()=>d?.reset(),g),window.addEventListener("keydown",w=>{s&&!w.altKey&&!w.metaKey&&!w.ctrlKey&&a.add(w.code)},g),window.addEventListener("keyup",w=>a.delete(w.code),g);function M(){a.clear(),f=h=0,u.clear()}window.addEventListener("blur",M,g);function L(w){if(d?.step(r,w)&&(p=!0),s){const D=R=>Number(a.has(R)),q=D("KeyD")-D("KeyA")+f,T=D("KeyS")-D("KeyW")+h,y=Math.min(w,.075)*3/Math.max(1,Math.hypot(q,T));if(q||T){const R=r.position.clone();R.x+=(Math.cos(m)*q+Math.sin(m)*T)*y,t(R)&&(r.position.x=R.x),R.x=r.position.x,R.z+=(Math.cos(m)*T-Math.sin(m)*q)*y,t(R)&&(r.position.z=R.z),p=!0}}const F=p;return p=!1,F}return{show:k,step:L,get index(){return n},get orbit(){return d},get walking(){return s},setWalk(w){M(),s=w,(!w||i[n].walkFrom!==void 0)&&k(n)},stick(w,F){f=w,h=F},dispose(){v.abort()}}}function Na(){let r,e=!1;async function i(){if(!r){r=new AudioContext;const t=r.createBuffer(2,r.sampleRate*5,r.sampleRate);for(let u=0;u<2;u++){const l=t.getChannelData(u);for(let m=0;m<l.length;m++)l[m]=Math.random()*2-1}const o=r.createBufferSource();o.buffer=t,o.loop=!0;const a=r.createBiquadFilter();a.frequency.value=360;const s=r.createOscillator(),n=r.createGain(),d=r.createGain();s.frequency.value=.145,n.gain.value=136,d.gain.value=.17,s.connect(n).connect(a.frequency),s.start(),o.connect(a).connect(d).connect(r.destination),o.start()}return e=!e,e?await r.resume():await r.suspend(),e}return{toggle:i,background(){e&&(document.hidden?r?.suspend():r?.resume())},dispose(){r?.close()}}}function Ia(){const r=document.createElement("canvas");r.width=r.height=768;const e=r.getContext("2d");e.scale(1.5,1.5);const i="#29342e",t="#238589",o="#76ccbe",a="#efac42",s="#fff0c1",n="#d35b28",d="#255170";e.strokeStyle=i,e.lineWidth=2.3;function u(h,p){e.fillStyle=p,e.fill(h),e.stroke(h)}function l(h,p,v,g){const b=new Path2D;b.arc(h,p,v,0,2*Math.PI),u(b,g)}function m(h,p,v,g,b){const k=new Path2D;k.rect(h,p,v,g),u(k,b)}function c(h,p){const v=new Path2D;v.moveTo(h[0],h[1]);for(let g=2;g<h.length;g+=2)v.lineTo(h[g],h[g+1]);v.closePath(),u(v,p)}e.translate(256,256),m(-256,-256,512,512,t);for(let h=0;h<40;h++){e.rotate(Math.PI/20);const p=Math.tan(Math.PI/40);c([0,0,370,-370*p,370,370*p],[s,"#efc880","#f5e7ba","#f9d89e"][h%4])}for(const[h,p]of[[207,t],[201,s],[194,d],[182,o]])l(0,0,h,p);for(let h=0;h<32;h++)e.rotate(Math.PI/16),c([0,0,181,-17.8,181,17.8],[o,s,"#51acaa","#c9e7c4"][h%4]),c([42,-12,h%2?125:168,0,42,12],h%2?a:s),h%2===0&&l(188,0,5,a);l(0,0,87,d),l(0,0,80,a),l(0,0,72,n),l(0,0,64,"#ffba39"),l(0,0,55,"#fff196");for(let h=0;h<5;h++){const p=new Path2D,v=13+h*20;p.moveTo(-256,v+102),p.bezierCurveTo(-123,v+108,-105,v-10,0,v+10),p.bezierCurveTo(90,v+22,161,v+122,256,v+48),p.lineTo(256,256),p.lineTo(-256,256),p.closePath(),u(p,[s,t,o,d,"#509c94"][h])}for(let h=0;h<4;h++){e.rotate(Math.PI*.5),m(-256,215,512,41,d),m(-256,215,512,6,a);for(let p=-4;p<4;p++){const v=54*p+27;c([v-26,235,v,224,v+26,235,v,246],p%2===0?o:s)}m(-256,248,512,7,a)}for(let h=0;h<4;h++)e.rotate(Math.PI*.5),c([224,218,218,224,99,224,224,99],t),c([214,214,137,214,214,137],a),l(191,191,15,n),l(235,235,14,s);const f=new Ot(r);return f.minFilter=Ye,f.anisotropy=2,f}class Wa{details=[];parts=[];add(e,i,t,o=0,a=[0,0,0],s){if(e.rotateX(a[0]),e.rotateY(a[1]),e.rotateZ(a[2]),e.translate(...i),!e.attributes.position.array.every(Number.isFinite))throw Error(JSON.stringify([e.type,i,a]));const n=e.attributes.position.count,d=new Float32Array(n*4),u=new ft(t);for(let l=0;l<n;l++)d.set([u.r,u.g,u.b,o],4*l);e.setAttribute("surface",new Gt(d,4)),this.parts.push(e),this.details.push(s),e.index||e.setIndex(Array.from({length:n},(l,m)=>m))}addPacked(e,i){const t=e.attributes;if(!e.index||!t.position?.count||e.index.count%3||Object.keys(t).length!==4||Object.entries({position:3,normal:3,uv:2,surface:4}).some(([o,a])=>t[o]?.itemSize!==a||t[o]?.count!==t.position.count||!(t[o].array instanceof Float32Array)||!t[o].array.every(Number.isFinite))||!e.index.array.every(o=>o>=0&&o<t.position.count))throw Error("Expected an indexed Atmos mesh with position, normal, uv and surface");this.parts.push(e),this.details.push(i)}box(e,i,t,o=0,a){this.add(new wo(...i),e,t,o,a)}bar(e,i,t,o,a=0,s=8){const n=new C(...i).sub(new C(...e)),d=new mt(t,t,n.length(),s,1,t<.095);d.applyQuaternion(new ko().setFromUnitVectors(new C(0,1,0),n.normalize())),this.add(d,[(e[0]+i[0])/2,(e[1]+i[1])/2,(e[2]+i[2])/2],o,a)}finish(){const e=Mo(this.parts);return va(e,this.parts,this.details),this.details=[],this.parts.forEach(i=>i.dispose()),this.parts=[],e}}const A="#e6d8ba",ie="#d7c8a3",de="#29706e",Q="#143a3c",G="#39534f",W="#b67943",nt="#9a4727",be="#121e21",Tt="#ea5623",{plaster:he,tile:ne,deck:jt,metal:O,glass:Ua,lamp:Va,print:_a,wood:st,skylight:Ya,gilt:Y,grate:$a,ring:Ha}=pt,oe=Math.PI;function Xa(){const r=new Wa,e=r.box.bind(r),i=r.bar.bind(r);e([0,-1.7,0],[18,.1,36],de,ne);for(const t of[-1,1]){e([t*7.3,-.87,0],[3.4,1.74,36],A,jt),e([0,-.87,t*16],[11.2,1.74,4],A,jt),e([t*5.7,.03,0],[.28,.06,28.4],A,ne),e([0,.03,t*14.1],[11.2,.06,.3],A,ne),e([t*6.12,.003,0],[.16,.01,28.5],Q,4),e([t*6.12,.011,0],[.18,.012,28.1],G,$a),e([t*5.885,.006,0],[.062,.01,28.4],W,Y),e([0,.006,t*14.37],[11.86,.01,.062],W,Y);for(const o of[-8.99,8.99])e([o,1,t*9],[.18,2,18],de,ne);e([0,1,t*18],[18,2,.22],de,ne),e([0,5.5,t*18],[18,7,.22],A,he);for(const o of[.14,1.78,2.01,6.6,8.45]){const a=o===1.78?A:o<2.1?Q:ie;e([0,o,t*17.84],[18,.105,.17],a);for(const s of[-8.84,8.84])(o<2.1||o>8)&&e([s,o,t*9],[.16,.105,18],a)}for(const o of[-6.7,-4.7,4.7,6.7]){e([o,1.28,t*17.72],[1.65,2.56,.32],ie),e([o,1.23,t*17.53],[1.36,2.46,.1],be),e([o,1.19,t*17.46],[1.24,2.36,.085],G,st);for(let a=0;a<8;a++)e([o,1.51+a*.078,t*17.4],[.96,.044,.07],Q);e([o+.45,1.04,t*17.37],[.16,.04,.14],W,O)}e([0,3.6,t*17.845],[8.6,1.6,.01],Q,_a),i([0,5.53,t*17.86],[0,5.53,t*17.62],.81,G,O,48),i([0,5.53,t*17.62],[0,5.53,t*17.6],.742,A,0,48);for(let o=0;o<12;o++){const a=o*oe/6;i([.56*Math.sin(a),5.53+.56*Math.cos(a),t*17.56],[.67*Math.sin(a),5.53+.67*Math.cos(a),t*17.56],.029,be)}i([0,5.53,t*17.54],[-.42,5.86,t*17.54],.031,be),i([0,5.53,t*17.54],[.27,5.77,t*17.54],.05,be);for(let o=-8;o<=8;o+=2)e([o,7.5,t*17.83],[1.51,1.27,.12],Q,8)}e([0,9.17,0],[18,.34,36],ie,he);for(const t of[-1,1]){for(let o=4.8;o<=8;o+=1.2)e([t*o,8.9,0],[.12,.24,36],G);e([t*4,8.65,0],[.38,.55,36],Q),e([t*4,8.35,0],[.49,.08,36],W,Y),e([t*4,8.45,0],[.56,.044,36],W,Y)}e([9,5.5,0],[.22,7,36],A,he);for(let t=-15;t<=15;t+=6){e([0,8.81,t],[7.76,.1,5.86],A,Ya);for(const o of[-1,1])e([0,8.705,t+o*2.85],[7.8,.085,.08],W,Y),e([o*3.71,8.705,t],[.07,.085,5.7],W,Y);e([-9,5.5,t],[.09,7,6],A,Ua);for(const o of[-1,1]){let a=o*8.77;e([a,2.1,t],[.47,.21,5.28],ie);for(const n of[-2.635,2.635])e([a,5.5,t+n],[.52,7,.75],A,he);e([a,8.65,t],[.59,.71,5.2],A,he);const s=new So;s.moveTo(-2.25,5.9),s.absarc(0,5.9,2.25,oe,0,!0),s.lineTo(2.25,8.4),s.lineTo(-2.25,8.4),s.closePath(),r.add(new Po(s,{depth:.4,bevelEnabled:!1}),[a-.2,0,t],A,he,[0,oe/2,0]),r.add(new De(2.25,.117,6,32,oe),[a-o*.24,5.9,t],ie,0,[0,oe/2,0]);for(const n of[-2.25,2.25])e([a-o*.24,4,t+n],[.18,3.83,.18],ie);r.add(new De(2.24,.044,5,32,oe),[a-o*.353,5.9,t],W,Y,[0,oe/2,0]);for(const n of[-2.24,2.24])e([a-o*.353,4,t+n],[.07,3.82,.075],W,Y);if(e([a-o*.14,2.005,t],[.34,.046,5.39],W,Y),o===-1){for(let n=-3;n<=3;n++){let d=n*.5625,u=3.8+Math.sqrt(2.25**2-d*d);e([-8.81,2.1+u/2,t+d],[.105,u,n%2?.032:.065],G,O)}for(let n=2.85;n<8.1;n+=.76)e([-8.81,n,t],[.095,Math.abs(n-5.9)<.1?.1:.04,2*Math.sqrt(2.25**2-Math.max(0,n-5.9)**2)],G,O)}else{e([8.86,4,t],[.04,3.7,4.4],de,ne);for(let n=-2;n<=2;n++)e([8.81,4,t+n*.84],[.06,3.7,.076],Q);for(let n=-4;n<=4;n++){const d=2.04-Math.abs(n)*.078,u=n*.324;i([8.69,5.9,t],[8.69,5.9+d*Math.cos(u),t+d*Math.sin(u)],.034,W,Y,5)}i([8.78,5.9,t],[8.62,5.9,t],.46,W,Y,20),i([8.62,5.9,t],[8.6,5.9,t],.37,Q,O,20),e([8.72,5.81,t],[.15,.13,4.52],W,Y);for(let n=0;n<4;n++)e([8.8,2.55+n*.99,t],[.12,.036,4.37],W,Y)}for(let n=0;n<3;n++)e([o*(8.04+n*.155),.48,t],[.141,.065,3.66],nt,st),e([o*8.39,.72+.16*n,t],[.065,.135,3.66],nt,st);for(let n of[-1.54,1.54]){for(let d of[8.04,8.34])e([o*d,.24,t+n],[.062,.48,.07],Q);e([o*8.18,.425,t+n],[.56,.06,.07],Q)}}for(const o of[-5.9,0,5.9])i([o,8.89,t],[o,6.8,t],.018,be),r.add(new mt(.09,.38,.29,14),[o,6.7,t],G,O),i([o,6.55,t],[o,6.51,t],.34,A,Va,14)}for(let t=-17.78;t<=18;t+=5.92){for(const o of[-1,1]){e([o*8.29,4.5,t],[.48,9,.53],ie,he),e([o*8.29,1,t],[.61,2,.64],de,ne);for(let a of[.17,1.95,6.54,6.78,8.51])e([o*8.29,a,t],[.75,.15,.72],a===1.95?Q:A);i([o*8,5.5,t],[o*5.71,7.47,t],.083,G,O),i([o*7.97,6.25,t],[o*6.43,7.5,t],.044,G,O)}for(let o of[7.51,8.55])e([0,o,t],[16.5,.155,.18],G,O);for(let o=0;o<20;o++){const a=-8+o*.8;i([a,7.51+o%2,t],[a+.8,8.51-o%2,t],.043,G,O),o%2===0&&e([a,8.04,t],[.067,1,.07],G)}}for(let t of[-7.6,7.6,7.8])i([t,7.21,-18],[t,7.21,18],.074,nt,O);for(const[t,o]of[[-7.9,-5.94],[7.9,5.91],[7.9,-11.84],[-7.9,11.83],[7.9,0]]){r.add(new De(.44,.097,8,32),[t,1.47,o],Tt,Ha,[0,oe/2,0]);const a=[];for(let s=0;s<32;s++){const n=2*oe*s/32,d=Math.sin(2*n)**2,u=.531+.078*d;a.push(new C(-Math.sign(t)*.019,u*Math.sin(n)-d*.037,u*Math.cos(n)))}r.add(new ut(new zt(a,!0),32,.012,4,!0),[t,1.47,o],A),e([t+Math.sign(t)*.062,1.85,o],[.15,.26,.11],G,O),e([t,1.8,o],[.25,.035,.11],G,O)}for(const[t,o]of[[-1,10.4],[1,6.5],[-1,-7],[1,-12]]){for(const a of[-.34,.34]){const s=[[5.29,-1,o+a],[5.29,.43,o+a],[5.4,.69,o+a],[5.71,.74,o+a],[5.91,.59,o+a],[5.94,0,o+a]];r.add(new ut(new zt(s.map(([n,d,u])=>new C(t*n,d,u))),21,.037,8,!1),[0,0,0],"#b7cecb",O),i([t*5.94,0,o+a],[t*5.94,.08,o+a],.1,G,O)}for(const a of[.03,-.29,-.61])e([t*5.29,a,o],[.13,.046,.7],G,O)}for(let t=-4.2;t<5;t+=2.8)e([t,.28,-14.64],[.38,.56,.53],A,ne),e([t,.615,-14.5],[.83,.12,.98],ie),e([t,.692,-14.5],[.78,.04,.92],de),i([t-.29,.48,-14.05],[t+.29,.48,-14.05],.03,G,O);for(const t of[-9.5,8.6]){let o=function(a){return[a,3.32+a*a*.017,t]};for(let a=-14;a<=14;a++){const s=a*.55;i(o(s-.275),o(s+.275),.011,be);const[n,d,u]=o(s),l=new Ee;l.setAttribute("position",new ct([n-.225,d-.008*s,u,n,d-.53,u+.075*Math.sin(a),n+.225,d+.008*s,u],3)),l.setAttribute("uv",new ct([0,1,.5,0,1,1],2)),l.computeVertexNormals(),l.setIndex([0,1,2,2,1,0]),r.add(l,[0,0,0],[Tt,A,de,A][(a+16)%4])}}return r.finish()}const Ka=[[1,.49,.55],[0,1,.96]],Ja=[[-1,.49,.55],[-.5,.625,.6]];function Qa(){const r=document.createElement("canvas");r.width=1536,r.height=288;const e=r.getContext("2d");e.fillStyle="#fff",e.font="bold 128px Georgia,serif",e.textAlign="center",e.fillText("B A I N S   D U   M I D I",768,182);for(const i of[39,226])e.fillRect(135,i,1266,5);return{geometry:Xa(),environment:{},skyBackground:!1,materials:{sign:new Ot(r),age:"./materials/age.webp",relief:"./materials/relief.webp"},lighting:{room:[18,9,36],visibility:"./midi.visibility",glass:Ia(),windows:[6,4.6,2.1,6.08],irradiance:Da("./midi",[19,10,37],[18.43,9.445,36.445],Ja,Ka),sun:[-1,.49,.55]},pool:{depth:1.46,width:11.2,length:28,level:-.19}}}const Ue=[{name:"池畔",eye:[-3.72,1.58,15.94],target:[1.2,1.92,-5]},{name:"拱窗",eye:[6.83,1.64,9.8],target:[-6.8,3.4,.1]},{name:"浅水端",eye:[1.35,1.42,-15.8],target:[-1,1.96,3]},{name:"长廊",eye:[-6.88,1.62,-11.2],target:[-4.2,1.85,1]},{name:"鸟瞰",eye:[5.08,7.22,7.15],target:[-1.65,0,-2.5],walkFrom:0,orbit:{distance:[2.6,15],elevation:[9,87],bounds:{min:[-7.35,-.1,-16.6],max:[7.35,7.25,16.6]}}},{name:"水线",eye:[-1.06,1.12,14.53],target:[-.58,-.46,11.7]},{name:"窗下",eye:[-6.53,1.24,13.77],target:[-8.78,1.5,10.88]}];function Za(r){const e=Math.abs(r.x),i=Math.abs(r.z);return!(e>7.49||i>17.04||e<6.36&&i<14.46||r.z<-14&&r.z>-15.55&&e<5.05)}const z=r=>document.querySelector(r),fe=z("canvas"),ae=r=>z("#"+r);async function er(){const r=Qa(),e=new URLSearchParams(location.search),i=e.get("sky");if(Object.hasOwn(Re,i)&&(r.environment=Re[i]),e.has("hour")){const y=Number(e.get("hour"));Number.isFinite(y)&&y>=0&&y<=24&&(r.environment={...r.environment,hour:y})}const t=await Ba(fe,r),o=Oa(t.camera,fe,Ue,Za),a=Na(),s=z("aside"),n=z("#joystick"),d=z("#hint");let u=!0,l=!0,m=!0;const c=z("#hdr");c.textContent=t.hdrFormat;const f=ae("motion");f.checked=!matchMedia("(prefers-reduced-motion: reduce)").matches;function h(y){if(o.walking)return;u=!0;const{index:R,name:j}=o.show(o.index+y);z("#counter").textContent=String(R+1).padStart(2,"0"),z("#caption").textContent=j,d.textContent=o.orbit?"拖动环绕 · 滚轮或双指缩放":"拖动环顾",fe.setAttribute("aria-label",j+"，"+d.textContent),document.body.classList.toggle("orbit",!!o.orbit),z(".track span").style.width=(R+1)/Ue.length*100+"%"}z("#count").textContent=String(Ue.length).padStart(2,"0");const p=Number(new URLSearchParams(location.search).get("view"));h(Number.isInteger(p)&&p>=1&&p<=Ue.length?p-1:0),z("#prev").onclick=()=>h(-1),z("#next").onclick=()=>h(1);let v=-1;function g(){const y=t.details.primary;!y||y.triangles===v||(v=y.triangles,z("#detail").textContent="LOD · "+y.triangles.toLocaleString()+" / "+y.total.toLocaleString()+" 三角形")}ae("lod").oninput=()=>{t.setDetail(ae("lod").checked),u=!0};function b(y){s.hidden=!y,y&&g(),z("#tune").setAttribute("aria-expanded",String(y))}qo(z("#environment"),t.environment),e.get("environment")==="1"&&(z("#daylight").open=!0,b(!0));const k=Zo(z("#controls"),t.art);t.art.subscribe(()=>{ae("ev").value=String(t.u.ev.value);for(const y of["air","bloom","weather"])ae(y).checked=t.u[y].value>0;u=!0});const x=z("#studio");new URLSearchParams(location.search).get("studio")==="1"&&(x.open=!0,b(!0)),z("#tune").onclick=()=>b(s.hidden),z("#close").onclick=()=>b(!1),fe.addEventListener("pointerdown",()=>b(!1));for(const y of["ev","air","gi","reflections","refraction","bloom","weather","occlusion","aa"]){const R=ae(y);R.oninput=()=>{t.u[y].value=y==="ev"?Number(R.value):R.checked?y==="bloom"?.085:y==="air"?.45:1:0,k.sync(),u=!0}}ae("quality").onchange=()=>{const y=ae("quality").value;ae("aa").disabled=y==="eco",z("#aa-label").textContent=y==="eco"?"抗锯齿（节能档关闭）":"时间抗锯齿 TAA",t.setQuality(y),c.textContent=t.hdrFormat,u=!0},z("#audio").onclick=async()=>{z("#audio").setAttribute("aria-pressed",String(await a.toggle()))},z("#screen").hidden=!document.fullscreenEnabled,z("#screen").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()};const M=matchMedia("(any-pointer: coarse)").matches;let L;function w(){L=void 0,o.stick(0,0),z("#joystick div").style.transform=""}function F(){o.setWalk(!o.walking),u=!0;const y=o.walking;w(),document.body.classList.toggle("walking",y),n.hidden=!y,z("#walk span").textContent=y?"返回取景":"自由漫游",document.body.classList.toggle("orbit",!!o.orbit),d.textContent=y?M?"左侧移动 · 右侧环顾":"W A S D 移动 · 拖动环顾":o.orbit?"拖动环绕 · 滚轮或双指缩放":"拖动环顾"}z("#walk").onclick=F,window.addEventListener("keydown",y=>{y.key==="Escape"&&(s.hidden?o.walking&&F():b(!1)),s.hidden&&y.key==="ArrowLeft"&&h(-1),s.hidden&&y.key==="ArrowRight"&&h(1)}),n.onpointerdown=y=>{L===void 0&&(L=y.pointerId,n.setPointerCapture(L),D(y))};function D(y){if(L!==y.pointerId)return;const R=n.getBoundingClientRect();let j=y.clientX-R.left-R.width/2,B=y.clientY-R.top-R.height/2;const le=Math.max(1,Math.hypot(j,B)/34);j/=le,B/=le,o.stick(j/34,B/34),z("#joystick div").style.transform="translate("+j+"px,"+B+"px)"}n.onpointermove=D,n.onlostpointercapture=y=>{y.pointerId===L&&w()},window.addEventListener("blur",w);let q=performance.now();document.addEventListener("visibilitychange",()=>{l=!document.hidden,a.background(),t.resetStats(),q=performance.now(),u=!0}),window.addEventListener("resize",()=>u=!0),fe.addEventListener("webglcontextrestored",()=>u=!0);function T(y){const R=(y-q)/1e3;if(q=y,l){const j=o.step(R);if(f.checked||u||j||t.needsRedraw){const B=t.render(f.checked?R:0,u||j,j&&!u,R);s.hidden||g(),f.checked?B&&(z("#stats").textContent=B.fps+" FPS · P95 "+B.p95.toFixed(1)+` ms
建筑 `+B.shaded.join("×")+" · "+B.calls+" 次绘制"):z("#stats").textContent="静态按需渲染";const le=t.needsRedraw?"sampling":"ready";fe.dataset.state!==le&&(fe.dataset.state=le),u=!1,m&&(m=!1,z("#loading").hidden=!0)}}requestAnimationFrame(T)}f.onchange=()=>{u=!0,t.resetStats(),f.checked&&(z("#stats").textContent="正在采样…")},requestAnimationFrame(T)}er().catch(r=>{console.error(r),z("#loading span").textContent="无法启动三维场景，请确认浏览器已启用 WebGL 2，刷新后重试。"});
