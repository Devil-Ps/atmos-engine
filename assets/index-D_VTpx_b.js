import{T as xo,R as xt,L as yo,N as bo,D as Vt,a as Ne,b as Ke,c as Yt,d as wo,O as ko,W as ve,e as Ht,f as Mo,S as q,g as So,M as ae,h as te,V as Q,i as L,j as ue,C as ce,B as Oe,k as Dt,P as Ee,l as zo,F as pt,I as ut,m as $t,n as Rt,o as Po,p as yt,q as Fe,r as vt,s as Ct,t as Xt,A as Do,u as Ro,v as Co,w as Lo,x as Lt,y as Ft,H as Fo,U as Eo,z as J,E as To,G as Kt,J as Ao,Q as jo,K as No,X as Oo,Y as Bo,Z as Et}from"./three-Cs9Lzprx.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))t(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&t(s)}).observe(document,{childList:!0,subtree:!0});function r(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function t(o){if(o.ep)return;o.ep=!0;const i=r(o);fetch(o.href,i)}})();const Go={hour:6.42,turbidity:3.2,cloud:.18},Io={hour:12,turbidity:2.1,cloud:.04},qo={hour:15.75,turbidity:2.45,cloud:.08},Uo={hour:14,turbidity:5.2,cloud:.91},Wo={hour:17.43,turbidity:3.9,cloud:.13},_o={hour:18.4,turbidity:2.7,cloud:.24},Vo={hour:22,turbidity:2.1,cloud:.05},Te={dawn:Go,coast:Io,afternoon:qo,marine:Uo,sunset:Wo,twilight:_o,night:Vo},Jt={version:1,...Te.afternoon,latitude:43.8,day:81,north:0,autoExposure:!0,minEV:-1.65,maxEV:1.35,brighten:.55,darken:.21},Tt={hour:[0,24],latitude:[-90,90],day:[1,365],north:[-180,180],turbidity:[1,10],cloud:[0,1],minEV:[-4,4],maxEV:[-4,4],brighten:[.04,5],darken:[.04,5]};function $e(a){const e=a;if(e?.version!==1||typeof e.autoExposure!="boolean"||e.minEV>e.maxEV||!Number.isInteger(e.day))throw Error("环境参数格式错误");const r={version:1,autoExposure:e.autoExposure};for(const t of Object.keys(Tt)){const[o,i]=Tt[t];if(!Number.isFinite(e[t])||e[t]<o||e[t]>i)throw Error("环境参数超出范围 "+t);r[t]=e[t]}return r}const Le=Math.PI/180,Yo=a=>Math.max(0,Math.min(1,a));function At(a){const e=Yo(a);return e*e*(3-2*e)}function Qt(a={}){const e=$e({...Jt,...a}),r=e.latitude*Le,t=(e.hour-12)*15*Le,o=e.north*Le,i=23.44*Le*Math.sin((e.day-81)*2*Math.PI/365),s=-Math.cos(i)*Math.sin(t),n=Math.sin(r)*Math.sin(i)+Math.cos(r)*Math.cos(i)*Math.cos(t),c=Math.sin(r)*Math.cos(i)*Math.cos(t)-Math.cos(r)*Math.sin(i),d=[s*Math.cos(o)+c*Math.sin(o),n,c*Math.cos(o)-s*Math.sin(o)],l=Math.asin(Math.max(-1,Math.min(1,n)))/Le,f=1/(Math.max(0,n)+.50572*(Math.max(0,l)+6.07995)**-1.6364),u=.028*(e.turbidity-1),m=[.047,.109,.264].map((y,M)=>Math.exp(-(y+u*(1+M*.21))*f)),h=At((l+8)/18),v=Math.exp(-(((l-1)/6)**2)),p=At((l+.5)/3.5)*(1-.98*e.cloud*e.cloud)*1.23,g=(.024+.976*h*(.85+.36*Math.max(0,n)))*(1-.22*e.cloud),x=[g*(.97+.16*e.cloud)+.34*v,g+.055*v,g*1.06+.023*(1-h)+.018*v],w=.6+1.65*(1-h);return{sun:d,elevation:l,solar:m.map(y=>y*p),sky:x,lamps:w,dusk:v,daylight:h,cloud:e.cloud,turbidity:e.turbidity}}function Ho(a={}){const e=$e({...Jt,...a});let r=e,t=0,o=0;const i=new Set;function s(){for(const c of i)c()}function n(c){r=$e({...r,...c}),s()}return{read:()=>({...r}),set:n,reset(){t=o=0,n(e)},sample:()=>Qt(r),play(c=.5){if(!Number.isFinite(c)||c<=0||c>24)throw Error("无效的播放速度");t=c,o=0,s()},pause(){t=o=0,s()},get playing(){return t>0},advance(c,d=10){if(!t||!Number.isFinite(c)||c<=0||(o+=c,o<1/d))return!1;const l=(r.hour+o*t)%24;return o=0,n({hour:l}),!0},subscribe(c){return i.add(c),()=>i.delete(c)}}}const $o={dawn:"破晓",coast:"海岸正午",afternoon:"晴朗午后",marine:"海雾",sunset:"日落",twilight:"暮光",night:"夜晚"},Zt={hour:["当地太阳时",0,24,1/60],cloud:["云量",0,1,.01],turbidity:["浑浊度",1,10,.1],latitude:["纬度",-90,90,.1],day:["年内日序",1,365,1],north:["朝向",-180,180,1],brighten:["暗处适应 · 秒",.04,5,.01],darken:["亮处适应 · 秒",.04,5,.01]},dt=Object.keys(Zt);function Xo(a,e){const r=a.shadowRoot??a.attachShadow({mode:"open"});r.innerHTML=`<style>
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
 <header><select aria-label="环境预设" id="climate"><option value="">自定义</option>${Object.entries($o).map(([l,f])=>'<option value="'+l+'">'+f+"</option>").join("")}</select>
 <small id="angle"></small><button id="play">播放</button></header>
 <svg viewBox="0 0 288 68" role="img" aria-label="太阳高度与昼夜">
 <rect width="288" height="68" rx="8" fill="#14242b"/>
 <path d="M0 38H288" stroke="#fffb" stroke-dasharray="2 4"/>
 <path id="arc" fill="none" stroke="#f0c588" stroke-width="1.5"/>
 <circle id="sun" r="4.5" fill="#ffda96"/>
 <g fill="#fff9" font-family="monospace" font-size="9"><text x="8" y="62">00</text><text x="66" y="62">06</text><text x="138" y="62">12</text><text x="210" y="62">18</text><text x="269" y="62">24</text></g></svg>
 ${dt.map((l,f)=>{const[u,m,h,v]=Zt[l];return(f===3?'<label>自动曝光<input id="auto" type="checkbox"></label><details><summary>位置与适应速度</summary>':"")+`<label><span>${u}</span><input type="range" id="${l}" min="${m}" max="${h}" step="${v}"><output></output></label>`}).join("")}</details>
 <footer><button id="original">复位</button><button id="open">导入</button><button id="save">导出</button></footer>
 <input type="file" hidden accept=".json,application/json" id="profile"><small role="status"></small>`;const t=l=>r.querySelector("#"+l),o=r.querySelector("small[role]"),i=Object.entries(Te);let s="";const n=l=>38-(l>0?32:14)*Math.sin(l*Math.PI/180);function c(){const l=e.read(),f=e.sample().elevation;t("angle").textContent="太阳 "+f.toFixed(1)+"°",t("climate").value=i.find(([,m])=>m.hour===l.hour&&m.cloud===l.cloud&&m.turbidity===l.turbidity)?.[0]??"",t("play").textContent=e.playing?"暂停":"播放",t("auto").checked=l.autoExposure;for(const m of dt){const h=t(m);h.value=String(l[m]);const v=Math.round(l.hour*60);h.nextElementSibling.textContent=m==="hour"?[Math.floor(v/60),v%60].map(p=>String(p).padStart(2,"0")).join(":"):String(l[m])}const u=l.latitude+"-"+l.day;s!==u&&(t("arc").setAttribute("d",Array.from({length:97},(m,h)=>(h?"L":"M")+(6+h*2.875)+" "+n(Qt({...l,hour:h/4}).elevation).toFixed(2)).join(" ")),s=u),t("sun").setAttribute("cx",String(6+l.hour*11.5)),t("sun").setAttribute("cy",String(n(f))),t("sun").setAttribute("fill",f<0?"#96caff":"#ffda96")}t("play").onclick=()=>e.playing?e.pause():e.play(.5),t("climate").onchange=()=>{const l=t("climate").value;l&&(e.pause(),e.set(Te[l]))},t("auto").oninput=()=>e.set({autoExposure:t("auto").checked});for(const l of dt)t(l).oninput=()=>{const f=Number(t(l).value);l==="hour"&&e.playing&&e.pause(),e.set({[l]:l==="hour"?Math.min(24,f):f})};t("original").onclick=()=>{e.reset(),o.textContent=""},t("open").onclick=()=>t("profile").click(),t("profile").onchange=async()=>{const l=t("profile").files?.[0];if(l){try{if(l.size>65536)throw Error();const f=$e(JSON.parse(await l.text()));e.pause(),e.set(f),o.textContent="已导入环境"}catch{o.textContent="环境参数无效，保留当前设置"}t("profile").value=""}},t("save").onclick=()=>{const l=document.createElement("a");l.href=URL.createObjectURL(new Blob([JSON.stringify(e.read(),null,2)],{type:"application/json"})),l.download="atmos-environment.json",l.click(),setTimeout(()=>URL.revokeObjectURL(l.href),1e3)};const d=e.subscribe(c);return c(),{dispose(){d(),r.replaceChildren()}}}async function Ko(a,e){const r=new Uint8Array(await(await fetch(a)).arrayBuffer());if(r.length!==e[0]*e[1]*e[2]*4)throw Error("光照数据尺寸不符");const t=new Yt(r,...e);return t.magFilter=t.minFilter=Ne,t.needsUpdate=!0,t}function Jo(){let a=84211;const e=new Uint8Array(256*256*4);for(let t=0;t<e.length;t++)a=Math.imul(a,1664525)+1013904223>>>0,e[t]=a>>>24;const r=new Vt(e,256,256);return r.wrapS=r.wrapT=xt,r.magFilter=Ne,r.minFilter=Ke,r.generateMipmaps=!0,r.needsUpdate=!0,r}function Qo(a,e,r,t,o){const i=Math.ceil(.53*o.length()),s=new ko(-i,i,i,-i,.1,3*i),n=new ve(t,t,{depthTexture:new Ht(t,t)});n.depthTexture.compareFunction=Mo,n.depthTexture.minFilter=n.depthTexture.magFilter=Ne;const c=new q({side:So,vertexShader:`attribute vec4 surface;varying float kind;
 void main(){kind=surface.w;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:"varying float kind;void main(){if(abs(kind-5.)<.1 || abs(kind-7.)<.1 || abs(kind-16.)<.1)discard;gl_FragColor=vec4(1.);}"}),d=new ae(e.geometry,c),l=new te;function f(){s.position.copy(r).normalize().multiplyScalar(1.5*i),s.position.y+=o.y*.5,s.lookAt(0,o.y*.5,0),s.updateMatrixWorld(),l.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);const u=a.getRenderTarget();a.setRenderTarget(n),a.render(d,s),a.setRenderTarget(u)}return f(),{target:n,matrix:l,update:f,dispose(){c.dispose(),n.dispose()}}}function Zo(){const r=new Uint8Array(262144),t=new Float32Array(65536);let o=793;const i=()=>(o=Math.imul(o,16807)>>>0,o/4294967296);for(const d of[32,16,8,4]){const l=256/d,f=Float32Array.from({length:l*l},i),u=(h,v)=>f[h%l+v%l*l],m=h=>h*h*(3-2*h);for(let h=0;h<256;h++)for(let v=0;v<256;v++){const p=Math.floor(v/d),g=Math.floor(h/d),x=m(v/d-p),w=m(h/d-g);t[v+h*256]+=((u(p,g)*(1-x)+u(p+1,g)*x)*(1-w)+(u(p,g+1)*(1-x)+u(p+1,g+1)*x)*w)*Math.pow(d/32,.91)}}const s=(d,l)=>t[(d&255)+(l&255)*256],n=d=>Math.max(0,Math.min(255,128+1280*d));for(let d=0;d<256;d++)for(let l=0;l<256;l++){const f=4*(l+d*256);r[f]=n(s(l+1,d)-s(l-1,d)),r[f+1]=n(s(l,d+1)-s(l,d-1)),r[f+2]=255*Math.pow(Math.max(0,1-Math.abs(s(l,d)-1)*4),4),r[f+3]=255}const c=new Vt(r,256,256);return c.magFilter=Ne,c.minFilter=Ke,c.generateMipmaps=!0,c.wrapS=c.wrapT=xt,c.needsUpdate=!0,c}async function Ae(a){const e=await new xo().loadAsync(a);return e.wrapS=e.wrapT=xt,e.minFilter=yo,e.colorSpace=bo,e}async function ea(a){let e=new Uint8Array([255]),r=[1,1,1];if(typeof DecompressionStream<"u"){const o=await fetch(a);if(!o.ok||!o.body)throw new Error("无法读取遮蔽场");const i=o.body.pipeThrough(new DecompressionStream("gzip")),s=await new Response(i).arrayBuffer();if(s.byteLength!==8192*256)throw new Error("遮蔽场尺寸错误");e=new Uint8Array(s),r=[128,64,256]}const t=new Yt(e,...r);return t.format=wo,t.minFilter=t.magFilter=Ne,t.needsUpdate=!0,t}const bt={plain:0,plaster:1,tile:2,deck:3,metal:4,glass:5,lamp:6,print:7,wood:8,skylight:9,gilt:10,grate:11,ring:12};async function ta(a,e=!1){const[r,t]=e?[null,null]:await Promise.all([Ae(a.age),Ae(a.relief)]),o=Jo();return{uniforms:{ageMap:{value:r},reliefMap:{value:t},signMap:{value:a.sign??null},grain:{value:o},finishStyles:{value:Array.from({length:13},()=>new ue(1,1,1,0))},finishControls:{value:new L(a.wetness??1,a.reliefStrength??1,a.roughnessBias??0)},textureMeters:{value:new Q(...a.textureMeters??[2.48,2.17])},weather:{value:a.weathering??1},tileScale:{value:new Q(...a.tileMeters??[.16,1/2.72])}},filter(i){const s=Math.max(1,Math.floor(i));for(const n of[r,t,a.sign])n&&n.anisotropy!==s&&(n.anisotropy=s,n.needsUpdate=!0)},dispose(){r?.dispose(),t?.dispose(),o.dispose(),a.sign?.dispose()}}}const wt=`
vec3 bump(vec3 n,vec2 slope){
 vec3 a=abs(n);
 vec3 d=a.y>.7?vec3(slope.x,0.,slope.y):a.x>.7?vec3(0.,slope.y,slope.x):vec3(slope,0.);
 return normalize(n+d-n*dot(d,n));
}
`,oa=`
uniform sampler2D signMap,reliefMap,ageMap;
uniform vec2 tileScale,textureMeters;
uniform vec3 finishControls;
uniform vec4 finishStyles[13];
uniform float weather;
`+wt+`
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
`,aa={sunPower:5.85,warmth:0,ambient:1,bounceStrength:.38,fogDensity:.004,air:.45,ev:1.02,bloom:.085,saturation:1,contrast:1},ia={sunPower:6.4,warmth:.78,ambient:.82,bounceStrength:.34,fogDensity:.006,air:.58,ev:1.08,bloom:.14,saturation:1.11,contrast:1.06},ra={sunPower:1.5,warmth:-.23,ambient:1.43,bounceStrength:.52,fogDensity:.009,air:.15,ev:1.09,bloom:.04,saturation:.82,contrast:.94},na={sunPower:.86,warmth:-.8,ambient:.86,bounceStrength:.29,fogDensity:.007,air:.23,ev:.79,bloom:.16,saturation:1.12,contrast:1.04},sa={daylight:aa,golden:ia,overcast:ra,blueHour:na},Xe={sunPower:["日光强度",0,12,.05],warmth:["冷暖",-1,1,.01],ambient:["环境光",0,2.5,.01],bounceStrength:["间接光",0,1,.01],fogDensity:["空气透视",0,.04,5e-4],air:["光束",0,1,.01],ev:["曝光",.45,1.9,.01],bloom:["泛光",0,.35,.005],saturation:["饱和度",0,2,.01],contrast:["对比度",.65,1.5,.01],weather:["整体磨损",0,1,.01],wetness:["瓷砖湿度",0,2,.01],relief:["表面凹凸",0,2,.01],roughness:["整体粗糙度偏移",-.35,.35,.01]},la=Object.keys(Xe),eo=Object.keys(bt);function to(a){if(!a||typeof a!="object")throw Error("需要 JSON 对象");const e=a;if(e.version!==1||!e.materials||typeof e.materials!="object"||Array.isArray(e.materials))throw Error("不支持的参数格式");const r={version:1,materials:{}};for(const t of la){const[,o,i]=Xe[t],s=e[t];if(!Number.isFinite(s)||s<o||s>i)throw Error("参数超出范围 · "+t);r[t]=s}for(const t of Object.keys(e.materials)){const o=e.materials[t];if(!eo.includes(t)||!o||typeof o.tint!="string"||!/^#[0-9a-f]{6}$/i.test(o.tint)||!Number.isFinite(o.roughness)||Math.abs(o.roughness)>.5)throw Error("材质参数无效 · "+t);r.materials[t]={tint:o.tint,roughness:o.roughness}}return r}function ca(a,e){const r=new Set;let t={};const o=()=>({version:1,materials:structuredClone(t),sunPower:a.sunPower.value,warmth:a.warmth.value,ambient:a.ambient.value,fogDensity:a.fogDensity.value,air:a.air.value,bounceStrength:a.bounceStrength.value,ev:a.ev.value,bloom:a.bloom.value,saturation:a.grade.value.y,contrast:a.grade.value.x,weather:a.weather.value,wetness:a.finishControls.value.x,relief:a.finishControls.value.y,roughness:a.finishControls.value.z}),i=o();function s(n){const c=to({...o(),...n});for(const d of["ev","sunPower","warmth","ambient","air","fogDensity","bounceStrength","bloom","weather"])a[d].value=c[d];a.grade.value.set(c.contrast,c.saturation),a.finishControls.value.set(c.wetness,c.relief,c.roughness),t=c.materials;for(const d of eo){const l=t[d],f=a.finishStyles.value[bt[d]];if(!l){f.set(1,1,1,0);continue}const u=parseInt(l.tint.slice(1),16),m=h=>(h=(h&255)/255,h<=.04045?h/12.92:Math.pow((h+.055)/1.055,2.4));f.set(m(u>>16),m(u>>8),m(u),l.roughness)}e();for(const d of r)d()}return{read:o,set:s,reset:()=>s(i),subscribe(n){return r.add(n),()=>r.delete(n)}}}const ua={daylight:"日光",golden:"金色时刻",overcast:"阴天",blueHour:"蓝调时刻"},da={plaster:"灰泥",tile:"墙砖",deck:"地砖",wood:"木材",metal:"金属",gilt:"黄铜",plain:"基础材质",grate:"格栅",ring:"织物"};function fa(a,e){const r=a.shadowRoot??a.attachShadow({mode:"open"});r.innerHTML=`<style>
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
 <label>光色预设<select id="presets"><option value="">自定义</option>${Object.entries(ua).map(([u,m])=>'<option value="'+u+'">'+m+"</option>").join("")}</select></label>
 <nav role="tablist"><button role="tab">灯光</button><button role="tab">后期</button><button role="tab">材质</button></nav>
 <section></section><section></section><section><label>材质<select id="surface">${Object.entries(da).map(([u,m])=>'<option value="'+u+'">'+m+"</option>").join("")}</select></label>
 <label>染色<input id="tint" type="color" value="#ffffff"></label>
 <label><b>粗糙度偏移</b><input id="offset" type="range" min="-.5" max=".5" step=".01"><output></output></label></section>
 <div class="tools"><button id="reset">复位</button><button id="import">导入</button><button id="export">导出</button></div>
 <input hidden type="file" id="file" accept=".json,application/json"><small role="status"></small>`;const t=u=>r.querySelector("#"+u),o=r.querySelectorAll("section"),i=r.querySelectorAll("nav button"),s=r.querySelector("small");function n(u){o.forEach((m,h)=>{m.hidden=u!==h,i[h].setAttribute("aria-selected",String(u===h))})}i.forEach((u,m)=>u.addEventListener("click",()=>n(m))),n(0);const c=Object.keys(Xe),d=()=>{t("presets").value="",s.textContent=""};for(const[u,m]of c.entries()){const[h,v,p,g]=Xe[m],x=document.createElement("label");x.innerHTML=`<b>${h}</b><input type="range" id="art-${m}" min="${v}" max="${p}" step="${g}"><output></output>`,o[u<6?0:u<10?1:2].append(x),t("art-"+m).oninput=()=>{d(),e.set({[m]:Number(t("art-"+m).value)})}}function l(){const u=e.read();for(const v of c){const p=t("art-"+v);p.value=String(u[v]),p.nextElementSibling.textContent=String(u[v])}const m=u.materials[t("surface").value];t("tint").value=m?.tint??"#ffffff";const h=t("offset");h.value=String(m?.roughness??0),h.nextElementSibling.textContent=h.value}t("tint").oninput=t("offset").oninput=()=>{d();const u=e.read().materials;u[t("surface").value]={tint:t("tint").value,roughness:Number(t("offset").value)},e.set({materials:u})},t("surface").onchange=l,t("presets").onchange=()=>{const u=t("presets").value;u&&e.set(sa[u]),s.textContent=""},t("reset").onclick=()=>{d(),e.reset()},t("import").onclick=()=>t("file").click(),t("file").onchange=async()=>{const u=t("file").files?.[0];if(u){try{if(u.size>65536)throw Error("参数文件过大");e.set(to(JSON.parse(await u.text()))),d(),s.textContent="已应用参数"}catch{s.textContent="无法读取，请使用 Atmos 导出的 JSON 文件"}t("file").value=""}},t("export").onclick=()=>{const u=document.createElement("a");u.href=URL.createObjectURL(new Blob([JSON.stringify(e.read(),null,2)],{type:"application/json"})),u.download="atmos-look.json",u.click(),setTimeout(()=>URL.revokeObjectURL(u.href),1e3)};const f=e.subscribe(l);return l(),{sync:l,dispose(){f(),r.replaceChildren()}}}const ha={color:"#47464a",roughness:.73,metalness:0,scale:1.65,relief:1,wetness:.7,coverage:.34,coat:.14,coatRoughness:.19,transmission:0,ior:1.48,weathering:.72},ma={color:"#32393e",roughness:.52,metalness:0,scale:1.8,relief:.86,wetness:1,coverage:.65,coat:.25,coatRoughness:.075,transmission:0,ior:1.333,weathering:.41},pa={color:"#d35029",roughness:.26,metalness:.58,scale:.54,relief:.24,wetness:0,coverage:0,coat:1,coatRoughness:.095,transmission:0,ior:1.51,weathering:.06},va={color:"#88c6ca",roughness:.09,metalness:0,scale:1.25,relief:.095,wetness:0,coverage:0,coat:0,coatRoughness:.1,transmission:.78,ior:1.52,weathering:.11},ga={color:"#bdc4c6",roughness:.25,metalness:.97,scale:.7,relief:.36,wetness:0,coverage:0,coat:.07,coatRoughness:.11,transmission:0,ior:1.5,weathering:.13},xa={color:"#cbbda8",roughness:.78,metalness:0,scale:2.25,relief:.86,wetness:.06,coverage:0,coat:0,coatRoughness:.17,transmission:0,ior:1.46,weathering:.45},ya={color:"#669442",roughness:.49,metalness:0,scale:.42,relief:.55,wetness:.16,coverage:0,coat:.09,coatRoughness:.13,transmission:.52,ior:1.42,weathering:.23},ba={wetAsphalt:ha,puddle:ma,carPaint:pa,glass:va,metal:ga,concrete:xa,foliage:ya},Me=Object.freeze({wetAsphalt:13,puddle:14,carPaint:15,glass:16,metal:17,concrete:18,foliage:19}),je=Object.freeze(Object.keys(Me)),oo=Object.freeze(ba);for(const a of je)Object.freeze(oo[a]);const jt={roughness:["粗糙度",.04,1,.01],metalness:["金属度",0,1,.01],scale:["贴图周期 · 米",.1,12,.01],relief:["法线强度",0,2,.01],wetness:["湿润度",0,1,.01],coverage:["积水覆盖",0,1,.01],coat:["清漆强度",0,1,.01],coatRoughness:["清漆粗糙度",.04,1,.005],transmission:["透射率",0,1,.01],ior:["折射率",1,2.5,.001],weathering:["风化",0,1,.01]};function ao(a){const e=a;if(typeof e?.color!="string"||!/^#[a-f0-9]{6}$/i.test(e.color))throw Error("无效的 sRGB 颜色");const r={color:e.color};for(const t of Object.keys(jt)){const[o,i,s]=jt[t],n=e[t];if(!Number.isFinite(n)||n<i||n>s)throw Error(o+"超出范围");r[t]=n}return r}function Nt(a){const e=a;if(e?.version!==1||!e.surfaces||Object.keys(e.surfaces).length!==je.length)throw Error("需要完整的 Atmos 材质库");const r={};for(const t of je)r[t]=ao(e.surfaces[t]);return{version:1,surfaces:r}}function wa(a={version:1,surfaces:oo}){const e=Nt(a);let r=structuredClone(e);const t=new Set,o=()=>je.map(()=>new ue),i=o(),s=o(),n=o(),c=o(),d=new ce;function l(){for(const u of je){const m=r.surfaces[u],h=Me[u]-13;d.set(m.color),i[h].set(d.r,d.g,d.b,m.roughness),s[h].set(m.metalness,1/m.scale,m.relief,m.weathering),n[h].set(m.wetness,m.coverage,m.coat,m.coatRoughness),c[h].set(m.transmission,((m.ior-1)/(m.ior+1))**2,m.ior,0)}for(const u of t)u()}l();function f(u,m){if(!Object.hasOwn(Me,u))throw Error("未知材质");r.surfaces[u]=ao({...r.surfaces[u],...m}),l()}return{uniforms:{pbrBase:{value:i},pbrSurface:{value:s},pbrLayer:{value:n},pbrOptics:{value:c}},read:()=>structuredClone(r),set:f,replace(u){r=Nt(u),l()},reset(u){u?f(u,e.surfaces[u]):(r=structuredClone(e),l())},subscribe(u){return t.add(u),()=>t.delete(u)}}}function ka(a){const e=a.attributes.surface,r=a.index,t=[];for(let i=0;i<(r?.count??e.count);i+=3){const s=r?r.getX(i):i;e.getW(s)===Me.glass&&t.push(s,r?r.getX(i+1):i+1,r?r.getX(i+2):i+2)}if(!t.length)return;const o=new Oe;for(const[i,s]of Object.entries(a.attributes))o.setAttribute(i,s);return o.setIndex(t),o}const Ma=`
#ifdef URBAN
uniform sampler2D urbanMap;
vec3 roomBehindPane(vec3 n,vec3 v,vec3 env,vec3 lit,float nv){
 float id=floor(st.x*.5);
 vec2 uv=vec2(st.x-2.*id,st.y);
 vec3 seed=fract(id*vec3(.75487766,.56984,.382));
 vec3 right=cross(vec3(0.,1.,0.),n);
 vec3 dir=vec3(-dot(right,v),-v.y,max(.035,nv));
 dir.z*=.58+.23*seed.y;
 vec3 origin=vec3(uv,0.);
 vec3 t=abs(step(vec3(0.),dir)-origin)/max(vec3(.0001),abs(dir));
 float entry=min(t.x,min(t.y,t.z));
 vec3 hit=origin+entry*dir;
 vec3 wall=mix(vec3(.164,.12,.093),vec3(.11,.145,.15),seed.x);
 float floorHit=step(t.y,min(t.x,t.z))*step(dir.y,0.);
 float back=step(t.z,min(t.x,t.y));
 float poster=step(max(abs(hit.x-.47)*1.76,abs(hit.y-.62)),.161)*back;
 float frame=step(max(abs(hit.x-.47)*1.76,abs(hit.y-.62)),.13);
 wall*=mix(.93,1.62,back)*mix(1.,.31,floorHit);
 wall=mix(wall,vec3(.03)+vec3(.21,.098,.028)*frame,poster);
 vec2 curtain=uv+dir.xy*.087/dir.z;
 float fold=.75+.22*sin(curtain.x*75.);
 float cloth=1.-smoothstep(.08,.105,curtain.x-seed.z*.17);
 float blind=smoothstep(.95-.32*seed.x,.97-.32*seed.x,curtain.y);
 wall=mix(wall,vec3(.36,.31,.245)*fold,max(cloth,blind));
 vec3 incoming=skyRGB*(.35+.47*seed.z)+lampScale*step(.46,seed.y)*vec3(2.4,1.27,.53);
 vec3 interior=wall*incoming*(.98-.54*hit.z);
 float fresnel=.083+.73*pow5(1.-nv);
 vec3 glazing=mix(interior,env*vec3(.65,.84,.94),fresnel);
 return mix(lit,glazing,urbanWeights.z*(1.-smoothstep(26.,61.,length(P-cameraPosition))));
}
#endif
`,io=`
uniform vec4 pbrBase[7],pbrSurface[7],pbrLayer[7],pbrOptics[7];
uniform sampler2D surfaceMap;
uniform float studioStrength;
#ifdef LOCAL_RADIANCE
uniform sampler2D localProbe;
uniform vec3 probeOrigin,probeRadius;
uniform float localGain;
// Parallax-correct a local equirectangular probe against a finite box.
// Outside it blend to the sky approximation, avoiding clamped wall streaks.
vec3 localReflection(vec3 r,float rough,vec3 fallback){
 if(fine<.5||clipWater> -10.)return fallback;
 vec3 offset=P-probeOrigin;
 vec3 relative=abs(offset/probeRadius);
 float edge=max(relative.x,max(relative.y,relative.z));
 float weight=(1.-smoothstep(.75,1.36,edge))*(1.-smoothstep(.36,.76,rough))*localGain;
 if(weight<.001)return fallback;
 vec3 side=mix(vec3(-1.),vec3(1.),step(vec3(0.),r));
 vec3 t=(probeRadius-side*clamp(offset,-probeRadius,probeRadius))/max(abs(r),vec3(.0001));
 vec3 d=normalize(offset+r*max(.2,min(t.x,min(t.y,t.z))));
 vec2 coord=vec2(atan(d.x,d.z)*.15915494,asin(clamp(d.y,-1.,1.))*.31830989)+.5;
 vec3 encoded=textureLod(localProbe,coord,rough*rough*10.).rgb;
 return mix(fallback,6.*encoded*encoded*skyRGB,weight);
}
#endif
#ifdef GROUND_CONTACT
uniform sampler2D contactMap;
uniform vec2 contactSettings;
#endif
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
`,ro=io+Ma+`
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
   #ifdef URBAN
   // Metre coordinates are authored in each road's local frame.
   vec3 wear=texture2D(urbanMap,st/8.6).rgb;
   float lane=abs(st.x);
   float tracks=1.-smoothstep(.11,.48,abs(abs(lane-1.91)-.735));
   float edge=smoothstep(4.72,5.76,lane);
   float tire=tracks*(.15+.33*wear.g);
   float slick=smoothstep(.62,.89,wear.g);
   float grime=urbanWeights.y;
   albedo*=1.-grime*clamp(tire+.36*slick+.62*wear.b+.15*edge,.0,.85);
   albedo+=vec3(.056,.036,.016)*edge*wear.g*grime;
   wet*=1.-grime*.44*(1.-wear.g);
   rough+=grime*(.14*wear.b-.105*slick-.09*tire);
   #endif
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
   #ifdef URBAN
   vec3 erosion=texture2D(urbanMap,uv/6.35).rgb;
   float vertical=1.-abs(geometric.y);
   float foot=1.-smoothstep(.12,1.5,P.y+.41*(erosion.g-.5));
   float runs=smoothstep(.52,.88,erosion.r)*(.48+.52*erosion.g);
   float dirt=vertical*(.39*runs+.42*foot);
   dirt+=.38*erosion.b+.37*smoothstep(.54,.94,erosion.g);
   // Roof bleaching and flaking road paint use the same filtered atlas.
   float chips=smoothstep(.56,.82,erosion.g+.12*(pattern-.5));
   float fade=clamp(dirt*urbanWeights.x,0.,.84);
   if(P.y<.04&&geometric.y>.9)fade=urbanWeights.y*(.54*chips+.34*erosion.b+.095);
   albedo*=1.-vec3(.92,.97,1.)*fade;
   rough+=.11*fade;
   #endif
   float streak=detailed?texture2D(surfaceMap,q*vec2(1.34,.26)).b:pattern;
   float holes=smoothstep(.52,.69,dot(grainNormal,grainNormal));
   albedo*=max(.16,.76+pattern*.4+age*((streak-.44)*.82-.55*holes));
   n=bump(n,grainNormal*.62*relief);
 }else if(leaf){
   #ifdef URBAN
   float mottling=texture2D(urbanMap,(P.xz+P.y*.31)*.48).g;
   albedo*=mix(vec3(.51,.68,.56),vec3(1.25,1.12,.81),mottling);
   #endif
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
 #ifdef LOCAL_RADIANCE
 else if(road||k==15||k==17){
  float probeR=k==15?mix(rough,coatR,coat):rough;
  env=localReflection(reflected,probeR,env);
 }
 #endif
 vec3 giLight=skyRGB*skyTint*(.19+.33*max(n.y,0.));
 if(gi>.5){
   vec3 pos=(P+.13*geometric-vec3(0.,roomSize.y*.5,0.))/extent+.5;
   vec3 bounce=texture(probes,pos).rgb;
   if(directionality>0.&&detailed)bounce*=clamp(1.+directionality*dot(texture(momentMap,pos).xyz*2.-1.,n),.48,1.62);
   giLight+=bounce*bounceStrength*probeTint;
 }
 float ao=1.;
 if(occlusion>.5)ao=mix(.36,1.,smoothstep(.14,.88,texture(openSky,(P+.17*geometric)/roomSize+vec3(.5,0.,.5)).r));
 float contact=1.;
 #ifdef GROUND_CONTACT
 if(P.y<.52){
   vec2 p=P.xz*contactSettings.x;
   float fade=(1.-smoothstep(.44,.5,max(abs(p.x),abs(p.y))))*(1.-smoothstep(.21,.52,P.y));
   contact=mix(1.,texture2D(contactMap,p+.5).r,fade*contactSettings.y);
   // Keep direct light at open edges while anchoring dark tyre contacts.
   direct*=mix(.58,1.,contact);
 }
 #endif
 vec3 indirect=(diffuse*giLight*ambient*ao+env*schlick(f0,nv)*(1.-rough*.71))*contact;
 vec3 lit=indirect+direct*nl*directBRDF;
 if(coat>.001){
   float Fc=coat*(.04+.96*pow5(1.-nv));
   bool separateCoat=detailed;
   #ifdef LOCAL_RADIANCE
   separateCoat=separateCoat&&k!=15&&!road;
   #endif
   vec3 sheen=separateCoat?specularEnvironment(reflected,coatR):env;
   lit=lit*(1.-Fc)+Fc*sheen*(1.-coatR*.58);
   lit+=direct*nl*coat*(.04+.96*pow5(1.-vh))*specularDV(nh,nl,nv,coatR);
 }
 if(leaf)lit+=albedo*opt.x*direct*max(0.,dot(-n,light))*.78;
 #ifdef URBAN
 if(k==17&&st.x>=2.&&detailed&&urbanWeights.z>0.&&distance(P,cameraPosition)<61.)
   lit=roomBehindPane(geometric,v,env,lit,nv);
 #endif
 return lit;
}
`,Sa=io+`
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
 #ifdef LOCAL_RADIANCE
 env=localReflection(reflect(-v,n),b.w,env);
 #endif
 float alpha=sat(F/opacity);
 vec3 color=mix(b.rgb*mat.rgb*(skyRGB*.55+.08),env,alpha);
 vec3 h=normalize(v+light);
 float nl=sat(dot(n,light));
 color+=solarTint()*sunPower*nl*shadow(P)*o.y*specularDV(sat(dot(h,n)),nl,nv,b.w)/opacity;
 gl_FragColor=vec4(storeLight(haze(color,P)),opacity);
}
`;function za(a,e){const r=e.map(o=>{const i=Math.hypot(...o);if(!i||!Number.isFinite(i))throw Error("无效的 GI 光线方向");const s=1-(a[0]*o[0]+a[1]*o[1]+a[2]*o[2])/i;return 1/Math.max(1e-4,s)**2}),t=r.reduce((o,i)=>o+i,0);return r.map(o=>o/t)}function Pa(a,e,r){const{color:t,moment:o}=r;for(let i=0;i<t.length;i+=4){let s=0,n=0,c=0,d=0,l=0,f=0,u=0;for(let m=0;m<a.length;m++){const h=a[m],v=e[m],p=h.color[i]*v[0],g=h.color[i+1]*v[1],x=h.color[i+2]*v[2],w=.2126*p+.7152*g+.0722*x;s+=p,n+=g,c+=x,d+=w*h.moment[i],l+=w*h.moment[i+1],f+=w*h.moment[i+2],u+=w}t[i]=Math.min(255,Math.round(s)),t[i+1]=Math.min(255,Math.round(n)),t[i+2]=Math.min(255,Math.round(c)),t[i+3]=255,o[i]=u?Math.round(d/u):128,o[i+1]=u?Math.round(l/u):128,o[i+2]=u?Math.round(f/u):128,o[i+3]=255}}async function Da(a){const e=a.daylight;if(e&&(!a.direction||!e.suns.length))throw Error("昼夜 GI 需要方向探针和太阳采样");const r=c=>Ko(c,a.size),[t,o,...i]=await Promise.all([r(a.url),a.direction?r(a.direction):null,...e?[e.lamps,...e.suns].flatMap(c=>[r(c.url),r(c.direction)]):[]]),s=[],n=c=>c.image.data;if(e&&o){s.push({color:n(t).slice(),moment:n(o).slice()});for(let c=0;c<i.length;c+=2)s.push({color:n(i[c]),moment:n(i[c+1])})}return{bounce:t,direction:o,update(c){if(!e||!o)return;const d=za(c.sun,[...e.suns.map(u=>u.sun),...e.occluded??[]]),l=c.lamps,f=[c.sky,[l,l,l],...d.slice(0,e.suns.length).map(u=>c.solar.map(m=>u*m))];Pa(s,f,{color:n(t),moment:n(o)}),t.needsUpdate=o.needsUpdate=!0},dispose(){t.dispose(),o?.dispose();for(const c of i)c.dispose()}}}function Ra(a,e,r,t,o=[]){const i=s=>({url:a+s+".rgb",direction:a+s+".dir"});return{...i(""),size:e,extent:r,daylight:{occluded:o,lamps:i("-lamps"),suns:t.map((s,n)=>({sun:s,...i("-sun"+n)}))}}}const no=`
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
`;function Ca(){const a=[0,1].map(()=>new ve(1,1,{depthBuffer:!1,minFilter:Dt,magFilter:Dt})),e={autoMeter:{value:0},meterMap:{value:a[1].texture},meterTime:{value:new L(0,.55,.21)}},r=new q({uniforms:{...e,source:{value:null},scale:{value:new Q},limits:{value:new Q},packedLight:{value:0},first:{value:1}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:no+`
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
 }`,depthTest:!1,depthWrite:!1}),t=new ae(new Ee(2,2),r);t.frustumCulled=!1;let o=0,i=!1,s=!1;const n=e.meterTime.value;function c(){i=s=!1,e.autoMeter.value=0}return{uniforms:e,reset:c,get pending(){return s},step(d){s&&(n.x+=Math.max(0,d),n.x>=Math.max(n.y,n.z)&&(s=!1))},measure(d,l,f,u,m,h){if(!h?.autoExposure){c();return}const v=r.uniforms;v.source.value=f,v.scale.value.copy(u),v.packedLight.value=m,v.limits.value.set(h.minEV,h.maxEV),v.first.value=i?0:1;const p=d.getRenderTarget();d.setRenderTarget(a[o]),d.render(t,l),d.setRenderTarget(p),e.autoMeter.value=1,e.meterMap.value=a[o].texture,n.set(0,h.brighten,h.darken),s=i,i=!0,o=1-o},dispose(){t.geometry.dispose(),r.dispose();for(const d of a)d.dispose()}}}const Ot={neutral:{shadows:[1,1,1],highlights:[1,1,1],shoulder:0,vignette:0},coast:{shadows:[.79,1.01,1.13],highlights:[1.105,1.016,.878],shoulder:.44,vignette:.28},amber:{shadows:[.88,.94,1.06],highlights:[1.21,.976,.78],shoulder:.54,vignette:.36}};function La(a={}){const e={filmShadow:{value:new L(1,1,1)},filmSun:{value:new L(1,1,1)},filmControls:{value:new L(1,0,0)},filmViewport:{value:new Q(1,1)},balance:{value:new L(1,1,1)},grade:{value:new Q(1,1)}};function r(t){const{balance:o,contrast:i,saturation:s}=t;if(t.film!==void 0&&!Object.hasOwn(Ot,t.film))throw Error("Unknown film look");if(t.filmIntensity!==void 0){if(!Number.isFinite(t.filmIntensity)||!(t.filmIntensity>=0&&t.filmIntensity<=1))throw Error("Invalid film strength");e.filmControls.value.x=t.filmIntensity}if(t.film!==void 0){const n=Ot[t.film];e.filmShadow.value.fromArray(n.shadows),e.filmSun.value.fromArray(n.highlights),e.filmControls.value.y=n.shoulder,e.filmControls.value.z=n.vignette}o&&e.balance.value.set(...o),i!==void 0&&(e.grade.value.x=i),s!==void 0&&(e.grade.value.y=s)}return r(a),{uniforms:e,apply:r}}function gt(a){return no+`
