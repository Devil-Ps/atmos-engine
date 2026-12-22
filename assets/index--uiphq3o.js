import{T as Po,R as kt,L as Do,N as Lo,D as Zt,a as Be,b as Qe,c as eo,d as Ro,O as Co,W as ye,e as to,f as Fo,S as q,g as Eo,M as ae,h as te,V as K,i as L,j as me,B as De,k as Mt,l as Ao,C as fe,m as At,P as je,n as To,F as yt,I as ht,o as oo,p as Tt,q as jo,r as St,s as Te,t as xt,u as jt,A as No,v as Oo,w as Bo,x as Go,y as Nt,z as Ot,H as Io,U as qo,E as Q,G as Uo,J as ao,K as Wo,Q as _o,X as Vo,Y as Yo,Z as $o,_ as Bt}from"./three-BsBNPN2s.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))t(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&t(s)}).observe(document,{childList:!0,subtree:!0});function i(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function t(o){if(o.ep)return;o.ep=!0;const r=i(o);fetch(o.href,r)}})();const Ho={hour:6.42,turbidity:3.2,cloud:.18},Xo={hour:12,turbidity:2.1,cloud:.04},Ko={hour:15.75,turbidity:2.45,cloud:.08},Jo={hour:14,turbidity:5.2,cloud:.91},Qo={hour:17.43,turbidity:3.9,cloud:.13},Zo={hour:18.4,turbidity:2.7,cloud:.24},ea={hour:22,turbidity:2.1,cloud:.05},Ne={dawn:Ho,coast:Xo,afternoon:Ko,marine:Jo,sunset:Qo,twilight:Zo,night:ea},ro={version:1,...Ne.afternoon,latitude:43.8,day:81,north:0,autoExposure:!0,minEV:-1.65,maxEV:1.35,brighten:.55,darken:.21},Gt={hour:[0,24],latitude:[-90,90],day:[1,365],north:[-180,180],turbidity:[1,10],cloud:[0,1],minEV:[-4,4],maxEV:[-4,4],brighten:[.04,5],darken:[.04,5]};function Ke(a){const e=a;if(e?.version!==1||typeof e.autoExposure!="boolean"||e.minEV>e.maxEV||!Number.isInteger(e.day))throw Error("环境参数格式错误");const i={version:1,autoExposure:e.autoExposure};for(const t of Object.keys(Gt)){const[o,r]=Gt[t];if(!Number.isFinite(e[t])||e[t]<o||e[t]>r)throw Error("环境参数超出范围 "+t);i[t]=e[t]}return i}const Ae=Math.PI/180,ta=a=>Math.max(0,Math.min(1,a));function It(a){const e=ta(a);return e*e*(3-2*e)}function io(a={}){const e=Ke({...ro,...a}),i=e.latitude*Ae,t=(e.hour-12)*15*Ae,o=e.north*Ae,r=23.44*Ae*Math.sin((e.day-81)*2*Math.PI/365),s=-Math.cos(r)*Math.sin(t),n=Math.sin(i)*Math.sin(r)+Math.cos(i)*Math.cos(r)*Math.cos(t),c=Math.sin(i)*Math.cos(r)*Math.cos(t)-Math.cos(i)*Math.sin(r),u=[s*Math.cos(o)+c*Math.sin(o),n,c*Math.cos(o)-s*Math.sin(o)],l=Math.asin(Math.max(-1,Math.min(1,n)))/Ae,h=1/(Math.max(0,n)+.50572*(Math.max(0,l)+6.07995)**-1.6364),d=.028*(e.turbidity-1),m=[.047,.109,.264].map((w,P)=>Math.exp(-(w+d*(1+P*.21))*h)),f=It((l+8)/18),p=Math.exp(-(((l-1)/6)**2)),v=It((l+.5)/3.5)*(1-.98*e.cloud*e.cloud)*1.23,b=(.024+.976*f*(.85+.36*Math.max(0,n)))*(1-.22*e.cloud),g=[b*(.97+.16*e.cloud)+.34*p,b+.055*p,b*1.06+.023*(1-f)+.018*p],y=.6+1.65*(1-f);return{sun:u,elevation:l,solar:m.map(w=>w*v),sky:g,lamps:y,dusk:p,daylight:f,cloud:e.cloud,turbidity:e.turbidity}}function oa(a={}){const e=Ke({...ro,...a});let i=e,t=0,o=0;const r=new Set;function s(){for(const c of r)c()}function n(c){i=Ke({...i,...c}),s()}return{read:()=>({...i}),set:n,reset(){t=o=0,n(e)},sample:()=>io(i),play(c=.5){if(!Number.isFinite(c)||c<=0||c>24)throw Error("无效的播放速度");t=c,o=0,s()},pause(){t=o=0,s()},get playing(){return t>0},advance(c,u=10){if(!t||!Number.isFinite(c)||c<=0||(o+=c,o<1/u))return!1;const l=(i.hour+o*t)%24;return o=0,n({hour:l}),!0},subscribe(c){return r.add(c),()=>r.delete(c)}}}const aa={dawn:"破晓",coast:"海岸正午",afternoon:"晴朗午后",marine:"海雾",sunset:"日落",twilight:"暮光",night:"夜晚"},no={hour:["当地太阳时",0,24,1/60],cloud:["云量",0,1,.01],turbidity:["浑浊度",1,10,.1],latitude:["纬度",-90,90,.1],day:["年内日序",1,365,1],north:["朝向",-180,180,1],brighten:["暗处适应 · 秒",.04,5,.01],darken:["亮处适应 · 秒",.04,5,.01]},mt=Object.keys(no);function ra(a,e){const i=a.shadowRoot??a.attachShadow({mode:"open"});i.innerHTML=`<style>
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
 <header><select aria-label="环境预设" id="climate"><option value="">自定义</option>${Object.entries(aa).map(([l,h])=>'<option value="'+l+'">'+h+"</option>").join("")}</select>
 <small id="angle"></small><button id="play">播放</button></header>
 <svg viewBox="0 0 288 68" role="img" aria-label="太阳高度与昼夜">
 <rect width="288" height="68" rx="8" fill="#14242b"/>
 <path d="M0 38H288" stroke="#fffb" stroke-dasharray="2 4"/>
 <path id="arc" fill="none" stroke="#f0c588" stroke-width="1.5"/>
 <circle id="sun" r="4.5" fill="#ffda96"/>
 <g fill="#fff9" font-family="monospace" font-size="9"><text x="8" y="62">00</text><text x="66" y="62">06</text><text x="138" y="62">12</text><text x="210" y="62">18</text><text x="269" y="62">24</text></g></svg>
 ${mt.map((l,h)=>{const[d,m,f,p]=no[l];return(h===3?'<label>自动曝光<input id="auto" type="checkbox"></label><details><summary>位置与适应速度</summary>':"")+`<label><span>${d}</span><input type="range" id="${l}" min="${m}" max="${f}" step="${p}"><output></output></label>`}).join("")}</details>
 <footer><button id="original">复位</button><button id="open">导入</button><button id="save">导出</button></footer>
 <input type="file" hidden accept=".json,application/json" id="profile"><small role="status"></small>`;const t=l=>i.querySelector("#"+l),o=i.querySelector("small[role]"),r=Object.entries(Ne);let s="";const n=l=>38-(l>0?32:14)*Math.sin(l*Math.PI/180);function c(){const l=e.read(),h=e.sample().elevation;t("angle").textContent="太阳 "+h.toFixed(1)+"°",t("climate").value=r.find(([,m])=>m.hour===l.hour&&m.cloud===l.cloud&&m.turbidity===l.turbidity)?.[0]??"",t("play").textContent=e.playing?"暂停":"播放",t("auto").checked=l.autoExposure;for(const m of mt){const f=t(m);f.value=String(l[m]);const p=Math.round(l.hour*60);f.nextElementSibling.textContent=m==="hour"?[Math.floor(p/60),p%60].map(v=>String(v).padStart(2,"0")).join(":"):String(l[m])}const d=l.latitude+"-"+l.day;s!==d&&(t("arc").setAttribute("d",Array.from({length:97},(m,f)=>(f?"L":"M")+(6+f*2.875)+" "+n(io({...l,hour:f/4}).elevation).toFixed(2)).join(" ")),s=d),t("sun").setAttribute("cx",String(6+l.hour*11.5)),t("sun").setAttribute("cy",String(n(h))),t("sun").setAttribute("fill",h<0?"#96caff":"#ffda96")}t("play").onclick=()=>e.playing?e.pause():e.play(.5),t("climate").onchange=()=>{const l=t("climate").value;l&&(e.pause(),e.set(Ne[l]))},t("auto").oninput=()=>e.set({autoExposure:t("auto").checked});for(const l of mt)t(l).oninput=()=>{const h=Number(t(l).value);l==="hour"&&e.playing&&e.pause(),e.set({[l]:l==="hour"?Math.min(24,h):h})};t("original").onclick=()=>{e.reset(),o.textContent=""},t("open").onclick=()=>t("profile").click(),t("profile").onchange=async()=>{const l=t("profile").files?.[0];if(l){try{if(l.size>65536)throw Error();const h=Ke(JSON.parse(await l.text()));e.pause(),e.set(h),o.textContent="已导入环境"}catch{o.textContent="环境参数无效，保留当前设置"}t("profile").value=""}},t("save").onclick=()=>{const l=document.createElement("a");l.href=URL.createObjectURL(new Blob([JSON.stringify(e.read(),null,2)],{type:"application/json"})),l.download="atmos-environment.json",l.click(),setTimeout(()=>URL.revokeObjectURL(l.href),1e3)};const u=e.subscribe(c);return c(),{dispose(){u(),i.replaceChildren()}}}async function ia(a,e){const i=new Uint8Array(await(await fetch(a)).arrayBuffer());if(i.length!==e[0]*e[1]*e[2]*4)throw Error("光照数据尺寸不符");const t=new eo(i,...e);return t.magFilter=t.minFilter=Be,t.needsUpdate=!0,t}function na(){let a=84211;const e=new Uint8Array(256*256*4);for(let t=0;t<e.length;t++)a=Math.imul(a,1664525)+1013904223>>>0,e[t]=a>>>24;const i=new Zt(e,256,256);return i.wrapS=i.wrapT=kt,i.magFilter=Be,i.minFilter=Qe,i.generateMipmaps=!0,i.needsUpdate=!0,i}function sa(a,e,i,t,o){const r=Math.ceil(.53*o.length()),s=new Co(-r,r,r,-r,.1,3*r),n=new ye(t,t,{depthTexture:new to(t,t)});n.depthTexture.compareFunction=Fo,n.depthTexture.minFilter=n.depthTexture.magFilter=Be;const c=new q({side:Eo,vertexShader:`attribute vec4 surface;varying float kind;
 void main(){kind=surface.w;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:"varying float kind;void main(){if(abs(kind-5.)<.1 || abs(kind-7.)<.1 || abs(kind-16.)<.1)discard;gl_FragColor=vec4(1.);}"}),u=new ae(e.geometry,c),l=new te;function h(){s.position.copy(i).normalize().multiplyScalar(1.5*r),s.position.y+=o.y*.5,s.lookAt(0,o.y*.5,0),s.updateMatrixWorld(),l.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);const d=a.getRenderTarget();a.setRenderTarget(n),a.render(u,s),a.setRenderTarget(d)}return h(),{target:n,matrix:l,update:h,dispose(){c.dispose(),n.dispose()}}}function la(){const i=new Uint8Array(262144),t=new Float32Array(65536);let o=793;const r=()=>(o=Math.imul(o,16807)>>>0,o/4294967296);for(const u of[32,16,8,4]){const l=256/u,h=Float32Array.from({length:l*l},r),d=(f,p)=>h[f%l+p%l*l],m=f=>f*f*(3-2*f);for(let f=0;f<256;f++)for(let p=0;p<256;p++){const v=Math.floor(p/u),b=Math.floor(f/u),g=m(p/u-v),y=m(f/u-b);t[p+f*256]+=((d(v,b)*(1-g)+d(v+1,b)*g)*(1-y)+(d(v,b+1)*(1-g)+d(v+1,b+1)*g)*y)*Math.pow(u/32,.91)}}const s=(u,l)=>t[(u&255)+(l&255)*256],n=u=>Math.max(0,Math.min(255,128+1280*u));for(let u=0;u<256;u++)for(let l=0;l<256;l++){const h=4*(l+u*256);i[h]=n(s(l+1,u)-s(l-1,u)),i[h+1]=n(s(l,u+1)-s(l,u-1)),i[h+2]=255*Math.pow(Math.max(0,1-Math.abs(s(l,u)-1)*4),4),i[h+3]=255}const c=new Zt(i,256,256);return c.magFilter=Be,c.minFilter=Qe,c.generateMipmaps=!0,c.wrapS=c.wrapT=kt,c.needsUpdate=!0,c}async function Pe(a){const e=await new Po().loadAsync(a);return e.wrapS=e.wrapT=kt,e.minFilter=Do,e.colorSpace=Lo,e}async function ca(a){let e=new Uint8Array([255]),i=[1,1,1];if(typeof DecompressionStream<"u"){const o=await fetch(a);if(!o.ok||!o.body)throw new Error("无法读取遮蔽场");const r=o.body.pipeThrough(new DecompressionStream("gzip")),s=await new Response(r).arrayBuffer();if(s.byteLength!==8192*256)throw new Error("遮蔽场尺寸错误");e=new Uint8Array(s),i=[128,64,256]}const t=new eo(e,...i);return t.format=Ro,t.minFilter=t.magFilter=Be,t.needsUpdate=!0,t}const zt={plain:0,plaster:1,tile:2,deck:3,metal:4,glass:5,lamp:6,print:7,wood:8,skylight:9,gilt:10,grate:11,ring:12};async function ua(a,e=!1){const[i,t]=e?[null,null]:await Promise.all([Pe(a.age),Pe(a.relief)]),o=na();return{uniforms:{ageMap:{value:i},reliefMap:{value:t},signMap:{value:a.sign??null},grain:{value:o},finishStyles:{value:Array.from({length:13},()=>new me(1,1,1,0))},finishControls:{value:new L(a.wetness??1,a.reliefStrength??1,a.roughnessBias??0)},textureMeters:{value:new K(...a.textureMeters??[2.48,2.17])},weather:{value:a.weathering??1},tileScale:{value:new K(...a.tileMeters??[.16,1/2.72])}},filter(r){const s=Math.max(1,Math.floor(r));for(const n of[i,t,a.sign])n&&n.anisotropy!==s&&(n.anisotropy=s,n.needsUpdate=!0)},dispose(){i?.dispose(),t?.dispose(),o.dispose(),a.sign?.dispose()}}}const Pt=`
vec3 bump(vec3 n,vec2 slope){
 vec3 a=abs(n);
 vec3 d=a.y>.7?vec3(slope.x,0.,slope.y):a.x>.7?vec3(0.,slope.y,slope.x):vec3(slope,0.);
 return normalize(n+d-n*dot(d,n));
}
`,da=`
uniform sampler2D signMap,reliefMap,ageMap;
uniform vec2 tileScale,textureMeters;
uniform vec3 finishControls;
uniform vec4 finishStyles[13];
uniform float weather;
`+Pt+`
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
`,fa={sunPower:5.85,warmth:0,ambient:1,bounceStrength:.38,fogDensity:.004,air:.45,ev:1.02,bloom:.085,saturation:1,contrast:1},ha={sunPower:6.4,warmth:.78,ambient:.82,bounceStrength:.34,fogDensity:.006,air:.58,ev:1.08,bloom:.14,saturation:1.11,contrast:1.06},ma={sunPower:1.5,warmth:-.23,ambient:1.43,bounceStrength:.52,fogDensity:.009,air:.15,ev:1.09,bloom:.04,saturation:.82,contrast:.94},pa={sunPower:.86,warmth:-.8,ambient:.86,bounceStrength:.29,fogDensity:.007,air:.23,ev:.79,bloom:.16,saturation:1.12,contrast:1.04},va={daylight:fa,golden:ha,overcast:ma,blueHour:pa},Je={sunPower:["日光强度",0,12,.05],warmth:["冷暖",-1,1,.01],ambient:["环境光",0,2.5,.01],bounceStrength:["间接光",0,1,.01],fogDensity:["空气透视",0,.04,5e-4],air:["光束",0,1,.01],ev:["曝光",.45,1.9,.01],bloom:["泛光",0,.35,.005],saturation:["饱和度",0,2,.01],contrast:["对比度",.65,1.5,.01],weather:["整体磨损",0,1,.01],wetness:["瓷砖湿度",0,2,.01],relief:["表面凹凸",0,2,.01],roughness:["整体粗糙度偏移",-.35,.35,.01]},ga=Object.keys(Je),so=Object.keys(zt);function lo(a){if(!a||typeof a!="object")throw Error("需要 JSON 对象");const e=a;if(e.version!==1||!e.materials||typeof e.materials!="object"||Array.isArray(e.materials))throw Error("不支持的参数格式");const i={version:1,materials:{}};for(const t of ga){const[,o,r]=Je[t],s=e[t];if(!Number.isFinite(s)||s<o||s>r)throw Error("参数超出范围 · "+t);i[t]=s}for(const t of Object.keys(e.materials)){const o=e.materials[t];if(!so.includes(t)||!o||typeof o.tint!="string"||!/^#[0-9a-f]{6}$/i.test(o.tint)||!Number.isFinite(o.roughness)||Math.abs(o.roughness)>.5)throw Error("材质参数无效 · "+t);i.materials[t]={tint:o.tint,roughness:o.roughness}}return i}function ba(a,e){const i=new Set;let t={};const o=()=>({version:1,materials:structuredClone(t),sunPower:a.sunPower.value,warmth:a.warmth.value,ambient:a.ambient.value,fogDensity:a.fogDensity.value,air:a.air.value,bounceStrength:a.bounceStrength.value,ev:a.ev.value,bloom:a.bloom.value,saturation:a.grade.value.y,contrast:a.grade.value.x,weather:a.weather.value,wetness:a.finishControls.value.x,relief:a.finishControls.value.y,roughness:a.finishControls.value.z}),r=o();function s(n){const c=lo({...o(),...n});for(const u of["ev","sunPower","warmth","ambient","air","fogDensity","bounceStrength","bloom","weather"])a[u].value=c[u];a.grade.value.set(c.contrast,c.saturation),a.finishControls.value.set(c.wetness,c.relief,c.roughness),t=c.materials;for(const u of so){const l=t[u],h=a.finishStyles.value[zt[u]];if(!l){h.set(1,1,1,0);continue}const d=parseInt(l.tint.slice(1),16),m=f=>(f=(f&255)/255,f<=.04045?f/12.92:Math.pow((f+.055)/1.055,2.4));h.set(m(d>>16),m(d>>8),m(d),l.roughness)}e();for(const u of i)u()}return{read:o,set:s,reset:()=>s(r),subscribe(n){return i.add(n),()=>i.delete(n)}}}const ya={daylight:"日光",golden:"金色时刻",overcast:"阴天",blueHour:"蓝调时刻"},xa={plaster:"灰泥",tile:"墙砖",deck:"地砖",wood:"木材",metal:"金属",gilt:"黄铜",plain:"基础材质",grate:"格栅",ring:"织物"};function wa(a,e){const i=a.shadowRoot??a.attachShadow({mode:"open"});i.innerHTML=`<style>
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
 <label>光色预设<select id="presets"><option value="">自定义</option>${Object.entries(ya).map(([d,m])=>'<option value="'+d+'">'+m+"</option>").join("")}</select></label>
 <nav role="tablist"><button role="tab">灯光</button><button role="tab">后期</button><button role="tab">材质</button></nav>
 <section></section><section></section><section><label>材质<select id="surface">${Object.entries(xa).map(([d,m])=>'<option value="'+d+'">'+m+"</option>").join("")}</select></label>
 <label>染色<input id="tint" type="color" value="#ffffff"></label>
 <label><b>粗糙度偏移</b><input id="offset" type="range" min="-.5" max=".5" step=".01"><output></output></label></section>
 <div class="tools"><button id="reset">复位</button><button id="import">导入</button><button id="export">导出</button></div>
 <input hidden type="file" id="file" accept=".json,application/json"><small role="status"></small>`;const t=d=>i.querySelector("#"+d),o=i.querySelectorAll("section"),r=i.querySelectorAll("nav button"),s=i.querySelector("small");function n(d){o.forEach((m,f)=>{m.hidden=d!==f,r[f].setAttribute("aria-selected",String(d===f))})}r.forEach((d,m)=>d.addEventListener("click",()=>n(m))),n(0);const c=Object.keys(Je),u=()=>{t("presets").value="",s.textContent=""};for(const[d,m]of c.entries()){const[f,p,v,b]=Je[m],g=document.createElement("label");g.innerHTML=`<b>${f}</b><input type="range" id="art-${m}" min="${p}" max="${v}" step="${b}"><output></output>`,o[d<6?0:d<10?1:2].append(g),t("art-"+m).oninput=()=>{u(),e.set({[m]:Number(t("art-"+m).value)})}}function l(){const d=e.read();for(const p of c){const v=t("art-"+p);v.value=String(d[p]),v.nextElementSibling.textContent=String(d[p])}const m=d.materials[t("surface").value];t("tint").value=m?.tint??"#ffffff";const f=t("offset");f.value=String(m?.roughness??0),f.nextElementSibling.textContent=f.value}t("tint").oninput=t("offset").oninput=()=>{u();const d=e.read().materials;d[t("surface").value]={tint:t("tint").value,roughness:Number(t("offset").value)},e.set({materials:d})},t("surface").onchange=l,t("presets").onchange=()=>{const d=t("presets").value;d&&e.set(va[d]),s.textContent=""},t("reset").onclick=()=>{u(),e.reset()},t("import").onclick=()=>t("file").click(),t("file").onchange=async()=>{const d=t("file").files?.[0];if(d){try{if(d.size>65536)throw Error("参数文件过大");e.set(lo(JSON.parse(await d.text()))),u(),s.textContent="已应用参数"}catch{s.textContent="无法读取，请使用 Atmos 导出的 JSON 文件"}t("file").value=""}},t("export").onclick=()=>{const d=document.createElement("a");d.href=URL.createObjectURL(new Blob([JSON.stringify(e.read(),null,2)],{type:"application/json"})),d.download="atmos-look.json",d.click(),setTimeout(()=>URL.revokeObjectURL(d.href),1e3)};const h=e.subscribe(l);return l(),{sync:l,dispose(){h(),i.replaceChildren()}}}const qt={clear:{cloud:.035,turbidity:2.25,wetness:0,coverage:0,rain:0},afterRain:{cloud:.19,turbidity:3.1,wetness:.89,coverage:.53,rain:0},overcast:{cloud:.83,turbidity:4.2,wetness:.21,coverage:.08,rain:0},rain:{cloud:.93,turbidity:5.8,wetness:1,coverage:.69,rain:1}};function pt(a){if(!Object.hasOwn(qt,a))throw Error("Unknown weather preset");return{...qt[a]}}function ka({preset:a="afterRain",animated:e=!0}={}){if(typeof e!="boolean")throw Error("Invalid weather animation flag");let i=a,t=pt(a),o=t,r=0,s=0;const n=new Set;function c(){n.forEach(l=>l())}function u(l,h=1.6){const d=pt(l);if(!Number.isFinite(h)||h<0)throw Error("Invalid weather duration");i=l,o=t,r=0,s=e?h:0,s||(t=d),c()}return{set:u,read:()=>({...t}),get target(){return i},get transitioning(){return r<s},get raining(){return e&&t.rain>.01},setAnimated(l){e=l,u(i,0)},advance(l){if(r>=s||l<=0||!Number.isFinite(l))return;r=Math.min(s,r+l);const h=r/s,d=h*h*(3-2*h),m=pt(i),f={...m};if(h<1)for(const p of Object.keys(f))f[p]=o[p]+(m[p]-o[p])*d;t=f,c()},subscribe(l){return n.add(l),()=>n.delete(l)}}}function Ma(a,e,i){const t=i?900:2600,o=new Float32Array(t*6);let r=102;for(let h=0;h<t;h++)for(let d=0;d<3;d++)r=Math.imul(1664525,r)+1013904223>>>0,o[6*h+d]=o[6*h+d+3]=r/4294967296;const s=new De;s.setAttribute("position",new Mt(o,3));const n={value:0},c={value:0},u=new q({transparent:!0,depthWrite:!1,uniforms:{clock:n,strength:c,resolution:e.resolution,viewScale:e.viewScale,backdropDepth:e.backdropDepth},vertexShader:`
   uniform float clock;
   varying float alpha;
   void main(){
     vec3 wind=vec3(2.,-12.,0.);
     vec3 p=mod(position*20.+wind*clock-cameraPosition+10.,20.)-10.;
     alpha=(1.-smoothstep(7.,10.,length(p)))*smoothstep(.5,2.,length(p));
     p+=float(gl_VertexID%2)*wind*.016;
     gl_Position=projectionMatrix*viewMatrix*vec4(p+cameraPosition,1.);
   }`,fragmentShader:`
   uniform float strength;
   uniform vec2 resolution,viewScale;
   uniform sampler2D backdropDepth;
   varying float alpha;
   void main(){
     if(texture2D(backdropDepth,viewScale*gl_FragCoord.xy/resolution).r<gl_FragCoord.z)discard;
     gl_FragColor=vec4(.82,.89,.95,.35*strength*alpha);
   }`}),l=new Ao(s,u);return l.frustumCulled=!1,l.renderOrder=5,a.add(l),{sync(h,d,m){l.visible=h>.01,n.value=d%10,c.value=h,s.setDrawRange(0,2*Math.ceil(t*(m?.42:1)*h))},dispose(){a.remove(l),s.dispose(),u.dispose()}}}function Ut(a={}){const e={occlusion:.52,bounce:.18,radius:2.6,...a};for(const[i,t]of Object.entries(e))if(!["occlusion","bounce","radius"].includes(i)||!Number.isFinite(t)||(i==="radius"?t<.1||t>10:t<0||t>1))throw Error("Invalid screen light "+i);return e}const Sa=`
#ifdef SCREEN_TAPS
uniform vec3 screenLight;
vec4 gatherLight(vec2 uv,vec3 point,float z){
 vec3 dx=dFdx(point),dy=dFdy(point);
 vec3 n=cross(dx,dy);
 float area=length(n);
 vec2 footprint=vec2(length(dx)/dFdx(uv.x),length(dy)/dFdy(uv.y));
 if(fine<.5||z>=1.||area<.000001||max(length(dx),length(dy))>screenLight.z)return vec4(0.,0.,0.,1.);
 n*=sign(dot(-point,n))/area;
 float radius=screenLight.z;
 vec2 size=min(vec2(.12),radius/max(footprint,vec2(.01)));
 float ao=0.;
 vec3 bounce=vec3(0.);
 vec2 dir=vec2(.8,.6);
 for(int i=0;i<SCREEN_TAPS;i++){
  dir=mat2(-.737,.676,-.676,-.737)*dir;
  vec2 q=uv+dir*size*(float(i)+.65)/float(SCREEN_TAPS);
  if(any(lessThan(q,vec2(0.)))||any(greaterThan(q,vec2(1.))))continue;
  float depth=texture2D(backdropDepth,q*viewScale).r;
  if(depth>=1.)continue;
  vec4 wp=inverseVP*vec4(q*2.-1.,depth*2.-1.,1.);
  vec3 d=(wp.xyz/wp.w-cameraPosition)-point;
  float len=length(d);
  float w=max(0.,(dot(d,n)-.024)/max(len,.001))*(1.-smoothstep(.08*radius,radius,len));
  if(w>0.){
    vec3 radiance=readLight(texture2D(roomColor,q*viewScale).rgb);
    bounce+=min(radiance,vec3(1.6))*w;
    ao+=w;
  }
 }
 return vec4(bounce*(screenLight.y/float(SCREEN_TAPS)),1.-min(.48,ao*screenLight.x*2.6/float(SCREEN_TAPS)));
}
#endif
`,za={color:"#47464a",roughness:.73,metalness:0,scale:1.65,relief:1,wetness:.7,coverage:.34,coat:.14,coatRoughness:.19,transmission:0,ior:1.48,weathering:.72},Pa={color:"#32393e",roughness:.52,metalness:0,scale:1.8,relief:.86,wetness:1,coverage:.65,coat:.25,coatRoughness:.075,transmission:0,ior:1.333,weathering:.41},Da={color:"#d35029",roughness:.26,metalness:.58,scale:.54,relief:.24,wetness:0,coverage:0,coat:1,coatRoughness:.095,transmission:0,ior:1.51,weathering:.06},La={color:"#88c6ca",roughness:.09,metalness:0,scale:1.25,relief:.095,wetness:0,coverage:0,coat:0,coatRoughness:.1,transmission:.78,ior:1.52,weathering:.11},Ra={color:"#bdc4c6",roughness:.25,metalness:.97,scale:.7,relief:.36,wetness:0,coverage:0,coat:.07,coatRoughness:.11,transmission:0,ior:1.5,weathering:.13},Ca={color:"#cbbda8",roughness:.78,metalness:0,scale:2.25,relief:.86,wetness:.06,coverage:0,coat:0,coatRoughness:.17,transmission:0,ior:1.46,weathering:.45},Fa={color:"#669442",roughness:.49,metalness:0,scale:.42,relief:.55,wetness:.16,coverage:0,coat:.09,coatRoughness:.13,transmission:.52,ior:1.42,weathering:.23},Ea={wetAsphalt:za,puddle:Pa,carPaint:Da,glass:La,metal:Ra,concrete:Ca,foliage:Fa},he=Object.freeze({wetAsphalt:13,puddle:14,carPaint:15,glass:16,metal:17,concrete:18,foliage:19}),Oe=Object.freeze(Object.keys(he)),co=Object.freeze(Ea);for(const a of Oe)Object.freeze(co[a]);const Wt={roughness:["粗糙度",.04,1,.01],metalness:["金属度",0,1,.01],scale:["贴图周期 · 米",.1,12,.01],relief:["法线强度",0,2,.01],wetness:["湿润度",0,1,.01],coverage:["积水覆盖",0,1,.01],coat:["清漆强度",0,1,.01],coatRoughness:["清漆粗糙度",.04,1,.005],transmission:["透射率",0,1,.01],ior:["折射率",1,2.5,.001],weathering:["风化",0,1,.01]};function uo(a){const e=a;if(typeof e?.color!="string"||!/^#[a-f0-9]{6}$/i.test(e.color))throw Error("无效的 sRGB 颜色");const i={color:e.color};for(const t of Object.keys(Wt)){const[o,r,s]=Wt[t],n=e[t];if(!Number.isFinite(n)||n<r||n>s)throw Error(o+"超出范围");i[t]=n}return i}function _t(a){const e=a;if(e?.version!==1||!e.surfaces||Object.keys(e.surfaces).length!==Oe.length)throw Error("需要完整的 Atmos 材质库");const i={};for(const t of Oe)i[t]=uo(e.surfaces[t]);return{version:1,surfaces:i}}function Aa(a={version:1,surfaces:co}){const e=_t(a);let i=structuredClone(e);const t=new Set,o=()=>Oe.map(()=>new me),r=o(),s=o(),n=o(),c=o(),u=new fe;function l(){for(const d of Oe){const m=i.surfaces[d],f=he[d]-13;u.set(m.color),r[f].set(u.r,u.g,u.b,m.roughness),s[f].set(m.metalness,1/m.scale,m.relief,m.weathering),n[f].set(m.wetness,m.coverage,m.coat,m.coatRoughness),c[f].set(m.transmission,((m.ior-1)/(m.ior+1))**2,m.ior,0)}for(const d of t)d()}l();function h(d,m){if(!Object.hasOwn(he,d))throw Error("未知材质");i.surfaces[d]=uo({...i.surfaces[d],...m}),l()}return{uniforms:{pbrBase:{value:r},pbrSurface:{value:s},pbrLayer:{value:n},pbrOptics:{value:c}},read:()=>structuredClone(i),set:h,replace(d){i=_t(d),l()},reset(d){d?h(d,e.surfaces[d]):(i=structuredClone(e),l())},subscribe(d){return t.add(d),()=>t.delete(d)}}}function Ta(a){const e=a.attributes.surface,i=a.index,t=[];for(let r=0;r<(i?.count??e.count);r+=3){const s=i?i.getX(r):r;e.getW(s)===he.glass&&t.push(s,i?i.getX(r+1):r+1,i?i.getX(r+2):r+2)}if(!t.length)return;const o=new De;for(const[r,s]of Object.entries(a.attributes))o.setAttribute(r,s);return o.setIndex(t),o}const ja=`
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
`,fo=`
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
`,ho=fo+ja+`
uniform sampler2D pavementMirror;
uniform vec2 mirrorScale,roadWater;
#ifdef CANOPY
uniform sampler2D canopyMap;
#endif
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
   float coverage=layer.y;
   if(roadWater.x>=0.){wet=roadWater.x;coverage=roadWater.y;}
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
   film=smoothstep(1.-coverage-aa,1.-coverage+aa,wetEdge)*smoothstep(0.,.06,coverage)*wet;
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
   if(st.y>=2.&&vertical>.9){
     bool brick=st.y<4.;
     vec2 block=uv/(brick?vec2(.27,.088):vec2(1.2,.54));
     vec2 pitch=fwidth(block);
     float resolved=1.-smoothstep(.22,1.,max(pitch.x,pitch.y));
     block.x+=mod(floor(block.y),2.)*.5;
     float joint=grout(block,brick?.066:.019);
     float tint=fract(dot(fract(floor(block)*vec2(.1031,.11369)),vec2(37.7,67.3)));
     albedo*=mix(vec3(1.),mix(brick?vec3(1.04,.84,.72):vec3(1.),vec3(.62),joint)
         *(.88+.24*tint),resolved);
     rough+=.12*joint*resolved;
   }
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
   float blade=st.y;
   #ifdef CANOPY
   if(st.y<-.5){
     blade=-st.y-1.;
     float pinna=blade*23.-mid*2.6;
     float weight=1.-smoothstep(.37,1.08,fwidth(pinna));
     float ridge=abs(fract(pinna)-.5);
     if(detailed&&ridge>.50-weight*mid*.42&&mid>.055)discard;
     albedo*=1.+weight*(.19-.78*ridge);
   }else if(st.y>1.5){
     blade=st.y-2.;
     // Leaf cutouts converge to the uncut crown as the footprint grows.
     vec2 tile=(uv+vec2(P.y*.37,P.x*.21+P.z*.28))*.66;
     vec3 leaves=texture2D(canopyMap,tile).rgb;
     vec2 dx=fwidth(tile);
     float weight=1.-smoothstep(.022,.135,max(dx.x,dx.y));
     if(detailed&&leaves.r<.41*weight)discard;
     albedo*=mix(1.,.41+1.05*leaves.g,weight);
     grainNormal+=vec2(leaves.b-.5,leaves.g-.45)*6.*weight;
   }
   #endif
   float w=max(.001,fwidth(st.x));
   float rib=1.-smoothstep(.015,.026+w,mid);
   float wave=(blade-mid*.24)*120.;
   float veins=sin(wave)*(1.-smoothstep(.7,3.1,fwidth(wave)));
   albedo*=.68+blade*.42+rib*.33+veins*.081+pattern*.26;
   albedo=mix(albedo,vec3(.34,.16,.025),age*smoothstep(.62,1.,blade+pattern*.17));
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
   #ifdef URBAN
   // Reflections break up on wet aggregate and sharpen on standing water.
   if(detailed&&wet>.05){
     vec2 spread=vec2(.004,.009)*rough*(1.-film);
     vec3 soft=readLight(texture2D(pavementMirror,clamp(coord+spread,.002,.998)*mirrorScale).rgb)
       +readLight(texture2D(pavementMirror,clamp(coord-spread,.002,.998)*mirrorScale).rgb);
     mirrorLight=.5*mirrorLight+.25*soft;
   }
   #endif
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
`,Na=fo+`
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
`;function Oa(a,e){const i=e.map(o=>{const r=Math.hypot(...o);if(!r||!Number.isFinite(r))throw Error("无效的 GI 光线方向");const s=1-(a[0]*o[0]+a[1]*o[1]+a[2]*o[2])/r;return 1/Math.max(1e-4,s)**2}),t=i.reduce((o,r)=>o+r,0);return i.map(o=>o/t)}function Ba(a,e,i){const{color:t,moment:o}=i;for(let r=0;r<t.length;r+=4){let s=0,n=0,c=0,u=0,l=0,h=0,d=0;for(let m=0;m<a.length;m++){const f=a[m],p=e[m],v=f.color[r]*p[0],b=f.color[r+1]*p[1],g=f.color[r+2]*p[2],y=.2126*v+.7152*b+.0722*g;s+=v,n+=b,c+=g,u+=y*f.moment[r],l+=y*f.moment[r+1],h+=y*f.moment[r+2],d+=y}t[r]=Math.min(255,Math.round(s)),t[r+1]=Math.min(255,Math.round(n)),t[r+2]=Math.min(255,Math.round(c)),t[r+3]=255,o[r]=d?Math.round(u/d):128,o[r+1]=d?Math.round(l/d):128,o[r+2]=d?Math.round(h/d):128,o[r+3]=255}}async function Ga(a){const e=a.daylight;if(e&&(!a.direction||!e.suns.length))throw Error("昼夜 GI 需要方向探针和太阳采样");const i=c=>ia(c,a.size),[t,o,...r]=await Promise.all([i(a.url),a.direction?i(a.direction):null,...e?[e.lamps,...e.suns].flatMap(c=>[i(c.url),i(c.direction)]):[]]),s=[],n=c=>c.image.data;if(e&&o){s.push({color:n(t).slice(),moment:n(o).slice()});for(let c=0;c<r.length;c+=2)s.push({color:n(r[c]),moment:n(r[c+1])})}return{bounce:t,direction:o,update(c){if(!e||!o)return;const u=Oa(c.sun,[...e.suns.map(d=>d.sun),...e.occluded??[]]),l=c.lamps,h=[c.sky,[l,l,l],...u.slice(0,e.suns.length).map(d=>c.solar.map(m=>d*m))];Ba(s,h,{color:n(t),moment:n(o)}),t.needsUpdate=o.needsUpdate=!0},dispose(){t.dispose(),o?.dispose();for(const c of r)c.dispose()}}}function Ia(a,e,i,t,o=[]){const r=s=>({url:a+s+".rgb",direction:a+s+".dir"});return{...r(""),size:e,extent:i,daylight:{occluded:o,lamps:r("-lamps"),suns:t.map((s,n)=>({sun:s,...r("-sun"+n)}))}}}const mo=`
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
`;function qa(){const a=[0,1].map(()=>new ye(1,1,{depthBuffer:!1,minFilter:At,magFilter:At})),e={autoMeter:{value:0},meterMap:{value:a[1].texture},meterTime:{value:new L(0,.55,.21)}},i=new q({uniforms:{...e,source:{value:null},scale:{value:new K},limits:{value:new K},packedLight:{value:0},first:{value:1}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:mo+`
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
 }`,depthTest:!1,depthWrite:!1}),t=new ae(new je(2,2),i);t.frustumCulled=!1;let o=0,r=!1,s=!1;const n=e.meterTime.value;function c(){r=s=!1,e.autoMeter.value=0}return{uniforms:e,reset:c,get pending(){return s},step(u){s&&(n.x+=Math.max(0,u),n.x>=Math.max(n.y,n.z)&&(s=!1))},measure(u,l,h,d,m,f){if(!f?.autoExposure){c();return}const p=i.uniforms;p.source.value=h,p.scale.value.copy(d),p.packedLight.value=m,p.limits.value.set(f.minEV,f.maxEV),p.first.value=r?0:1;const v=u.getRenderTarget();u.setRenderTarget(a[o]),u.render(t,l),u.setRenderTarget(v),e.autoMeter.value=1,e.meterMap.value=a[o].texture,n.set(0,f.brighten,f.darken),s=r,r=!0,o=1-o},dispose(){t.geometry.dispose(),i.dispose();for(const u of a)u.dispose()}}}const Vt={neutral:{shadows:[1,1,1],highlights:[1,1,1],shoulder:0,vignette:0},coast:{shadows:[.79,1.01,1.13],highlights:[1.105,1.016,.878],shoulder:.44,vignette:.28},amber:{shadows:[.88,.94,1.06],highlights:[1.21,.976,.78],shoulder:.54,vignette:.36}};function Ua(a={}){const e={filmShadow:{value:new L(1,1,1)},filmSun:{value:new L(1,1,1)},filmControls:{value:new L(1,0,0)},filmViewport:{value:new K(1,1)},balance:{value:new L(1,1,1)},grade:{value:new K(1,1)}};function i(t){const{balance:o,contrast:r,saturation:s}=t;if(t.film!==void 0&&!Object.hasOwn(Vt,t.film))throw Error("Unknown film look");if(t.filmIntensity!==void 0){if(!Number.isFinite(t.filmIntensity)||!(t.filmIntensity>=0&&t.filmIntensity<=1))throw Error("Invalid film strength");e.filmControls.value.x=t.filmIntensity}if(t.film!==void 0){const n=Vt[t.film];e.filmShadow.value.fromArray(n.shadows),e.filmSun.value.fromArray(n.highlights),e.filmControls.value.y=n.shoulder,e.filmControls.value.z=n.vignette}o&&e.balance.value.set(...o),r!==void 0&&(e.grade.value.x=r),s!==void 0&&(e.grade.value.y=s)}return i(a),{uniforms:e,apply:i}}function wt(a){return mo+`
varying float displayGain;
`+a.replace("void main(){","void main(){displayGain=autoMeter>.5?exp2(adaptedEV()):1.;")}const Ge=`
uniform float ev, packedLight, bloom;
uniform vec3 balance;
uniform vec2 grade;
vec3 storeLight(vec3 c){
 c=clamp(c,0.,64.);
 return packedLight>.5?sqrt(c*.125):c;
}
vec3 readLight(vec3 c){return packedLight>.5?c*c*8.:c;}
`,Ze=`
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
`,po=`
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
`;function Wa(a){const e=new q({uniforms:a,depthWrite:!1,depthFunc:To,vertexShader:`varying vec3 direction;
 void main(){
 vec2 xy=(position.xy+vec2(projectionMatrix[2].x,projectionMatrix[2].y))/vec2(projectionMatrix[0].x,projectionMatrix[1].y);
 direction=vec3(xy,-1.)*mat3(viewMatrix);
 gl_Position=vec4(position.xy,1.,1.);
 }`,fragmentShader:Ge+po+`varying vec3 direction;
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
 }`}),i=new De;i.setAttribute("position",new yt([-1,-1,0,3,-1,0,-1,3,0],3));const t=new ae(i,e);return t.frustumCulled=!1,t.renderOrder=10,t}async function _a(a,e,i,t){const o=i.irradiance,[r,s]=await Promise.all([o?Ga(o):null,i.visibility?ca(i.visibility):null]),n=r?.bounce??null,c=r?.direction??null,u=new L(...i.sun).normalize(),l=new L(...i.room),h=sa(a,e,u,t,l),d={skyDirection:{value:u.clone()},sunRGB:{value:new L(1,1,1)},skyRGB:{value:new L(1,1,1)},weatherSky:{value:new me(2,0,1,0)},lampScale:{value:1},useSky:{value:0},probeTint:{value:new L(1,1,1)},openSky:{value:s},occlusion:{value:s?1:0},panel:{value:i.glass??null},glazing:{value:i.glass?1:0},windows:{value:new me(...i.windows??[6,4.6,2.1,6.08])},depthMap:{value:h.target.depthTexture},sunMatrix:{value:h.matrix},probes:{value:n},momentMap:{value:c},directionality:{value:c?i.directionality??1.28:0},bounceStrength:{value:i.bounceStrength??.38},warmth:{value:i.warmth??0},ambient:{value:i.ambient??1},skyTint:{value:new L(...i.skyTint??[.44,.59,.72])},fogDensity:{value:i.fogDensity??.004},light:{value:u},roomSize:{value:l},extent:{value:new L(...o?.extent??i.room)},gi:{value:n?1:0},air:{value:i.shafts??.45},ev:{value:i.exposure??1.02},sunPower:{value:i.sunPower??5.85},bloom:{value:i.bloom??.085},softness:{value:(i.shadowRadius??.54)/t}};return{uniforms:d,applySky(m){const{sun:f,sky:p,solar:v,daylight:b,lamps:g,dusk:y,cloud:w,turbidity:P}=m;return d.skyDirection.value.set(...f),d.sunRGB.value.set(...v),d.skyRGB.value.set(...p),d.weatherSky.value.set(P,w,b,y),d.lampScale.value=g,d.useSky.value=1,o?.daylight||d.probeTint.value.set(...p),r?.update(m),v[0]<=0||u.distanceToSquared(d.skyDirection.value)<1e-10?!1:(u.copy(d.skyDirection.value),h.update(),!0)},restore(){h.update()},dispose(){h.dispose(),r?.dispose(),s?.dispose(),i.glass?.dispose()}}}const Va=po+`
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
`,Ya=`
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
`,vt=`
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
}`,Le=`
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
`+Ge+Va;function $a(a,e=!1){return Le+(e?Pt:da+Ya)+(a?ho:"")+`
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
 ${e?"":Ha}
}`}const Ha=`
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
`,Xa=Le+`
uniform sampler2D backdropDepth;
uniform mat4 inverseVP;
uniform int samples;
${Sa}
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
}`,Ka=Ge+Ze+`
varying vec2 st;
uniform sampler2D image,scatterMap;
uniform vec2 viewScale;
void main(){
 vec4 c=texture2D(image,st*viewScale);
 if(c.a<.01){gl_FragColor=vec4(0.,0.,0.,1.);return;}
 vec4 fill=texture2D(scatterMap,st);
 gl_FragColor=vec4(displayLight(readLight(c.rgb)*fill.a+fill.rgb),1.);
}`;function Yt(a){if(!Number.isFinite(a)||a<.1||a>3)throw Error("Traffic speed must be 0.1–3");return a}function Ja(a){const{lanes:e,period:i}=a;if(a.playing!==void 0&&typeof a.playing!="boolean"||!Number.isFinite(i)||i<=0||!Array.isArray(e))throw Error("Invalid traffic plan");const t=e.flatMap(({from:h,to:d,passes:m})=>{if(h.length!==2||d.length!==2||![...h,...d].every(Number.isFinite)||!Array.isArray(m))throw Error("Invalid lane");const f=d[0]-h[0],p=d[1]-h[1],v=Math.atan2(f,p);if(Math.hypot(f,p)<5)throw Error("Lane too short");return m.map(({at:b,color:g})=>{if(!Number.isFinite(b)||!/^#[a-f0-9]{6}$/i.test(g))throw Error("Invalid traffic pass");return{x:h[0],z:h[1],dx:f,dz:p,angle:v,at:b,color:g}})});if(!t.length||t.length>128)throw Error("Expected 1–128 vehicles");let o=0,r=a.playing??!0,s=Yt(a.speed??1);const n=new Set;function c(){for(const h of n)h()}const u=h=>h-Math.floor(h);function l(h,d={x:0,z:0,angle:0}){const m=t[h],f=u((o-m.at)/i+.5);return d.x=m.x+m.dx*f,d.z=m.z+m.dz*f,d.angle=m.angle,d}return{get playing(){return r},get seconds(){return o},get speed(){return s},count:t.length,color:h=>t[h].color,pose:l,play(){r=!0,c()},pause(){r=!1,c()},setSpeed(h){s=Yt(h),c()},seek(h){if(!Number.isFinite(h))throw Error("Invalid traffic time");o=u(h/i)*i,c()},advance(h){if(!Number.isFinite(h)||h<0)throw Error("Invalid step");r&&(o=(o+h*s)%i)},subscribe(h){return n.add(h),()=>n.delete(h)}}}const vo="if(texture2D(backdropDepth,viewScale*gl_FragCoord.xy/resolution).r<gl_FragCoord.z)discard;",Qa=`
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
 }`,Za=Le+Pt+ho+Ze+`
 uniform sampler2D backdropDepth;
 void main(){
  ${vo}
  vec3 n=normalize(N),v=normalize(cameraPosition-P);
  vec3 axis=abs(n);
  vec2 uv=axis.y>.7?P.xz:axis.x>.7?P.zy:P.xy;
  int k=int(mat.w+.5);
  vec3 c=k==6?vec3(.91,.75,.53)*(.46+lampScale*3.):pbrShade(k,n,v,uv);
  gl_FragColor=vec4(displayLight(haze(c,P)+texture2D(scatterMap,gl_FragCoord.xy/resolution).rgb),1.);
 }`,$t=`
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
 }`,Ht=`
 uniform sampler2D backdropDepth;
 uniform vec2 resolution,viewScale;
 varying vec2 panelUV;
 varying vec3 tint;
 void main(){
  ${vo}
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
 }`;function er(a,e,i,t){const o=Ja(a),r=new te,s=new te().makeRotationX(-Math.PI/2),n=new ht(a.geometry,new q({uniforms:i,defines:t,vertexShader:wt(Qa),fragmentShader:Za}),o.count),c=new ht(new je(3.16,5.87),new q({uniforms:i,vertexShader:$t,fragmentShader:Ht,transparent:!0,depthWrite:!1}),o.count),u=a.signals?new ht(new je(.35,.35),new q({uniforms:i,defines:{LIGHTS:1},vertexShader:$t,fragmentShader:Ht}),12):null,l=u?[n,c,u]:[n,c];for(const v of l)v.frustumCulled=!1,e.add(v);for(let v=0;v<o.count;v++)n.setColorAt(v,new fe(o.color(v)));for(const v of[n,c])v.instanceMatrix.setUsage(oo);const h=new fe(.036,.046,.054),d=[new fe(1,.043,.014),new fe(1,.66,.04),new fe(.035,.9,.44)];if(u)for(let v=0;v<4;v++){const b=v*Math.PI/2;for(let g=0;g<3;g++)r.makeRotationY(b).multiply(new te().makeTranslation(-4.33,5.73-.39*g,-9.778)),u.setMatrixAt(v*3+g,r)}const m={x:0,z:0,angle:0};let f=-1;function p(){if(f!==o.seconds){f=o.seconds;for(let v=0;v<o.count;v++){const{x:b,z:g,angle:y}=o.pose(v,m);r.makeRotationY(y).setPosition(b,.025,g),n.setMatrixAt(v,r),c.setMatrixAt(v,r.multiply(s).setPosition(b,.046,g))}if(n.instanceMatrix.needsUpdate=c.instanceMatrix.needsUpdate=!0,u){for(let v=0;v<4;v++){const b=(o.seconds/a.period+.125+v%2*.5)%1,g=b<.345?2:b<.41?1:0;for(let y=0;y<3;y++)u.setColorAt(v*3+y,y===g?d[y]:h)}u.instanceColor.needsUpdate=!0}}}return p(),{control:o,sync:p,dispose(){for(const v of l)e.remove(v),v.dispose(),v.material.dispose(),v.geometry.dispose()}}}const Xt=Object.freeze({aging:.85,grime:.9,interiors:.92,haze:.78});function tr(a={}){const e={...Xt},i=new me,t=new Set;function o(r){for(const[s,n]of Object.entries(r))if(!Object.hasOwn(e,s)||!Number.isFinite(n)||n<0||n>1)throw Error("Invalid urban parameter "+s);Object.assign(e,r),i.set(e.aging,e.grime,e.interiors,e.haze);for(const s of t)s()}return o(a),{read:()=>({...e}),set:o,reset:()=>o(Xt),weights:i,subscribe(r){return t.add(r),()=>t.delete(r)}}}async function or(a){const e=a?tr(a.settings):void 0,[i,t]=await Promise.all([a?Pe(a.map):null,a?.canopy?Pe(a.canopy):null]),o={};return a&&(o.URBAN=1),t&&(o.CANOPY=1),{controls:e,defines:o,uniforms:{urbanMap:{value:i},canopyMap:{value:t},urbanWeights:{value:e?.weights??new me}},dispose(){i?.dispose(),t?.dispose()}}}async function ar(a={}){const{radiance:e,groundOcclusion:i}=a,t=(c=1)=>Number.isFinite(c)&&c>=0&&c<=1;if(e&&(!t(e.strength)||e.position.length!==3||e.halfSize.length!==3||!e.position.every(Number.isFinite)||!e.halfSize.every(c=>Number.isFinite(c)&&c>0)))throw Error("Invalid radiance probe");if(i&&(!t(i.strength)||!(i.span>0&&Number.isFinite(i.span))))throw Error("Invalid contact field");async function o(c,u){const l=await Pe(c);return l.flipY=!1,l.wrapT=Tt,u||(l.wrapS=Tt),l}const[r,s]=await Promise.all([e?o(e.url,!0):null,i?o(i.url,!1):null]),n={};return e&&(n.LOCAL_RADIANCE=1),i&&(n.GROUND_CONTACT=1),{defines:n,uniforms:{localProbe:{value:r},probeOrigin:{value:new L(...e?.position??[0,0,0])},probeRadius:{value:new L(...e?.halfSize??[1,1,1])},localGain:{value:e?.strength??1},contactMap:{value:s},contactSettings:{value:new K(1/(i?.span??1),i?.strength??1)}},dispose(){r?.dispose(),s?.dispose()}}}const go=new WeakMap;function rr(a){let e=0,i=0,t=0;if(a instanceof St){const u=a.parameters;e=u.radialSegments,i=u.heightSegments,u.openEnded||(t=+(u.radiusTop>0)+ +(u.radiusBottom>0))}else if(a instanceof Te)e=a.parameters.tubularSegments,i=a.parameters.radialSegments;else if(a instanceof xt)e=a.parameters.radialSegments,i=a.parameters.tubularSegments;else if(a instanceof jt)e=a.parameters.widthSegments,i=a.parameters.heightSegments;else return[];const o=a.attributes.position;if((e+1)*(i+1)+t*(e*2+1)!==o.count)return[];const r=[],s=new L,n=new L,c=new L;for(const u of[2,4]){const l=e>=4*u?u:1,h=(a instanceof Te||a instanceof jt)&&i>=4*u?u:1;if(l===1&&h===1)continue;const d=new Uint32Array(o.count);let m=0,f=0;const p=(g,y,w,P)=>(s.fromBufferAttribute(o,g-y*w),n.fromBufferAttribute(o,g+(P-y)*w),c.fromBufferAttribute(o,g).distanceTo(s.lerp(n,y/P)));for(let g=0;g<=i;g++)for(let y=0;y<=e;y++){const w=g*(e+1)+y,P=y===e?0:y%l,R=g===i?0:g%h;d[w]=w-P-R*(e+1),P&&(m=Math.max(m,p(w,P,1,Math.min(l,e-y+P)))),R&&(f=Math.max(f,p(w,R,e+1,Math.min(h,i-g+R))))}for(let g=0;g<t;g++){const y=(e+1)*(i+1)+g*(e*2+1);for(let w=0;w<e;w++)d[y+w]=y;for(let w=0;w<=e;w++)d[y+e+w]=y+e+w-(w===e?0:w%l)}const v=a.index.array,b=[];for(let g=0;g<v.length;g+=3){const y=d[v[g]],w=d[v[g+1]],P=d[v[g+2]];y!==w&&w!==P&&P!==y&&b.push(y,w,P)}b.length>0&&b.length<(r.at(-1)?.indices.length??v.length)&&r.push({indices:b,errorMeters:m+f})}return r}function ir(a,e,i){let t=0,o=0;const r=[];for(const[s,n]of e.entries()){n.computeBoundingSphere();const c=a.index.array.subarray(o,o+n.index.count),u=[{indices:c,errorMeters:0}];for(const l of i[s]??rr(n)){const{indices:h,errorMeters:d}=l;if(h.length%3||!h.length||h.length>=u.at(-1).indices.length||!Number.isFinite(d)||d<u.at(-1).errorMeters)throw Error("Invalid LOD level");const m=Uint32Array.from(h,f=>{if(!Number.isInteger(f)||f<0||f>=n.attributes.position.count)throw Error("Invalid LOD index");return f+t});u.push({indices:m,errorMeters:d})}r.push({bounds:n.boundingSphere,levels:u}),t+=n.attributes.position.count,o+=c.length}go.set(a,r)}function Kt(a,e={}){const i=go.get(a);if(!i||!a.index)return;const t=new De;for(const[h,d]of Object.entries(a.attributes))t.setAttribute(h,d);const o=a.index.clone().setUsage(oo);t.setIndex(o);const r=new Int16Array(i.length).fill(-2),s=new jo,n=new te,c=new L,u=o.count/3,l={total:u,triangles:u,coarse:0,culled:0};return{geometry:t,stats:l,update(h,d,m=e.errorPixels??.72,f=!0){h.updateMatrixWorld(),n.copy(h.projectionMatrix),n.elements[0]*=.99,n.elements[5]*=.99,s.setFromProjectionMatrix(n.multiply(h.matrixWorldInverse));const p=.5*d*h.projectionMatrix.elements[5];let v=!1;l.culled=l.coarse=0;for(let b=0;b<i.length;b++){const{bounds:g,levels:y}=i[b];let w=0;if(f&&e.cull!==!1&&!s.intersectsSphere(g))w=-1,l.culled++;else if(f&&y.length>1&&m>0){c.copy(g.center).applyMatrix4(h.matrixWorldInverse);const P=Math.max(h.near,-c.z-g.radius),R=m*P/p;for(let k=1;k<y.length&&!(y[k].errorMeters>R*(r[b]>=k?1:.82));k++)w=k;w>0&&l.coarse++}w!==r[b]&&(v=!0,r[b]=w)}if(v){let b=0;for(let g=0;g<i.length;g++)if(r[g]>=0){const y=i[g].levels[r[g]].indices;o.array.set(y,b),b+=y.length}t.setDrawRange(0,b),o.clearUpdateRanges(),b&&o.addUpdateRange(0,b),o.needsUpdate=!0,l.triangles=b/3}return v},dispose(){t.dispose()}}}function nr({width:a,length:e,level:i}){const t=new te,o=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([n,c])=>new me(n*a/2,i,c*e/2,1)),r=o.map(n=>n.clone()),s=new me;return(n,c)=>{n.updateMatrixWorld(),t.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let u=1,l=0,h=1,d=0;function m(w){const P=.5+.5*w.x/w.w,R=.5-.5*w.y/w.w;u=Math.min(u,P),l=Math.max(l,P),h=Math.min(h,R),d=Math.max(d,R)}for(let w=0;w<4;w++)r[w].copy(o[w]).applyMatrix4(t);for(let w=0;w<4;w++){const P=r[w],R=r[(w+1)%4];P.w>=n.near&&m(P),P.w<n.near!=R.w<n.near&&m(s.lerpVectors(P,R,(n.near-P.w)/(R.w-P.w)))}if(u>=1||h>=1||l<=0||d<=0||l<=u||d<=h)return!1;const{z:f,w:p}=c.viewport,v=Math.max(0,Math.floor((u-.045)*f)-2),b=Math.max(0,Math.floor((h-.065)*p)-2),g=Math.min(f,Math.ceil((l+.045)*f)+2),y=Math.min(p,Math.ceil((d+.065)*p)+2);return c.scissor.set(v,b,g-v,y-b),c.scissorTest=!0,!0}}const sr=[[-.29,-.22],[.29,.22],[-.22,.35],[.22,-.35],[.46,-.08],[-.46,.08],[.06,.46],[-.06,-.46],[0,0]];function lr(a,e){return e?9:a?3:5}class cr{targets=[0,1].map(()=>new ye(1,1,{depthBuffer:!1}));next=0;previous=new te;vp=new te;original=new te;valid=!1;phase=0;count=0;uniforms={historyMap:{value:this.targets[1].texture},reprojection:{value:new te},historyWeight:{value:0},reproject:{value:0},jitter:{value:new K}};get pending(){return this.count>0}get target(){return this.targets[this.next]}reset(e=!1){if(this.valid=!1,this.phase=this.count=0,e)for(const i of this.targets)i.setSize(1,1)}begin(e,i,t,o,r){e.updateMatrixWorld(),this.original.copy(e.projectionMatrix),this.vp.multiplyMatrices(this.original,e.matrixWorldInverse);const s=this.uniforms,n=this.valid&&!this.vp.equals(this.previous);s.reproject.value=n?1:0,s.historyWeight.value=this.valid?n?.72:this.phase/(this.phase+1):0,n&&s.reprojection.value.copy(this.vp).invert().premultiply(this.previous),r?this.count=o:this.count===0&&(this.count=o);const c=r?this.phase%(o-1):o-this.count,[u,l]=sr[c===o-1?8:c];s.jitter.value.set(u/i,l/t),e.projectionMatrix.elements[8]+=2*u/i,e.projectionMatrix.elements[9]+=2*l/t,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),this.target.setSize(i,t),s.historyMap.value=this.targets[1-this.next].texture,r||this.count--,this.phase=r?(this.phase+1)%(o-1):Math.min(o-1,c+1)}finish(e){this.previous.copy(this.vp),this.valid=!0,this.next=1-this.next,e.projectionMatrix.copy(this.original),e.projectionMatrixInverse.copy(this.original).invert()}dispose(){for(const e of this.targets)e.dispose()}}const ur=Ge+`
