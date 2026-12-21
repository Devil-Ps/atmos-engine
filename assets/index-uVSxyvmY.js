import{D as mt,L as be,a as Te,R as $e,b as pt,c as Ft,O as Et,W as ue,d as vt,e as jt,S as H,f as At,M as ee,g as ie,T as qt,h as Bt,N as Gt,V as J,i as R,j as xe,k as at,P as _e,l as It,B as Re,F as He,m as Wt,n as Ot,C as Xe,o as ye,p as Ye,q as it,r as gt,A as Ut,s as Vt,t as Nt,u as _t,v as nt,w as yt,x as Ht,H as Yt,U as $t,y as ae,E as Xt,z as xt,G as Kt,Q as Jt,I as Qt,J as Zt,K as eo,X as rt}from"./three-BX_-3w45.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))t(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&t(s)}).observe(document,{childList:!0,subtree:!0});function n(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function t(o){if(o.ep)return;o.ep=!0;const a=n(o);fetch(o.href,a)}})();const to={hour:6.42,turbidity:3.2,cloud:.18},oo={hour:12,turbidity:2.1,cloud:.04},ao={hour:15.75,turbidity:2.45,cloud:.08},io={hour:14,turbidity:5.2,cloud:.91},no={hour:17.43,turbidity:3.9,cloud:.13},ro={hour:18.4,turbidity:2.7,cloud:.24},so={hour:22,turbidity:2.1,cloud:.05},we={dawn:to,coast:oo,afternoon:ao,marine:io,sunset:no,twilight:ro,night:so},wt={version:1,...we.afternoon,latitude:43.8,day:81,north:0,autoExposure:!0,minEV:-1.65,maxEV:1.35,brighten:.55,darken:.21},st={hour:[0,24],latitude:[-90,90],day:[1,365],north:[-180,180],turbidity:[1,10],cloud:[0,1],minEV:[-4,4],maxEV:[-4,4],brighten:[.04,5],darken:[.04,5]};function Ce(i){const e=i;if(e?.version!==1||typeof e.autoExposure!="boolean"||e.minEV>e.maxEV||!Number.isInteger(e.day))throw Error("环境参数格式错误");const n={version:1,autoExposure:e.autoExposure};for(const t of Object.keys(st)){const[o,a]=st[t];if(!Number.isFinite(e[t])||e[t]<o||e[t]>a)throw Error("环境参数超出范围 "+t);n[t]=e[t]}return n}const ge=Math.PI/180,lo=i=>Math.max(0,Math.min(1,i));function lt(i){const e=lo(i);return e*e*(3-2*e)}function bt(i={}){const e=Ce({...wt,...i}),n=e.latitude*ge,t=(e.hour-12)*15*ge,o=e.north*ge,a=23.44*ge*Math.sin((e.day-81)*2*Math.PI/365),s=-Math.cos(a)*Math.sin(t),r=Math.sin(n)*Math.sin(a)+Math.cos(n)*Math.cos(a)*Math.cos(t),c=Math.sin(n)*Math.cos(a)*Math.cos(t)-Math.cos(n)*Math.sin(a),u=[s*Math.cos(o)+c*Math.sin(o),r,c*Math.cos(o)-s*Math.sin(o)],l=Math.asin(Math.max(-1,Math.min(1,r)))/ge,f=1/(Math.max(0,r)+.50572*(Math.max(0,l)+6.07995)**-1.6364),h=.028*(e.turbidity-1),v=[.047,.109,.264].map((w,S)=>Math.exp(-(w+h*(1+S*.21))*f)),d=lt((l+8)/18),m=Math.exp(-(((l-1)/6)**2)),p=lt((l+.5)/3.5)*(1-.98*e.cloud*e.cloud)*1.23,x=(.024+.976*d*(.85+.36*Math.max(0,r)))*(1-.22*e.cloud),g=[x*(.97+.16*e.cloud)+.34*m,x+.055*m,x*1.06+.023*(1-d)+.018*m],b=.6+1.65*(1-d);return{sun:u,elevation:l,solar:v.map(w=>w*p),sky:g,lamps:b,dusk:m,daylight:d,cloud:e.cloud,turbidity:e.turbidity}}function co(i={}){const e=Ce({...wt,...i});let n=e,t=0,o=0;const a=new Set;function s(){for(const c of a)c()}function r(c){n=Ce({...n,...c}),s()}return{read:()=>({...n}),set:r,reset(){t=o=0,r(e)},sample:()=>bt(n),play(c=.5){if(!Number.isFinite(c)||c<=0||c>24)throw Error("无效的播放速度");t=c,o=0,s()},pause(){t=o=0,s()},get playing(){return t>0},advance(c,u=10){if(!t||!Number.isFinite(c)||c<=0||(o+=c,o<1/u))return!1;const l=(n.hour+o*t)%24;return o=0,r({hour:l}),!0},subscribe(c){return a.add(c),()=>a.delete(c)}}}const uo={dawn:"破晓",coast:"海岸正午",afternoon:"晴朗午后",marine:"海雾",sunset:"日落",twilight:"暮光",night:"夜晚"},Mt={hour:["当地太阳时",0,24,1/60],cloud:["云量",0,1,.01],turbidity:["浑浊度",1,10,.1],latitude:["纬度",-90,90,.1],day:["年内日序",1,365,1],north:["朝向",-180,180,1],brighten:["暗处适应 · 秒",.04,5,.01],darken:["亮处适应 · 秒",.04,5,.01]},Ue=Object.keys(Mt);function ho(i,e){const n=i.shadowRoot??i.attachShadow({mode:"open"});n.innerHTML=`<style>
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
 <header><select aria-label="环境预设" id="climate"><option value="">自定义</option>${Object.entries(uo).map(([l,f])=>'<option value="'+l+'">'+f+"</option>").join("")}</select>
 <small id="angle"></small><button id="play">播放</button></header>
 <svg viewBox="0 0 288 68" role="img" aria-label="太阳高度与昼夜">
 <rect width="288" height="68" rx="8" fill="#14242b"/>
 <path d="M0 38H288" stroke="#fffb" stroke-dasharray="2 4"/>
 <path id="arc" fill="none" stroke="#f0c588" stroke-width="1.5"/>
 <circle id="sun" r="4.5" fill="#ffda96"/>
 <g fill="#fff9" font-family="monospace" font-size="9"><text x="8" y="62">00</text><text x="66" y="62">06</text><text x="138" y="62">12</text><text x="210" y="62">18</text><text x="269" y="62">24</text></g></svg>
 ${Ue.map((l,f)=>{const[h,v,d,m]=Mt[l];return(f===3?'<label>自动曝光<input id="auto" type="checkbox"></label><details><summary>位置与适应速度</summary>':"")+`<label><span>${h}</span><input type="range" id="${l}" min="${v}" max="${d}" step="${m}"><output></output></label>`}).join("")}</details>
 <footer><button id="original">复位</button><button id="open">导入</button><button id="save">导出</button></footer>
 <input type="file" hidden accept=".json,application/json" id="profile"><small role="status"></small>`;const t=l=>n.querySelector("#"+l),o=n.querySelector("small[role]"),a=Object.entries(we);let s="";const r=l=>38-(l>0?32:14)*Math.sin(l*Math.PI/180);function c(){const l=e.read(),f=e.sample().elevation;t("angle").textContent="太阳 "+f.toFixed(1)+"°",t("climate").value=a.find(([,v])=>v.hour===l.hour&&v.cloud===l.cloud&&v.turbidity===l.turbidity)?.[0]??"",t("play").textContent=e.playing?"暂停":"播放",t("auto").checked=l.autoExposure;for(const v of Ue){const d=t(v);d.value=String(l[v]);const m=Math.round(l.hour*60);d.nextElementSibling.textContent=v==="hour"?[Math.floor(m/60),m%60].map(p=>String(p).padStart(2,"0")).join(":"):String(l[v])}const h=l.latitude+"-"+l.day;s!==h&&(t("arc").setAttribute("d",Array.from({length:97},(v,d)=>(d?"L":"M")+(6+d*2.875)+" "+r(bt({...l,hour:d/4}).elevation).toFixed(2)).join(" ")),s=h),t("sun").setAttribute("cx",String(6+l.hour*11.5)),t("sun").setAttribute("cy",String(r(f))),t("sun").setAttribute("fill",f<0?"#96caff":"#ffda96")}t("play").onclick=()=>e.playing?e.pause():e.play(.5),t("climate").onchange=()=>{const l=t("climate").value;l&&(e.pause(),e.set(we[l]))},t("auto").oninput=()=>e.set({autoExposure:t("auto").checked});for(const l of Ue)t(l).oninput=()=>{const f=Number(t(l).value);l==="hour"&&e.playing&&e.pause(),e.set({[l]:l==="hour"?Math.min(24,f):f})};t("original").onclick=()=>{e.reset(),o.textContent=""},t("open").onclick=()=>t("profile").click(),t("profile").onchange=async()=>{const l=t("profile").files?.[0];if(l){try{if(l.size>65536)throw Error();const f=Ce(JSON.parse(await l.text()));e.pause(),e.set(f),o.textContent="已导入环境"}catch{o.textContent="环境参数无效，保留当前设置"}t("profile").value=""}},t("save").onclick=()=>{const l=document.createElement("a");l.href=URL.createObjectURL(new Blob([JSON.stringify(e.read(),null,2)],{type:"application/json"})),l.download="atmos-environment.json",l.click(),setTimeout(()=>URL.revokeObjectURL(l.href),1e3)};const u=e.subscribe(c);return c(),{dispose(){u(),n.replaceChildren()}}}async function fo(i,e){const n=new Uint8Array(await(await fetch(i)).arrayBuffer());if(n.length!==e[0]*e[1]*e[2]*4)throw Error("光照数据尺寸不符");const t=new pt(n,...e);return t.magFilter=t.minFilter=be,t.needsUpdate=!0,t}function mo(){let i=84211;const e=new Uint8Array(256*256*4);for(let t=0;t<e.length;t++)i=Math.imul(i,1664525)+1013904223>>>0,e[t]=i>>>24;const n=new mt(e,256,256);return n.wrapS=n.wrapT=$e,n.magFilter=be,n.minFilter=Te,n.generateMipmaps=!0,n.needsUpdate=!0,n}function po(i,e,n,t,o){const a=Math.ceil(.53*o.length()),s=new Et(-a,a,a,-a,.1,3*a),r=new ue(t,t,{depthTexture:new vt(t,t)});r.depthTexture.compareFunction=jt,r.depthTexture.minFilter=r.depthTexture.magFilter=be;const c=new H({side:At,vertexShader:`attribute vec4 surface;varying float kind;
 void main(){kind=surface.w;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:"varying float kind;void main(){if(abs(kind-5.)<.1 || abs(kind-7.)<.1)discard;gl_FragColor=vec4(1.);}"}),u=new ee(e.geometry,c),l=new ie;function f(){s.position.copy(n).normalize().multiplyScalar(1.5*a),s.position.y+=o.y*.5,s.lookAt(0,o.y*.5,0),s.updateMatrixWorld(),l.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);const h=i.getRenderTarget();i.setRenderTarget(r),i.render(u,s),i.setRenderTarget(h)}return f(),{target:r,matrix:l,update:f,dispose(){c.dispose(),r.dispose()}}}function vo(){const n=new Uint8Array(262144),t=new Float32Array(65536);let o=793;const a=()=>(o=Math.imul(o,16807)>>>0,o/4294967296);for(const u of[32,16,8,4]){const l=256/u,f=Float32Array.from({length:l*l},a),h=(d,m)=>f[d%l+m%l*l],v=d=>d*d*(3-2*d);for(let d=0;d<256;d++)for(let m=0;m<256;m++){const p=Math.floor(m/u),x=Math.floor(d/u),g=v(m/u-p),b=v(d/u-x);t[m+d*256]+=((h(p,x)*(1-g)+h(p+1,x)*g)*(1-b)+(h(p,x+1)*(1-g)+h(p+1,x+1)*g)*b)*Math.pow(u/32,.91)}}const s=(u,l)=>t[(u&255)+(l&255)*256],r=u=>Math.max(0,Math.min(255,128+1280*u));for(let u=0;u<256;u++)for(let l=0;l<256;l++){const f=4*(l+u*256);n[f]=r(s(l+1,u)-s(l-1,u)),n[f+1]=r(s(l,u+1)-s(l,u-1)),n[f+2]=255*Math.pow(Math.max(0,1-Math.abs(s(l,u)-1)*4),4),n[f+3]=255}const c=new mt(n,256,256);return c.magFilter=be,c.minFilter=Te,c.generateMipmaps=!0,c.wrapS=c.wrapT=$e,c.needsUpdate=!0,c}async function ct(i){const e=await new qt().loadAsync(i);return e.wrapS=e.wrapT=$e,e.minFilter=Bt,e.colorSpace=Gt,e}async function go(i){let e=new Uint8Array([255]),n=[1,1,1];if(typeof DecompressionStream<"u"){const o=await fetch(i);if(!o.ok||!o.body)throw new Error("无法读取遮蔽场");const a=o.body.pipeThrough(new DecompressionStream("gzip")),s=await new Response(a).arrayBuffer();if(s.byteLength!==8192*256)throw new Error("遮蔽场尺寸错误");e=new Uint8Array(s),n=[128,64,256]}const t=new pt(e,...n);return t.format=Ft,t.minFilter=t.magFilter=be,t.needsUpdate=!0,t}const Ke={plain:0,plaster:1,tile:2,deck:3,metal:4,glass:5,lamp:6,print:7,wood:8,skylight:9,gilt:10,grate:11,ring:12};async function yo(i){const[e,n]=await Promise.all([ct(i.age),ct(i.relief)]),t=mo();return{uniforms:{ageMap:{value:e},reliefMap:{value:n},signMap:{value:i.sign??null},grain:{value:t},finishStyles:{value:Array.from({length:13},()=>new xe(1,1,1,0))},finishControls:{value:new R(i.wetness??1,i.reliefStrength??1,i.roughnessBias??0)},textureMeters:{value:new J(...i.textureMeters??[2.48,2.17])},weather:{value:i.weathering??1},tileScale:{value:new J(...i.tileMeters??[.16,1/2.72])}},filter(o){const a=Math.max(1,Math.floor(o));for(const s of[e,n,i.sign])s&&s.anisotropy!==a&&(s.anisotropy=a,s.needsUpdate=!0)},dispose(){e.dispose(),n.dispose(),t.dispose(),i.sign?.dispose()}}}const xo=`
uniform sampler2D signMap,reliefMap,ageMap;
uniform vec2 tileScale,textureMeters;
uniform vec3 finishControls;
uniform vec4 finishStyles[13];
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
 vec2 wallUV=uv/textureMeters.x;
 // Derivatives of the world position stay continuous at projection-axis seams.
 vec2 footprint=vec2(length(dFdx(P)),length(dFdy(P)));
 float span=max(footprint.x,footprint.y);
 float micro=1.-smoothstep(.013,.135,span);
 vec3 stone=texture2D(reliefMap,wallUV).rgb;
 vec2 ageUV=k==8?(ax.y>.7?P.zx:P.zy)/2.06:uv/textureMeters.y;
 vec3 damage=texture2D(ageMap,ageUV).rgb;
 vec4 fleck=texture2D(grain,uv*.39);
 float f=.58*noise(uv*1.14)+.42*stone.b;
 float grit=fleck.r;
 float grime=noise(uv*vec2(5.1,.49));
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
 float variance=min(.12,.11*(dot(dFdx(n),dFdx(n))+dot(dFdy(n),dFdy(n))));
 vec4 style=finishStyles[clamp(k,0,12)];
 albedo*=style.rgb;
 rough=clamp(sqrt(rough*rough+variance+(1.-micro)*.018)+finishControls.z+style.w,.13,.985);
 return Finish(albedo,n,rough,wet,wear,grit,f);
}
`,wo={sunPower:5.85,warmth:0,ambient:1,bounceStrength:.38,fogDensity:.004,air:.45,ev:1.02,bloom:.085,saturation:1,contrast:1},bo={sunPower:6.4,warmth:.78,ambient:.82,bounceStrength:.34,fogDensity:.006,air:.58,ev:1.08,bloom:.14,saturation:1.11,contrast:1.06},Mo={sunPower:1.5,warmth:-.23,ambient:1.43,bounceStrength:.52,fogDensity:.009,air:.15,ev:1.09,bloom:.04,saturation:.82,contrast:.94},ko={sunPower:.86,warmth:-.8,ambient:.86,bounceStrength:.29,fogDensity:.007,air:.23,ev:.79,bloom:.16,saturation:1.12,contrast:1.04},So={daylight:wo,golden:bo,overcast:Mo,blueHour:ko},Le={sunPower:["日光强度",0,12,.05],warmth:["冷暖",-1,1,.01],ambient:["环境光",0,2.5,.01],bounceStrength:["间接光",0,1,.01],fogDensity:["空气透视",0,.04,5e-4],air:["光束",0,1,.01],ev:["曝光",.45,1.9,.01],bloom:["泛光",0,.35,.005],saturation:["饱和度",0,2,.01],contrast:["对比度",.65,1.5,.01],weather:["整体磨损",0,1,.01],wetness:["瓷砖湿度",0,2,.01],relief:["表面凹凸",0,2,.01],roughness:["整体粗糙度偏移",-.35,.35,.01]},Po=Object.keys(Le),kt=Object.keys(Ke);function St(i){if(!i||typeof i!="object")throw Error("需要 JSON 对象");const e=i;if(e.version!==1||!e.materials||typeof e.materials!="object"||Array.isArray(e.materials))throw Error("不支持的参数格式");const n={version:1,materials:{}};for(const t of Po){const[,o,a]=Le[t],s=e[t];if(!Number.isFinite(s)||s<o||s>a)throw Error("参数超出范围 · "+t);n[t]=s}for(const t of Object.keys(e.materials)){const o=e.materials[t];if(!kt.includes(t)||!o||typeof o.tint!="string"||!/^#[0-9a-f]{6}$/i.test(o.tint)||!Number.isFinite(o.roughness)||Math.abs(o.roughness)>.5)throw Error("材质参数无效 · "+t);n.materials[t]={tint:o.tint,roughness:o.roughness}}return n}function zo(i,e){const n=new Set;let t={};const o=()=>({version:1,materials:structuredClone(t),sunPower:i.sunPower.value,warmth:i.warmth.value,ambient:i.ambient.value,fogDensity:i.fogDensity.value,air:i.air.value,bounceStrength:i.bounceStrength.value,ev:i.ev.value,bloom:i.bloom.value,saturation:i.grade.value.y,contrast:i.grade.value.x,weather:i.weather.value,wetness:i.finishControls.value.x,relief:i.finishControls.value.y,roughness:i.finishControls.value.z}),a=o();function s(r){const c=St({...o(),...r});for(const u of["ev","sunPower","warmth","ambient","air","fogDensity","bounceStrength","bloom","weather"])i[u].value=c[u];i.grade.value.set(c.contrast,c.saturation),i.finishControls.value.set(c.wetness,c.relief,c.roughness),t=c.materials;for(const u of kt){const l=t[u],f=i.finishStyles.value[Ke[u]];if(!l){f.set(1,1,1,0);continue}const h=parseInt(l.tint.slice(1),16),v=d=>(d=(d&255)/255,d<=.04045?d/12.92:Math.pow((d+.055)/1.055,2.4));f.set(v(h>>16),v(h>>8),v(h),l.roughness)}e();for(const u of n)u()}return{read:o,set:s,reset:()=>s(a),subscribe(r){return n.add(r),()=>n.delete(r)}}}const Do={daylight:"日光",golden:"金色时刻",overcast:"阴天",blueHour:"蓝调时刻"},Co={plaster:"灰泥",tile:"墙砖",deck:"地砖",wood:"木材",metal:"金属",gilt:"黄铜",plain:"基础材质",grate:"格栅",ring:"织物"};function Lo(i,e){const n=i.shadowRoot??i.attachShadow({mode:"open"});n.innerHTML=`<style>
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
 <label>光色预设<select id="presets"><option value="">自定义</option>${Object.entries(Do).map(([h,v])=>'<option value="'+h+'">'+v+"</option>").join("")}</select></label>
 <nav role="tablist"><button role="tab">灯光</button><button role="tab">后期</button><button role="tab">材质</button></nav>
 <section></section><section></section><section><label>材质<select id="surface">${Object.entries(Co).map(([h,v])=>'<option value="'+h+'">'+v+"</option>").join("")}</select></label>
 <label>染色<input id="tint" type="color" value="#ffffff"></label>
 <label><b>粗糙度偏移</b><input id="offset" type="range" min="-.5" max=".5" step=".01"><output></output></label></section>
 <div class="tools"><button id="reset">复位</button><button id="import">导入</button><button id="export">导出</button></div>
 <input hidden type="file" id="file" accept=".json,application/json"><small role="status"></small>`;const t=h=>n.querySelector("#"+h),o=n.querySelectorAll("section"),a=n.querySelectorAll("nav button"),s=n.querySelector("small");function r(h){o.forEach((v,d)=>{v.hidden=h!==d,a[d].setAttribute("aria-selected",String(h===d))})}a.forEach((h,v)=>h.addEventListener("click",()=>r(v))),r(0);const c=Object.keys(Le),u=()=>{t("presets").value="",s.textContent=""};for(const[h,v]of c.entries()){const[d,m,p,x]=Le[v],g=document.createElement("label");g.innerHTML=`<b>${d}</b><input type="range" id="art-${v}" min="${m}" max="${p}" step="${x}"><output></output>`,o[h<6?0:h<10?1:2].append(g),t("art-"+v).oninput=()=>{u(),e.set({[v]:Number(t("art-"+v).value)})}}function l(){const h=e.read();for(const m of c){const p=t("art-"+m);p.value=String(h[m]),p.nextElementSibling.textContent=String(h[m])}const v=h.materials[t("surface").value];t("tint").value=v?.tint??"#ffffff";const d=t("offset");d.value=String(v?.roughness??0),d.nextElementSibling.textContent=d.value}t("tint").oninput=t("offset").oninput=()=>{u();const h=e.read().materials;h[t("surface").value]={tint:t("tint").value,roughness:Number(t("offset").value)},e.set({materials:h})},t("surface").onchange=l,t("presets").onchange=()=>{const h=t("presets").value;h&&e.set(So[h]),s.textContent=""},t("reset").onclick=()=>{u(),e.reset()},t("import").onclick=()=>t("file").click(),t("file").onchange=async()=>{const h=t("file").files?.[0];if(h){try{if(h.size>65536)throw Error("参数文件过大");e.set(St(JSON.parse(await h.text()))),u(),s.textContent="已应用参数"}catch{s.textContent="无法读取，请使用 Atmos 导出的 JSON 文件"}t("file").value=""}},t("export").onclick=()=>{const h=document.createElement("a");h.href=URL.createObjectURL(new Blob([JSON.stringify(e.read(),null,2)],{type:"application/json"})),h.download="atmos-look.json",h.click(),setTimeout(()=>URL.revokeObjectURL(h.href),1e3)};const f=e.subscribe(l);return l(),{sync:l,dispose(){f(),n.replaceChildren()}}}const Pt=`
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
`;function To(){const i=[0,1].map(()=>new ue(1,1,{depthBuffer:!1,minFilter:at,magFilter:at})),e={autoMeter:{value:0},meterMap:{value:i[1].texture},meterTime:{value:new R(0,.55,.21)}},n=new H({uniforms:{...e,source:{value:null},scale:{value:new J},limits:{value:new J},packedLight:{value:0},first:{value:1}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Pt+`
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
 }`,depthTest:!1,depthWrite:!1}),t=new ee(new _e(2,2),n);t.frustumCulled=!1;let o=0,a=!1,s=!1;const r=e.meterTime.value;function c(){a=s=!1,e.autoMeter.value=0}return{uniforms:e,reset:c,get pending(){return s},step(u){s&&(r.x+=Math.max(0,u),r.x>=Math.max(r.y,r.z)&&(s=!1))},measure(u,l,f,h,v,d){if(!d?.autoExposure){c();return}const m=n.uniforms;m.source.value=f,m.scale.value.copy(h),m.packedLight.value=v,m.limits.value.set(d.minEV,d.maxEV),m.first.value=a?0:1;const p=u.getRenderTarget();u.setRenderTarget(i[o]),u.render(t,l),u.setRenderTarget(p),e.autoMeter.value=1,e.meterMap.value=i[o].texture,r.set(0,d.brighten,d.darken),s=a,a=!0,o=1-o},dispose(){t.geometry.dispose(),n.dispose();for(const u of i)u.dispose()}}}function Ro(i={}){const e={balance:{value:new R(1,1,1)},grade:{value:new J(1,1)}};function n(t){const{balance:o,contrast:a,saturation:s}=t;o&&e.balance.value.set(...o),a!==void 0&&(e.grade.value.x=a),s!==void 0&&(e.grade.value.y=s)}return n(i),{uniforms:e,apply:n}}const Me=Pt+`
uniform float ev, packedLight, bloom;
uniform vec3 balance;
uniform vec2 grade;
vec3 storeLight(vec3 c){
 c=clamp(c,0.,64.);
 return packedLight>.5?sqrt(c*.125):c;
}
vec3 readLight(vec3 c){return packedLight>.5?c*c*8.:c;}
vec3 displayLight(vec3 light){
 float gain=autoMeter>.5?exp2(adaptedEV()):1.;
 vec3 v=max(light*balance*gain*ev-.006,0.);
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
`,zt=`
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
`;function Fo(i){const e=new H({uniforms:i,depthWrite:!1,depthFunc:It,vertexShader:`varying vec3 direction;
 void main(){
 vec2 xy=(position.xy+vec2(projectionMatrix[2].x,projectionMatrix[2].y))/vec2(projectionMatrix[0].x,projectionMatrix[1].y);
 direction=vec3(xy,-1.)*mat3(viewMatrix);
 gl_Position=vec4(position.xy,1.,1.);
 }`,fragmentShader:Me+zt+`varying vec3 direction;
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
 }`}),n=new Re;n.setAttribute("position",new He([-1,-1,0,3,-1,0,-1,3,0],3));const t=new ee(n,e);return t.frustumCulled=!1,t.renderOrder=10,t}const Dt=new WeakMap;function Eo(i){let e=0,n=0,t=0;if(i instanceof Xe){const u=i.parameters;e=u.radialSegments,n=u.heightSegments,u.openEnded||(t=+(u.radiusTop>0)+ +(u.radiusBottom>0))}else if(i instanceof ye)e=i.parameters.tubularSegments,n=i.parameters.radialSegments;else if(i instanceof Ye)e=i.parameters.radialSegments,n=i.parameters.tubularSegments;else if(i instanceof it)e=i.parameters.widthSegments,n=i.parameters.heightSegments;else return[];const o=i.attributes.position;if((e+1)*(n+1)+t*(e*2+1)!==o.count)return[];const a=[],s=new R,r=new R,c=new R;for(const u of[2,4]){const l=e>=4*u?u:1,f=(i instanceof ye||i instanceof it)&&n>=4*u?u:1;if(l===1&&f===1)continue;const h=new Uint32Array(o.count);let v=0,d=0;const m=(g,b,w,S)=>(s.fromBufferAttribute(o,g-b*w),r.fromBufferAttribute(o,g+(S-b)*w),c.fromBufferAttribute(o,g).distanceTo(s.lerp(r,b/S)));for(let g=0;g<=n;g++)for(let b=0;b<=e;b++){const w=g*(e+1)+b,S=b===e?0:b%l,C=g===n?0:g%f;h[w]=w-S-C*(e+1),S&&(v=Math.max(v,m(w,S,1,Math.min(l,e-b+S)))),C&&(d=Math.max(d,m(w,C,e+1,Math.min(f,n-g+C))))}for(let g=0;g<t;g++){const b=(e+1)*(n+1)+g*(e*2+1);for(let w=0;w<e;w++)h[b+w]=b;for(let w=0;w<=e;w++)h[b+e+w]=b+e+w-(w===e?0:w%l)}const p=i.index.array,x=[];for(let g=0;g<p.length;g+=3){const b=h[p[g]],w=h[p[g+1]],S=h[p[g+2]];b!==w&&w!==S&&S!==b&&x.push(b,w,S)}x.length>0&&x.length<(a.at(-1)?.indices.length??p.length)&&a.push({indices:x,errorMeters:v+d})}return a}function jo(i,e,n){let t=0,o=0;const a=[];for(const[s,r]of e.entries()){r.computeBoundingSphere();const c=i.index.array.subarray(o,o+r.index.count),u=[{indices:c,errorMeters:0}];for(const l of n[s]??Eo(r)){const{indices:f,errorMeters:h}=l;if(f.length%3||!f.length||f.length>=u.at(-1).indices.length||!Number.isFinite(h)||h<u.at(-1).errorMeters)throw Error("Invalid LOD level");const v=Uint32Array.from(f,d=>{if(!Number.isInteger(d)||d<0||d>=r.attributes.position.count)throw Error("Invalid LOD index");return d+t});u.push({indices:v,errorMeters:h})}a.push({bounds:r.boundingSphere,levels:u}),t+=r.attributes.position.count,o+=c.length}Dt.set(i,a)}function ut(i,e={}){const n=Dt.get(i);if(!n||!i.index)return;const t=new Re;for(const[f,h]of Object.entries(i.attributes))t.setAttribute(f,h);const o=i.index.clone().setUsage(Wt);t.setIndex(o);const a=new Int16Array(n.length).fill(-2),s=new Ot,r=new ie,c=new R,u=o.count/3,l={total:u,triangles:u,coarse:0,culled:0};return{geometry:t,stats:l,update(f,h,v=e.errorPixels??.72,d=!0){f.updateMatrixWorld(),r.copy(f.projectionMatrix),r.elements[0]*=.99,r.elements[5]*=.99,s.setFromProjectionMatrix(r.multiply(f.matrixWorldInverse));const m=.5*h*f.projectionMatrix.elements[5];let p=!1;l.culled=l.coarse=0;for(let x=0;x<n.length;x++){const{bounds:g,levels:b}=n[x];let w=0;if(d&&e.cull!==!1&&!s.intersectsSphere(g))w=-1,l.culled++;else if(d&&b.length>1&&v>0){c.copy(g.center).applyMatrix4(f.matrixWorldInverse);const S=Math.max(f.near,-c.z-g.radius),C=v*S/m;for(let M=1;M<b.length&&!(b[M].errorMeters>C*(a[x]>=M?1:.82));M++)w=M;w>0&&l.coarse++}w!==a[x]&&(p=!0,a[x]=w)}if(p){let x=0;for(let g=0;g<n.length;g++)if(a[g]>=0){const b=n[g].levels[a[g]].indices;o.array.set(b,x),x+=b.length}t.setDrawRange(0,x),o.clearUpdateRanges(),x&&o.addUpdateRange(0,x),o.needsUpdate=!0,l.triangles=x/3}return p},dispose(){t.dispose()}}}function Ao({width:i,length:e,level:n}){const t=new ie,o=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,c])=>new xe(r*i/2,n,c*e/2,1)),a=o.map(r=>r.clone()),s=new xe;return(r,c)=>{r.updateMatrixWorld(),t.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);let u=1,l=0,f=1,h=0;function v(w){const S=.5+.5*w.x/w.w,C=.5-.5*w.y/w.w;u=Math.min(u,S),l=Math.max(l,S),f=Math.min(f,C),h=Math.max(h,C)}for(let w=0;w<4;w++)a[w].copy(o[w]).applyMatrix4(t);for(let w=0;w<4;w++){const S=a[w],C=a[(w+1)%4];S.w>=r.near&&v(S),S.w<r.near!=C.w<r.near&&v(s.lerpVectors(S,C,(r.near-S.w)/(C.w-S.w)))}if(u>=1||f>=1||l<=0||h<=0||l<=u||h<=f)return!1;const{z:d,w:m}=c.viewport,p=Math.max(0,Math.floor((u-.045)*d)-2),x=Math.max(0,Math.floor((f-.065)*m)-2),g=Math.min(d,Math.ceil((l+.045)*d)+2),b=Math.min(m,Math.ceil((h+.065)*m)+2);return c.scissor.set(p,x,g-p,b-x),c.scissorTest=!0,!0}}const qo=[[-.29,-.22],[.29,.22],[-.22,.35],[.22,-.35],[.46,-.08],[-.46,.08],[.06,.46],[-.06,-.46],[0,0]];function Bo(i,e){return e?9:i?3:5}class Go{targets=[0,1].map(()=>new ue(1,1,{depthBuffer:!1}));next=0;previous=new ie;vp=new ie;original=new ie;valid=!1;phase=0;count=0;uniforms={historyMap:{value:this.targets[1].texture},reprojection:{value:new ie},historyWeight:{value:0},reproject:{value:0},jitter:{value:new J}};get pending(){return this.count>0}get target(){return this.targets[this.next]}reset(e=!1){if(this.valid=!1,this.phase=this.count=0,e)for(const n of this.targets)n.setSize(1,1)}begin(e,n,t,o,a){e.updateMatrixWorld(),this.original.copy(e.projectionMatrix),this.vp.multiplyMatrices(this.original,e.matrixWorldInverse);const s=this.uniforms,r=this.valid&&!this.vp.equals(this.previous);s.reproject.value=r?1:0,s.historyWeight.value=this.valid?r?.72:this.phase/(this.phase+1):0,r&&s.reprojection.value.copy(this.vp).invert().premultiply(this.previous),a?this.count=o:this.count===0&&(this.count=o);const c=a?this.phase%(o-1):o-this.count,[u,l]=qo[c===o-1?8:c];s.jitter.value.set(u/n,l/t),e.projectionMatrix.elements[8]+=2*u/n,e.projectionMatrix.elements[9]+=2*l/t,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),this.target.setSize(n,t),s.historyMap.value=this.targets[1-this.next].texture,a||this.count--,this.phase=a?(this.phase+1)%(o-1):Math.min(o-1,c+1)}finish(e){this.previous.copy(this.vp),this.valid=!0,this.next=1-this.next,e.projectionMatrix.copy(this.original),e.projectionMatrixInverse.copy(this.original).invert()}dispose(){for(const e of this.targets)e.dispose()}}const Io=Me+`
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
}`;class Wo{elapsed=0;times=[];reset(){this.elapsed=0,this.times.length=0}sample(e){if(e<=0){this.reset();return}if(this.elapsed+=e,this.times.push(e*1e3),this.elapsed<1.35)return;const n=this.times.length/this.elapsed;this.times.sort((o,a)=>o-a);const t=this.times[Math.ceil(.95*this.times.length)-1];return this.reset(),{fps:n,p95:t}}}function Oo(i,e){const n=new Float32Array((e?640:1560)*3);let t=28;const o=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let r=0;r<n.length;r+=3)n.set([o()*16-8,o()*6.6+.56,o()*34-17],r);const a=new Re;a.setAttribute("position",new gt(n,3));const s=new H({uniforms:i,transparent:!0,blending:Ut,depthTest:!1,depthWrite:!1,vertexShader:`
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
    }`});return new Vt(a,s)}function Uo(i,e){const n=e.map(o=>{const a=Math.hypot(...o);if(!a||!Number.isFinite(a))throw Error("无效的 GI 光线方向");const s=1-(i[0]*o[0]+i[1]*o[1]+i[2]*o[2])/a;return 1/Math.max(1e-4,s)**2}),t=n.reduce((o,a)=>o+a,0);return n.map(o=>o/t)}function Vo(i,e,n){const{color:t,moment:o}=n;for(let a=0;a<t.length;a+=4){let s=0,r=0,c=0,u=0,l=0,f=0,h=0;for(let v=0;v<i.length;v++){const d=i[v],m=e[v],p=d.color[a]*m[0],x=d.color[a+1]*m[1],g=d.color[a+2]*m[2],b=.2126*p+.7152*x+.0722*g;s+=p,r+=x,c+=g,u+=b*d.moment[a],l+=b*d.moment[a+1],f+=b*d.moment[a+2],h+=b}t[a]=Math.min(255,Math.round(s)),t[a+1]=Math.min(255,Math.round(r)),t[a+2]=Math.min(255,Math.round(c)),t[a+3]=255,o[a]=h?Math.round(u/h):128,o[a+1]=h?Math.round(l/h):128,o[a+2]=h?Math.round(f/h):128,o[a+3]=255}}async function No(i){const e=i.daylight;if(e&&(!i.direction||!e.suns.length))throw Error("昼夜 GI 需要方向探针和太阳采样");const n=c=>fo(c,i.size),[t,o,...a]=await Promise.all([n(i.url),i.direction?n(i.direction):null,...e?[e.lamps,...e.suns].flatMap(c=>[n(c.url),n(c.direction)]):[]]),s=[],r=c=>c.image.data;if(e&&o){s.push({color:r(t).slice(),moment:r(o).slice()});for(let c=0;c<a.length;c+=2)s.push({color:r(a[c]),moment:r(a[c+1])})}return{bounce:t,direction:o,update(c){if(!e||!o)return;const u=Uo(c.sun,[...e.suns.map(h=>h.sun),...e.occluded??[]]),l=c.lamps,f=[c.sky,[l,l,l],...u.slice(0,e.suns.length).map(h=>c.solar.map(v=>h*v))];Vo(s,f,{color:r(t),moment:r(o)}),t.needsUpdate=o.needsUpdate=!0},dispose(){t.dispose(),o?.dispose();for(const c of a)c.dispose()}}}function _o(i,e,n,t,o=[]){const a=s=>({url:i+s+".rgb",direction:i+s+".dir"});return{...a(""),size:e,extent:n,daylight:{occluded:o,lamps:a("-lamps"),suns:t.map((s,r)=>({sun:s,...a("-sun"+r)}))}}}async function Ho(i,e,n,t){const o=n.irradiance,[a,s]=await Promise.all([o?No(o):null,n.visibility?go(n.visibility):null]),r=a?.bounce??null,c=a?.direction??null,u=new R(...n.sun).normalize(),l=new R(...n.room),f=po(i,e,u,t,l),h={skyDirection:{value:u.clone()},sunRGB:{value:new R(1,1,1)},skyRGB:{value:new R(1,1,1)},weatherSky:{value:new xe(2,0,1,0)},lampScale:{value:1},useSky:{value:0},probeTint:{value:new R(1,1,1)},openSky:{value:s},occlusion:{value:s?1:0},panel:{value:n.glass??null},glazing:{value:n.glass?1:0},windows:{value:new xe(...n.windows??[6,4.6,2.1,6.08])},depthMap:{value:f.target.depthTexture},sunMatrix:{value:f.matrix},probes:{value:r},momentMap:{value:c},directionality:{value:c?n.directionality??1.28:0},bounceStrength:{value:n.bounceStrength??.38},warmth:{value:n.warmth??0},ambient:{value:n.ambient??1},skyTint:{value:new R(...n.skyTint??[.44,.59,.72])},fogDensity:{value:n.fogDensity??.004},light:{value:u},roomSize:{value:l},extent:{value:new R(...o?.extent??n.room)},gi:{value:r?1:0},air:{value:n.shafts??.45},ev:{value:n.exposure??1.02},sunPower:{value:n.sunPower??5.85},bloom:{value:n.bloom??.085},softness:{value:(n.shadowRadius??.54)/t}};return{uniforms:h,applySky(v){const{sun:d,sky:m,solar:p,daylight:x,lamps:g,dusk:b,cloud:w,turbidity:S}=v;return h.skyDirection.value.set(...d),h.sunRGB.value.set(...p),h.skyRGB.value.set(...m),h.weatherSky.value.set(S,w,x,b),h.lampScale.value=g,h.useSky.value=1,o?.daylight||h.probeTint.value.set(...m),a?.update(v),p[0]<=0||u.distanceToSquared(h.skyDirection.value)<1e-10?!1:(u.copy(h.skyDirection.value),f.update(),!0)},restore(){f.update()},dispose(){f.dispose(),a?.dispose(),s?.dispose(),n.glass?.dispose()}}}const Yo=zt+`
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
`,$o=`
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
`,dt=`
attribute vec4 surface;
varying vec4 mat;
varying vec2 st;
varying vec3 P,N;
void main(){
 mat=surface;st=uv;
 P=(modelMatrix*vec4(position,1.)).xyz;
 N=mat3(modelMatrix)*normal;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,Fe=`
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
`+Me+Yo,Xo=Fe+xo+$o+`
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
   vec3 colored=skyRGB*pane*pane*vec3(1.53,1.61,1.65);
   if(k==5){
    float clear=1.-smoothstep(.42,.64,q.y);
    float trees=smoothstep(.38,.72,fbm(uv*.69)+.32*(3.55-P.y));
    vec3 sky=mix(useSky>.5?skyRadiance(-v):vec3(2.5,2.42,1.94),skyRGB*vec3(.14,.29,.15),trees);
    colored=mix(colored,sky,.84*clear);
   }
   colored*=.75+.44*noise(uv*65.)+.19*noise(uv*7.);
   gl_FragColor=vec4(storeLight(haze(colored,P)),1.);return;
 }
 vec3 geometric=n;

 vec3 radiance=shade(getFinish(k,n,uv),k,geometric,v);
 gl_FragColor=vec4(storeLight(haze(radiance,P)),1.);
}`,Ko=Fe+`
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
}`,Jo=Me+`
varying vec2 st;
uniform sampler2D image,scatterMap;
uniform vec2 viewScale;
void main(){
 vec4 c=texture2D(image,st*viewScale);
 if(c.a<.01){gl_FragColor=vec4(0.,0.,0.,1.);return;}
 gl_FragColor=vec4(sceneColor(c.rgb,texture2D(scatterMap,st).rgb),1.);
}`,Qo=Fe+`
void main(){
 vec2 q=(st*2.-1.)*basin.xy;
 vec3 p=vec3(q.x,basin.z,q.y);
 float sun=shadow(p);
 gl_FragColor=vec4(sun*transmission(p)*.6,sun);
}`,Zo=Fe+`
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
}`;async function ea(i,e){const n=matchMedia("(pointer: coarse)").matches||innerWidth<700,t=e.pool??{width:0,length:0,level:-100,depth:1},o=new Nt({canvas:i,powerPreference:"high-performance",alpha:!1,antialias:!1});o.info.autoReset=!1;const a=new _t(64,1,.05,90),s=a.clone(),r=new nt;r.background=new yt(11389646);const c=new ee(e.geometry,new H),u=co(e.environment),l=e.environment?u.sample():null,f=l&&l.solar[0]>0?{...e.lighting,sun:l.sun}:e.lighting,[h,v]=await Promise.all([Ho(o,c,f,n?1536:3072),yo(e.materials)]),d=e.detail===!1?void 0:ut(e.geometry,e.detail),m=e.pool&&e.detail!==!1?ut(e.geometry,e.detail):void 0;d&&(c.geometry=d.geometry);const p=new Go,x=o.extensions.has("EXT_color_buffer_float")||o.extensions.has("EXT_color_buffer_half_float"),g=To();let b=e.environment?u.read():null,w=!!b;const S=Ro(e.look),C={value:1},M=Ao(t),z=new ue(1,1),D=new ue(1,1,{depthTexture:new vt(1,1)}),F=new ue(1,1,{depthBuffer:!1}),A=new nt,y={value:new J(1,1)},k=new ee(new _e(2,2),new H({uniforms:{viewScale:y,packedLight:C,...S.uniforms,...g.uniforms,ev:h.uniforms.ev,image:{value:D.texture},scatterMap:{value:F.texture}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Jo,depthTest:!1,depthWrite:!1}));k.frustumCulled=!1,k.renderOrder=-1,A.add(k);const q=new ue(n?256:512,n?640:1280,{depthBuffer:!1,generateMipmaps:!0,minFilter:Te}),B=t.ior??1.333;if(!(B>1&&t.depth>0))throw Error("Invalid water depth or refractive index");const W=h.uniforms.light.value,Je=Math.sqrt(B*B-1+W.y*W.y),L={sunSlope:{value:new J(W.x/Je,W.z/Je)},sunOnPool:{value:q.texture},viewScale:y,mirrorScale:{value:new J(1,1)},...S.uniforms,...g.uniforms,...h.uniforms,...v.uniforms,packedLight:C,fine:{value:1},aa:{value:1},refraction:{value:1},waterDepth:{value:t.depth},ior:{value:B},lanePitch:{value:t.lanePitch??2.8},absorption:{value:new R(...t.absorption??[.44,.132,.075])},basin:{value:new R(t.width*.5,t.length*.5,t.level)},slopes:{value:vo()},samples:{value:24},inverseVP:{value:new ie},roomColor:{value:D.texture},scatterMap:{value:F.texture},backdropDepth:{value:D.depthTexture},clipWater:{value:-100},time:{value:0},reflections:{value:1},resolution:{value:new J},mirror:{value:z.texture}},Ee=new ee(k.geometry,new H({uniforms:{image:{value:D.texture},...p.uniforms,packedLight:C,...S.uniforms,ev:L.ev,backdropDepth:L.backdropDepth,resolution:L.resolution,scatterMap:L.scatterMap},vertexShader:k.material.vertexShader,fragmentShader:Io,depthTest:!1,depthWrite:!1}));Ee.frustumCulled=!1;const je=new H({uniforms:{...S.uniforms,...g.uniforms,ev:L.ev,image:{value:p.target.texture}},vertexShader:k.material.vertexShader,fragmentShader:Me+`varying vec2 st;uniform sampler2D image;
       void main(){
         vec3 v=texture2D(image,st).rgb;v*=v;
         gl_FragColor=vec4(displayLight(v/max(vec3(.015625),1.-v)),1.);
       }`,depthTest:!1,depthWrite:!1}),Qe=k.material,Ae=new ee(k.geometry,new H({vertexShader:k.material.vertexShader,fragmentShader:Ko,uniforms:L,depthTest:!1,depthWrite:!1}));Ae.frustumCulled=!1,c.material.dispose(),c.material=new H({uniforms:L,vertexShader:dt,fragmentShader:Xo,side:Ht});const de=Fo(L);de.visible=!!b,r.add(c),e.skyBackground!==!1&&r.add(de);const U=new ee(new _e(t.width,t.length),new H({uniforms:L,vertexShader:dt,fragmentShader:Zo}));U.rotation.x=-Math.PI/2,U.position.y=t.level,e.pool&&A.add(U);const ke=Oo(L,n);A.add(ke);const qe=new ee(k.geometry,new H({uniforms:L,vertexShader:k.material.vertexShader,fragmentShader:Qo,depthTest:!1,depthWrite:!1}));qe.frustumCulled=!1;function Be(){e.pool&&(o.setRenderTarget(q),o.render(qe,a),o.setRenderTarget(null))}b||Be();const Ge=new Wo;let Se=1,T="auto",ne=1,Y=0,Ie=!1;const Ct=u.subscribe(()=>{const E=u.read();b&&Object.keys(E).every(K=>E[K]===b[K])||(b=E,w=!0)});function Lt(){if(!w)return;if(w=!1,h.applySky(u.sample())||!de.visible||Y===0){const K=Math.sqrt(B*B-1+W.y*W.y);L.sunSlope.value.set(W.x/K,W.z/K),Be()}de.visible=!0,p.reset(),Y=0}let re=!1,We=!!d;function Pe(){p.reset();const E=x&&T!=="eco"&&(!n||T==="high"),K=Math.min(o.capabilities.getMaxAnisotropy()||1,T==="eco"?1:T==="high"?8:n?2:4,e.materials.anisotropy??8);v.filter(K);const he=T==="eco"||n&&T!=="high";he!==!!U.material.defines.LIGHT_WATER&&(U.material.defines.LIGHT_WATER=he,U.material.needsUpdate=!0),C.value=E?0:1;for(const N of[z,D]){const ze=E?Yt:$t;N.texture.type!==ze&&(N.dispose(),N.texture.type=ze)}const fe=Math.max(1,i.clientWidth),$=Math.max(1,i.clientHeight);a.aspect=fe/$,a.fov=a.aspect<.75?78:64,a.updateProjectionMatrix();const pe=Math.min(devicePixelRatio,2,Math.sqrt((T==="high"?33e5:T==="eco"?57e4:n?11e5:215e4)/fe/$))*ne;o.setSize(Math.round(fe*pe),Math.round($*pe),!1),o.getDrawingBufferSize(L.resolution.value),D.setSize(i.width,i.height);const ve=T==="high"?.4:T==="eco"?.16:n?.225:.28;F.setSize(Math.max(1,Math.floor(i.width*ve)),Math.max(1,Math.floor(i.height*ve))),L.samples.value=T==="high"?44:T==="eco"?14:n?22:32;const V=T==="high"?.72:T==="eco"?.26:n?.415:.55;z.setSize(Math.max(1,Math.floor(i.width*V)),Math.max(1,Math.floor(i.height*V))),Y=0}const Ze=new ResizeObserver(Pe);Ze.observe(i),Pe();function et(E){E.preventDefault(),Ie=!0}function tt(){c.geometry=e.geometry,g.reset(),h.restore(),d&&(c.geometry=d.geometry),Be(),p.reset(),Y=0,Ie=!1}i.addEventListener("webglcontextlost",et),i.addEventListener("webglcontextrestored",tt);const Oe=new R;function Tt(E,K,he=!1,fe=E||1/60){if(Ie)return;Se!==ne&&(ne=Se,Pe()),u.advance(Math.min(fe,.25),T==="eco"?3:n?5:10),g.step(fe),Lt(),L.time.value+=Math.min(E,.08),o.info.reset();const $=K||Y===0||re;K&&!he&&p.reset();const ot=!$&&p.pending;if($){re=n&&he&&T!=="high";const V=re?T==="eco"?.66:.73:1;for(const N of[D,z]){const ze=Math.max(1,Math.round(N.width*V)),Rt=Math.max(1,Math.round(N.height*V));N.viewport.set(0,0,ze,Rt),N.scissor.copy(N.viewport),N.scissorTest=re}L.mirrorScale.value.set(z.viewport.z/z.width,z.viewport.w/z.height),y.value.set(D.viewport.z/D.width,D.viewport.w/D.height)}L.fine.value=re||T==="eco"?0:1,$&&(U.visible=!!e.pool&&M(a,z));const pe=(e.detail?e.detail.errorPixels:void 0)??(T==="high"?.45:T==="eco"?1:.72);if($&&d?.update(a,i.height,pe,We),U.visible&&L.reflections.value&&$&&(s.copy(a),s.position.y=U.position.y*2-a.position.y,a.getWorldDirection(Oe),Oe.y*=-1,s.lookAt(Oe.add(s.position)),L.clipWater.value=U.position.y,m&&(m.update(s,z.height,pe,We),c.geometry=m.geometry),o.setRenderTarget(z),o.render(r,s),c.geometry=d?.geometry??e.geometry,o.setRenderTarget(null),L.clipWater.value=-100),$||ot){const V=L.aa.value>0&&!re&&T!=="eco";V?p.begin(a,i.width,i.height,Bo(n,T==="high"),he):p.reset(L.aa.value===0),o.setRenderTarget(D),o.render(r,a),$&&(L.inverseVP.value.multiplyMatrices(a.matrixWorld,a.projectionMatrixInverse),g.measure(o,a,D.texture,y.value,C.value,b),o.setRenderTarget(F),o.render(Ae,a)),V&&(o.setRenderTarget(p.target),o.render(Ee,a),je.uniforms.image.value=p.target.texture,p.finish(a)),k.material=V?je:Qe,o.setRenderTarget(null)}ke.visible=L.sunRGB.value.x>.05&&T!=="eco"&&L.air.value>0,o.render(A,a),Y++;const ve=Ge.sample(E);if(ve){const{fps:V,p95:N}=ve;return T==="auto"&&Y>8&&(Se=V<42?Math.max(.62,ne-.1):V>56&&N<22?Math.min(1,ne+.05):ne),{fps:Math.round(V),p95:N,shaded:[D.viewport.z,D.viewport.w],...o.info.render}}}return{camera:a,u:L,render:Tt,environment:u,art:zo(L,()=>{Y=0,p.reset()}),setLook(E){S.apply(E),Y=0,p.reset()},setDetail(E){We=E,Y=0,p.reset()},get details(){return{primary:d?.stats,reflection:U.visible&&L.reflections.value?m?.stats:void 0}},get hdrFormat(){return C.value?"HDR · 8 位压缩":"HDR · 16 位浮点"},get needsRedraw(){return Y===0||re||p.pending||g.pending||w||u.playing},resetStats(){Ge.reset()},setQuality(E){Ge.reset(),Se=1,T=E,p.reset(E==="eco"),ne=1,Pe()},dispose(){Ct(),Ze.disconnect(),d?.dispose(),m?.dispose(),i.removeEventListener("webglcontextlost",et),i.removeEventListener("webglcontextrestored",tt);for(const E of[g,de.geometry,de.material,qe.material,q,v,h,p,z,D,ke.geometry,ke.material,F,Ae.material,L.slopes.value,k.geometry,Ee.material,je,Qe,c.material,U.material,U.geometry,e.geometry,o])E.dispose()}}}class ta{constructor(e,n,t={}){this.options=t,this.focus.set(...n);const o=this.direction.set(...e).sub(this.focus);if(this.minPitch=ae.degToRad(t.elevation?.[0]??4),this.maxPitch=ae.degToRad(t.elevation?.[1]??88),[this.minDistance,this.maxDistance]=t.distance??[.5,80],!(this.minDistance>0&&this.maxDistance>=this.minDistance&&this.minPitch<=this.maxPitch&&this.minPitch>-Math.PI/2&&this.maxPitch<Math.PI/2&&o.length()>0))throw Error("Invalid orbit limits or camera");const a=t.bounds;if(a&&n.some((s,r)=>s<a.min[r]||s>a.max[r]))throw Error("Orbit focus outside bounds");this.yaw=this.goalYaw=Math.atan2(o.x,o.z),this.pitch=this.goalPitch=ae.clamp(Math.atan2(o.y,Math.hypot(o.x,o.z)),this.minPitch,this.maxPitch),this.distance=this.goalDistance=ae.clamp(o.length(),this.minDistance,this.maxDistance),this.initial=[this.yaw,this.pitch,this.distance]}options;focus=new R;direction=new R;yaw;pitch;distance;goalYaw;goalPitch;goalDistance;minPitch;maxPitch;minDistance;maxDistance;initial;rotate(e,n){this.options.onChange?.(),this.goalYaw-=e,this.goalPitch=ae.clamp(this.goalPitch+n,this.minPitch,this.maxPitch)}zoom(e){this.options.onChange?.(),!(!Number.isFinite(e)||e<=0)&&(this.goalDistance=ae.clamp(this.goalDistance*e,this.minDistance,this.maxDistance))}reset(){this.options.onChange?.(),[this.goalYaw,this.goalPitch,this.goalDistance]=this.initial,this.goalYaw+=Math.round((this.yaw-this.goalYaw)/(Math.PI*2))*Math.PI*2}step(e,n,t=!1){if(!t&&this.yaw===this.goalYaw&&this.pitch===this.goalPitch&&this.distance===this.goalDistance)return!1;const o=this.options.damping??.078,a=t||o<=0?1:1-Math.exp(-Math.min(.1,Math.max(0,n))/o),s=(l,f)=>Math.abs(l-f)<8e-5?f:l+(f-l)*a;this.yaw=s(this.yaw,this.goalYaw),this.pitch=s(this.pitch,this.goalPitch),this.distance=s(this.distance,this.goalDistance);const r=this.direction.setFromSphericalCoords(1,Math.PI/2-this.pitch,this.yaw),c=this.options.bounds;let u=this.distance;if(c)for(let l=0;l<3;l++){const f=r.getComponent(l);Math.abs(f)>1e-7&&(u=Math.min(u,((f>0?c.max:c.min)[l]-this.focus.getComponent(l))/f))}return e.position.copy(this.focus).addScaledVector(r,Math.max(1e-4,u)),e.lookAt(this.focus),!0}}function oa(i,e,n,t,o){const a=new Set;let s=!1,r=0,c;const u=new Map,l=window.matchMedia("(prefers-reduced-motion: reduce)");let f=0,h=0,v=0,d=0,m=!0;const p=new AbortController,x={signal:p.signal},g=()=>{i.rotation.set(h,f,0,"YXZ"),m=!0};function b(M){r=(M+n.length)%n.length;const{eye:z,target:D}=n[s?n[r].walkFrom??r:r];u.clear();const F=n[r].orbit;c=!s&&F?new ta(z,D,{...F,onChange:F.onChange,damping:l.matches?0:F.damping}):void 0,i.position.set(...z),i.lookAt(...D);const A=new Xt().setFromQuaternion(i.quaternion,"YXZ");return f=A.y,h=A.x,g(),c?.step(i,0,!0),{index:r,name:n[r].name}}b(0),e.addEventListener("pointerdown",M=>{u.size>=(c?2:1)||(e.setPointerCapture(M.pointerId),u.set(M.pointerId,{x:M.clientX,y:M.clientY}))},x),e.addEventListener("pointermove",M=>{const z=u.get(M.pointerId);if(!z)return;const D=1.65/Math.max(320,Math.min(e.clientHeight,e.clientWidth)),F=(M.clientX-z.x)*D,A=(M.clientY-z.y)*D;if(c&&u.size===2){for(const y of u.values())if(y!==z){const k=Math.hypot(z.x-y.x,z.y-y.y),q=Math.hypot(M.clientX-y.x,M.clientY-y.y);k>5&&q>5&&c.zoom(k/q)}}else c?c.rotate(F,A):(f+=F,h=ae.clamp(h+A,-1.43,1.43),g());z.x=M.clientX,z.y=M.clientY},x);const w=M=>{u.delete(M.pointerId)};e.addEventListener("lostpointercapture",w,x),e.addEventListener("pointerup",w,x),e.addEventListener("pointercancel",w,x),e.addEventListener("wheel",M=>{if(!c||M.ctrlKey)return;M.preventDefault();const z=M.deltaMode===1?16:M.deltaMode===2?e.clientHeight:1;c.zoom(Math.exp(ae.clamp(M.deltaY*z*.0012,-.65,.65)))},{...x,passive:!1}),e.addEventListener("dblclick",()=>c?.reset(),x),window.addEventListener("keydown",M=>{s&&!M.altKey&&!M.metaKey&&!M.ctrlKey&&a.add(M.code)},x),window.addEventListener("keyup",M=>a.delete(M.code),x);function S(){a.clear(),v=d=0,u.clear()}window.addEventListener("blur",S,x);function C(M){if(c?.step(i,M)&&(m=!0),s){const D=k=>Number(a.has(k)),F=D("KeyD")-D("KeyA")+v,A=D("KeyS")-D("KeyW")+d,y=Math.min(M,.075)*3/Math.max(1,Math.hypot(F,A));if(F||A){const k=i.position.clone();k.x+=(Math.cos(f)*F+Math.sin(f)*A)*y,t(k)&&(i.position.x=k.x),k.x=i.position.x,k.z+=(Math.cos(f)*A-Math.sin(f)*F)*y,t(k)&&(i.position.z=k.z),m=!0}}const z=m;return m=!1,z}return{show:b,step:C,get index(){return r},get orbit(){return c},get walking(){return s},setWalk(M){S(),s=M,(!M||n[r].walkFrom!==void 0)&&b(r)},stick(M,z){v=M,d=z},dispose(){p.abort()}}}function aa(){let i,e=!1;async function n(){if(!i){i=new AudioContext;const t=i.createBuffer(2,i.sampleRate*5,i.sampleRate);for(let u=0;u<2;u++){const l=t.getChannelData(u);for(let f=0;f<l.length;f++)l[f]=Math.random()*2-1}const o=i.createBufferSource();o.buffer=t,o.loop=!0;const a=i.createBiquadFilter();a.frequency.value=360;const s=i.createOscillator(),r=i.createGain(),c=i.createGain();s.frequency.value=.145,r.gain.value=136,c.gain.value=.17,s.connect(r).connect(a.frequency),s.start(),o.connect(a).connect(c).connect(i.destination),o.start()}return e=!e,e?await i.resume():await i.suspend(),e}return{toggle:n,background(){e&&(document.hidden?i?.suspend():i?.resume())},dispose(){i?.close()}}}function ia(){const i=document.createElement("canvas");i.width=i.height=768;const e=i.getContext("2d");e.scale(1.5,1.5);const n="#29342e",t="#238589",o="#76ccbe",a="#efac42",s="#fff0c1",r="#d35b28",c="#255170";e.strokeStyle=n,e.lineWidth=2.3;function u(d,m){e.fillStyle=m,e.fill(d),e.stroke(d)}function l(d,m,p,x){const g=new Path2D;g.arc(d,m,p,0,2*Math.PI),u(g,x)}function f(d,m,p,x,g){const b=new Path2D;b.rect(d,m,p,x),u(b,g)}function h(d,m){const p=new Path2D;p.moveTo(d[0],d[1]);for(let x=2;x<d.length;x+=2)p.lineTo(d[x],d[x+1]);p.closePath(),u(p,m)}e.translate(256,256),f(-256,-256,512,512,t);for(let d=0;d<40;d++){e.rotate(Math.PI/20);const m=Math.tan(Math.PI/40);h([0,0,370,-370*m,370,370*m],[s,"#efc880","#f5e7ba","#f9d89e"][d%4])}for(const[d,m]of[[207,t],[201,s],[194,c],[182,o]])l(0,0,d,m);for(let d=0;d<32;d++)e.rotate(Math.PI/16),h([0,0,181,-17.8,181,17.8],[o,s,"#51acaa","#c9e7c4"][d%4]),h([42,-12,d%2?125:168,0,42,12],d%2?a:s),d%2===0&&l(188,0,5,a);l(0,0,87,c),l(0,0,80,a),l(0,0,72,r),l(0,0,64,"#ffba39"),l(0,0,55,"#fff196");for(let d=0;d<5;d++){const m=new Path2D,p=13+d*20;m.moveTo(-256,p+102),m.bezierCurveTo(-123,p+108,-105,p-10,0,p+10),m.bezierCurveTo(90,p+22,161,p+122,256,p+48),m.lineTo(256,256),m.lineTo(-256,256),m.closePath(),u(m,[s,t,o,c,"#509c94"][d])}for(let d=0;d<4;d++){e.rotate(Math.PI*.5),f(-256,215,512,41,c),f(-256,215,512,6,a);for(let m=-4;m<4;m++){const p=54*m+27;h([p-26,235,p,224,p+26,235,p,246],m%2===0?o:s)}f(-256,248,512,7,a)}for(let d=0;d<4;d++)e.rotate(Math.PI*.5),h([224,218,218,224,99,224,224,99],t),h([214,214,137,214,214,137],a),l(191,191,15,r),l(235,235,14,s);const v=new xt(i);return v.minFilter=Te,v.anisotropy=2,v}class na{details=[];parts=[];add(e,n,t,o=0,a=[0,0,0],s){if(e.rotateX(a[0]),e.rotateY(a[1]),e.rotateZ(a[2]),e.translate(...n),!e.attributes.position.array.every(Number.isFinite))throw Error(JSON.stringify([e.type,n,a]));const r=e.attributes.position.count,c=new Float32Array(r*4),u=new yt(t);for(let l=0;l<r;l++)c.set([u.r,u.g,u.b,o],4*l);e.setAttribute("surface",new gt(c,4)),this.parts.push(e),this.details.push(s),e.index||e.setIndex(Array.from({length:r},(l,f)=>f))}box(e,n,t,o=0,a){this.add(new Kt(...n),e,t,o,a)}bar(e,n,t,o,a=0,s=8){const r=new R(...n).sub(new R(...e)),c=new Xe(t,t,r.length(),s,1,t<.095);c.applyQuaternion(new Jt().setFromUnitVectors(new R(0,1,0),r.normalize())),this.add(c,[(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2],o,a)}finish(){const e=Qt(this.parts);return jo(e,this.parts,this.details),this.details=[],this.parts.forEach(n=>n.dispose()),this.parts=[],e}}const j="#e6d8ba",te="#d7c8a3",se="#29706e",X="#143a3c",G="#39534f",O="#b67943",Ve="#9a4727",me="#121e21",ht="#ea5623",{plaster:le,tile:oe,deck:ft,metal:I,glass:ra,lamp:sa,print:la,wood:Ne,skylight:ca,gilt:_,grate:ua,ring:da}=Ke,Q=Math.PI;function ha(){const i=new na,e=i.box.bind(i),n=i.bar.bind(i);e([0,-1.7,0],[18,.1,36],se,oe);for(const t of[-1,1]){e([t*7.3,-.87,0],[3.4,1.74,36],j,ft),e([0,-.87,t*16],[11.2,1.74,4],j,ft),e([t*5.7,.03,0],[.28,.06,28.4],j,oe),e([0,.03,t*14.1],[11.2,.06,.3],j,oe),e([t*6.12,.003,0],[.16,.01,28.5],X,4),e([t*6.12,.011,0],[.18,.012,28.1],G,ua),e([t*5.885,.006,0],[.062,.01,28.4],O,_),e([0,.006,t*14.37],[11.86,.01,.062],O,_);for(const o of[-8.99,8.99])e([o,1,t*9],[.18,2,18],se,oe);e([0,1,t*18],[18,2,.22],se,oe),e([0,5.5,t*18],[18,7,.22],j,le);for(const o of[.14,1.78,2.01,6.6,8.45]){const a=o===1.78?j:o<2.1?X:te;e([0,o,t*17.84],[18,.105,.17],a);for(const s of[-8.84,8.84])(o<2.1||o>8)&&e([s,o,t*9],[.16,.105,18],a)}for(const o of[-6.7,-4.7,4.7,6.7]){e([o,1.28,t*17.72],[1.65,2.56,.32],te),e([o,1.23,t*17.53],[1.36,2.46,.1],me),e([o,1.19,t*17.46],[1.24,2.36,.085],G,Ne);for(let a=0;a<8;a++)e([o,1.51+a*.078,t*17.4],[.96,.044,.07],X);e([o+.45,1.04,t*17.37],[.16,.04,.14],O,I)}e([0,3.6,t*17.845],[8.6,1.6,.01],X,la),n([0,5.53,t*17.86],[0,5.53,t*17.62],.81,G,I,48),n([0,5.53,t*17.62],[0,5.53,t*17.6],.742,j,0,48);for(let o=0;o<12;o++){const a=o*Q/6;n([.56*Math.sin(a),5.53+.56*Math.cos(a),t*17.56],[.67*Math.sin(a),5.53+.67*Math.cos(a),t*17.56],.029,me)}n([0,5.53,t*17.54],[-.42,5.86,t*17.54],.031,me),n([0,5.53,t*17.54],[.27,5.77,t*17.54],.05,me);for(let o=-8;o<=8;o+=2)e([o,7.5,t*17.83],[1.51,1.27,.12],X,8)}e([0,9.17,0],[18,.34,36],te,le);for(const t of[-1,1]){for(let o=4.8;o<=8;o+=1.2)e([t*o,8.9,0],[.12,.24,36],G);e([t*4,8.65,0],[.38,.55,36],X),e([t*4,8.35,0],[.49,.08,36],O,_),e([t*4,8.45,0],[.56,.044,36],O,_)}e([9,5.5,0],[.22,7,36],j,le);for(let t=-15;t<=15;t+=6){e([0,8.81,t],[7.76,.1,5.86],j,ca);for(const o of[-1,1])e([0,8.705,t+o*2.85],[7.8,.085,.08],O,_),e([o*3.71,8.705,t],[.07,.085,5.7],O,_);e([-9,5.5,t],[.09,7,6],j,ra);for(const o of[-1,1]){let a=o*8.77;e([a,2.1,t],[.47,.21,5.28],te);for(const r of[-2.635,2.635])e([a,5.5,t+r],[.52,7,.75],j,le);e([a,8.65,t],[.59,.71,5.2],j,le);const s=new Zt;s.moveTo(-2.25,5.9),s.absarc(0,5.9,2.25,Q,0,!0),s.lineTo(2.25,8.4),s.lineTo(-2.25,8.4),s.closePath(),i.add(new eo(s,{depth:.4,bevelEnabled:!1}),[a-.2,0,t],j,le,[0,Q/2,0]),i.add(new ye(2.25,.117,6,32,Q),[a-o*.24,5.9,t],te,0,[0,Q/2,0]);for(const r of[-2.25,2.25])e([a-o*.24,4,t+r],[.18,3.83,.18],te);i.add(new ye(2.24,.044,5,32,Q),[a-o*.353,5.9,t],O,_,[0,Q/2,0]);for(const r of[-2.24,2.24])e([a-o*.353,4,t+r],[.07,3.82,.075],O,_);if(e([a-o*.14,2.005,t],[.34,.046,5.39],O,_),o===-1){for(let r=-3;r<=3;r++){let c=r*.5625,u=3.8+Math.sqrt(2.25**2-c*c);e([-8.81,2.1+u/2,t+c],[.105,u,r%2?.032:.065],G,I)}for(let r=2.85;r<8.1;r+=.76)e([-8.81,r,t],[.095,Math.abs(r-5.9)<.1?.1:.04,2*Math.sqrt(2.25**2-Math.max(0,r-5.9)**2)],G,I)}else{e([8.86,4,t],[.04,3.7,4.4],se,oe);for(let r=-2;r<=2;r++)e([8.81,4,t+r*.84],[.06,3.7,.076],X);for(let r=-4;r<=4;r++){const c=2.04-Math.abs(r)*.078,u=r*.324;n([8.69,5.9,t],[8.69,5.9+c*Math.cos(u),t+c*Math.sin(u)],.034,O,_,5)}n([8.78,5.9,t],[8.62,5.9,t],.46,O,_,20),n([8.62,5.9,t],[8.6,5.9,t],.37,X,I,20),e([8.72,5.81,t],[.15,.13,4.52],O,_);for(let r=0;r<4;r++)e([8.8,2.55+r*.99,t],[.12,.036,4.37],O,_)}for(let r=0;r<3;r++)e([o*(8.04+r*.155),.48,t],[.141,.065,3.66],Ve,Ne),e([o*8.39,.72+.16*r,t],[.065,.135,3.66],Ve,Ne);for(let r of[-1.54,1.54]){for(let c of[8.04,8.34])e([o*c,.24,t+r],[.062,.48,.07],X);e([o*8.18,.425,t+r],[.56,.06,.07],X)}}for(const o of[-5.9,0,5.9])n([o,8.89,t],[o,6.8,t],.018,me),i.add(new Xe(.09,.38,.29,14),[o,6.7,t],G,I),n([o,6.55,t],[o,6.51,t],.34,j,sa,14)}for(let t=-17.78;t<=18;t+=5.92){for(const o of[-1,1]){e([o*8.29,4.5,t],[.48,9,.53],te,le),e([o*8.29,1,t],[.61,2,.64],se,oe);for(let a of[.17,1.95,6.54,6.78,8.51])e([o*8.29,a,t],[.75,.15,.72],a===1.95?X:j);n([o*8,5.5,t],[o*5.71,7.47,t],.083,G,I),n([o*7.97,6.25,t],[o*6.43,7.5,t],.044,G,I)}for(let o of[7.51,8.55])e([0,o,t],[16.5,.155,.18],G,I);for(let o=0;o<20;o++){const a=-8+o*.8;n([a,7.51+o%2,t],[a+.8,8.51-o%2,t],.043,G,I),o%2===0&&e([a,8.04,t],[.067,1,.07],G)}}for(let t of[-7.6,7.6,7.8])n([t,7.21,-18],[t,7.21,18],.074,Ve,I);for(const[t,o]of[[-7.9,-5.94],[7.9,5.91],[7.9,-11.84],[-7.9,11.83],[7.9,0]]){i.add(new ye(.44,.097,8,32),[t,1.47,o],ht,da,[0,Q/2,0]);const a=[];for(let s=0;s<32;s++){const r=2*Q*s/32,c=Math.sin(2*r)**2,u=.531+.078*c;a.push(new R(-Math.sign(t)*.019,u*Math.sin(r)-c*.037,u*Math.cos(r)))}i.add(new Ye(new rt(a,!0),32,.012,4,!0),[t,1.47,o],j),e([t+Math.sign(t)*.062,1.85,o],[.15,.26,.11],G,I),e([t,1.8,o],[.25,.035,.11],G,I)}for(const[t,o]of[[-1,10.4],[1,6.5],[-1,-7],[1,-12]]){for(const a of[-.34,.34]){const s=[[5.29,-1,o+a],[5.29,.43,o+a],[5.4,.69,o+a],[5.71,.74,o+a],[5.91,.59,o+a],[5.94,0,o+a]];i.add(new Ye(new rt(s.map(([r,c,u])=>new R(t*r,c,u))),21,.037,8,!1),[0,0,0],"#b7cecb",I),n([t*5.94,0,o+a],[t*5.94,.08,o+a],.1,G,I)}for(const a of[.03,-.29,-.61])e([t*5.29,a,o],[.13,.046,.7],G,I)}for(let t=-4.2;t<5;t+=2.8)e([t,.28,-14.64],[.38,.56,.53],j,oe),e([t,.615,-14.5],[.83,.12,.98],te),e([t,.692,-14.5],[.78,.04,.92],se),n([t-.29,.48,-14.05],[t+.29,.48,-14.05],.03,G,I);for(const t of[-9.5,8.6]){let o=function(a){return[a,3.32+a*a*.017,t]};for(let a=-14;a<=14;a++){const s=a*.55;n(o(s-.275),o(s+.275),.011,me);const[r,c,u]=o(s),l=new Re;l.setAttribute("position",new He([r-.225,c-.008*s,u,r,c-.53,u+.075*Math.sin(a),r+.225,c+.008*s,u],3)),l.setAttribute("uv",new He([0,1,.5,0,1,1],2)),l.computeVertexNormals(),l.setIndex([0,1,2,2,1,0]),i.add(l,[0,0,0],[ht,j,se,j][(a+16)%4])}}return i.finish()}const fa=[[1,.49,.55],[0,1,.96]],ma=[[-1,.49,.55],[-.5,.625,.6]];function pa(){const i=document.createElement("canvas");i.width=1536,i.height=288;const e=i.getContext("2d");e.fillStyle="#fff",e.font="bold 128px Georgia,serif",e.textAlign="center",e.fillText("B A I N S   D U   M I D I",768,182);for(const n of[39,226])e.fillRect(135,n,1266,5);return{geometry:ha(),environment:{},skyBackground:!1,materials:{sign:new xt(i),age:"./materials/age.webp",relief:"./materials/relief.webp"},lighting:{room:[18,9,36],visibility:"./midi.visibility",glass:ia(),windows:[6,4.6,2.1,6.08],irradiance:_o("./midi",[19,10,37],[18.43,9.445,36.445],ma,fa),sun:[-1,.49,.55]},pool:{depth:1.46,width:11.2,length:28,level:-.19}}}const De=[{name:"池畔",eye:[-3.72,1.58,15.94],target:[1.2,1.92,-5]},{name:"拱窗",eye:[6.83,1.64,9.8],target:[-6.8,3.4,.1]},{name:"浅水端",eye:[1.35,1.42,-15.8],target:[-1,1.96,3]},{name:"长廊",eye:[-6.88,1.62,-11.2],target:[-4.2,1.85,1]},{name:"鸟瞰",eye:[5.08,7.22,7.15],target:[-1.65,0,-2.5],walkFrom:0,orbit:{distance:[2.6,15],elevation:[9,87],bounds:{min:[-7.35,-.1,-16.6],max:[7.35,7.25,16.6]}}},{name:"水线",eye:[-1.06,1.12,14.53],target:[-.58,-.46,11.7]},{name:"窗下",eye:[-6.53,1.24,13.77],target:[-8.78,1.5,10.88]}];function va(i){const e=Math.abs(i.x),n=Math.abs(i.z);return!(e>7.49||n>17.04||e<6.36&&n<14.46||i.z<-14&&i.z>-15.55&&e<5.05)}const P=i=>document.querySelector(i),ce=P("canvas"),Z=i=>P("#"+i);async function ga(){const i=pa(),e=new URLSearchParams(location.search),n=e.get("sky");if(Object.hasOwn(we,n)&&(i.environment=we[n]),e.has("hour")){const y=Number(e.get("hour"));Number.isFinite(y)&&y>=0&&y<=24&&(i.environment={...i.environment,hour:y})}const t=await ea(ce,i),o=oa(t.camera,ce,De,va),a=aa(),s=P("aside"),r=P("#joystick"),c=P("#hint");let u=!0,l=!0,f=!0;const h=P("#hdr");h.textContent=t.hdrFormat;const v=Z("motion");v.checked=!matchMedia("(prefers-reduced-motion: reduce)").matches;function d(y){if(o.walking)return;u=!0;const{index:k,name:q}=o.show(o.index+y);P("#counter").textContent=String(k+1).padStart(2,"0"),P("#caption").textContent=q,c.textContent=o.orbit?"拖动环绕 · 滚轮或双指缩放":"拖动环顾",ce.setAttribute("aria-label",q+"，"+c.textContent),document.body.classList.toggle("orbit",!!o.orbit),P(".track span").style.width=(k+1)/De.length*100+"%"}P("#count").textContent=String(De.length).padStart(2,"0");const m=Number(new URLSearchParams(location.search).get("view"));d(Number.isInteger(m)&&m>=1&&m<=De.length?m-1:0),P("#prev").onclick=()=>d(-1),P("#next").onclick=()=>d(1);let p=-1;function x(){const y=t.details.primary;!y||y.triangles===p||(p=y.triangles,P("#detail").textContent="LOD · "+y.triangles.toLocaleString()+" / "+y.total.toLocaleString()+" 三角形")}Z("lod").oninput=()=>{t.setDetail(Z("lod").checked),u=!0};function g(y){s.hidden=!y,y&&x(),P("#tune").setAttribute("aria-expanded",String(y))}ho(P("#environment"),t.environment),e.get("environment")==="1"&&(P("#daylight").open=!0,g(!0));const b=Lo(P("#controls"),t.art);t.art.subscribe(()=>{Z("ev").value=String(t.u.ev.value);for(const y of["air","bloom","weather"])Z(y).checked=t.u[y].value>0;u=!0});const w=P("#studio");new URLSearchParams(location.search).get("studio")==="1"&&(w.open=!0,g(!0)),P("#tune").onclick=()=>g(s.hidden),P("#close").onclick=()=>g(!1),ce.addEventListener("pointerdown",()=>g(!1));for(const y of["ev","air","gi","reflections","refraction","bloom","weather","occlusion","aa"]){const k=Z(y);k.oninput=()=>{t.u[y].value=y==="ev"?Number(k.value):k.checked?y==="bloom"?.085:y==="air"?.45:1:0,b.sync(),u=!0}}Z("quality").onchange=()=>{const y=Z("quality").value;Z("aa").disabled=y==="eco",P("#aa-label").textContent=y==="eco"?"抗锯齿（节能档关闭）":"时间抗锯齿 TAA",t.setQuality(y),h.textContent=t.hdrFormat,u=!0},P("#audio").onclick=async()=>{P("#audio").setAttribute("aria-pressed",String(await a.toggle()))},P("#screen").hidden=!document.fullscreenEnabled,P("#screen").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()};const S=matchMedia("(any-pointer: coarse)").matches;let C;function M(){C=void 0,o.stick(0,0),P("#joystick div").style.transform=""}function z(){o.setWalk(!o.walking),u=!0;const y=o.walking;M(),document.body.classList.toggle("walking",y),r.hidden=!y,P("#walk span").textContent=y?"返回取景":"自由漫游",document.body.classList.toggle("orbit",!!o.orbit),c.textContent=y?S?"左侧移动 · 右侧环顾":"W A S D 移动 · 拖动环顾":o.orbit?"拖动环绕 · 滚轮或双指缩放":"拖动环顾"}P("#walk").onclick=z,window.addEventListener("keydown",y=>{y.key==="Escape"&&(s.hidden?o.walking&&z():g(!1)),s.hidden&&y.key==="ArrowLeft"&&d(-1),s.hidden&&y.key==="ArrowRight"&&d(1)}),r.onpointerdown=y=>{C===void 0&&(C=y.pointerId,r.setPointerCapture(C),D(y))};function D(y){if(C!==y.pointerId)return;const k=r.getBoundingClientRect();let q=y.clientX-k.left-k.width/2,B=y.clientY-k.top-k.height/2;const W=Math.max(1,Math.hypot(q,B)/34);q/=W,B/=W,o.stick(q/34,B/34),P("#joystick div").style.transform="translate("+q+"px,"+B+"px)"}r.onpointermove=D,r.onlostpointercapture=y=>{y.pointerId===C&&M()},window.addEventListener("blur",M);let F=performance.now();document.addEventListener("visibilitychange",()=>{l=!document.hidden,a.background(),t.resetStats(),F=performance.now(),u=!0}),window.addEventListener("resize",()=>u=!0),ce.addEventListener("webglcontextrestored",()=>u=!0);function A(y){const k=(y-F)/1e3;if(F=y,l){const q=o.step(k);if(v.checked||u||q||t.needsRedraw){const B=t.render(v.checked?k:0,u||q,q&&!u,k);s.hidden||x(),v.checked?B&&(P("#stats").textContent=B.fps+" FPS · P95 "+B.p95.toFixed(1)+` ms
建筑 `+B.shaded.join("×")+" · "+B.calls+" 次绘制"):P("#stats").textContent="静态按需渲染";const W=t.needsRedraw?"sampling":"ready";ce.dataset.state!==W&&(ce.dataset.state=W),u=!1,f&&(f=!1,P("#loading").hidden=!0)}}requestAnimationFrame(A)}v.onchange=()=>{u=!0,t.resetStats(),v.checked&&(P("#stats").textContent="正在采样…")},requestAnimationFrame(A)}ga().catch(i=>{console.error(i),P("#loading span").textContent="无法启动三维场景，请确认浏览器已启用 WebGL 2，刷新后重试。"});