varying float displayGain;
`+a.replace("void main(){","void main(){displayGain=autoMeter>.5?exp2(adaptedEV()):1.;")}const Be=`
uniform float ev, packedLight, bloom;
uniform vec3 balance;
uniform vec2 grade;
vec3 storeLight(vec3 c){
 c=clamp(c,0.,64.);
 return packedLight>.5?sqrt(c*.125):c;
}
vec3 readLight(vec3 c){return packedLight>.5?c*c*8.:c;}
`,Je=`
varying float displayGain;
uniform vec3 filmShadow,filmSun,filmControls;
uniform vec2 filmViewport;
vec3 displayLight(vec3 light){

 vec3 v=max(light*balance*displayGain*ev-.006,0.);
 if(filmControls.x*filmControls.y>0.){
   float luma=dot(v,vec3(.2126,.7152,.0722));
   vec3 split=mix(filmShadow,filmSun,smoothstep(.042,.65,luma));
   // Luminance-based shoulder maintains hue through bright, warm light.
   vec3 graded=v*split/(1.+filmControls.y*max(luma-.47,0.));
   vec2 uv=gl_FragCoord.xy*filmViewport-.5;
   graded*=1.-filmControls.z*smoothstep(.032,.49,dot(uv,uv));
   v=mix(v,graded,filmControls.x);
 }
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
`,so=`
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
`;function Fa(a){const e=new q({uniforms:a,depthWrite:!1,depthFunc:zo,vertexShader:`varying vec3 direction;
 void main(){
 vec2 xy=(position.xy+vec2(projectionMatrix[2].x,projectionMatrix[2].y))/vec2(projectionMatrix[0].x,projectionMatrix[1].y);
 direction=vec3(xy,-1.)*mat3(viewMatrix);
 gl_Position=vec4(position.xy,1.,1.);
 }`,fragmentShader:Be+so+`varying vec3 direction;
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
 }`}),r=new Oe;r.setAttribute("position",new pt([-1,-1,0,3,-1,0,-1,3,0],3));const t=new ae(r,e);return t.frustumCulled=!1,t.renderOrder=10,t}async function Ea(a,e,r,t){const o=r.irradiance,[i,s]=await Promise.all([o?Da(o):null,r.visibility?ea(r.visibility):null]),n=i?.bounce??null,c=i?.direction??null,d=new L(...r.sun).normalize(),l=new L(...r.room),f=Qo(a,e,d,t,l),u={skyDirection:{value:d.clone()},sunRGB:{value:new L(1,1,1)},skyRGB:{value:new L(1,1,1)},weatherSky:{value:new ue(2,0,1,0)},lampScale:{value:1},useSky:{value:0},probeTint:{value:new L(1,1,1)},openSky:{value:s},occlusion:{value:s?1:0},panel:{value:r.glass??null},glazing:{value:r.glass?1:0},windows:{value:new ue(...r.windows??[6,4.6,2.1,6.08])},depthMap:{value:f.target.depthTexture},sunMatrix:{value:f.matrix},probes:{value:n},momentMap:{value:c},directionality:{value:c?r.directionality??1.28:0},bounceStrength:{value:r.bounceStrength??.38},warmth:{value:r.warmth??0},ambient:{value:r.ambient??1},skyTint:{value:new L(...r.skyTint??[.44,.59,.72])},fogDensity:{value:r.fogDensity??.004},light:{value:d},roomSize:{value:l},extent:{value:new L(...o?.extent??r.room)},gi:{value:n?1:0},air:{value:r.shafts??.45},ev:{value:r.exposure??1.02},sunPower:{value:r.sunPower??5.85},bloom:{value:r.bloom??.085},softness:{value:(r.shadowRadius??.54)/t}};return{uniforms:u,applySky(m){const{sun:h,sky:v,solar:p,daylight:g,lamps:x,dusk:w,cloud:y,turbidity:M}=m;return u.skyDirection.value.set(...h),u.sunRGB.value.set(...p),u.skyRGB.value.set(...v),u.weatherSky.value.set(M,y,g,w),u.lampScale.value=x,u.useSky.value=1,o?.daylight||u.probeTint.value.set(...v),i?.update(m),p[0]<=0||d.distanceToSquared(u.skyDirection.value)<1e-10?!1:(d.copy(u.skyDirection.value),f.update(),!0)},restore(){f.update()},dispose(){f.dispose(),i?.dispose(),s?.dispose(),r.glass?.dispose()}}}const Ta=so+`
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
#ifdef URBAN
uniform vec4 urbanWeights;
#endif
vec3 haze(vec3 color,vec3 p){
 #ifdef URBAN
 vec3 ray=p-cameraPosition;
 float d=max(.001,length(ray));
 float low=exp2(-.025*max(0.,(cameraPosition.y+p.y)*.5));
 float path=max(0.,d-24.)*smoothstep(26.,88.,d);
 float forward=max(0.,dot(ray/d,skyDirection));
 forward*=forward;
 float depth=fogDensity*path*(1.+low*(2.+weatherSky.x*.93));
 vec3 airColor=skyRGB*vec3(.31,.365,.428)+sunRGB*(.047+.62*forward*forward*forward);
 vec3 distant=mix(color,airColor,1.-exp(-depth));
 float baseFog=1.-exp(-fogDensity*d);
 return mix(mix(color,vec3(.25,.32,.36)*skyRGB,baseFog),distant,urbanWeights.w);
 #else
 float fog=1.-exp(-fogDensity*distance(p,cameraPosition));
 return mix(color,vec3(.25,.32,.36)*skyRGB,fog);
 #endif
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
`,Aa=`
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
`,ft=`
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
}`,Se=`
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
`+Be+Ta;function ja(a,e=!1){return Se+(e?wt:oa+Aa)+(a?ro:"")+`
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
 ${a?`
 if(k>=13&&k<=19){
  gl_FragColor=vec4(storeLight(haze(pbrShade(k,n,v,uv),P)),1.);
  return;
 }`:""}
 ${e?"":Na}
}`}const Na=`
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
`,Oa=Se+`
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
}`,Ba=Be+Je+`
varying vec2 st;
uniform sampler2D image,scatterMap;
uniform vec2 viewScale;
void main(){
 vec4 c=texture2D(image,st*viewScale);
 if(c.a<.01){gl_FragColor=vec4(0.,0.,0.,1.);return;}
 gl_FragColor=vec4(sceneColor(c.rgb,texture2D(scatterMap,st).rgb),1.);
}`;function Bt(a){if(!Number.isFinite(a)||a<.1||a>3)throw Error("Traffic speed must be 0.1–3");return a}function Ga(a){const{lanes:e,period:r}=a;if(a.playing!==void 0&&typeof a.playing!="boolean"||!Number.isFinite(r)||r<=0||!Array.isArray(e))throw Error("Invalid traffic plan");const t=e.flatMap(({from:f,to:u,passes:m})=>{if(f.length!==2||u.length!==2||![...f,...u].every(Number.isFinite)||!Array.isArray(m))throw Error("Invalid lane");const h=u[0]-f[0],v=u[1]-f[1],p=Math.atan2(h,v);if(Math.hypot(h,v)<5)throw Error("Lane too short");return m.map(({at:g,color:x})=>{if(!Number.isFinite(g)||!/^#[a-f0-9]{6}$/i.test(x))throw Error("Invalid traffic pass");return{x:f[0],z:f[1],dx:h,dz:v,angle:p,at:g,color:x}})});if(!t.length||t.length>128)throw Error("Expected 1–128 vehicles");let o=0,i=a.playing??!0,s=Bt(a.speed??1);const n=new Set;function c(){for(const f of n)f()}const d=f=>f-Math.floor(f);function l(f,u={x:0,z:0,angle:0}){const m=t[f],h=d((o-m.at)/r+.5);return u.x=m.x+m.dx*h,u.z=m.z+m.dz*h,u.angle=m.angle,u}return{get playing(){return i},get seconds(){return o},get speed(){return s},count:t.length,color:f=>t[f].color,pose:l,play(){i=!0,c()},pause(){i=!1,c()},setSpeed(f){s=Bt(f),c()},seek(f){if(!Number.isFinite(f))throw Error("Invalid traffic time");o=d(f/r)*r,c()},advance(f){if(!Number.isFinite(f)||f<0)throw Error("Invalid step");i&&(o=(o+f*s)%r)},subscribe(f){return n.add(f),()=>n.delete(f)}}}const lo="if(texture2D(backdropDepth,viewScale*gl_FragCoord.xy/resolution).r<gl_FragCoord.z)discard;",Ia=`
 attribute vec4 surface;
 varying vec3 P,N;
 varying vec4 mat;
 varying vec2 st;
 void main(){
  vec3 local=position,normalLocal=normal;
  // The kit wheels have a rolling radius of 345 mm. Rotate the hub and
  // tread around the axle using signed lane distance, also when seeking.
  vec2 axle=vec2(.345,position.z>0.?1.346:-1.357);
  if(abs(position.x)>.76&&length(position.yz-axle)<.346){
   float a=dot(instanceMatrix[3].xz,instanceMatrix[2].xz)/.345;
   mat2 spin=mat2(cos(a),sin(a),-sin(a),cos(a));
   local.yz=axle+spin*(position.yz-axle);
   normalLocal.yz=spin*normalLocal.yz;
  }
  P=(instanceMatrix*vec4(local,1.)).xyz;
  N=mat3(instanceMatrix)*normalLocal;
  st=uv;mat=surface;
  if(surface.w==15.&&surface.g>.15)mat.rgb*=instanceColor;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,qa=Se+wt+ro+Je+`
 uniform sampler2D backdropDepth;
 void main(){
  ${lo}
  vec3 n=normalize(N),v=normalize(cameraPosition-P);
  vec3 axis=abs(n);
  vec2 uv=axis.y>.7?P.xz:axis.x>.7?P.zy:P.xy;
  int k=int(mat.w+.5);
  vec3 c=k==6?vec3(.91,.75,.53)*(.46+lampScale*3.):pbrShade(k,n,v,uv);
  gl_FragColor=vec4(displayLight(haze(c,P)+texture2D(scatterMap,gl_FragCoord.xy/resolution).rgb),1.);
 }`,Gt=`
 #ifndef LIGHTS
 uniform vec3 light,sunRGB;
 uniform mat4 sunMatrix;
 uniform highp sampler2DShadow depthMap;
 #endif
 varying vec2 panelUV;
 varying vec3 tint;
 void main(){
  vec3 local=position;
  #ifdef LIGHTS
   panelUV=uv;
   tint=instanceColor;
  #else
   vec3 center=instanceMatrix[3].xyz;
   vec3 uvz=(sunMatrix*vec4(center+vec3(0.,.73,0.),1.)).xyz*.5+.5;
   float visibility=texture(depthMap,vec3(uvz.xy,uvz.z-.00038));
   vec2 projectionOffset=-vec2(dot(light,instanceMatrix[0].xyz),dot(light,instanceMatrix[1].xyz))*1.24/max(.32,light.y);
   local.xy+=.5*projectionOffset+sign(local.xy)*abs(projectionOffset)*.5;
   panelUV=local.xy;
   tint=vec3(projectionOffset,visibility*min(1.,sunRGB.r*1.5));
  #endif
  gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(local,1.);
 }`,It=`
 uniform sampler2D backdropDepth;
 uniform vec2 resolution,viewScale;
 varying vec2 panelUV;
 varying vec3 tint;
 void main(){
  ${lo}
  vec2 q=abs(panelUV-.5);
  #ifdef LIGHTS
  gl_FragColor=vec4(mix(vec3(.039,.053,.061),tint,1.-smoothstep(.32,.44,length(q))),1.);
  #else
  vec2 body=abs(panelUV)/vec2(1.54,2.87);
  float a=1.-smoothstep(.54,1.,max(body.x,body.y)+.14*min(body.x,body.y));
  // Sweep a softened footprint along the projected sunlight direction.
  float t=clamp(dot(panelUV,tint.xy)/max(.001,dot(tint.xy,tint.xy)),0.,1.);
  vec2 hit=abs(panelUV-t*tint.xy);
  float silhouette=1.-smoothstep(-.21,.25,max(hit.x-.92,hit.y-1.96));
  gl_FragColor=vec4(.022,.027,.033,max(.72*a,.49*silhouette*tint.z));
  #endif
 }`;function Ua(a,e,r,t){const o=Ga(a),i=new te,s=new te().makeRotationX(-Math.PI/2),n=new ut(a.geometry,new q({uniforms:r,defines:t,vertexShader:gt(Ia),fragmentShader:qa}),o.count),c=new ut(new Ee(3.16,5.87),new q({uniforms:r,vertexShader:Gt,fragmentShader:It,transparent:!0,depthWrite:!1}),o.count),d=a.signals?new ut(new Ee(.35,.35),new q({uniforms:r,defines:{LIGHTS:1},vertexShader:Gt,fragmentShader:It}),12):null,l=d?[n,c,d]:[n,c];for(const p of l)p.frustumCulled=!1,e.add(p);for(let p=0;p<o.count;p++)n.setColorAt(p,new ce(o.color(p)));for(const p of[n,c])p.instanceMatrix.setUsage($t);const f=new ce(.036,.046,.054),u=[new ce(1,.043,.014),new ce(1,.66,.04),new ce(.035,.9,.44)];if(d)for(let p=0;p<4;p++){const g=p*Math.PI/2;for(let x=0;x<3;x++)i.makeRotationY(g).multiply(new te().makeTranslation(-4.33,5.73-.39*x,-9.778)),d.setMatrixAt(p*3+x,i)}const m={x:0,z:0,angle:0};let h=-1;function v(){if(h!==o.seconds){h=o.seconds;for(let p=0;p<o.count;p++){const{x:g,z:x,angle:w}=o.pose(p,m);i.makeRotationY(w).setPosition(g,.025,x),n.setMatrixAt(p,i),c.setMatrixAt(p,i.multiply(s).setPosition(g,.046,x))}if(n.instanceMatrix.needsUpdate=c.instanceMatrix.needsUpdate=!0,d){for(let p=0;p<4;p++){const g=(o.seconds/a.period+.125+p%2*.5)%1,x=g<.345?2:g<.41?1:0;for(let w=0;w<3;w++)d.setColorAt(p*3+w,w===x?u[w]:f)}d.instanceColor.needsUpdate=!0}}}return v(),{control:o,sync:v,dispose(){for(const p of l)e.remove(p),p.dispose(),p.material.dispose(),p.geometry.dispose()}}}const qt=Object.freeze({aging:.85,grime:.9,interiors:.92,haze:.78});function Wa(a={}){const e={...qt},r=new ue,t=new Set;function o(i){for(const[s,n]of Object.entries(i))if(!Object.hasOwn(e,s)||!Number.isFinite(n)||n<0||n>1)throw Error("Invalid urban parameter "+s);Object.assign(e,i),r.set(e.aging,e.grime,e.interiors,e.haze);for(const s of t)s()}return o(a),{read:()=>({...e}),set:o,reset:()=>o(qt),weights:r,subscribe(i){return t.add(i),()=>t.delete(i)}}}async function _a(a){const e=a?Wa(a.settings):void 0,r=a?await Ae(a.map):null,t={};return a&&(t.URBAN=1),{controls:e,defines:t,uniforms:{urbanMap:{value:r},urbanWeights:{value:e?.weights??new ue}},dispose(){r?.dispose()}}}async function Va(a={}){const{radiance:e,groundOcclusion:r}=a,t=(c=1)=>Number.isFinite(c)&&c>=0&&c<=1;if(e&&(!t(e.strength)||e.position.length!==3||e.halfSize.length!==3||!e.position.every(Number.isFinite)||!e.halfSize.every(c=>Number.isFinite(c)&&c>0)))throw Error("Invalid radiance probe");if(r&&(!t(r.strength)||!(r.span>0&&Number.isFinite(r.span))))throw Error("Invalid contact field");async function o(c,d){const l=await Ae(c);return l.flipY=!1,l.wrapT=Rt,d||(l.wrapS=Rt),l}const[i,s]=await Promise.all([e?o(e.url,!0):null,r?o(r.url,!1):null]),n={};return e&&(n.LOCAL_RADIANCE=1),r&&(n.GROUND_CONTACT=1),{defines:n,uniforms:{localProbe:{value:i},probeOrigin:{value:new L(...e?.position??[0,0,0])},probeRadius:{value:new L(...e?.halfSize??[1,1,1])},localGain:{value:e?.strength??1},contactMap:{value:s},contactSettings:{value:new Q(1/(r?.span??1),r?.strength??1)}},dispose(){i?.dispose(),s?.dispose()}}}const co=new WeakMap;function Ya(a){let e=0,r=0,t=0;if(a instanceof yt){const d=a.parameters;e=d.radialSegments,r=d.heightSegments,d.openEnded||(t=+(d.radiusTop>0)+ +(d.radiusBottom>0))}else if(a instanceof Fe)e=a.parameters.tubularSegments,r=a.parameters.radialSegments;else if(a instanceof vt)e=a.parameters.radialSegments,r=a.parameters.tubularSegments;else if(a instanceof Ct)e=a.parameters.widthSegments,r=a.parameters.heightSegments;else return[];const o=a.attributes.position;if((e+1)*(r+1)+t*(e*2+1)!==o.count)return[];const i=[],s=new L,n=new L,c=new L;for(const d of[2,4]){const l=e>=4*d?d:1,f=(a instanceof Fe||a instanceof Ct)&&r>=4*d?d:1;if(l===1&&f===1)continue;const u=new Uint32Array(o.count);let m=0,h=0;const v=(x,w,y,M)=>(s.fromBufferAttribute(o,x-w*y),n.fromBufferAttribute(o,x+(M-w)*y),c.fromBufferAttribute(o,x).distanceTo(s.lerp(n,w/M)));for(let x=0;x<=r;x++)for(let w=0;w<=e;w++){const y=x*(e+1)+w,M=w===e?0:w%l,C=x===r?0:x%f;u[y]=y-M-C*(e+1),M&&(m=Math.max(m,v(y,M,1,Math.min(l,e-w+M)))),C&&(h=Math.max(h,v(y,C,e+1,Math.min(f,r-x+C))))}for(let x=0;x<t;x++){const w=(e+1)*(r+1)+x*(e*2+1);for(let y=0;y<e;y++)u[w+y]=w;for(let y=0;y<=e;y++)u[w+e+y]=w+e+y-(y===e?0:y%l)}const p=a.index.array,g=[];for(let x=0;x<p.length;x+=3){const w=u[p[x]],y=u[p[x+1]],M=u[p[x+2]];w!==y&&y!==M&&M!==w&&g.push(w,y,M)}g.length>0&&g.length<(i.at(-1)?.indices.length??p.length)&&i.push({indices:g,errorMeters:m+h})}return i}function Ha(a,e,r){let t=0,o=0;const i=[];for(const[s,n]of e.entries()){n.computeBoundingSphere();const c=a.index.array.subarray(o,o+n.index.count),d=[{indices:c,errorMeters:0}];for(const l of r[s]??Ya(n)){const{indices:f,errorMeters:u}=l;if(f.length%3||!f.length||f.length>=d.at(-1).indices.length||!Number.isFinite(u)||u<d.at(-1).errorMeters)throw Error("Invalid LOD level");const m=Uint32Array.from(f,h=>{if(!Number.isInteger(h)||h<0||h>=n.attributes.position.count)throw Error("Invalid LOD index");return h+t});d.push({indices:m,errorMeters:u})}i.push({bounds:n.boundingSphere,levels:d}),t+=n.attributes.position.count,o+=c.length}co.set(a,i)}function Ut(a,e={}){const r=co.get(a);if(!r||!a.index)return;const t=new Oe;for(const[f,u]of Object.entries(a.attributes))t.setAttribute(f,u);const o=a.index.clone().setUsage($t);t.setIndex(o);const i=new Int16Array(r.length).fill(-2),s=new Po,n=new te,c=new L,d=o.count/3,l={total:d,triangles:d,coarse:0,culled:0};return{geometry:t,stats:l,update(f,u,m=e.errorPixels??.72,h=!0){f.updateMatrixWorld(),n.copy(f.projectionMatrix),n.elements[0]*=.99,n.elements[5]*=.99,s.setFromProjectionMatrix(n.multiply(f.matrixWorldInverse));const v=.5*u*f.projectionMatrix.elements[5];let p=!1;l.culled=l.coarse=0;for(let g=0;g<r.length;g++){const{bounds:x,levels:w}=r[g];let y=0;if(h&&e.cull!==!1&&!s.intersectsSphere(x))y=-1,l.culled++;else if(h&&w.length>1&&m>0){c.copy(x.center).applyMatrix4(f.matrixWorldInverse);const M=Math.max(f.near,-c.z-x.radius),C=m*M/v;for(let k=1;k<w.length&&!(w[k].errorMeters>C*(i[g]>=k?1:.82));k++)y=k;y>0&&l.coarse++}y!==i[g]&&(p=!0,i[g]=y)}if(p){let g=0;for(let x=0;x<r.length;x++)if(i[x]>=0){const w=r[x].levels[i[x]].indices;o.array.set(w,g),g+=w.length}t.setDrawRange(0,g),o.clearUpdateRanges(),g&&o.addUpdateRange(0,g),o.needsUpdate=!0,l.triangles=g/3}return p},dispose(){t.dispose()}}}function $a({width:a,length:e,level:r}){const t=new te,o=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([n,c])=>new ue(n*a/2,r,c*e/2,1)),i=o.map(n=>n.clone()),s=new ue;return(n,c)=>{n.updateMatrixWorld(),t.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let d=1,l=0,f=1,u=0;function m(y){const M=.5+.5*y.x/y.w,C=.5-.5*y.y/y.w;d=Math.min(d,M),l=Math.max(l,M),f=Math.min(f,C),u=Math.max(u,C)}for(let y=0;y<4;y++)i[y].copy(o[y]).applyMatrix4(t);for(let y=0;y<4;y++){const M=i[y],C=i[(y+1)%4];M.w>=n.near&&m(M),M.w<n.near!=C.w<n.near&&m(s.lerpVectors(M,C,(n.near-M.w)/(C.w-M.w)))}if(d>=1||f>=1||l<=0||u<=0||l<=d||u<=f)return!1;const{z:h,w:v}=c.viewport,p=Math.max(0,Math.floor((d-.045)*h)-2),g=Math.max(0,Math.floor((f-.065)*v)-2),x=Math.min(h,Math.ceil((l+.045)*h)+2),w=Math.min(v,Math.ceil((u+.065)*v)+2);return c.scissor.set(p,g,x-p,w-g),c.scissorTest=!0,!0}}const Xa=[[-.29,-.22],[.29,.22],[-.22,.35],[.22,-.35],[.46,-.08],[-.46,.08],[.06,.46],[-.06,-.46],[0,0]];function Ka(a,e){return e?9:a?3:5}class Ja{targets=[0,1].map(()=>new ve(1,1,{depthBuffer:!1}));next=0;previous=new te;vp=new te;original=new te;valid=!1;phase=0;count=0;uniforms={historyMap:{value:this.targets[1].texture},reprojection:{value:new te},historyWeight:{value:0},reproject:{value:0},jitter:{value:new Q}};get pending(){return this.count>0}get target(){return this.targets[this.next]}reset(e=!1){if(this.valid=!1,this.phase=this.count=0,e)for(const r of this.targets)r.setSize(1,1)}begin(e,r,t,o,i){e.updateMatrixWorld(),this.original.copy(e.projectionMatrix),this.vp.multiplyMatrices(this.original,e.matrixWorldInverse);const s=this.uniforms,n=this.valid&&!this.vp.equals(this.previous);s.reproject.value=n?1:0,s.historyWeight.value=this.valid?n?.72:this.phase/(this.phase+1):0,n&&s.reprojection.value.copy(this.vp).invert().premultiply(this.previous),i?this.count=o:this.count===0&&(this.count=o);const c=i?this.phase%(o-1):o-this.count,[d,l]=Xa[c===o-1?8:c];s.jitter.value.set(d/r,l/t),e.projectionMatrix.elements[8]+=2*d/r,e.projectionMatrix.elements[9]+=2*l/t,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),this.target.setSize(r,t),s.historyMap.value=this.targets[1-this.next].texture,i||this.count--,this.phase=i?(this.phase+1)%(o-1):Math.min(o-1,c+1)}finish(e){this.previous.copy(this.vp),this.valid=!0,this.next=1-this.next,e.projectionMatrix.copy(this.original),e.projectionMatrixInverse.copy(this.original).invert()}dispose(){for(const e of this.targets)e.dispose()}}const Qa=Be+`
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
}`;class Za{elapsed=0;times=[];reset(){this.elapsed=0,this.times.length=0}sample(e){if(e<=0){this.reset();return}if(this.elapsed+=e,this.times.push(e*1e3),this.elapsed<1.35)return;const r=this.times.length/this.elapsed;this.times.sort((o,i)=>o-i);const t=this.times[Math.ceil(.95*this.times.length)-1];return this.reset(),{fps:r,p95:t}}}function ei(a,e){const r=new Float32Array((e?640:1560)*3);let t=28;const o=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let n=0;n<r.length;n+=3)r.set([o()*16-8,o()*6.6+.56,o()*34-17],n);const i=new Oe;i.setAttribute("position",new Xt(r,3));const s=new q({uniforms:a,transparent:!0,blending:Do,depthTest:!1,depthWrite:!1,vertexShader:`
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
    }`});return new Ro(i,s)}const ti=Se+`
void main(){
 vec2 q=(st*2.-1.)*basin.xy;
 vec3 p=vec3(q.x,basin.z,q.y);
 float sun=shadow(p);
 gl_FragColor=vec4(sun*transmission(p)*.6,sun);
}`,oi=Se+Je+`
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
}`;async function ai(a,e){const{fov:r=64,portraitFov:t=e.lens?r:78,far:o=90}=e.lens??{};if(![r,t].every(z=>z>0&&z<180&&Number.isFinite(z))||!(o>0&&Number.isFinite(o)))throw Error("Invalid lens");const i=e.pbr?.reflection;if(i&&(e.pool||!Number.isFinite(i.width)||!Number.isFinite(i.length)||!(i.width>0&&i.length>0&&Number.isFinite(i.level))))throw Error("需要单个有效水平反射面，不能与水池同时启用");if(e.traffic&&!e.pbr)throw Error("Traffic requires PBR");const s=e.pbr?wa(e.pbr.profile):void 0,n=new Set;if(s){const z=e.geometry.attributes.surface;for(let I=0;I<z.count;I++)n.add(z.getW(I))}const c=!!s&&[...n].every(z=>z===6||z>=13&&z<=19);function d(){const z=s?.uniforms.pbrLayer.value;return z&&(n.has(Me.wetAsphalt)&&z[0].x>0||n.has(Me.puddle)&&z[1].x>0)}const l=matchMedia("(pointer: coarse)").matches||innerWidth<700,f=e.pool??{width:0,length:0,level:-100,depth:1},u=new Co({canvas:a,powerPreference:"high-performance",alpha:!1,antialias:!1});u.info.autoReset=!1;const m=new Lo(r,1,o/1800,o),h=m.clone(),v=new Lt;v.background=new ce(11389646);const p=new ae(e.geometry,new q),g=Ho(e.environment),x=e.environment?g.sample():null,w=x&&x.solar[0]>0?{...e.lighting,sun:x.sun}:e.lighting,[y,M,C,k,F]=await Promise.all([Ea(u,p,w,l?1536:3072),ta(e.materials,c&&!!e.pbr?.map),e.pbr?.map?Ae(e.pbr.map):null,Va(e.pbr),_a(e.urban)]),T=e.detail===!1?void 0:Ut(e.geometry,e.detail),A=(e.pool||i)&&e.detail!==!1?Ut(e.geometry,e.detail):void 0;T&&(p.geometry=T.geometry);const D=new Ja,b=u.extensions.has("EXT_color_buffer_float")||u.extensions.has("EXT_color_buffer_half_float"),S=Ca();let j=e.environment?g.read():null,U=!!j;const X=La(e.look),ge={value:1},uo=$a(i??f);let Ge=!1;const _=new ve(1,1),O=new ve(1,1,{depthTexture:new Ht(1,1)}),ze=new ve(1,1,{depthBuffer:!1}),Pe=new Lt,Ie={value:new Q(1,1)},K=new ae(new Ee(2,2),new q({uniforms:{viewScale:Ie,packedLight:ge,...X.uniforms,...S.uniforms,ev:y.uniforms.ev,image:{value:O.texture},scatterMap:{value:ze.texture}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Ba,depthTest:!1,depthWrite:!1}));K.frustumCulled=!1,K.renderOrder=-1,Pe.add(K);const Qe=new ve(l?256:512,l?640:1280,{depthBuffer:!1,generateMipmaps:!0,minFilter:Ke}),xe=f.ior??1.333;if(!(xe>1&&f.depth>0))throw Error("Invalid water depth or refractive index");const ne=y.uniforms.light.value,kt=Math.sqrt(xe*xe-1+ne.y*ne.y),P={sunSlope:{value:new Q(ne.x/kt,ne.z/kt)},sunOnPool:{value:Qe.texture},viewScale:Ie,mirrorScale:{value:new Q(1,1)},...X.uniforms,...S.uniforms,...y.uniforms,...M.uniforms,...s?.uniforms,...k.uniforms,...F.uniforms,surfaceMap:{value:C??M.uniforms.reliefMap.value},planarActive:{value:0},planarLevel:{value:i?.level??-100},pavementMirror:{value:null},studioStrength:{value:e.pbr?.studio??0},packedLight:ge,fine:{value:1},aa:{value:1},refraction:{value:1},waterDepth:{value:f.depth},ior:{value:xe},lanePitch:{value:f.lanePitch??2.8},absorption:{value:new L(...f.absorption??[.44,.132,.075])},basin:{value:new L(f.width*.5,f.length*.5,f.level)},slopes:{value:Zo()},samples:{value:24},inverseVP:{value:new te},roomColor:{value:O.texture},scatterMap:{value:ze.texture},backdropDepth:{value:O.depthTexture},clipWater:{value:-100},time:{value:0},reflections:{value:1},resolution:{value:new Q},mirror:{value:_.texture}},qe=new ae(K.geometry,new q({uniforms:{image:{value:O.texture},...D.uniforms,packedLight:ge,...X.uniforms,ev:P.ev,backdropDepth:P.backdropDepth,resolution:P.resolution,scatterMap:P.scatterMap},vertexShader:K.material.vertexShader,fragmentShader:Qa,depthTest:!1,depthWrite:!1}));qe.frustumCulled=!1;const Ue=new q({uniforms:{...X.uniforms,...S.uniforms,ev:P.ev,image:{value:D.target.texture}},vertexShader:K.material.vertexShader,fragmentShader:Be+Je+`varying vec2 st;uniform sampler2D image;
       void main(){
         vec3 v=texture2D(image,st).rgb;v*=v;
         gl_FragColor=vec4(displayLight(v/max(vec3(.015625),1.-v)),1.);
       }`,depthTest:!1,depthWrite:!1}),De=K.material,Ze=new ae(K.geometry,new q({vertexShader:K.material.vertexShader,fragmentShader:Oa,uniforms:P,depthTest:!1,depthWrite:!1}));Ze.frustumCulled=!1,De.vertexShader=gt(De.vertexShader),Ue.vertexShader=De.vertexShader,p.material.dispose(),p.material=new q({uniforms:P,vertexShader:ft,defines:s?{OPAQUE_PBR:1,...k.defines,...F.defines}:{},fragmentShader:ja(!!s,c),side:Ft});const et=e.traffic?Ua(e.traffic,Pe,P,{...k.defines,...F.defines}):void 0,ye=Fa(P);ye.visible=!!j,v.add(p);const tt=s?ka(e.geometry):void 0,ot=tt?new ae(tt,new q({uniforms:P,vertexShader:ft,defines:{...k.defines,...F.defines},fragmentShader:Se+Sa,transparent:!0,depthWrite:!1,side:Ft})):void 0;ot&&v.add(ot),e.skyBackground!==!1&&v.add(ye);const oe=new ae(new Ee(f.width,f.length),new q({uniforms:P,vertexShader:gt(ft),fragmentShader:oi}));oe.rotation.x=-Math.PI/2,oe.position.y=f.level,e.pool&&Pe.add(oe);const We=ei(P,l);Pe.add(We);const at=new ae(K.geometry,new q({uniforms:P,vertexShader:qe.material.vertexShader,fragmentShader:ti,depthTest:!1,depthWrite:!1}));at.frustumCulled=!1;function it(){e.pool&&(u.setRenderTarget(Qe),u.render(at,m),u.setRenderTarget(null))}j||it();const rt=new Za;let _e=1,E="auto",de=1,V=0,nt=!1,st=!1;const fo=F.controls?.subscribe(()=>{V=0,D.reset()}),ho=s?.subscribe(()=>{st=!0,V=0,D.reset()}),mo=g.subscribe(()=>{const z=g.read();j&&Object.keys(z).every(I=>z[I]===j[I])||(j=z,U=!0)});function po(){if(!U)return;if(U=!1,y.applySky(g.sample())||!ye.visible||V===0){const I=Math.sqrt(xe*xe-1+ne.y*ne.y);P.sunSlope.value.set(ne.x/I,ne.z/I),it()}ye.visible=!0,D.reset(),V=0}let fe=!1,lt=!!T;function Ve(){D.reset();const z=b&&E!=="eco"&&(!l||E==="high"),I=Math.min(u.capabilities.getMaxAnisotropy()||1,E==="eco"?1:E==="high"?8:l?2:4,e.materials.anisotropy??8);M.filter(I),C&&C.anisotropy!==I&&(C.anisotropy=I,C.needsUpdate=!0);const be=E==="eco"||l&&E!=="high";be!==!!oe.material.defines.LIGHT_WATER&&(oe.material.defines.LIGHT_WATER=be,oe.material.needsUpdate=!0),ge.value=z?0:1;for(const H of[_,O]){const Ye=z?Fo:Eo;H.texture.type!==Ye&&(H.dispose(),H.texture.type=Ye)}const we=Math.max(1,a.clientWidth),Z=Math.max(1,a.clientHeight);m.aspect=we/Z,m.fov=m.aspect<.75?t:r,m.updateProjectionMatrix();const Re=Math.min(devicePixelRatio,2,Math.sqrt((E==="high"?33e5:E==="eco"?57e4:l?11e5:215e4)/we/Z))*de;u.setSize(Math.round(we*Re),Math.round(Z*Re),!1),u.getDrawingBufferSize(P.resolution.value),X.uniforms.filmViewport.value.set(1/a.width,1/a.height),O.setSize(a.width,a.height);const Ce=E==="high"?.4:E==="eco"?.16:l?.225:.28;ze.setSize(Math.max(1,Math.floor(a.width*Ce)),Math.max(1,Math.floor(a.height*Ce))),P.samples.value=E==="high"?44:E==="eco"?14:l?22:32;const Y=E==="high"?.72:E==="eco"?.26:l?.415:.55;_.setSize(Math.max(1,Math.floor(a.width*Y)),Math.max(1,Math.floor(a.height*Y))),V=0}const Mt=new ResizeObserver(Ve);Mt.observe(a),Ve();function St(z){z.preventDefault(),nt=!0}function zt(){p.geometry=e.geometry,S.reset(),y.restore(),T&&(p.geometry=T.geometry),it(),D.reset(),V=0,nt=!1}a.addEventListener("webglcontextlost",St),a.addEventListener("webglcontextrestored",zt);const ct=new L;function vo(z,I,be=!1,we=z||1/60){if(nt)return;_e!==de&&(de=_e,Ve()),g.advance(Math.min(we,.25),E==="eco"?3:l?5:10),S.step(we),po(),P.time.value+=Math.min(z,.08),u.info.reset();const Z=I||V===0||fe;I&&!be&&D.reset();const Pt=!Z&&D.pending;if(Z){fe=l&&(be||st)&&E!=="high",st=!1;const Y=fe?E==="eco"?.66:.73:1;for(const H of[O,_]){const Ye=Math.max(1,Math.round(H.width*Y)),go=Math.max(1,Math.round(H.height*Y));H.viewport.set(0,0,Ye,go),H.scissor.copy(H.viewport),H.scissorTest=fe}P.mirrorScale.value.set(_.viewport.z/_.width,_.viewport.w/_.height),Ie.value.set(O.viewport.z/O.width,O.viewport.w/O.height)}P.fine.value=fe||E==="eco"?0:1,Z&&(Ge=!!(e.pool||i&&d())&&m.position.y>(i??f).level&&uo(m,_),oe.visible=!!e.pool&&Ge,P.planarActive.value=0,P.pavementMirror.value=null);const Re=(e.detail?e.detail.errorPixels:void 0)??(E==="high"?.45:E==="eco"?1:.72);if(Z&&T?.update(m,O.viewport.w,Re,lt),Ge&&P.reflections.value&&Z&&(h.copy(m),h.position.y=(i??f).level*2-m.position.y,m.getWorldDirection(ct),ct.y*=-1,h.lookAt(ct.add(h.position)),P.clipWater.value=i?i.level+.002:oe.position.y,A&&(A.update(h,_.viewport.w,Re,lt),p.geometry=A.geometry),u.setRenderTarget(_),u.render(v,h),p.geometry=T?.geometry??e.geometry,u.setRenderTarget(null),P.clipWater.value=-100,i&&(P.planarActive.value=1,P.pavementMirror.value=_.texture)),Z||Pt){const Y=P.aa.value>0&&!fe&&E!=="eco";Y?D.begin(m,a.width,a.height,Ka(l,E==="high"),be):D.reset(P.aa.value===0),u.setRenderTarget(O),u.render(v,m),Z&&(P.inverseVP.value.multiplyMatrices(m.matrixWorld,m.projectionMatrixInverse),S.measure(u,m,O.texture,Ie.value,ge.value,j),u.setRenderTarget(ze),u.render(Ze,m)),Y&&(u.setRenderTarget(D.target),u.render(qe,m),Ue.uniforms.image.value=D.target.texture,D.finish(m)),K.material=Y?Ue:De,u.setRenderTarget(null)}We.visible=P.sunRGB.value.x>.05&&E!=="eco"&&P.air.value>0,et?.sync(),u.render(Pe,m),V++;const Ce=rt.sample(z);if(Ce){const{fps:Y,p95:H}=Ce;return E==="auto"&&V>8&&(_e=Y<42?Math.max(.62,de-.1):Y>56&&H<22?Math.min(1,de+.05):de),{fps:Math.round(Y),p95:H,shaded:[O.viewport.z,O.viewport.w],...u.info.render}}}return{camera:m,u:P,render:vo,environment:g,pbr:s,urban:F.controls,traffic:et?.control,get trafficHz(){return E==="eco"?15:l?24:30},art:ca(P,()=>{V=0,D.reset()}),setLook(z){X.apply(z),V=0,D.reset()},setDetail(z){lt=z,V=0,D.reset()},get details(){return{primary:T?.stats,reflection:Ge&&P.reflections.value?A?.stats:void 0}},get hdrFormat(){return ge.value?"HDR · 8 位压缩":"HDR · 16 位浮点"},get needsRedraw(){return V===0||fe||D.pending||S.pending||U||g.playing},resetStats(){rt.reset()},setQuality(z){rt.reset(),_e=1,E=z,D.reset(z==="eco"),de=1,Ve()},dispose(){mo(),ho?.(),ot?.material.dispose(),tt?.dispose(),et?.dispose(),fo?.(),F.dispose(),k.dispose(),C?.dispose(),Mt.disconnect(),T?.dispose(),A?.dispose(),a.removeEventListener("webglcontextlost",St),a.removeEventListener("webglcontextrestored",zt);for(const z of[S,ye.geometry,ye.material,at.material,Qe,M,y,D,_,O,We.geometry,We.material,ze,Ze.material,P.slopes.value,K.geometry,qe.material,Ue,De,p.material,oe.material,oe.geometry,e.geometry,u])z.dispose()}}}class ii{constructor(e,r,t={}){this.options=t,this.focus.set(...r);const o=this.direction.set(...e).sub(this.focus);if(this.minPitch=J.degToRad(t.elevation?.[0]??4),this.maxPitch=J.degToRad(t.elevation?.[1]??88),[this.minDistance,this.maxDistance]=t.distance??[.5,80],!(this.minDistance>0&&this.maxDistance>=this.minDistance&&this.minPitch<=this.maxPitch&&this.minPitch>-Math.PI/2&&this.maxPitch<Math.PI/2&&o.length()>0))throw Error("Invalid orbit limits or camera");const i=t.bounds;if(i&&r.some((s,n)=>s<i.min[n]||s>i.max[n]))throw Error("Orbit focus outside bounds");if(t.azimuth){const[s,n]=t.azimuth;if(!(s>=-180&&s<=n&&n<=180))throw Error("Invalid orbit azimuth");this.minYaw=J.degToRad(s),this.maxYaw=J.degToRad(n)}this.yaw=this.goalYaw=J.clamp(Math.atan2(o.x,o.z),this.minYaw,this.maxYaw),this.pitch=this.goalPitch=J.clamp(Math.atan2(o.y,Math.hypot(o.x,o.z)),this.minPitch,this.maxPitch),this.distance=this.goalDistance=J.clamp(o.length(),this.minDistance,this.maxDistance),this.initial=[this.yaw,this.pitch,this.distance]}options;focus=new L;direction=new L;yaw;pitch;distance;goalYaw;goalPitch;goalDistance;minYaw=-1/0;maxYaw=1/0;minPitch;maxPitch;minDistance;maxDistance;initial;rotate(e,r){this.options.onChange?.(),this.goalYaw=J.clamp(this.goalYaw-e,this.minYaw,this.maxYaw),this.goalPitch=J.clamp(this.goalPitch+r,this.minPitch,this.maxPitch)}zoom(e){this.options.onChange?.(),!(!Number.isFinite(e)||e<=0)&&(this.goalDistance=J.clamp(this.goalDistance*e,this.minDistance,this.maxDistance))}reset(){this.options.onChange?.(),[this.goalYaw,this.goalPitch,this.goalDistance]=this.initial,this.options.azimuth||(this.goalYaw+=Math.round((this.yaw-this.goalYaw)/(Math.PI*2))*Math.PI*2)}step(e,r,t=!1){if(!t&&this.yaw===this.goalYaw&&this.pitch===this.goalPitch&&this.distance===this.goalDistance)return!1;const o=this.options.damping??.078,i=t||o<=0?1:1-Math.exp(-Math.min(.1,Math.max(0,r))/o),s=(l,f)=>Math.abs(l-f)<8e-5?f:l+(f-l)*i;this.yaw=s(this.yaw,this.goalYaw),this.pitch=s(this.pitch,this.goalPitch),this.distance=s(this.distance,this.goalDistance);const n=this.direction.setFromSphericalCoords(1,Math.PI/2-this.pitch,this.yaw),c=this.options.bounds;let d=this.distance;if(c)for(let l=0;l<3;l++){const f=n.getComponent(l);Math.abs(f)>1e-7&&(d=Math.min(d,((f>0?c.max:c.min)[l]-this.focus.getComponent(l))/f))}return e.position.copy(this.focus).addScaledVector(n,Math.max(1e-4,d)),e.lookAt(this.focus),!0}}function ri(a,e,r,t,o){const i=new Set;let s=!1,n=0,c;const d=new Map,l=window.matchMedia("(prefers-reduced-motion: reduce)");let f=0,u=0,m=0,h=0,v=!0;const p=new AbortController,g={signal:p.signal},x=()=>{a.rotation.set(u,f,0,"YXZ"),v=!0};function w(k){n=(k+r.length)%r.length;const{eye:F,target:T}=r[s?r[n].walkFrom??n:n];d.clear();const A=r[n].orbit;c=!s&&A?new ii(F,T,{...A,onChange:A.onChange,damping:l.matches?0:A.damping}):void 0,a.position.set(...F),a.lookAt(...T);const D=new To().setFromQuaternion(a.quaternion,"YXZ");return f=D.y,u=D.x,x(),c?.step(a,0,!0),{index:n,name:r[n].name}}w(0),e.addEventListener("pointerdown",k=>{d.size>=(c?2:1)||(e.setPointerCapture(k.pointerId),d.set(k.pointerId,{x:k.clientX,y:k.clientY}))},g),e.addEventListener("pointermove",k=>{const F=d.get(k.pointerId);if(!F)return;const T=1.65/Math.max(320,Math.min(e.clientHeight,e.clientWidth)),A=(k.clientX-F.x)*T,D=(k.clientY-F.y)*T;if(c&&d.size===2){for(const b of d.values())if(b!==F){const S=Math.hypot(F.x-b.x,F.y-b.y),j=Math.hypot(k.clientX-b.x,k.clientY-b.y);S>5&&j>5&&c.zoom(S/j)}}else c?c.rotate(A,D):(f+=A,u=J.clamp(u+D,-1.43,1.43),x());F.x=k.clientX,F.y=k.clientY},g);const y=k=>{d.delete(k.pointerId)};e.addEventListener("lostpointercapture",y,g),e.addEventListener("pointerup",y,g),e.addEventListener("pointercancel",y,g),e.addEventListener("wheel",k=>{if(!c||k.ctrlKey)return;k.preventDefault();const F=k.deltaMode===1?16:k.deltaMode===2?e.clientHeight:1;c.zoom(Math.exp(J.clamp(k.deltaY*F*.0012,-.65,.65)))},{...g,passive:!1}),e.addEventListener("dblclick",()=>c?.reset(),g),window.addEventListener("keydown",k=>{s&&!k.altKey&&!k.metaKey&&!k.ctrlKey&&i.add(k.code)},g),window.addEventListener("keyup",k=>i.delete(k.code),g);function M(){i.clear(),m=h=0,d.clear()}window.addEventListener("blur",M,g);function C(k){if(c?.step(a,k)&&(v=!0),s){const T=S=>Number(i.has(S)),A=T("KeyD")-T("KeyA")+m,D=T("KeyS")-T("KeyW")+h,b=Math.min(k,.075)*3/Math.max(1,Math.hypot(A,D));if(A||D){const S=a.position.clone();S.x+=(Math.cos(f)*A+Math.sin(f)*D)*b,t(S)&&(a.position.x=S.x),S.x=a.position.x,S.z+=(Math.cos(f)*D-Math.sin(f)*A)*b,t(S)&&(a.position.z=S.z),v=!0}}const F=v;return v=!1,F}return{show:w,step:C,get index(){return n},get orbit(){return c},get walking(){return s},setWalk(k){M(),s=k,(!k||r[n].walkFrom!==void 0)&&w(n)},stick(k,F){m=k,h=F},dispose(){p.abort()}}}function ni(){let a,e=!1;async function r(){if(!a){a=new AudioContext;const t=a.createBuffer(2,a.sampleRate*5,a.sampleRate);for(let d=0;d<2;d++){const l=t.getChannelData(d);for(let f=0;f<l.length;f++)l[f]=Math.random()*2-1}const o=a.createBufferSource();o.buffer=t,o.loop=!0;const i=a.createBiquadFilter();i.frequency.value=360;const s=a.createOscillator(),n=a.createGain(),c=a.createGain();s.frequency.value=.145,n.gain.value=136,c.gain.value=.17,s.connect(n).connect(i.frequency),s.start(),o.connect(i).connect(c).connect(a.destination),o.start()}return e=!e,e?await a.resume():await a.suspend(),e}return{toggle:r,background(){e&&(document.hidden?a?.suspend():a?.resume())},dispose(){a?.close()}}}function si(){const a=document.createElement("canvas");a.width=a.height=768;const e=a.getContext("2d");e.scale(1.5,1.5);const r="#29342e",t="#238589",o="#76ccbe",i="#efac42",s="#fff0c1",n="#d35b28",c="#255170";e.strokeStyle=r,e.lineWidth=2.3;function d(h,v){e.fillStyle=v,e.fill(h),e.stroke(h)}function l(h,v,p,g){const x=new Path2D;x.arc(h,v,p,0,2*Math.PI),d(x,g)}function f(h,v,p,g,x){const w=new Path2D;w.rect(h,v,p,g),d(w,x)}function u(h,v){const p=new Path2D;p.moveTo(h[0],h[1]);for(let g=2;g<h.length;g+=2)p.lineTo(h[g],h[g+1]);p.closePath(),d(p,v)}e.translate(256,256),f(-256,-256,512,512,t);for(let h=0;h<40;h++){e.rotate(Math.PI/20);const v=Math.tan(Math.PI/40);u([0,0,370,-370*v,370,370*v],[s,"#efc880","#f5e7ba","#f9d89e"][h%4])}for(const[h,v]of[[207,t],[201,s],[194,c],[182,o]])l(0,0,h,v);for(let h=0;h<32;h++)e.rotate(Math.PI/16),u([0,0,181,-17.8,181,17.8],[o,s,"#51acaa","#c9e7c4"][h%4]),u([42,-12,h%2?125:168,0,42,12],h%2?i:s),h%2===0&&l(188,0,5,i);l(0,0,87,c),l(0,0,80,i),l(0,0,72,n),l(0,0,64,"#ffba39"),l(0,0,55,"#fff196");for(let h=0;h<5;h++){const v=new Path2D,p=13+h*20;v.moveTo(-256,p+102),v.bezierCurveTo(-123,p+108,-105,p-10,0,p+10),v.bezierCurveTo(90,p+22,161,p+122,256,p+48),v.lineTo(256,256),v.lineTo(-256,256),v.closePath(),d(v,[s,t,o,c,"#509c94"][h])}for(let h=0;h<4;h++){e.rotate(Math.PI*.5),f(-256,215,512,41,c),f(-256,215,512,6,i);for(let v=-4;v<4;v++){const p=54*v+27;u([p-26,235,p,224,p+26,235,p,246],v%2===0?o:s)}f(-256,248,512,7,i)}for(let h=0;h<4;h++)e.rotate(Math.PI*.5),u([224,218,218,224,99,224,224,99],t),u([214,214,137,214,214,137],i),l(191,191,15,n),l(235,235,14,s);const m=new Kt(a);return m.minFilter=Ke,m.anisotropy=2,m}class li{details=[];parts=[];add(e,r,t,o=0,i=[0,0,0],s){if(e.rotateX(i[0]),e.rotateY(i[1]),e.rotateZ(i[2]),e.translate(...r),!e.attributes.position.array.every(Number.isFinite))throw Error(JSON.stringify([e.type,r,i]));const n=e.attributes.position.count,c=new Float32Array(n*4),d=new ce(t);for(let l=0;l<n;l++)c.set([d.r,d.g,d.b,o],4*l);e.setAttribute("surface",new Xt(c,4)),this.parts.push(e),this.details.push(s),e.index||e.setIndex(Array.from({length:n},(l,f)=>f))}addPacked(e,r){const t=e.attributes;if(!e.index||!t.position?.count||e.index.count%3||Object.keys(t).length!==4||Object.entries({position:3,normal:3,uv:2,surface:4}).some(([o,i])=>t[o]?.itemSize!==i||t[o]?.count!==t.position.count||!(t[o].array instanceof Float32Array)||!t[o].array.every(Number.isFinite))||!e.index.array.every(o=>o>=0&&o<t.position.count))throw Error("Expected an indexed Atmos mesh with position, normal, uv and surface");this.parts.push(e),this.details.push(r)}box(e,r,t,o=0,i){this.add(new Ao(...r),e,t,o,i)}bar(e,r,t,o,i=0,s=8){const n=new L(...r).sub(new L(...e)),c=new yt(t,t,n.length(),s,1,t<.095);c.applyQuaternion(new jo().setFromUnitVectors(new L(0,1,0),n.normalize())),this.add(c,[(e[0]+r[0])/2,(e[1]+r[1])/2,(e[2]+r[2])/2],o,i)}finish(){const e=No(this.parts);return Ha(e,this.parts,this.details),this.details=[],this.parts.forEach(r=>r.dispose()),this.parts=[],e}}const N="#e6d8ba",se="#d7c8a3",he="#29706e",ee="#143a3c",B="#39534f",W="#b67943",ht="#9a4727",ke="#121e21",Wt="#ea5623",{plaster:me,tile:le,deck:_t,metal:G,glass:ci,lamp:ui,print:di,wood:mt,skylight:fi,gilt:$,grate:hi,ring:mi}=bt,ie=Math.PI;function pi(){const a=new li,e=a.box.bind(a),r=a.bar.bind(a);e([0,-1.7,0],[18,.1,36],he,le);for(const t of[-1,1]){e([t*7.3,-.87,0],[3.4,1.74,36],N,_t),e([0,-.87,t*16],[11.2,1.74,4],N,_t),e([t*5.7,.03,0],[.28,.06,28.4],N,le),e([0,.03,t*14.1],[11.2,.06,.3],N,le),e([t*6.12,.003,0],[.16,.01,28.5],ee,4),e([t*6.12,.011,0],[.18,.012,28.1],B,hi),e([t*5.885,.006,0],[.062,.01,28.4],W,$),e([0,.006,t*14.37],[11.86,.01,.062],W,$);for(const o of[-8.99,8.99])e([o,1,t*9],[.18,2,18],he,le);e([0,1,t*18],[18,2,.22],he,le),e([0,5.5,t*18],[18,7,.22],N,me);for(const o of[.14,1.78,2.01,6.6,8.45]){const i=o===1.78?N:o<2.1?ee:se;e([0,o,t*17.84],[18,.105,.17],i);for(const s of[-8.84,8.84])(o<2.1||o>8)&&e([s,o,t*9],[.16,.105,18],i)}for(const o of[-6.7,-4.7,4.7,6.7]){e([o,1.28,t*17.72],[1.65,2.56,.32],se),e([o,1.23,t*17.53],[1.36,2.46,.1],ke),e([o,1.19,t*17.46],[1.24,2.36,.085],B,mt);for(let i=0;i<8;i++)e([o,1.51+i*.078,t*17.4],[.96,.044,.07],ee);e([o+.45,1.04,t*17.37],[.16,.04,.14],W,G)}e([0,3.6,t*17.845],[8.6,1.6,.01],ee,di),r([0,5.53,t*17.86],[0,5.53,t*17.62],.81,B,G,48),r([0,5.53,t*17.62],[0,5.53,t*17.6],.742,N,0,48);for(let o=0;o<12;o++){const i=o*ie/6;r([.56*Math.sin(i),5.53+.56*Math.cos(i),t*17.56],[.67*Math.sin(i),5.53+.67*Math.cos(i),t*17.56],.029,ke)}r([0,5.53,t*17.54],[-.42,5.86,t*17.54],.031,ke),r([0,5.53,t*17.54],[.27,5.77,t*17.54],.05,ke);for(let o=-8;o<=8;o+=2)e([o,7.5,t*17.83],[1.51,1.27,.12],ee,8)}e([0,9.17,0],[18,.34,36],se,me);for(const t of[-1,1]){for(let o=4.8;o<=8;o+=1.2)e([t*o,8.9,0],[.12,.24,36],B);e([t*4,8.65,0],[.38,.55,36],ee),e([t*4,8.35,0],[.49,.08,36],W,$),e([t*4,8.45,0],[.56,.044,36],W,$)}e([9,5.5,0],[.22,7,36],N,me);for(let t=-15;t<=15;t+=6){e([0,8.81,t],[7.76,.1,5.86],N,fi);for(const o of[-1,1])e([0,8.705,t+o*2.85],[7.8,.085,.08],W,$),e([o*3.71,8.705,t],[.07,.085,5.7],W,$);e([-9,5.5,t],[.09,7,6],N,ci);for(const o of[-1,1]){let i=o*8.77;e([i,2.1,t],[.47,.21,5.28],se);for(const n of[-2.635,2.635])e([i,5.5,t+n],[.52,7,.75],N,me);e([i,8.65,t],[.59,.71,5.2],N,me);const s=new Oo;s.moveTo(-2.25,5.9),s.absarc(0,5.9,2.25,ie,0,!0),s.lineTo(2.25,8.4),s.lineTo(-2.25,8.4),s.closePath(),a.add(new Bo(s,{depth:.4,bevelEnabled:!1}),[i-.2,0,t],N,me,[0,ie/2,0]),a.add(new Fe(2.25,.117,6,32,ie),[i-o*.24,5.9,t],se,0,[0,ie/2,0]);for(const n of[-2.25,2.25])e([i-o*.24,4,t+n],[.18,3.83,.18],se);a.add(new Fe(2.24,.044,5,32,ie),[i-o*.353,5.9,t],W,$,[0,ie/2,0]);for(const n of[-2.24,2.24])e([i-o*.353,4,t+n],[.07,3.82,.075],W,$);if(e([i-o*.14,2.005,t],[.34,.046,5.39],W,$),o===-1){for(let n=-3;n<=3;n++){let c=n*.5625,d=3.8+Math.sqrt(2.25**2-c*c);e([-8.81,2.1+d/2,t+c],[.105,d,n%2?.032:.065],B,G)}for(let n=2.85;n<8.1;n+=.76)e([-8.81,n,t],[.095,Math.abs(n-5.9)<.1?.1:.04,2*Math.sqrt(2.25**2-Math.max(0,n-5.9)**2)],B,G)}else{e([8.86,4,t],[.04,3.7,4.4],he,le);for(let n=-2;n<=2;n++)e([8.81,4,t+n*.84],[.06,3.7,.076],ee);for(let n=-4;n<=4;n++){const c=2.04-Math.abs(n)*.078,d=n*.324;r([8.69,5.9,t],[8.69,5.9+c*Math.cos(d),t+c*Math.sin(d)],.034,W,$,5)}r([8.78,5.9,t],[8.62,5.9,t],.46,W,$,20),r([8.62,5.9,t],[8.6,5.9,t],.37,ee,G,20),e([8.72,5.81,t],[.15,.13,4.52],W,$);for(let n=0;n<4;n++)e([8.8,2.55+n*.99,t],[.12,.036,4.37],W,$)}for(let n=0;n<3;n++)e([o*(8.04+n*.155),.48,t],[.141,.065,3.66],ht,mt),e([o*8.39,.72+.16*n,t],[.065,.135,3.66],ht,mt);for(let n of[-1.54,1.54]){for(let c of[8.04,8.34])e([o*c,.24,t+n],[.062,.48,.07],ee);e([o*8.18,.425,t+n],[.56,.06,.07],ee)}}for(const o of[-5.9,0,5.9])r([o,8.89,t],[o,6.8,t],.018,ke),a.add(new yt(.09,.38,.29,14),[o,6.7,t],B,G),r([o,6.55,t],[o,6.51,t],.34,N,ui,14)}for(let t=-17.78;t<=18;t+=5.92){for(const o of[-1,1]){e([o*8.29,4.5,t],[.48,9,.53],se,me),e([o*8.29,1,t],[.61,2,.64],he,le);for(let i of[.17,1.95,6.54,6.78,8.51])e([o*8.29,i,t],[.75,.15,.72],i===1.95?ee:N);r([o*8,5.5,t],[o*5.71,7.47,t],.083,B,G),r([o*7.97,6.25,t],[o*6.43,7.5,t],.044,B,G)}for(let o of[7.51,8.55])e([0,o,t],[16.5,.155,.18],B,G);for(let o=0;o<20;o++){const i=-8+o*.8;r([i,7.51+o%2,t],[i+.8,8.51-o%2,t],.043,B,G),o%2===0&&e([i,8.04,t],[.067,1,.07],B)}}for(let t of[-7.6,7.6,7.8])r([t,7.21,-18],[t,7.21,18],.074,ht,G);for(const[t,o]of[[-7.9,-5.94],[7.9,5.91],[7.9,-11.84],[-7.9,11.83],[7.9,0]]){a.add(new Fe(.44,.097,8,32),[t,1.47,o],Wt,mi,[0,ie/2,0]);const i=[];for(let s=0;s<32;s++){const n=2*ie*s/32,c=Math.sin(2*n)**2,d=.531+.078*c;i.push(new L(-Math.sign(t)*.019,d*Math.sin(n)-c*.037,d*Math.cos(n)))}a.add(new vt(new Et(i,!0),32,.012,4,!0),[t,1.47,o],N),e([t+Math.sign(t)*.062,1.85,o],[.15,.26,.11],B,G),e([t,1.8,o],[.25,.035,.11],B,G)}for(const[t,o]of[[-1,10.4],[1,6.5],[-1,-7],[1,-12]]){for(const i of[-.34,.34]){const s=[[5.29,-1,o+i],[5.29,.43,o+i],[5.4,.69,o+i],[5.71,.74,o+i],[5.91,.59,o+i],[5.94,0,o+i]];a.add(new vt(new Et(s.map(([n,c,d])=>new L(t*n,c,d))),21,.037,8,!1),[0,0,0],"#b7cecb",G),r([t*5.94,0,o+i],[t*5.94,.08,o+i],.1,B,G)}for(const i of[.03,-.29,-.61])e([t*5.29,i,o],[.13,.046,.7],B,G)}for(let t=-4.2;t<5;t+=2.8)e([t,.28,-14.64],[.38,.56,.53],N,le),e([t,.615,-14.5],[.83,.12,.98],se),e([t,.692,-14.5],[.78,.04,.92],he),r([t-.29,.48,-14.05],[t+.29,.48,-14.05],.03,B,G);for(const t of[-9.5,8.6]){let o=function(i){return[i,3.32+i*i*.017,t]};for(let i=-14;i<=14;i++){const s=i*.55;r(o(s-.275),o(s+.275),.011,ke);const[n,c,d]=o(s),l=new Oe;l.setAttribute("position",new pt([n-.225,c-.008*s,d,n,c-.53,d+.075*Math.sin(i),n+.225,c+.008*s,d],3)),l.setAttribute("uv",new pt([0,1,.5,0,1,1],2)),l.computeVertexNormals(),l.setIndex([0,1,2,2,1,0]),a.add(l,[0,0,0],[Wt,N,he,N][(i+16)%4])}}return a.finish()}const vi=[[1,.49,.55],[0,1,.96]],gi=[[-1,.49,.55],[-.5,.625,.6]];function xi(){const a=document.createElement("canvas");a.width=1536,a.height=288;const e=a.getContext("2d");e.fillStyle="#fff",e.font="bold 128px Georgia,serif",e.textAlign="center",e.fillText("B A I N S   D U   M I D I",768,182);for(const r of[39,226])e.fillRect(135,r,1266,5);return{geometry:pi(),environment:{},skyBackground:!1,materials:{sign:new Kt(a),age:"./materials/age.webp",relief:"./materials/relief.webp"},lighting:{room:[18,9,36],visibility:"./midi.visibility",glass:si(),windows:[6,4.6,2.1,6.08],irradiance:Ra("./midi",[19,10,37],[18.43,9.445,36.445],gi,vi),sun:[-1,.49,.55]},pool:{depth:1.46,width:11.2,length:28,level:-.19}}}const He=[{name:"池畔",eye:[-3.72,1.58,15.94],target:[1.2,1.92,-5]},{name:"拱窗",eye:[6.83,1.64,9.8],target:[-6.8,3.4,.1]},{name:"浅水端",eye:[1.35,1.42,-15.8],target:[-1,1.96,3]},{name:"长廊",eye:[-6.88,1.62,-11.2],target:[-4.2,1.85,1]},{name:"鸟瞰",eye:[5.08,7.22,7.15],target:[-1.65,0,-2.5],walkFrom:0,orbit:{distance:[2.6,15],elevation:[9,87],bounds:{min:[-7.35,-.1,-16.6],max:[7.35,7.25,16.6]}}},{name:"水线",eye:[-1.06,1.12,14.53],target:[-.58,-.46,11.7]},{name:"窗下",eye:[-6.53,1.24,13.77],target:[-8.78,1.5,10.88]}];function yi(a){const e=Math.abs(a.x),r=Math.abs(a.z);return!(e>7.49||r>17.04||e<6.36&&r<14.46||a.z<-14&&a.z>-15.55&&e<5.05)}const R=a=>document.querySelector(a),pe=R("canvas"),re=a=>R("#"+a);async function bi(){const a=xi(),e=new URLSearchParams(location.search),r=e.get("sky");if(Object.hasOwn(Te,r)&&(a.environment=Te[r]),e.has("hour")){const b=Number(e.get("hour"));Number.isFinite(b)&&b>=0&&b<=24&&(a.environment={...a.environment,hour:b})}const t=await ai(pe,a),o=ri(t.camera,pe,He,yi),i=ni(),s=R("aside"),n=R("#joystick"),c=R("#hint");let d=!0,l=!0,f=!0;const u=R("#hdr");u.textContent=t.hdrFormat;const m=re("motion");m.checked=!matchMedia("(prefers-reduced-motion: reduce)").matches;function h(b){if(o.walking)return;d=!0;const{index:S,name:j}=o.show(o.index+b);R("#counter").textContent=String(S+1).padStart(2,"0"),R("#caption").textContent=j,c.textContent=o.orbit?"拖动环绕 · 滚轮或双指缩放":"拖动环顾",pe.setAttribute("aria-label",j+"，"+c.textContent),document.body.classList.toggle("orbit",!!o.orbit),R(".track span").style.width=(S+1)/He.length*100+"%"}R("#count").textContent=String(He.length).padStart(2,"0");const v=Number(new URLSearchParams(location.search).get("view"));h(Number.isInteger(v)&&v>=1&&v<=He.length?v-1:0),R("#prev").onclick=()=>h(-1),R("#next").onclick=()=>h(1);let p=-1;function g(){const b=t.details.primary;!b||b.triangles===p||(p=b.triangles,R("#detail").textContent="LOD · "+b.triangles.toLocaleString()+" / "+b.total.toLocaleString()+" 三角形")}re("lod").oninput=()=>{t.setDetail(re("lod").checked),d=!0};function x(b){s.hidden=!b,b&&g(),R("#tune").setAttribute("aria-expanded",String(b))}Xo(R("#environment"),t.environment),e.get("environment")==="1"&&(R("#daylight").open=!0,x(!0));const w=fa(R("#controls"),t.art);t.art.subscribe(()=>{re("ev").value=String(t.u.ev.value);for(const b of["air","bloom","weather"])re(b).checked=t.u[b].value>0;d=!0});const y=R("#studio");new URLSearchParams(location.search).get("studio")==="1"&&(y.open=!0,x(!0)),R("#tune").onclick=()=>x(s.hidden),R("#close").onclick=()=>x(!1),pe.addEventListener("pointerdown",()=>x(!1));for(const b of["ev","air","gi","reflections","refraction","bloom","weather","occlusion","aa"]){const S=re(b);S.oninput=()=>{t.u[b].value=b==="ev"?Number(S.value):S.checked?b==="bloom"?.085:b==="air"?.45:1:0,w.sync(),d=!0}}re("quality").onchange=()=>{const b=re("quality").value;re("aa").disabled=b==="eco",R("#aa-label").textContent=b==="eco"?"抗锯齿（节能档关闭）":"时间抗锯齿 TAA",t.setQuality(b),u.textContent=t.hdrFormat,d=!0},R("#audio").onclick=async()=>{R("#audio").setAttribute("aria-pressed",String(await i.toggle()))},R("#screen").hidden=!document.fullscreenEnabled,R("#screen").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()};const M=matchMedia("(any-pointer: coarse)").matches;let C;function k(){C=void 0,o.stick(0,0),R("#joystick div").style.transform=""}function F(){o.setWalk(!o.walking),d=!0;const b=o.walking;k(),document.body.classList.toggle("walking",b),n.hidden=!b,R("#walk span").textContent=b?"返回取景":"自由漫游",document.body.classList.toggle("orbit",!!o.orbit),c.textContent=b?M?"左侧移动 · 右侧环顾":"W A S D 移动 · 拖动环顾":o.orbit?"拖动环绕 · 滚轮或双指缩放":"拖动环顾"}R("#walk").onclick=F,window.addEventListener("keydown",b=>{b.key==="Escape"&&(s.hidden?o.walking&&F():x(!1)),s.hidden&&b.key==="ArrowLeft"&&h(-1),s.hidden&&b.key==="ArrowRight"&&h(1)}),n.onpointerdown=b=>{C===void 0&&(C=b.pointerId,n.setPointerCapture(C),T(b))};function T(b){if(C!==b.pointerId)return;const S=n.getBoundingClientRect();let j=b.clientX-S.left-S.width/2,U=b.clientY-S.top-S.height/2;const X=Math.max(1,Math.hypot(j,U)/34);j/=X,U/=X,o.stick(j/34,U/34),R("#joystick div").style.transform="translate("+j+"px,"+U+"px)"}n.onpointermove=T,n.onlostpointercapture=b=>{b.pointerId===C&&k()},window.addEventListener("blur",k);let A=performance.now();document.addEventListener("visibilitychange",()=>{l=!document.hidden,i.background(),t.resetStats(),A=performance.now(),d=!0}),window.addEventListener("resize",()=>d=!0),pe.addEventListener("webglcontextrestored",()=>d=!0);function D(b){const S=(b-A)/1e3;if(A=b,l){const j=o.step(S);if(m.checked||d||j||t.needsRedraw){const U=t.render(m.checked?S:0,d||j,j&&!d,S);s.hidden||g(),m.checked?U&&(R("#stats").textContent=U.fps+" FPS · P95 "+U.p95.toFixed(1)+` ms
建筑 `+U.shaded.join("×")+" · "+U.calls+" 次绘制"):R("#stats").textContent="静态按需渲染";const X=t.needsRedraw?"sampling":"ready";pe.dataset.state!==X&&(pe.dataset.state=X),d=!1,f&&(f=!1,R("#loading").hidden=!0)}}requestAnimationFrame(D)}m.onchange=()=>{d=!0,t.resetStats(),m.checked&&(R("#stats").textContent="正在采样…")},requestAnimationFrame(D)}bi().catch(a=>{console.error(a),R("#loading span").textContent="无法启动三维场景，请确认浏览器已启用 WebGL 2，刷新后重试。"});