varying vec2 st;
uniform sampler2D image,scatterMap,historyMap,backdropDepth;
uniform mat4 reprojection;
uniform float historyWeight,reproject;
uniform vec2 resolution,jitter;
// Compress linear HDR for the 8-bit history. Tone map after reconstruction
// so that a changing eye adaptation never invalidates static geometry.
vec3 historyColor(vec3 c,vec4 veil){
 vec3 v=readLight(c)*veil.a+veil.rgb;
 return sqrt(v/(1.+v));
}
float logDepth(float d){return clamp(-log2(max(1.-d+.000556,.000556))/11.,0.,1.);}
void main(){
 vec4 center=texture2D(image,st);
 // Water has its own animated shader. Never accumulate underwater light data.
 if(center.a<.995){gl_FragColor=vec4(0.);return;}
 float z=texture2D(backdropDepth,st).r;
 vec4 veil=texture2D(scatterMap,st);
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
}`;class dr{elapsed=0;times=[];reset(){this.elapsed=0,this.times.length=0}sample(e){if(e<=0){this.reset();return}if(this.elapsed+=e,this.times.push(e*1e3),this.elapsed<1.35)return;const i=this.times.length/this.elapsed;this.times.sort((o,r)=>o-r);const t=this.times[Math.ceil(.95*this.times.length)-1];return this.reset(),{fps:i,p95:t}}}function fr(a,e){const i=new Float32Array((e?640:1560)*3);let t=28;const o=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let n=0;n<i.length;n+=3)i.set([o()*16-8,o()*6.6+.56,o()*34-17],n);const r=new De;r.setAttribute("position",new Mt(i,3));const s=new q({uniforms:a,transparent:!0,blending:No,depthTest:!1,depthWrite:!1,vertexShader:`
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
    }`});return new Oo(r,s)}const hr=Le+`
void main(){
 vec2 q=(st*2.-1.)*basin.xy;
 vec3 p=vec3(q.x,basin.z,q.y);
 float sun=shadow(p);
 gl_FragColor=vec4(sun*transmission(p)*.6,sun);
}`,mr=Le+Ze+`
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
}`;async function pr(a,e){const{fov:i=64,portraitFov:t=e.lens?i:78,far:o=90}=e.lens??{};if(![i,t].every(S=>S>0&&S<180&&Number.isFinite(S))||!(o>0&&Number.isFinite(o)))throw Error("Invalid lens");const r=e.weather?ka(e.weather):void 0,s=Ut(e.screenLight),n=e.pbr?.reflection;if(n&&(e.pool||!Number.isFinite(n.width)||!Number.isFinite(n.length)||!(n.width>0&&n.length>0&&Number.isFinite(n.level))))throw Error("需要单个有效水平反射面，不能与水池同时启用");if(e.traffic&&!e.pbr)throw Error("Traffic requires PBR");const c=e.pbr?Aa(e.pbr.profile):void 0,u=new Set;if(c){const S=e.geometry.attributes.surface;for(let O=0;O<S.count;O++)u.add(S.getW(O))}const l=!!c&&[...u].every(S=>S===6||S>=13&&S<=19);function h(){if(r)return r.read().wetness>.1&&C!=="eco"&&!se&&!(d&&r.transitioning)&&(u.has(he.wetAsphalt)||u.has(he.puddle));const S=c?.uniforms.pbrLayer.value;return S&&(u.has(he.wetAsphalt)&&S[0].x>0||u.has(he.puddle)&&S[1].x>0)}const d=matchMedia("(pointer: coarse)").matches||innerWidth<700,m=e.pool??{width:0,length:0,level:-100,depth:1},f=new Bo({canvas:a,powerPreference:"high-performance",alpha:!1,antialias:!1});f.info.autoReset=!1;const p=new Go(i,1,o/1800,o),v=p.clone(),b=new Nt;b.background=new fe(11389646);const g=new ae(e.geometry,new q),y=oa(e.environment),w=e.environment?y.sample():null,P=w&&w.solar[0]>0?{...e.lighting,sun:w.sun}:e.lighting,[R,k,F,T,E]=await Promise.all([_a(f,g,P,d?1536:3072),ua(e.materials,l&&!!e.pbr?.map),e.pbr?.map?Pe(e.pbr.map):null,ar(e.pbr),or(e.urban)]),A=e.detail===!1?void 0:Kt(e.geometry,e.detail),x=(e.pool||n)&&e.detail!==!1?Kt(e.geometry,e.detail):void 0;A&&(g.geometry=A.geometry);const M=new cr,U=f.extensions.has("EXT_color_buffer_float")||f.extensions.has("EXT_color_buffer_half_float"),j=qa();let V=e.environment?y.read():null,Ie=!!V;const xe=Ua(e.look),we={value:1},bo=nr(n??m);let qe=!1;const Y=new ye(1,1),B=new ye(1,1,{depthTexture:new to(1,1)}),Re=new ye(1,1,{depthBuffer:!1}),ke=new Nt,Ue={value:new K(1,1)},J=new ae(new je(2,2),new q({uniforms:{viewScale:Ue,packedLight:we,...xe.uniforms,...j.uniforms,ev:R.uniforms.ev,image:{value:B.texture},scatterMap:{value:Re.texture}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Ka,depthTest:!1,depthWrite:!1}));J.frustumCulled=!1,J.renderOrder=-1,ke.add(J);const et=new ye(d?256:512,d?640:1280,{depthBuffer:!1,generateMipmaps:!0,minFilter:Qe}),Me=m.ior??1.333;if(!(Me>1&&m.depth>0))throw Error("Invalid water depth or refractive index");const ne=R.uniforms.light.value,Dt=Math.sqrt(Me*Me-1+ne.y*ne.y),z={sunSlope:{value:new K(ne.x/Dt,ne.z/Dt)},sunOnPool:{value:et.texture},viewScale:Ue,mirrorScale:{value:new K(1,1)},...xe.uniforms,...j.uniforms,...R.uniforms,...k.uniforms,...c?.uniforms,...T.uniforms,...E.uniforms,surfaceMap:{value:F??k.uniforms.reliefMap.value},planarActive:{value:0},planarLevel:{value:n?.level??-100},pavementMirror:{value:null},studioStrength:{value:e.pbr?.studio??0},packedLight:we,fine:{value:1},screenLight:{value:new L(s.occlusion,s.bounce,s.radius)},roadWater:{value:new K(-1,0)},aa:{value:1},refraction:{value:1},waterDepth:{value:m.depth},ior:{value:Me},lanePitch:{value:m.lanePitch??2.8},absorption:{value:new L(...m.absorption??[.44,.132,.075])},basin:{value:new L(m.width*.5,m.length*.5,m.level)},slopes:{value:la()},samples:{value:24},inverseVP:{value:new te},roomColor:{value:B.texture},scatterMap:{value:Re.texture},backdropDepth:{value:B.depthTexture},clipWater:{value:-100},time:{value:0},reflections:{value:1},resolution:{value:new K},mirror:{value:Y.texture}},We=new ae(J.geometry,new q({uniforms:{image:{value:B.texture},...M.uniforms,packedLight:we,...xe.uniforms,ev:z.ev,backdropDepth:z.backdropDepth,resolution:z.resolution,scatterMap:z.scatterMap},vertexShader:J.material.vertexShader,fragmentShader:ur,depthTest:!1,depthWrite:!1}));We.frustumCulled=!1;const _e=new q({uniforms:{...xe.uniforms,...j.uniforms,ev:z.ev,image:{value:M.target.texture}},vertexShader:J.material.vertexShader,fragmentShader:Ge+Ze+`varying vec2 st;uniform sampler2D image;
       void main(){
         vec3 v=texture2D(image,st).rgb;v*=v;
         gl_FragColor=vec4(displayLight(v/max(vec3(.015625),1.-v)),1.);
       }`,depthTest:!1,depthWrite:!1}),Ce=J.material,tt=new ae(J.geometry,new q({vertexShader:J.material.vertexShader,fragmentShader:Xa,defines:e.screenLight?{SCREEN_TAPS:d?4:8}:{},uniforms:z,depthTest:!1,depthWrite:!1}));tt.frustumCulled=!1,Ce.vertexShader=wt(Ce.vertexShader),_e.vertexShader=Ce.vertexShader,g.material.dispose(),g.material=new q({uniforms:z,vertexShader:vt,defines:c?{OPAQUE_PBR:1,...T.defines,...E.defines}:{},fragmentShader:$a(!!c,l),side:Ot});const ot=e.traffic?er(e.traffic,ke,z,{...T.defines,...E.defines}):void 0,at=r?Ma(ke,z,d):void 0,Se=Wa(z);Se.visible=!!V,b.add(g);const rt=c?Ta(e.geometry):void 0,it=rt?new ae(rt,new q({uniforms:z,vertexShader:vt,defines:{...T.defines,...E.defines},fragmentShader:Le+Na,transparent:!0,depthWrite:!1,side:Ot})):void 0;it&&b.add(it),e.skyBackground!==!1&&b.add(Se);const oe=new ae(new je(m.width,m.length),new q({uniforms:z,vertexShader:wt(vt),fragmentShader:mr}));oe.rotation.x=-Math.PI/2,oe.position.y=m.level,e.pool&&ke.add(oe);const Ve=fr(z,d);ke.add(Ve);const nt=new ae(J.geometry,new q({uniforms:z,vertexShader:We.material.vertexShader,fragmentShader:hr,depthTest:!1,depthWrite:!1}));nt.frustumCulled=!1;function st(){e.pool&&(f.setRenderTarget(et),f.render(nt,p),f.setRenderTarget(null))}V||st();const lt=new dr;let Ye=1,C="auto",pe=1,W=0,ct=!1,ut=!1;const yo=E.controls?.subscribe(()=>{W=0,M.reset()}),xo=c?.subscribe(()=>{ut=!0,W=0,M.reset()}),wo=y.subscribe(()=>{const S=y.read();V&&Object.keys(S).every(O=>S[O]===V[O])||(V=S,Ie=!0)});function Lt(){if(!r)return;const{cloud:S,turbidity:O,wetness:le,coverage:ce}=r.read();y.set({cloud:S,turbidity:O}),z.roadWater.value.set(le,ce),M.reset(),W=0}const ko=r?.subscribe(Lt);Lt();function Mo(){if(!Ie)return;if(Ie=!1,R.applySky(y.sample())||!Se.visible||W===0){const O=Math.sqrt(Me*Me-1+ne.y*ne.y);z.sunSlope.value.set(ne.x/O,ne.z/O),st()}Se.visible=!0,M.reset(),W=0}let se=!1,dt=!!A;function $e(){M.reset();const S=U&&C!=="eco"&&(!d||C==="high"),O=Math.min(f.capabilities.getMaxAnisotropy()||1,C==="eco"?1:C==="high"?8:d?2:4,e.materials.anisotropy??8);k.filter(O),F&&F.anisotropy!==O&&(F.anisotropy=O,F.needsUpdate=!0);const le=C==="eco"||d&&C!=="high";le!==!!oe.material.defines.LIGHT_WATER&&(oe.material.defines.LIGHT_WATER=le,oe.material.needsUpdate=!0),we.value=S?0:1;for(const H of[Y,B]){const He=S?Io:qo;H.texture.type!==He&&(H.dispose(),H.texture.type=He)}const ce=Math.max(1,a.clientWidth),Z=Math.max(1,a.clientHeight);p.aspect=ce/Z,p.fov=p.aspect<.75?t:i,p.updateProjectionMatrix();const Fe=Math.min(devicePixelRatio,2,Math.sqrt((C==="high"?33e5:C==="eco"?57e4:d?11e5:215e4)/ce/Z))*pe;f.setSize(Math.round(ce*Fe),Math.round(Z*Fe),!1),f.getDrawingBufferSize(z.resolution.value),xe.uniforms.filmViewport.value.set(1/a.width,1/a.height),B.setSize(a.width,a.height);const Ee=C==="high"?.4:C==="eco"?.16:d?.225:.28;Re.setSize(Math.max(1,Math.floor(a.width*Ee)),Math.max(1,Math.floor(a.height*Ee))),z.samples.value=C==="high"?44:C==="eco"?14:d?22:32;const $=C==="high"?.72:C==="eco"?.26:d?.415:.55;Y.setSize(Math.max(1,Math.floor(a.width*$)),Math.max(1,Math.floor(a.height*$))),W=0}const Rt=new ResizeObserver($e);Rt.observe(a),$e();function Ct(S){S.preventDefault(),ct=!0}function Ft(){g.geometry=e.geometry,j.reset(),R.restore(),A&&(g.geometry=A.geometry),st(),M.reset(),W=0,ct=!1}a.addEventListener("webglcontextlost",Ct),a.addEventListener("webglcontextrestored",Ft);const ft=new L;function So(S,O,le=!1,ce=S||1/60){if(ct)return;Ye!==pe&&(pe=Ye,$e()),y.advance(Math.min(ce,.25),C==="eco"?3:d?5:10),j.step(ce),Mo(),z.time.value+=Math.min(S,.08),f.info.reset();const Z=O||W===0||se;O&&!le&&M.reset();const Et=!Z&&M.pending;if(Z){se=d&&(le||ut)&&C!=="high",ut=!1;const $=se?C==="eco"?.66:.73:1;for(const H of[B,Y]){const He=Math.max(1,Math.round(H.width*$)),zo=Math.max(1,Math.round(H.height*$));H.viewport.set(0,0,He,zo),H.scissor.copy(H.viewport),H.scissorTest=se}z.mirrorScale.value.set(Y.viewport.z/Y.width,Y.viewport.w/Y.height),Ue.value.set(B.viewport.z/B.width,B.viewport.w/B.height)}z.fine.value=se||C==="eco"||d&&r?.transitioning?0:1,Z&&(qe=!!(e.pool||n&&h())&&p.position.y>(n??m).level&&bo(p,Y),oe.visible=!!e.pool&&qe,z.planarActive.value=0,z.pavementMirror.value=null);const Fe=(e.detail?e.detail.errorPixels:void 0)??(C==="high"?.45:C==="eco"?1:.72);if(Z&&A?.update(p,B.viewport.w,Fe,dt),qe&&z.reflections.value&&Z&&(v.copy(p),v.position.y=(n??m).level*2-p.position.y,p.getWorldDirection(ft),ft.y*=-1,v.lookAt(ft.add(v.position)),z.clipWater.value=n?n.level+.002:oe.position.y,x&&(x.update(v,Y.viewport.w,Fe,dt),g.geometry=x.geometry),f.setRenderTarget(Y),f.render(b,v),g.geometry=A?.geometry??e.geometry,f.setRenderTarget(null),z.clipWater.value=-100,n&&(z.planarActive.value=1,z.pavementMirror.value=Y.texture)),Z||Et){const $=z.aa.value>0&&!se&&C!=="eco"&&!r?.transitioning;$?M.begin(p,a.width,a.height,lr(d,C==="high"),le):M.reset(z.aa.value===0),f.setRenderTarget(B),f.render(b,p),Z&&(z.inverseVP.value.multiplyMatrices(p.matrixWorld,p.projectionMatrixInverse),j.measure(f,p,B.texture,Ue.value,we.value,V),f.setRenderTarget(Re),f.render(tt,p)),$&&(f.setRenderTarget(M.target),f.render(We,p),_e.uniforms.image.value=M.target.texture,M.finish(p)),J.material=$?_e:Ce,f.setRenderTarget(null)}Ve.visible=z.sunRGB.value.x>.05&&C!=="eco"&&z.air.value>0,ot?.sync(),at&&r&&at.sync(r.read().rain,r.raining?performance.now()*.001:0,C==="eco"),f.render(ke,p),W++;const Ee=lt.sample(S);if(Ee){const{fps:$,p95:H}=Ee;return C==="auto"&&W>8&&(Ye=$<42?Math.max(.62,pe-.1):$>56&&H<22?Math.min(1,pe+.05):pe),{fps:Math.round($),p95:H,shaded:[B.viewport.z,B.viewport.w],...f.info.render}}}return{camera:p,u:z,render:So,environment:y,pbr:c,urban:E.controls,weather:r,setScreenLight(S){if(!e.screenLight)throw Error("Enable screenLight when constructing the scene");Object.assign(s,Ut({...s,...S})),z.screenLight.value.set(s.occlusion,s.bounce,s.radius),M.reset(),W=0},traffic:ot?.control,get trafficHz(){return C==="eco"?15:d?24:30},art:ba(z,()=>{W=0,M.reset()}),setLook(S){xe.apply(S),W=0,M.reset()},setDetail(S){dt=S,W=0,M.reset()},get details(){return{primary:A?.stats,reflection:qe&&z.reflections.value?x?.stats:void 0}},get hdrFormat(){return we.value?"HDR · 8 位压缩":"HDR · 16 位浮点"},get needsRedraw(){return W===0||se||M.pending||j.pending||Ie||y.playing},resetStats(){lt.reset()},setQuality(S){lt.reset(),Ye=1,C=S,M.reset(S==="eco"),pe=1,$e()},dispose(){wo(),xo?.(),it?.material.dispose(),rt?.dispose(),ko?.(),at?.dispose(),ot?.dispose(),yo?.(),E.dispose(),T.dispose(),F?.dispose(),Rt.disconnect(),A?.dispose(),x?.dispose(),a.removeEventListener("webglcontextlost",Ct),a.removeEventListener("webglcontextrestored",Ft);for(const S of[j,Se.geometry,Se.material,nt.material,et,k,R,M,Y,B,Ve.geometry,Ve.material,Re,tt.material,z.slopes.value,J.geometry,We.material,_e,Ce,g.material,oe.material,oe.geometry,e.geometry,f])S.dispose()}}}class vr{constructor(e,i,t={}){this.options=t,this.focus.set(...i);const o=this.direction.set(...e).sub(this.focus);if(this.minPitch=Q.degToRad(t.elevation?.[0]??4),this.maxPitch=Q.degToRad(t.elevation?.[1]??88),[this.minDistance,this.maxDistance]=t.distance??[.5,80],!(this.minDistance>0&&this.maxDistance>=this.minDistance&&this.minPitch<=this.maxPitch&&this.minPitch>-Math.PI/2&&this.maxPitch<Math.PI/2&&o.length()>0))throw Error("Invalid orbit limits or camera");const r=t.bounds;if(r&&i.some((s,n)=>s<r.min[n]||s>r.max[n]))throw Error("Orbit focus outside bounds");if(t.azimuth){const[s,n]=t.azimuth;if(!(s>=-180&&s<=n&&n<=180))throw Error("Invalid orbit azimuth");this.minYaw=Q.degToRad(s),this.maxYaw=Q.degToRad(n)}this.yaw=this.goalYaw=Q.clamp(Math.atan2(o.x,o.z),this.minYaw,this.maxYaw),this.pitch=this.goalPitch=Q.clamp(Math.atan2(o.y,Math.hypot(o.x,o.z)),this.minPitch,this.maxPitch),this.distance=this.goalDistance=Q.clamp(o.length(),this.minDistance,this.maxDistance),this.initial=[this.yaw,this.pitch,this.distance]}options;focus=new L;direction=new L;yaw;pitch;distance;goalYaw;goalPitch;goalDistance;minYaw=-1/0;maxYaw=1/0;minPitch;maxPitch;minDistance;maxDistance;initial;rotate(e,i){this.options.onChange?.(),this.goalYaw=Q.clamp(this.goalYaw-e,this.minYaw,this.maxYaw),this.goalPitch=Q.clamp(this.goalPitch+i,this.minPitch,this.maxPitch)}zoom(e){this.options.onChange?.(),!(!Number.isFinite(e)||e<=0)&&(this.goalDistance=Q.clamp(this.goalDistance*e,this.minDistance,this.maxDistance))}reset(){this.options.onChange?.(),[this.goalYaw,this.goalPitch,this.goalDistance]=this.initial,this.options.azimuth||(this.goalYaw+=Math.round((this.yaw-this.goalYaw)/(Math.PI*2))*Math.PI*2)}step(e,i,t=!1){if(!t&&this.yaw===this.goalYaw&&this.pitch===this.goalPitch&&this.distance===this.goalDistance)return!1;const o=this.options.damping??.078,r=t||o<=0?1:1-Math.exp(-Math.min(.1,Math.max(0,i))/o),s=(l,h)=>Math.abs(l-h)<8e-5?h:l+(h-l)*r;this.yaw=s(this.yaw,this.goalYaw),this.pitch=s(this.pitch,this.goalPitch),this.distance=s(this.distance,this.goalDistance);const n=this.direction.setFromSphericalCoords(1,Math.PI/2-this.pitch,this.yaw),c=this.options.bounds;let u=this.distance;if(c)for(let l=0;l<3;l++){const h=n.getComponent(l);Math.abs(h)>1e-7&&(u=Math.min(u,((h>0?c.max:c.min)[l]-this.focus.getComponent(l))/h))}return e.position.copy(this.focus).addScaledVector(n,Math.max(1e-4,u)),e.lookAt(this.focus),!0}}function gr(a,e,i,t,o){const r=new Set;let s=!1,n=0,c;const u=new Map,l=window.matchMedia("(prefers-reduced-motion: reduce)");let h=0,d=0,m=0,f=0,p=!0;const v=new AbortController,b={signal:v.signal},g=()=>{a.rotation.set(d,h,0,"YXZ"),p=!0};function y(k){n=(k+i.length)%i.length;const{eye:F,target:T}=i[s?i[n].walkFrom??n:n];u.clear();const E=i[n].orbit;c=!s&&E?new vr(F,T,{...E,onChange:E.onChange,damping:l.matches?0:E.damping}):void 0,a.position.set(...F),a.lookAt(...T);const A=new Uo().setFromQuaternion(a.quaternion,"YXZ");return h=A.y,d=A.x,g(),c?.step(a,0,!0),{index:n,name:i[n].name}}y(0),e.addEventListener("pointerdown",k=>{u.size>=(c?2:1)||(e.setPointerCapture(k.pointerId),u.set(k.pointerId,{x:k.clientX,y:k.clientY}))},b),e.addEventListener("pointermove",k=>{const F=u.get(k.pointerId);if(!F)return;const T=1.65/Math.max(320,Math.min(e.clientHeight,e.clientWidth)),E=(k.clientX-F.x)*T,A=(k.clientY-F.y)*T;if(c&&u.size===2){for(const x of u.values())if(x!==F){const M=Math.hypot(F.x-x.x,F.y-x.y),U=Math.hypot(k.clientX-x.x,k.clientY-x.y);M>5&&U>5&&c.zoom(M/U)}}else c?c.rotate(E,A):(h+=E,d=Q.clamp(d+A,-1.43,1.43),g());F.x=k.clientX,F.y=k.clientY},b);const w=k=>{u.delete(k.pointerId)};e.addEventListener("lostpointercapture",w,b),e.addEventListener("pointerup",w,b),e.addEventListener("pointercancel",w,b),e.addEventListener("wheel",k=>{if(!c||k.ctrlKey)return;k.preventDefault();const F=k.deltaMode===1?16:k.deltaMode===2?e.clientHeight:1;c.zoom(Math.exp(Q.clamp(k.deltaY*F*.0012,-.65,.65)))},{...b,passive:!1}),e.addEventListener("dblclick",()=>c?.reset(),b),window.addEventListener("keydown",k=>{s&&!k.altKey&&!k.metaKey&&!k.ctrlKey&&r.add(k.code)},b),window.addEventListener("keyup",k=>r.delete(k.code),b);function P(){r.clear(),m=f=0,u.clear()}window.addEventListener("blur",P,b);function R(k){if(c?.step(a,k)&&(p=!0),s){const T=M=>Number(r.has(M)),E=T("KeyD")-T("KeyA")+m,A=T("KeyS")-T("KeyW")+f,x=Math.min(k,.075)*3/Math.max(1,Math.hypot(E,A));if(E||A){const M=a.position.clone();M.x+=(Math.cos(h)*E+Math.sin(h)*A)*x,t(M)&&(a.position.x=M.x),M.x=a.position.x,M.z+=(Math.cos(h)*A-Math.sin(h)*E)*x,t(M)&&(a.position.z=M.z),p=!0}}const F=p;return p=!1,F}return{show:y,step:R,get index(){return n},get orbit(){return c},get walking(){return s},setWalk(k){P(),s=k,(!k||i[n].walkFrom!==void 0)&&y(n)},stick(k,F){m=k,f=F},dispose(){v.abort()}}}function br(){let a,e=!1;async function i(){if(!a){a=new AudioContext;const t=a.createBuffer(2,a.sampleRate*5,a.sampleRate);for(let u=0;u<2;u++){const l=t.getChannelData(u);for(let h=0;h<l.length;h++)l[h]=Math.random()*2-1}const o=a.createBufferSource();o.buffer=t,o.loop=!0;const r=a.createBiquadFilter();r.frequency.value=360;const s=a.createOscillator(),n=a.createGain(),c=a.createGain();s.frequency.value=.145,n.gain.value=136,c.gain.value=.17,s.connect(n).connect(r.frequency),s.start(),o.connect(r).connect(c).connect(a.destination),o.start()}return e=!e,e?await a.resume():await a.suspend(),e}return{toggle:i,background(){e&&(document.hidden?a?.suspend():a?.resume())},dispose(){a?.close()}}}function yr(){const a=document.createElement("canvas");a.width=a.height=768;const e=a.getContext("2d");e.scale(1.5,1.5);const i="#29342e",t="#238589",o="#76ccbe",r="#efac42",s="#fff0c1",n="#d35b28",c="#255170";e.strokeStyle=i,e.lineWidth=2.3;function u(f,p){e.fillStyle=p,e.fill(f),e.stroke(f)}function l(f,p,v,b){const g=new Path2D;g.arc(f,p,v,0,2*Math.PI),u(g,b)}function h(f,p,v,b,g){const y=new Path2D;y.rect(f,p,v,b),u(y,g)}function d(f,p){const v=new Path2D;v.moveTo(f[0],f[1]);for(let b=2;b<f.length;b+=2)v.lineTo(f[b],f[b+1]);v.closePath(),u(v,p)}e.translate(256,256),h(-256,-256,512,512,t);for(let f=0;f<40;f++){e.rotate(Math.PI/20);const p=Math.tan(Math.PI/40);d([0,0,370,-370*p,370,370*p],[s,"#efc880","#f5e7ba","#f9d89e"][f%4])}for(const[f,p]of[[207,t],[201,s],[194,c],[182,o]])l(0,0,f,p);for(let f=0;f<32;f++)e.rotate(Math.PI/16),d([0,0,181,-17.8,181,17.8],[o,s,"#51acaa","#c9e7c4"][f%4]),d([42,-12,f%2?125:168,0,42,12],f%2?r:s),f%2===0&&l(188,0,5,r);l(0,0,87,c),l(0,0,80,r),l(0,0,72,n),l(0,0,64,"#ffba39"),l(0,0,55,"#fff196");for(let f=0;f<5;f++){const p=new Path2D,v=13+f*20;p.moveTo(-256,v+102),p.bezierCurveTo(-123,v+108,-105,v-10,0,v+10),p.bezierCurveTo(90,v+22,161,v+122,256,v+48),p.lineTo(256,256),p.lineTo(-256,256),p.closePath(),u(p,[s,t,o,c,"#509c94"][f])}for(let f=0;f<4;f++){e.rotate(Math.PI*.5),h(-256,215,512,41,c),h(-256,215,512,6,r);for(let p=-4;p<4;p++){const v=54*p+27;d([v-26,235,v,224,v+26,235,v,246],p%2===0?o:s)}h(-256,248,512,7,r)}for(let f=0;f<4;f++)e.rotate(Math.PI*.5),d([224,218,218,224,99,224,224,99],t),d([214,214,137,214,214,137],r),l(191,191,15,n),l(235,235,14,s);const m=new ao(a);return m.minFilter=Qe,m.anisotropy=2,m}class xr{details=[];parts=[];add(e,i,t,o=0,r=[0,0,0],s){if(e.rotateX(r[0]),e.rotateY(r[1]),e.rotateZ(r[2]),e.translate(...i),!e.attributes.position.array.every(Number.isFinite))throw Error(JSON.stringify([e.type,i,r]));const n=e.attributes.position.count,c=new Float32Array(n*4),u=new fe(t);for(let l=0;l<n;l++)c.set([u.r,u.g,u.b,o],4*l);e.setAttribute("surface",new Mt(c,4)),this.parts.push(e),this.details.push(s),e.index||e.setIndex(Array.from({length:n},(l,h)=>h))}addPacked(e,i){const t=e.attributes;if(!e.index||!t.position?.count||e.index.count%3||Object.keys(t).length!==4||Object.entries({position:3,normal:3,uv:2,surface:4}).some(([o,r])=>t[o]?.itemSize!==r||t[o]?.count!==t.position.count||!(t[o].array instanceof Float32Array)||!t[o].array.every(Number.isFinite))||!e.index.array.every(o=>o>=0&&o<t.position.count))throw Error("Expected an indexed Atmos mesh with position, normal, uv and surface");this.parts.push(e),this.details.push(i)}box(e,i,t,o=0,r){this.add(new Wo(...i),e,t,o,r)}bar(e,i,t,o,r=0,s=8){const n=new L(...i).sub(new L(...e)),c=new St(t,t,n.length(),s,1,t<.095);c.applyQuaternion(new _o().setFromUnitVectors(new L(0,1,0),n.normalize())),this.add(c,[(e[0]+i[0])/2,(e[1]+i[1])/2,(e[2]+i[2])/2],o,r)}finish(){const e=Vo(this.parts);return ir(e,this.parts,this.details),this.details=[],this.parts.forEach(i=>i.dispose()),this.parts=[],e}}const N="#e6d8ba",ue="#d7c8a3",ve="#29706e",ee="#143a3c",G="#39534f",_="#b67943",gt="#9a4727",ze="#121e21",Jt="#ea5623",{plaster:ge,tile:de,deck:Qt,metal:I,glass:wr,lamp:kr,print:Mr,wood:bt,skylight:Sr,gilt:X,grate:zr,ring:Pr}=zt,re=Math.PI;function Dr(){const a=new xr,e=a.box.bind(a),i=a.bar.bind(a);e([0,-1.7,0],[18,.1,36],ve,de);for(const t of[-1,1]){e([t*7.3,-.87,0],[3.4,1.74,36],N,Qt),e([0,-.87,t*16],[11.2,1.74,4],N,Qt),e([t*5.7,.03,0],[.28,.06,28.4],N,de),e([0,.03,t*14.1],[11.2,.06,.3],N,de),e([t*6.12,.003,0],[.16,.01,28.5],ee,4),e([t*6.12,.011,0],[.18,.012,28.1],G,zr),e([t*5.885,.006,0],[.062,.01,28.4],_,X),e([0,.006,t*14.37],[11.86,.01,.062],_,X);for(const o of[-8.99,8.99])e([o,1,t*9],[.18,2,18],ve,de);e([0,1,t*18],[18,2,.22],ve,de),e([0,5.5,t*18],[18,7,.22],N,ge);for(const o of[.14,1.78,2.01,6.6,8.45]){const r=o===1.78?N:o<2.1?ee:ue;e([0,o,t*17.84],[18,.105,.17],r);for(const s of[-8.84,8.84])(o<2.1||o>8)&&e([s,o,t*9],[.16,.105,18],r)}for(const o of[-6.7,-4.7,4.7,6.7]){e([o,1.28,t*17.72],[1.65,2.56,.32],ue),e([o,1.23,t*17.53],[1.36,2.46,.1],ze),e([o,1.19,t*17.46],[1.24,2.36,.085],G,bt);for(let r=0;r<8;r++)e([o,1.51+r*.078,t*17.4],[.96,.044,.07],ee);e([o+.45,1.04,t*17.37],[.16,.04,.14],_,I)}e([0,3.6,t*17.845],[8.6,1.6,.01],ee,Mr),i([0,5.53,t*17.86],[0,5.53,t*17.62],.81,G,I,48),i([0,5.53,t*17.62],[0,5.53,t*17.6],.742,N,0,48);for(let o=0;o<12;o++){const r=o*re/6;i([.56*Math.sin(r),5.53+.56*Math.cos(r),t*17.56],[.67*Math.sin(r),5.53+.67*Math.cos(r),t*17.56],.029,ze)}i([0,5.53,t*17.54],[-.42,5.86,t*17.54],.031,ze),i([0,5.53,t*17.54],[.27,5.77,t*17.54],.05,ze);for(let o=-8;o<=8;o+=2)e([o,7.5,t*17.83],[1.51,1.27,.12],ee,8)}e([0,9.17,0],[18,.34,36],ue,ge);for(const t of[-1,1]){for(let o=4.8;o<=8;o+=1.2)e([t*o,8.9,0],[.12,.24,36],G);e([t*4,8.65,0],[.38,.55,36],ee),e([t*4,8.35,0],[.49,.08,36],_,X),e([t*4,8.45,0],[.56,.044,36],_,X)}e([9,5.5,0],[.22,7,36],N,ge);for(let t=-15;t<=15;t+=6){e([0,8.81,t],[7.76,.1,5.86],N,Sr);for(const o of[-1,1])e([0,8.705,t+o*2.85],[7.8,.085,.08],_,X),e([o*3.71,8.705,t],[.07,.085,5.7],_,X);e([-9,5.5,t],[.09,7,6],N,wr);for(const o of[-1,1]){let r=o*8.77;e([r,2.1,t],[.47,.21,5.28],ue);for(const n of[-2.635,2.635])e([r,5.5,t+n],[.52,7,.75],N,ge);e([r,8.65,t],[.59,.71,5.2],N,ge);const s=new Yo;s.moveTo(-2.25,5.9),s.absarc(0,5.9,2.25,re,0,!0),s.lineTo(2.25,8.4),s.lineTo(-2.25,8.4),s.closePath(),a.add(new $o(s,{depth:.4,bevelEnabled:!1}),[r-.2,0,t],N,ge,[0,re/2,0]),a.add(new Te(2.25,.117,6,32,re),[r-o*.24,5.9,t],ue,0,[0,re/2,0]);for(const n of[-2.25,2.25])e([r-o*.24,4,t+n],[.18,3.83,.18],ue);a.add(new Te(2.24,.044,5,32,re),[r-o*.353,5.9,t],_,X,[0,re/2,0]);for(const n of[-2.24,2.24])e([r-o*.353,4,t+n],[.07,3.82,.075],_,X);if(e([r-o*.14,2.005,t],[.34,.046,5.39],_,X),o===-1){for(let n=-3;n<=3;n++){let c=n*.5625,u=3.8+Math.sqrt(2.25**2-c*c);e([-8.81,2.1+u/2,t+c],[.105,u,n%2?.032:.065],G,I)}for(let n=2.85;n<8.1;n+=.76)e([-8.81,n,t],[.095,Math.abs(n-5.9)<.1?.1:.04,2*Math.sqrt(2.25**2-Math.max(0,n-5.9)**2)],G,I)}else{e([8.86,4,t],[.04,3.7,4.4],ve,de);for(let n=-2;n<=2;n++)e([8.81,4,t+n*.84],[.06,3.7,.076],ee);for(let n=-4;n<=4;n++){const c=2.04-Math.abs(n)*.078,u=n*.324;i([8.69,5.9,t],[8.69,5.9+c*Math.cos(u),t+c*Math.sin(u)],.034,_,X,5)}i([8.78,5.9,t],[8.62,5.9,t],.46,_,X,20),i([8.62,5.9,t],[8.6,5.9,t],.37,ee,I,20),e([8.72,5.81,t],[.15,.13,4.52],_,X);for(let n=0;n<4;n++)e([8.8,2.55+n*.99,t],[.12,.036,4.37],_,X)}for(let n=0;n<3;n++)e([o*(8.04+n*.155),.48,t],[.141,.065,3.66],gt,bt),e([o*8.39,.72+.16*n,t],[.065,.135,3.66],gt,bt);for(let n of[-1.54,1.54]){for(let c of[8.04,8.34])e([o*c,.24,t+n],[.062,.48,.07],ee);e([o*8.18,.425,t+n],[.56,.06,.07],ee)}}for(const o of[-5.9,0,5.9])i([o,8.89,t],[o,6.8,t],.018,ze),a.add(new St(.09,.38,.29,14),[o,6.7,t],G,I),i([o,6.55,t],[o,6.51,t],.34,N,kr,14)}for(let t=-17.78;t<=18;t+=5.92){for(const o of[-1,1]){e([o*8.29,4.5,t],[.48,9,.53],ue,ge),e([o*8.29,1,t],[.61,2,.64],ve,de);for(let r of[.17,1.95,6.54,6.78,8.51])e([o*8.29,r,t],[.75,.15,.72],r===1.95?ee:N);i([o*8,5.5,t],[o*5.71,7.47,t],.083,G,I),i([o*7.97,6.25,t],[o*6.43,7.5,t],.044,G,I)}for(let o of[7.51,8.55])e([0,o,t],[16.5,.155,.18],G,I);for(let o=0;o<20;o++){const r=-8+o*.8;i([r,7.51+o%2,t],[r+.8,8.51-o%2,t],.043,G,I),o%2===0&&e([r,8.04,t],[.067,1,.07],G)}}for(let t of[-7.6,7.6,7.8])i([t,7.21,-18],[t,7.21,18],.074,gt,I);for(const[t,o]of[[-7.9,-5.94],[7.9,5.91],[7.9,-11.84],[-7.9,11.83],[7.9,0]]){a.add(new Te(.44,.097,8,32),[t,1.47,o],Jt,Pr,[0,re/2,0]);const r=[];for(let s=0;s<32;s++){const n=2*re*s/32,c=Math.sin(2*n)**2,u=.531+.078*c;r.push(new L(-Math.sign(t)*.019,u*Math.sin(n)-c*.037,u*Math.cos(n)))}a.add(new xt(new Bt(r,!0),32,.012,4,!0),[t,1.47,o],N),e([t+Math.sign(t)*.062,1.85,o],[.15,.26,.11],G,I),e([t,1.8,o],[.25,.035,.11],G,I)}for(const[t,o]of[[-1,10.4],[1,6.5],[-1,-7],[1,-12]]){for(const r of[-.34,.34]){const s=[[5.29,-1,o+r],[5.29,.43,o+r],[5.4,.69,o+r],[5.71,.74,o+r],[5.91,.59,o+r],[5.94,0,o+r]];a.add(new xt(new Bt(s.map(([n,c,u])=>new L(t*n,c,u))),21,.037,8,!1),[0,0,0],"#b7cecb",I),i([t*5.94,0,o+r],[t*5.94,.08,o+r],.1,G,I)}for(const r of[.03,-.29,-.61])e([t*5.29,r,o],[.13,.046,.7],G,I)}for(let t=-4.2;t<5;t+=2.8)e([t,.28,-14.64],[.38,.56,.53],N,de),e([t,.615,-14.5],[.83,.12,.98],ue),e([t,.692,-14.5],[.78,.04,.92],ve),i([t-.29,.48,-14.05],[t+.29,.48,-14.05],.03,G,I);for(const t of[-9.5,8.6]){let o=function(r){return[r,3.32+r*r*.017,t]};for(let r=-14;r<=14;r++){const s=r*.55;i(o(s-.275),o(s+.275),.011,ze);const[n,c,u]=o(s),l=new De;l.setAttribute("position",new yt([n-.225,c-.008*s,u,n,c-.53,u+.075*Math.sin(r),n+.225,c+.008*s,u],3)),l.setAttribute("uv",new yt([0,1,.5,0,1,1],2)),l.computeVertexNormals(),l.setIndex([0,1,2,2,1,0]),a.add(l,[0,0,0],[Jt,N,ve,N][(r+16)%4])}}return a.finish()}const Lr=[[1,.49,.55],[0,1,.96]],Rr=[[-1,.49,.55],[-.5,.625,.6]];function Cr(){const a=document.createElement("canvas");a.width=1536,a.height=288;const e=a.getContext("2d");e.fillStyle="#fff",e.font="bold 128px Georgia,serif",e.textAlign="center",e.fillText("B A I N S   D U   M I D I",768,182);for(const i of[39,226])e.fillRect(135,i,1266,5);return{geometry:Dr(),environment:{},skyBackground:!1,materials:{sign:new ao(a),age:"./materials/age.webp",relief:"./materials/relief.webp"},lighting:{room:[18,9,36],visibility:"./midi.visibility",glass:yr(),windows:[6,4.6,2.1,6.08],irradiance:Ia("./midi",[19,10,37],[18.43,9.445,36.445],Rr,Lr),sun:[-1,.49,.55]},pool:{depth:1.46,width:11.2,length:28,level:-.19}}}const Xe=[{name:"池畔",eye:[-3.72,1.58,15.94],target:[1.2,1.92,-5]},{name:"拱窗",eye:[6.83,1.64,9.8],target:[-6.8,3.4,.1]},{name:"浅水端",eye:[1.35,1.42,-15.8],target:[-1,1.96,3]},{name:"长廊",eye:[-6.88,1.62,-11.2],target:[-4.2,1.85,1]},{name:"鸟瞰",eye:[5.08,7.22,7.15],target:[-1.65,0,-2.5],walkFrom:0,orbit:{distance:[2.6,15],elevation:[9,87],bounds:{min:[-7.35,-.1,-16.6],max:[7.35,7.25,16.6]}}},{name:"水线",eye:[-1.06,1.12,14.53],target:[-.58,-.46,11.7]},{name:"窗下",eye:[-6.53,1.24,13.77],target:[-8.78,1.5,10.88]}];function Fr(a){const e=Math.abs(a.x),i=Math.abs(a.z);return!(e>7.49||i>17.04||e<6.36&&i<14.46||a.z<-14&&a.z>-15.55&&e<5.05)}const D=a=>document.querySelector(a),be=D("canvas"),ie=a=>D("#"+a);async function Er(){const a=Cr(),e=new URLSearchParams(location.search),i=e.get("sky");if(Object.hasOwn(Ne,i)&&(a.environment=Ne[i]),e.has("hour")){const x=Number(e.get("hour"));Number.isFinite(x)&&x>=0&&x<=24&&(a.environment={...a.environment,hour:x})}const t=await pr(be,a),o=gr(t.camera,be,Xe,Fr),r=br(),s=D("aside"),n=D("#joystick"),c=D("#hint");let u=!0,l=!0,h=!0;const d=D("#hdr");d.textContent=t.hdrFormat;const m=ie("motion");m.checked=!matchMedia("(prefers-reduced-motion: reduce)").matches;function f(x){if(o.walking)return;u=!0;const{index:M,name:U}=o.show(o.index+x);D("#counter").textContent=String(M+1).padStart(2,"0"),D("#caption").textContent=U,c.textContent=o.orbit?"拖动环绕 · 滚轮或双指缩放":"拖动环顾",be.setAttribute("aria-label",U+"，"+c.textContent),document.body.classList.toggle("orbit",!!o.orbit),D(".track span").style.width=(M+1)/Xe.length*100+"%"}D("#count").textContent=String(Xe.length).padStart(2,"0");const p=Number(new URLSearchParams(location.search).get("view"));f(Number.isInteger(p)&&p>=1&&p<=Xe.length?p-1:0),D("#prev").onclick=()=>f(-1),D("#next").onclick=()=>f(1);let v=-1;function b(){const x=t.details.primary;!x||x.triangles===v||(v=x.triangles,D("#detail").textContent="LOD · "+x.triangles.toLocaleString()+" / "+x.total.toLocaleString()+" 三角形")}ie("lod").oninput=()=>{t.setDetail(ie("lod").checked),u=!0};function g(x){s.hidden=!x,x&&b(),D("#tune").setAttribute("aria-expanded",String(x))}ra(D("#environment"),t.environment),e.get("environment")==="1"&&(D("#daylight").open=!0,g(!0));const y=wa(D("#controls"),t.art);t.art.subscribe(()=>{ie("ev").value=String(t.u.ev.value);for(const x of["air","bloom","weather"])ie(x).checked=t.u[x].value>0;u=!0});const w=D("#studio");new URLSearchParams(location.search).get("studio")==="1"&&(w.open=!0,g(!0)),D("#tune").onclick=()=>g(s.hidden),D("#close").onclick=()=>g(!1),be.addEventListener("pointerdown",()=>g(!1));for(const x of["ev","air","gi","reflections","refraction","bloom","weather","occlusion","aa"]){const M=ie(x);M.oninput=()=>{t.u[x].value=x==="ev"?Number(M.value):M.checked?x==="bloom"?.085:x==="air"?.45:1:0,y.sync(),u=!0}}ie("quality").onchange=()=>{const x=ie("quality").value;ie("aa").disabled=x==="eco",D("#aa-label").textContent=x==="eco"?"抗锯齿（节能档关闭）":"时间抗锯齿 TAA",t.setQuality(x),d.textContent=t.hdrFormat,u=!0},D("#audio").onclick=async()=>{D("#audio").setAttribute("aria-pressed",String(await r.toggle()))},D("#screen").hidden=!document.fullscreenEnabled,D("#screen").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()};const P=matchMedia("(any-pointer: coarse)").matches;let R;function k(){R=void 0,o.stick(0,0),D("#joystick div").style.transform=""}function F(){o.setWalk(!o.walking),u=!0;const x=o.walking;k(),document.body.classList.toggle("walking",x),n.hidden=!x,D("#walk span").textContent=x?"返回取景":"自由漫游",document.body.classList.toggle("orbit",!!o.orbit),c.textContent=x?P?"左侧移动 · 右侧环顾":"W A S D 移动 · 拖动环顾":o.orbit?"拖动环绕 · 滚轮或双指缩放":"拖动环顾"}D("#walk").onclick=F,window.addEventListener("keydown",x=>{x.key==="Escape"&&(s.hidden?o.walking&&F():g(!1)),s.hidden&&x.key==="ArrowLeft"&&f(-1),s.hidden&&x.key==="ArrowRight"&&f(1)}),n.onpointerdown=x=>{R===void 0&&(R=x.pointerId,n.setPointerCapture(R),T(x))};function T(x){if(R!==x.pointerId)return;const M=n.getBoundingClientRect();let U=x.clientX-M.left-M.width/2,j=x.clientY-M.top-M.height/2;const V=Math.max(1,Math.hypot(U,j)/34);U/=V,j/=V,o.stick(U/34,j/34),D("#joystick div").style.transform="translate("+U+"px,"+j+"px)"}n.onpointermove=T,n.onlostpointercapture=x=>{x.pointerId===R&&k()},window.addEventListener("blur",k);let E=performance.now();document.addEventListener("visibilitychange",()=>{l=!document.hidden,r.background(),t.resetStats(),E=performance.now(),u=!0}),window.addEventListener("resize",()=>u=!0),be.addEventListener("webglcontextrestored",()=>u=!0);function A(x){const M=(x-E)/1e3;if(E=x,l){const U=o.step(M);if(m.checked||u||U||t.needsRedraw){const j=t.render(m.checked?M:0,u||U,U&&!u,M);s.hidden||b(),m.checked?j&&(D("#stats").textContent=j.fps+" FPS · P95 "+j.p95.toFixed(1)+` ms
建筑 `+j.shaded.join("×")+" · "+j.calls+" 次绘制"):D("#stats").textContent="静态按需渲染";const V=t.needsRedraw?"sampling":"ready";be.dataset.state!==V&&(be.dataset.state=V),u=!1,h&&(h=!1,D("#loading").hidden=!0)}}requestAnimationFrame(A)}m.onchange=()=>{u=!0,t.resetStats(),m.checked&&(D("#stats").textContent="正在采样…")},requestAnimationFrame(A)}Er().catch(a=>{console.error(a),D("#loading span").textContent="无法启动三维场景，请确认浏览器已启用 WebGL 2，刷新后重试。"});
