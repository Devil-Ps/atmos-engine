import{D as tt,L as fe,a as Me,R as Ee,b as ot,c as dt,T as ht,d as ft,N as mt,O as pt,W as le,e as it,f as vt,S as B,g as gt,M as ae,h as J,V as Q,i as A,j as be,B as Re,k as wt,F as xt,C as qe,l as he,m as je,n as Be,o as at,A as bt,P as yt,p as Mt,q as kt,r as Ge,s as rt,t as Ye,u as St,H as Pt,U as zt,v as $,E as Dt,w as nt,x as Ct,Q as Lt,y as Tt,z as Ft,G as At,I as He,J as Xe}from"./three-DkdgRyYG.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))t(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&t(s)}).observe(document,{childList:!0,subtree:!0});function r(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function t(o){if(o.ep)return;o.ep=!0;const a=r(o);fetch(o.href,a)}})();async function Ke(i,e){const r=new Uint8Array(await(await fetch(i)).arrayBuffer());if(r.length!==e[0]*e[1]*e[2]*4)throw Error("光照数据尺寸不符");const t=new ot(r,...e);return t.magFilter=t.minFilter=fe,t.needsUpdate=!0,t}function jt(){let i=84211;const e=new Uint8Array(256*256*4);for(let t=0;t<e.length;t++)i=Math.imul(i,1664525)+1013904223>>>0,e[t]=i>>>24;const r=new tt(e,256,256);return r.wrapS=r.wrapT=Ee,r.magFilter=fe,r.minFilter=Me,r.generateMipmaps=!0,r.needsUpdate=!0,r}function Et(i,e,r,t,o){const a=Math.ceil(.53*o.length()),s=new pt(-a,a,a,-a,.1,3*a);s.position.copy(r).normalize().multiplyScalar(1.5*a),s.position.y+=o.y*.5,s.lookAt(0,o.y*.5,0),s.updateMatrixWorld();const n=new le(t,t,{depthTexture:new it(t,t)});n.depthTexture.compareFunction=vt,n.depthTexture.minFilter=n.depthTexture.magFilter=fe;const c=new B({side:gt,vertexShader:`attribute vec4 surface;varying float kind;
 void main(){kind=surface.w;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:"varying float kind;void main(){if(abs(kind-5.)<.1 || abs(kind-7.)<.1)discard;gl_FragColor=vec4(1.);}"}),l=new ae(e.geometry,c);return i.setRenderTarget(n),i.render(l,s),i.setRenderTarget(null),c.dispose(),{target:n,matrix:new J().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)}}function Rt(){const r=new Uint8Array(262144),t=new Float32Array(65536);let o=793;const a=()=>(o=Math.imul(o,16807)>>>0,o/4294967296);for(const l of[32,16,8,4]){const u=256/l,f=Float32Array.from({length:u*u},a),d=(h,m)=>f[h%u+m%u*u],p=h=>h*h*(3-2*h);for(let h=0;h<256;h++)for(let m=0;m<256;m++){const y=Math.floor(m/l),M=Math.floor(h/l),v=p(m/l-y),g=p(h/l-M);t[m+h*256]+=((d(y,M)*(1-v)+d(y+1,M)*v)*(1-g)+(d(y,M+1)*(1-v)+d(y+1,M+1)*v)*g)*Math.pow(l/32,.91)}}const s=(l,u)=>t[(l&255)+(u&255)*256],n=l=>Math.max(0,Math.min(255,128+1280*l));for(let l=0;l<256;l++)for(let u=0;u<256;u++){const f=4*(u+l*256);r[f]=n(s(u+1,l)-s(u-1,l)),r[f+1]=n(s(u,l+1)-s(u,l-1)),r[f+2]=255*Math.pow(Math.max(0,1-Math.abs(s(u,l)-1)*4),4),r[f+3]=255}const c=new tt(r,256,256);return c.magFilter=fe,c.minFilter=Me,c.generateMipmaps=!0,c.wrapS=c.wrapT=Ee,c.needsUpdate=!0,c}async function $e(i){const e=await new ht().loadAsync(i);return e.wrapS=e.wrapT=Ee,e.minFilter=ft,e.colorSpace=mt,e}async function qt(i){let e=new Uint8Array([255]),r=[1,1,1];if(typeof DecompressionStream<"u"){const o=await fetch(i);if(!o.ok||!o.body)throw new Error("无法读取遮蔽场");const a=o.body.pipeThrough(new DecompressionStream("gzip")),s=await new Response(a).arrayBuffer();if(s.byteLength!==8192*256)throw new Error("遮蔽场尺寸错误");e=new Uint8Array(s),r=[128,64,256]}const t=new ot(e,...r);return t.format=dt,t.minFilter=t.magFilter=fe,t.needsUpdate=!0,t}const Ie={plain:0,plaster:1,tile:2,deck:3,metal:4,glass:5,lamp:6,print:7,wood:8,skylight:9,gilt:10,grate:11,ring:12};async function It(i){const[e,r]=await Promise.all([$e(i.age),$e(i.relief)]),t=jt();return{uniforms:{ageMap:{value:e},reliefMap:{value:r},signMap:{value:i.sign??null},grain:{value:t},finishStyles:{value:Array.from({length:13},()=>new be(1,1,1,0))},finishControls:{value:new A(i.wetness??1,i.reliefStrength??1,i.roughnessBias??0)},textureMeters:{value:new Q(...i.textureMeters??[2.48,2.17])},weather:{value:i.weathering??1},tileScale:{value:new Q(...i.tileMeters??[.16,1/2.72])}},filter(o){const a=Math.max(1,Math.floor(o));for(const s of[e,r,i.sign])s&&s.anisotropy!==a&&(s.anisotropy=a,s.needsUpdate=!0)},dispose(){e.dispose(),r.dispose(),t.dispose(),i.sign?.dispose()}}}const Wt=`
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
`,Ut={sunPower:5.85,warmth:0,ambient:1,bounceStrength:.38,fogDensity:.004,air:.45,ev:1.02,bloom:.085,saturation:1,contrast:1},Ot={sunPower:6.4,warmth:.78,ambient:.82,bounceStrength:.34,fogDensity:.006,air:.58,ev:1.08,bloom:.14,saturation:1.11,contrast:1.06},_t={sunPower:1.5,warmth:-.23,ambient:1.43,bounceStrength:.52,fogDensity:.009,air:.15,ev:1.09,bloom:.04,saturation:.82,contrast:.94},Nt={sunPower:.86,warmth:-.8,ambient:.86,bounceStrength:.29,fogDensity:.007,air:.23,ev:.79,bloom:.16,saturation:1.12,contrast:1.04},Vt={daylight:Ut,golden:Ot,overcast:_t,blueHour:Nt},ye={sunPower:["日光强度",0,12,.05],warmth:["冷暖",-1,1,.01],ambient:["环境光",0,2.5,.01],bounceStrength:["间接光",0,1,.01],fogDensity:["空气透视",0,.04,5e-4],air:["光束",0,1,.01],ev:["曝光",.45,1.9,.01],bloom:["泛光",0,.35,.005],saturation:["饱和度",0,2,.01],contrast:["对比度",.65,1.5,.01],weather:["整体磨损",0,1,.01],wetness:["瓷砖湿度",0,2,.01],relief:["表面凹凸",0,2,.01],roughness:["整体粗糙度偏移",-.35,.35,.01]},Bt=Object.keys(ye),st=Object.keys(Ie);function lt(i){if(!i||typeof i!="object")throw Error("需要 JSON 对象");const e=i;if(e.version!==1||!e.materials||typeof e.materials!="object"||Array.isArray(e.materials))throw Error("不支持的参数格式");const r={version:1,materials:{}};for(const t of Bt){const[,o,a]=ye[t],s=e[t];if(!Number.isFinite(s)||s<o||s>a)throw Error("参数超出范围 · "+t);r[t]=s}for(const t of Object.keys(e.materials)){const o=e.materials[t];if(!st.includes(t)||!o||typeof o.tint!="string"||!/^#[0-9a-f]{6}$/i.test(o.tint)||!Number.isFinite(o.roughness)||Math.abs(o.roughness)>.5)throw Error("材质参数无效 · "+t);r.materials[t]={tint:o.tint,roughness:o.roughness}}return r}function Gt(i,e){const r=new Set;let t={};const o=()=>({version:1,materials:structuredClone(t),sunPower:i.sunPower.value,warmth:i.warmth.value,ambient:i.ambient.value,fogDensity:i.fogDensity.value,air:i.air.value,bounceStrength:i.bounceStrength.value,ev:i.ev.value,bloom:i.bloom.value,saturation:i.grade.value.y,contrast:i.grade.value.x,weather:i.weather.value,wetness:i.finishControls.value.x,relief:i.finishControls.value.y,roughness:i.finishControls.value.z}),a=o();function s(n){const c=lt({...o(),...n});for(const l of["ev","sunPower","warmth","ambient","air","fogDensity","bounceStrength","bloom","weather"])i[l].value=c[l];i.grade.value.set(c.contrast,c.saturation),i.finishControls.value.set(c.wetness,c.relief,c.roughness),t=c.materials;for(const l of st){const u=t[l],f=i.finishStyles.value[Ie[l]];if(!u){f.set(1,1,1,0);continue}const d=parseInt(u.tint.slice(1),16),p=h=>(h=(h&255)/255,h<=.04045?h/12.92:Math.pow((h+.055)/1.055,2.4));f.set(p(d>>16),p(d>>8),p(d),u.roughness)}e();for(const l of r)l()}return{read:o,set:s,reset:()=>s(a),subscribe(n){return r.add(n),()=>r.delete(n)}}}const Yt={daylight:"日光",golden:"金色时刻",overcast:"阴天",blueHour:"蓝调时刻"},Ht={plaster:"灰泥",tile:"墙砖",deck:"地砖",wood:"木材",metal:"金属",gilt:"黄铜",plain:"基础材质",grate:"格栅",ring:"织物"};function Xt(i,e){const r=i.shadowRoot??i.attachShadow({mode:"open"});r.innerHTML=`<style>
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
 <label>光色预设<select id="presets"><option value="">自定义</option>${Object.entries(Yt).map(([d,p])=>'<option value="'+d+'">'+p+"</option>").join("")}</select></label>
 <nav role="tablist"><button role="tab">灯光</button><button role="tab">后期</button><button role="tab">材质</button></nav>
 <section></section><section></section><section><label>材质<select id="surface">${Object.entries(Ht).map(([d,p])=>'<option value="'+d+'">'+p+"</option>").join("")}</select></label>
 <label>染色<input id="tint" type="color" value="#ffffff"></label>
 <label><b>粗糙度偏移</b><input id="offset" type="range" min="-.5" max=".5" step=".01"><output></output></label></section>
 <div class="tools"><button id="reset">复位</button><button id="import">导入</button><button id="export">导出</button></div>
 <input hidden type="file" id="file" accept=".json,application/json"><small role="status"></small>`;const t=d=>r.querySelector("#"+d),o=r.querySelectorAll("section"),a=r.querySelectorAll("nav button"),s=r.querySelector("small");function n(d){o.forEach((p,h)=>{p.hidden=d!==h,a[h].setAttribute("aria-selected",String(d===h))})}a.forEach((d,p)=>d.addEventListener("click",()=>n(p))),n(0);const c=Object.keys(ye),l=()=>{t("presets").value="",s.textContent=""};for(const[d,p]of c.entries()){const[h,m,y,M]=ye[p],v=document.createElement("label");v.innerHTML=`<b>${h}</b><input type="range" id="art-${p}" min="${m}" max="${y}" step="${M}"><output></output>`,o[d<6?0:d<10?1:2].append(v),t("art-"+p).oninput=()=>{l(),e.set({[p]:Number(t("art-"+p).value)})}}function u(){const d=e.read();for(const m of c){const y=t("art-"+m);y.value=String(d[m]),y.nextElementSibling.textContent=String(d[m])}const p=d.materials[t("surface").value];t("tint").value=p?.tint??"#ffffff";const h=t("offset");h.value=String(p?.roughness??0),h.nextElementSibling.textContent=h.value}t("tint").oninput=t("offset").oninput=()=>{l();const d=e.read().materials;d[t("surface").value]={tint:t("tint").value,roughness:Number(t("offset").value)},e.set({materials:d})},t("surface").onchange=u,t("presets").onchange=()=>{const d=t("presets").value;d&&e.set(Vt[d]),s.textContent=""},t("reset").onclick=()=>{l(),e.reset()},t("import").onclick=()=>t("file").click(),t("file").onchange=async()=>{const d=t("file").files?.[0];if(d){try{if(d.size>65536)throw Error("参数文件过大");e.set(lt(JSON.parse(await d.text()))),l(),s.textContent="已应用参数"}catch{s.textContent="无法读取，请使用 Atmos 导出的 JSON 文件"}t("file").value=""}},t("export").onclick=()=>{const d=document.createElement("a");d.href=URL.createObjectURL(new Blob([JSON.stringify(e.read(),null,2)],{type:"application/json"})),d.download="atmos-look.json",d.click(),setTimeout(()=>URL.revokeObjectURL(d.href),1e3)};const f=e.subscribe(u);return u(),{sync:u,dispose(){f(),r.replaceChildren()}}}function Kt(i={}){const e={balance:{value:new A(1,1,1)},grade:{value:new Q(1,1)}};function r(t){const{balance:o,contrast:a,saturation:s}=t;o&&e.balance.value.set(...o),a!==void 0&&(e.grade.value.x=a),s!==void 0&&(e.grade.value.y=s)}return r(i),{uniforms:e,apply:r}}const We=`
uniform float ev, packedLight, bloom;
uniform vec3 balance;
uniform vec2 grade;
vec3 storeLight(vec3 c){
 c=clamp(c,0.,64.);
 return packedLight>.5?sqrt(c*.125):c;
}
vec3 readLight(vec3 c){return packedLight>.5?c*c*8.:c;}
vec3 displayLight(vec3 light){
 vec3 v=max(light*balance*ev-.006,0.);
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
`,ct=new WeakMap;function $t(i){let e=0,r=0,t=0;if(i instanceof qe){const l=i.parameters;e=l.radialSegments,r=l.heightSegments,l.openEnded||(t=+(l.radiusTop>0)+ +(l.radiusBottom>0))}else if(i instanceof he)e=i.parameters.tubularSegments,r=i.parameters.radialSegments;else if(i instanceof je)e=i.parameters.radialSegments,r=i.parameters.tubularSegments;else if(i instanceof Be)e=i.parameters.widthSegments,r=i.parameters.heightSegments;else return[];const o=i.attributes.position;if((e+1)*(r+1)+t*(e*2+1)!==o.count)return[];const a=[],s=new A,n=new A,c=new A;for(const l of[2,4]){const u=e>=4*l?l:1,f=(i instanceof he||i instanceof Be)&&r>=4*l?l:1;if(u===1&&f===1)continue;const d=new Uint32Array(o.count);let p=0,h=0;const m=(v,g,b,S)=>(s.fromBufferAttribute(o,v-g*b),n.fromBufferAttribute(o,v+(S-g)*b),c.fromBufferAttribute(o,v).distanceTo(s.lerp(n,g/S)));for(let v=0;v<=r;v++)for(let g=0;g<=e;g++){const b=v*(e+1)+g,S=g===e?0:g%u,T=v===r?0:v%f;d[b]=b-S-T*(e+1),S&&(p=Math.max(p,m(b,S,1,Math.min(u,e-g+S)))),T&&(h=Math.max(h,m(b,T,e+1,Math.min(f,r-v+T))))}for(let v=0;v<t;v++){const g=(e+1)*(r+1)+v*(e*2+1);for(let b=0;b<e;b++)d[g+b]=g;for(let b=0;b<=e;b++)d[g+e+b]=g+e+b-(b===e?0:b%u)}const y=i.index.array,M=[];for(let v=0;v<y.length;v+=3){const g=d[y[v]],b=d[y[v+1]],S=d[y[v+2]];g!==b&&b!==S&&S!==g&&M.push(g,b,S)}M.length>0&&M.length<(a.at(-1)?.indices.length??y.length)&&a.push({indices:M,errorMeters:p+h})}return a}function Jt(i,e,r){let t=0,o=0;const a=[];for(const[s,n]of e.entries()){n.computeBoundingSphere();const c=i.index.array.subarray(o,o+n.index.count),l=[{indices:c,errorMeters:0}];for(const u of r[s]??$t(n)){const{indices:f,errorMeters:d}=u;if(f.length%3||!f.length||f.length>=l.at(-1).indices.length||!Number.isFinite(d)||d<l.at(-1).errorMeters)throw Error("Invalid LOD level");const p=Uint32Array.from(f,h=>{if(!Number.isInteger(h)||h<0||h>=n.attributes.position.count)throw Error("Invalid LOD index");return h+t});l.push({indices:p,errorMeters:d})}a.push({bounds:n.boundingSphere,levels:l}),t+=n.attributes.position.count,o+=c.length}ct.set(i,a)}function Je(i,e={}){const r=ct.get(i);if(!r||!i.index)return;const t=new Re;for(const[f,d]of Object.entries(i.attributes))t.setAttribute(f,d);const o=i.index.clone().setUsage(wt);t.setIndex(o);const a=new Int16Array(r.length).fill(-2),s=new xt,n=new J,c=new A,l=o.count/3,u={total:l,triangles:l,coarse:0,culled:0};return{geometry:t,stats:u,update(f,d,p=e.errorPixels??.72,h=!0){f.updateMatrixWorld(),n.copy(f.projectionMatrix),n.elements[0]*=.99,n.elements[5]*=.99,s.setFromProjectionMatrix(n.multiply(f.matrixWorldInverse));const m=.5*d*f.projectionMatrix.elements[5];let y=!1;u.culled=u.coarse=0;for(let M=0;M<r.length;M++){const{bounds:v,levels:g}=r[M];let b=0;if(h&&e.cull!==!1&&!s.intersectsSphere(v))b=-1,u.culled++;else if(h&&g.length>1&&p>0){c.copy(v.center).applyMatrix4(f.matrixWorldInverse);const S=Math.max(f.near,-c.z-v.radius),T=p*S/m;for(let w=1;w<g.length&&!(g[w].errorMeters>T*(a[M]>=w?1:.82));w++)b=w;b>0&&u.coarse++}b!==a[M]&&(y=!0,a[M]=b)}if(y){let M=0;for(let v=0;v<r.length;v++)if(a[v]>=0){const g=r[v].levels[a[v]].indices;o.array.set(g,M),M+=g.length}t.setDrawRange(0,M),o.clearUpdateRanges(),M&&o.addUpdateRange(0,M),o.needsUpdate=!0,u.triangles=M/3}return y},dispose(){t.dispose()}}}function Qt({width:i,length:e,level:r}){const t=new J,o=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([n,c])=>new be(n*i/2,r,c*e/2,1)),a=o.map(n=>n.clone()),s=new be;return(n,c)=>{n.updateMatrixWorld(),t.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let l=1,u=0,f=1,d=0;function p(b){const S=.5+.5*b.x/b.w,T=.5-.5*b.y/b.w;l=Math.min(l,S),u=Math.max(u,S),f=Math.min(f,T),d=Math.max(d,T)}for(let b=0;b<4;b++)a[b].copy(o[b]).applyMatrix4(t);for(let b=0;b<4;b++){const S=a[b],T=a[(b+1)%4];S.w>=n.near&&p(S),S.w<n.near!=T.w<n.near&&p(s.lerpVectors(S,T,(n.near-S.w)/(T.w-S.w)))}if(l>=1||f>=1||u<=0||d<=0||u<=l||d<=f)return!1;const{z:h,w:m}=c.viewport,y=Math.max(0,Math.floor((l-.045)*h)-2),M=Math.max(0,Math.floor((f-.065)*m)-2),v=Math.min(h,Math.ceil((u+.045)*h)+2),g=Math.min(m,Math.ceil((d+.065)*m)+2);return c.scissor.set(y,M,v-y,g-M),c.scissorTest=!0,!0}}const Zt=[[-.29,-.22],[.29,.22],[-.22,.35],[.22,-.35],[.46,-.08],[-.46,.08],[.06,.46],[-.06,-.46],[0,0]];function eo(i,e){return e?9:i?3:5}class to{targets=[0,1].map(()=>new le(1,1,{depthBuffer:!1}));next=0;previous=new J;vp=new J;original=new J;valid=!1;phase=0;count=0;uniforms={historyMap:{value:this.targets[1].texture},reprojection:{value:new J},historyWeight:{value:0},reproject:{value:0},jitter:{value:new Q}};get pending(){return this.count>0}get target(){return this.targets[this.next]}reset(e=!1){if(this.valid=!1,this.phase=this.count=0,e)for(const r of this.targets)r.setSize(1,1)}begin(e,r,t,o,a){e.updateMatrixWorld(),this.original.copy(e.projectionMatrix),this.vp.multiplyMatrices(this.original,e.matrixWorldInverse);const s=this.uniforms,n=this.valid&&!this.vp.equals(this.previous);s.reproject.value=n?1:0,s.historyWeight.value=this.valid?n?.72:this.phase/(this.phase+1):0,n&&s.reprojection.value.copy(this.vp).invert().premultiply(this.previous),a?this.count=o:this.count===0&&(this.count=o);const c=a?this.phase%(o-1):o-this.count,[l,u]=Zt[c===o-1?8:c];s.jitter.value.set(l/r,u/t),e.projectionMatrix.elements[8]+=2*l/r,e.projectionMatrix.elements[9]+=2*u/t,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),this.target.setSize(r,t),s.historyMap.value=this.targets[1-this.next].texture,a||this.count--,this.phase=a?(this.phase+1)%(o-1):Math.min(o-1,c+1)}finish(e){this.previous.copy(this.vp),this.valid=!0,this.next=1-this.next,e.projectionMatrix.copy(this.original),e.projectionMatrixInverse.copy(this.original).invert()}dispose(){for(const e of this.targets)e.dispose()}}const oo=We+`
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
}`;class io{elapsed=0;times=[];reset(){this.elapsed=0,this.times.length=0}sample(e){if(e<=0){this.reset();return}if(this.elapsed+=e,this.times.push(e*1e3),this.elapsed<1.35)return;const r=this.times.length/this.elapsed;this.times.sort((o,a)=>o-a);const t=this.times[Math.ceil(.95*this.times.length)-1];return this.reset(),{fps:r,p95:t}}}function ao(i,e){const r=new Float32Array((e?640:1560)*3);let t=28;const o=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let n=0;n<r.length;n+=3)r.set([o()*16-8,o()*6.6+.56,o()*34-17],n);const a=new Re;a.setAttribute("position",new at(r,3));const s=new B({uniforms:i,transparent:!0,blending:bt,depthTest:!1,depthWrite:!1,vertexShader:`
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
    }`});return new yt(a,s)}async function ro(i,e,r,t){const o=r.irradiance,[a,s,n]=await Promise.all([o?Ke(o.url,o.size):null,r.visibility?qt(r.visibility):null,o?.direction?Ke(o.direction,o.size):null]),c=new A(...r.sun).normalize(),l=new A(...r.room),u=()=>Et(i,e,c,t,l);let f=u();const d={openSky:{value:s},occlusion:{value:s?1:0},panel:{value:r.glass??null},glazing:{value:r.glass?1:0},windows:{value:new be(...r.windows??[6,4.6,2.1,6.08])},depthMap:{value:f.target.depthTexture},sunMatrix:{value:f.matrix},probes:{value:a},momentMap:{value:n},directionality:{value:n?r.directionality??1.28:0},bounceStrength:{value:r.bounceStrength??.38},warmth:{value:r.warmth??0},ambient:{value:r.ambient??1},skyTint:{value:new A(...r.skyTint??[.44,.59,.72])},fogDensity:{value:r.fogDensity??.004},light:{value:c},roomSize:{value:l},extent:{value:new A(...o?.extent??r.room)},gi:{value:a?1:0},air:{value:r.shafts??.45},ev:{value:r.exposure??1.02},sunPower:{value:r.sunPower??5.85},bloom:{value:r.bloom??.085},softness:{value:(r.shadowRadius??.54)/t}};return{uniforms:d,restore(){f.target.dispose(),f=u(),d.depthMap.value=f.target.depthTexture,d.sunMatrix.value=f.matrix},dispose(){f.target.dispose(),a?.dispose(),n?.dispose(),s?.dispose(),r.glass?.dispose()}}}const no=`
uniform highp sampler2DShadow depthMap;
uniform float fine;
uniform highp sampler3D probes,momentMap;
uniform float directionality,bounceStrength,fogDensity;
uniform vec3 skyTint;
uniform float warmth;
uniform float ambient;
vec3 solarTint(){return vec3(1.+.32*warmth,1.-.1*abs(warmth),1.-.47*warmth);}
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
 return mix(color,vec3(.25,.32,.36)*solarTint(),fog);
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
`,so=`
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
 vec3 indirect=vec3(.012,.018,.026)+bounce*gi*bounceStrength+skyTint*skylight+vec3(.102,.138,.15)*max(n.y,0.);
 // Cool pool bounce below the sunny opening, warm light from the hanging shades.
 float poolSpill=step(.01,basin.x)*exp(-.67*abs(P.y-1.))*sat(-n.x*sign(P.x))*(1.-smoothstep(basin.y-2.,basin.y+1.,abs(P.z)));
 indirect+=vec3(.017,.124,.121)*poolSpill*gi;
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
`,Qe=`
attribute vec4 surface;
varying vec4 mat;
varying vec2 st;
varying vec3 P,N;
void main(){
 mat=surface;st=uv;
 P=(modelMatrix*vec4(position,1.)).xyz;
 N=mat3(modelMatrix)*normal;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,ke=`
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
`+We+no,lo=ke+Wt+so+`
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
   gl_FragColor=vec4(storeLight(haze(colored*solarTint(),P)),1.);return;
 }
 vec3 geometric=n;

 vec3 radiance=shade(getFinish(k,n,uv),k,geometric,v);
 gl_FragColor=vec4(storeLight(haze(radiance,P)),1.);
}`,co=ke+`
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
 vec3 shafts=solarTint()*vec3(1.,.745,.415)*phase*lit/float(samples)*(1.-exp(-.064*len))*air;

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
}`,uo=We+`
varying vec2 st;
uniform sampler2D image,scatterMap;
uniform vec2 viewScale;
void main(){
 vec4 c=texture2D(image,st*viewScale);
 if(c.a<.01){gl_FragColor=vec4(0.,0.,0.,1.);return;}
 gl_FragColor=vec4(sceneColor(c.rgb,texture2D(scatterMap,st).rgb),1.);
}`,ho=ke+`
void main(){
 vec2 q=(st*2.-1.)*basin.xy;
 vec3 p=vec3(q.x,basin.z,q.y);
 float sun=shadow(p);
 gl_FragColor=vec4(sun*transmission(p)*.6,sun);
}`,fo=ke+`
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
 lightOut+=solarTint()*(sunPower/5.85)*beam*vec3(2.7,2.35,1.72)*min(4.,ggx(n,v,light,roughWater))*.42;
 gl_FragColor=vec4(displayLight(lightOut+texture2D(scatterMap,screen).rgb),1.);
}`;async function mo(i,e){const r=matchMedia("(pointer: coarse)").matches||innerWidth<700,t=e.pool??{width:0,length:0,level:-100,depth:1},o=new Mt({canvas:i,powerPreference:"high-performance",alpha:!1,antialias:!1});o.info.autoReset=!1;const a=new kt(64,1,.05,90),s=a.clone(),n=new Ge;n.background=new rt(11389646);const c=new ae(e.geometry,new B),[l,u]=await Promise.all([ro(o,c,e.lighting,r?1536:3072),It(e.materials)]),f=e.detail===!1?void 0:Je(e.geometry,e.detail),d=e.pool&&e.detail!==!1?Je(e.geometry,e.detail):void 0;f&&(c.geometry=f.geometry);const p=new to,h=o.extensions.has("EXT_color_buffer_float")||o.extensions.has("EXT_color_buffer_half_float"),m=Kt(e.look),y={value:1},M=Qt(t),v=new le(1,1),g=new le(1,1,{depthTexture:new it(1,1)}),b=new le(1,1,{depthBuffer:!1}),S=new Ge,T={value:new Q(1,1)},w=new ae(new Ye(2,2),new B({uniforms:{viewScale:T,packedLight:y,...m.uniforms,ev:l.uniforms.ev,image:{value:g.texture},scatterMap:{value:b.texture}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:uo,depthTest:!1,depthWrite:!1}));w.frustumCulled=!1,w.renderOrder=-1,S.add(w);const C=new le(r?256:512,r?640:1280,{depthBuffer:!1,generateMipmaps:!0,minFilter:Me}),x=t.ior??1.333;if(!(x>1&&t.depth>0))throw Error("Invalid water depth or refractive index");const P=l.uniforms.light.value,D=Math.sqrt(x*x-1+P.y*P.y),k={sunSlope:{value:new Q(P.x/D,P.z/D)},sunOnPool:{value:C.texture},viewScale:T,mirrorScale:{value:new Q(1,1)},...m.uniforms,...l.uniforms,...u.uniforms,packedLight:y,fine:{value:1},aa:{value:1},refraction:{value:1},waterDepth:{value:t.depth},ior:{value:x},lanePitch:{value:t.lanePitch??2.8},absorption:{value:new A(...t.absorption??[.44,.132,.075])},basin:{value:new A(t.width*.5,t.length*.5,t.level)},slopes:{value:Rt()},samples:{value:24},inverseVP:{value:new J},roomColor:{value:g.texture},scatterMap:{value:b.texture},backdropDepth:{value:g.depthTexture},clipWater:{value:-100},time:{value:0},reflections:{value:1},resolution:{value:new Q},mirror:{value:v.texture}},F=new ae(w.geometry,new B({uniforms:{image:{value:g.texture},...p.uniforms,packedLight:y,...m.uniforms,ev:k.ev,backdropDepth:k.backdropDepth,resolution:k.resolution,scatterMap:k.scatterMap},vertexShader:w.material.vertexShader,fragmentShader:oo,depthTest:!1,depthWrite:!1}));F.frustumCulled=!1;const re=new B({uniforms:{image:{value:p.target.texture}},vertexShader:w.material.vertexShader,fragmentShader:"varying vec2 st;uniform sampler2D image;void main(){gl_FragColor=vec4(texture2D(image,st).rgb,1.);}",depthTest:!1,depthWrite:!1}),Ue=w.material,Se=new ae(w.geometry,new B({vertexShader:w.material.vertexShader,fragmentShader:co,uniforms:k,depthTest:!1,depthWrite:!1}));Se.frustumCulled=!1,c.material.dispose(),c.material=new B({uniforms:k,vertexShader:Qe,fragmentShader:lo,side:St}),n.add(c);const W=new ae(new Ye(t.width,t.length),new B({uniforms:k,vertexShader:Qe,fragmentShader:fo}));W.rotation.x=-Math.PI/2,W.position.y=t.level,e.pool&&S.add(W);const me=ao(k,r);S.add(me);const Pe=new ae(w.geometry,new B({uniforms:k,vertexShader:w.material.vertexShader,fragmentShader:ho,depthTest:!1,depthWrite:!1}));Pe.frustumCulled=!1;function Oe(){e.pool&&(o.setRenderTarget(C),o.render(Pe,a),o.setRenderTarget(null))}Oe();const ze=new io;let pe=1,L="auto",Z=1,G=0,De=!1,ee=!1,Ce=!!f;function ve(){p.reset();const q=h&&L!=="eco"&&(!r||L==="high"),ge=Math.min(o.capabilities.getMaxAnisotropy()||1,L==="eco"?1:L==="high"?8:r?2:4,e.materials.anisotropy??8);u.filter(ge);const ne=L==="eco"||r&&L!=="high";ne!==!!W.material.defines.LIGHT_WATER&&(W.material.defines.LIGHT_WATER=ne,W.material.needsUpdate=!0),y.value=q?0:1;for(const de of[v,g]){const we=q?Pt:zt;de.texture.type!==we&&(de.dispose(),de.texture.type=we)}const N=Math.max(1,i.clientWidth),ce=Math.max(1,i.clientHeight);a.aspect=N/ce,a.fov=a.aspect<.75?78:64,a.updateProjectionMatrix();const ue=Math.min(devicePixelRatio,2,Math.sqrt((L==="high"?33e5:L==="eco"?57e4:r?11e5:215e4)/N/ce))*Z;o.setSize(Math.round(N*ue),Math.round(ce*ue),!1),o.getDrawingBufferSize(k.resolution.value),g.setSize(i.width,i.height);const U=L==="high"?.4:L==="eco"?.16:r?.225:.28;b.setSize(Math.max(1,Math.floor(i.width*U)),Math.max(1,Math.floor(i.height*U))),k.samples.value=L==="high"?44:L==="eco"?14:r?22:32;const _=L==="high"?.72:L==="eco"?.26:r?.415:.55;v.setSize(Math.max(1,Math.floor(i.width*_)),Math.max(1,Math.floor(i.height*_))),G=0}const _e=new ResizeObserver(ve);_e.observe(i),ve();function Ne(q){q.preventDefault(),De=!0}function Ve(){c.geometry=e.geometry,l.restore(),f&&(c.geometry=f.geometry),Oe(),p.reset(),G=0,De=!1}i.addEventListener("webglcontextlost",Ne),i.addEventListener("webglcontextrestored",Ve);const Le=new A;function ut(q,ge,ne=!1){if(De)return;pe!==Z&&(Z=pe,ve()),k.time.value+=Math.min(q,.08),o.info.reset();const N=ge||G===0||ee;ge&&!ne&&p.reset();const ce=!N&&p.pending;if(N){ee=r&&ne&&L!=="high";const U=ee?L==="eco"?.66:.73:1;for(const _ of[g,v]){const de=Math.max(1,Math.round(_.width*U)),we=Math.max(1,Math.round(_.height*U));_.viewport.set(0,0,de,we),_.scissor.copy(_.viewport),_.scissorTest=ee}k.mirrorScale.value.set(v.viewport.z/v.width,v.viewport.w/v.height),T.value.set(g.viewport.z/g.width,g.viewport.w/g.height)}k.fine.value=ee||L==="eco"?0:1,N&&(W.visible=!!e.pool&&M(a,v));const Te=(e.detail?e.detail.errorPixels:void 0)??(L==="high"?.45:L==="eco"?1:.72);if(N&&f?.update(a,i.height,Te,Ce),W.visible&&k.reflections.value&&N&&(s.copy(a),s.position.y=W.position.y*2-a.position.y,a.getWorldDirection(Le),Le.y*=-1,s.lookAt(Le.add(s.position)),k.clipWater.value=W.position.y,d&&(d.update(s,v.height,Te,Ce),c.geometry=d.geometry),o.setRenderTarget(v),o.render(n,s),c.geometry=f?.geometry??e.geometry,o.setRenderTarget(null),k.clipWater.value=-100),N||ce){const U=k.aa.value>0&&!ee&&L!=="eco";U?p.begin(a,i.width,i.height,eo(r,L==="high"),ne):p.reset(k.aa.value===0),o.setRenderTarget(g),o.render(n,a),N&&(k.inverseVP.value.multiplyMatrices(a.matrixWorld,a.projectionMatrixInverse),o.setRenderTarget(b),o.render(Se,a)),U&&(o.setRenderTarget(p.target),o.render(F,a),re.uniforms.image.value=p.target.texture,p.finish(a)),w.material=U?re:Ue,o.setRenderTarget(null)}me.visible=L!=="eco"&&k.air.value>0,o.render(S,a),G++;const ue=ze.sample(q);if(ue){const{fps:U,p95:_}=ue;return L==="auto"&&G>8&&(pe=U<42?Math.max(.62,Z-.1):U>56&&_<22?Math.min(1,Z+.05):Z),{fps:Math.round(U),p95:_,shaded:[g.viewport.z,g.viewport.w],...o.info.render}}}return{camera:a,u:k,render:ut,art:Gt(k,()=>{G=0,p.reset()}),setLook(q){m.apply(q),G=0,p.reset()},setDetail(q){Ce=q,G=0,p.reset()},get details(){return{primary:f?.stats,reflection:W.visible&&k.reflections.value?d?.stats:void 0}},get hdrFormat(){return y.value?"HDR · 8 位压缩":"HDR · 16 位浮点"},get needsRedraw(){return G===0||ee||p.pending},resetStats(){ze.reset()},setQuality(q){ze.reset(),pe=1,L=q,p.reset(q==="eco"),Z=1,ve()},dispose(){_e.disconnect(),f?.dispose(),d?.dispose(),i.removeEventListener("webglcontextlost",Ne),i.removeEventListener("webglcontextrestored",Ve);for(const q of[Pe.material,C,u,l,p,v,g,me.geometry,me.material,b,Se.material,k.slopes.value,w.geometry,F.material,re,Ue,c.material,W.material,W.geometry,e.geometry,o])q.dispose()}}}class po{constructor(e,r,t={}){this.options=t,this.focus.set(...r);const o=this.direction.set(...e).sub(this.focus);if(this.minPitch=$.degToRad(t.elevation?.[0]??4),this.maxPitch=$.degToRad(t.elevation?.[1]??88),[this.minDistance,this.maxDistance]=t.distance??[.5,80],!(this.minDistance>0&&this.maxDistance>=this.minDistance&&this.minPitch<=this.maxPitch&&this.minPitch>-Math.PI/2&&this.maxPitch<Math.PI/2&&o.length()>0))throw Error("Invalid orbit limits or camera");const a=t.bounds;if(a&&r.some((s,n)=>s<a.min[n]||s>a.max[n]))throw Error("Orbit focus outside bounds");this.yaw=this.goalYaw=Math.atan2(o.x,o.z),this.pitch=this.goalPitch=$.clamp(Math.atan2(o.y,Math.hypot(o.x,o.z)),this.minPitch,this.maxPitch),this.distance=this.goalDistance=$.clamp(o.length(),this.minDistance,this.maxDistance),this.initial=[this.yaw,this.pitch,this.distance]}options;focus=new A;direction=new A;yaw;pitch;distance;goalYaw;goalPitch;goalDistance;minPitch;maxPitch;minDistance;maxDistance;initial;rotate(e,r){this.options.onChange?.(),this.goalYaw-=e,this.goalPitch=$.clamp(this.goalPitch+r,this.minPitch,this.maxPitch)}zoom(e){this.options.onChange?.(),!(!Number.isFinite(e)||e<=0)&&(this.goalDistance=$.clamp(this.goalDistance*e,this.minDistance,this.maxDistance))}reset(){this.options.onChange?.(),[this.goalYaw,this.goalPitch,this.goalDistance]=this.initial,this.goalYaw+=Math.round((this.yaw-this.goalYaw)/(Math.PI*2))*Math.PI*2}step(e,r,t=!1){if(!t&&this.yaw===this.goalYaw&&this.pitch===this.goalPitch&&this.distance===this.goalDistance)return!1;const o=this.options.damping??.078,a=t||o<=0?1:1-Math.exp(-Math.min(.1,Math.max(0,r))/o),s=(u,f)=>Math.abs(u-f)<8e-5?f:u+(f-u)*a;this.yaw=s(this.yaw,this.goalYaw),this.pitch=s(this.pitch,this.goalPitch),this.distance=s(this.distance,this.goalDistance);const n=this.direction.setFromSphericalCoords(1,Math.PI/2-this.pitch,this.yaw),c=this.options.bounds;let l=this.distance;if(c)for(let u=0;u<3;u++){const f=n.getComponent(u);Math.abs(f)>1e-7&&(l=Math.min(l,((f>0?c.max:c.min)[u]-this.focus.getComponent(u))/f))}return e.position.copy(this.focus).addScaledVector(n,Math.max(1e-4,l)),e.lookAt(this.focus),!0}}function vo(i,e,r,t,o){const a=new Set;let s=!1,n=0,c;const l=new Map,u=window.matchMedia("(prefers-reduced-motion: reduce)");let f=0,d=0,p=0,h=0,m=!0;const y=new AbortController,M={signal:y.signal},v=()=>{i.rotation.set(d,f,0,"YXZ"),m=!0};function g(w){n=(w+r.length)%r.length;const{eye:C,target:x}=r[s?r[n].walkFrom??n:n];l.clear();const P=r[n].orbit;c=!s&&P?new po(C,x,{...P,onChange:P.onChange,damping:u.matches?0:P.damping}):void 0,i.position.set(...C),i.lookAt(...x);const D=new Dt().setFromQuaternion(i.quaternion,"YXZ");return f=D.y,d=D.x,v(),c?.step(i,0,!0),{index:n,name:r[n].name}}g(0),e.addEventListener("pointerdown",w=>{l.size>=(c?2:1)||(e.setPointerCapture(w.pointerId),l.set(w.pointerId,{x:w.clientX,y:w.clientY}))},M),e.addEventListener("pointermove",w=>{const C=l.get(w.pointerId);if(!C)return;const x=1.65/Math.max(320,Math.min(e.clientHeight,e.clientWidth)),P=(w.clientX-C.x)*x,D=(w.clientY-C.y)*x;if(c&&l.size===2){for(const k of l.values())if(k!==C){const F=Math.hypot(C.x-k.x,C.y-k.y),re=Math.hypot(w.clientX-k.x,w.clientY-k.y);F>5&&re>5&&c.zoom(F/re)}}else c?c.rotate(P,D):(f+=P,d=$.clamp(d+D,-1.43,1.43),v());C.x=w.clientX,C.y=w.clientY},M);const b=w=>{l.delete(w.pointerId)};e.addEventListener("lostpointercapture",b,M),e.addEventListener("pointerup",b,M),e.addEventListener("pointercancel",b,M),e.addEventListener("wheel",w=>{if(!c||w.ctrlKey)return;w.preventDefault();const C=w.deltaMode===1?16:w.deltaMode===2?e.clientHeight:1;c.zoom(Math.exp($.clamp(w.deltaY*C*.0012,-.65,.65)))},{...M,passive:!1}),e.addEventListener("dblclick",()=>c?.reset(),M),window.addEventListener("keydown",w=>{s&&!w.altKey&&!w.metaKey&&!w.ctrlKey&&a.add(w.code)},M),window.addEventListener("keyup",w=>a.delete(w.code),M);function S(){a.clear(),p=h=0,l.clear()}window.addEventListener("blur",S,M);function T(w){if(c?.step(i,w)&&(m=!0),s){const x=F=>Number(a.has(F)),P=x("KeyD")-x("KeyA")+p,D=x("KeyS")-x("KeyW")+h,k=Math.min(w,.075)*3/Math.max(1,Math.hypot(P,D));if(P||D){const F=i.position.clone();F.x+=(Math.cos(f)*P+Math.sin(f)*D)*k,t(F)&&(i.position.x=F.x),F.x=i.position.x,F.z+=(Math.cos(f)*D-Math.sin(f)*P)*k,t(F)&&(i.position.z=F.z),m=!0}}const C=m;return m=!1,C}return{show:g,step:T,get index(){return n},get orbit(){return c},get walking(){return s},setWalk(w){S(),s=w,(!w||r[n].walkFrom!==void 0)&&g(n)},stick(w,C){p=w,h=C},dispose(){y.abort()}}}function go(){let i,e=!1;async function r(){if(!i){i=new AudioContext;const t=i.createBuffer(2,i.sampleRate*5,i.sampleRate);for(let l=0;l<2;l++){const u=t.getChannelData(l);for(let f=0;f<u.length;f++)u[f]=Math.random()*2-1}const o=i.createBufferSource();o.buffer=t,o.loop=!0;const a=i.createBiquadFilter();a.frequency.value=360;const s=i.createOscillator(),n=i.createGain(),c=i.createGain();s.frequency.value=.145,n.gain.value=136,c.gain.value=.17,s.connect(n).connect(a.frequency),s.start(),o.connect(a).connect(c).connect(i.destination),o.start()}return e=!e,e?await i.resume():await i.suspend(),e}return{toggle:r,background(){e&&(document.hidden?i?.suspend():i?.resume())},dispose(){i?.close()}}}function wo(){const i=document.createElement("canvas");i.width=i.height=768;const e=i.getContext("2d");e.scale(1.5,1.5);const r="#29342e",t="#238589",o="#76ccbe",a="#efac42",s="#fff0c1",n="#d35b28",c="#255170";e.strokeStyle=r,e.lineWidth=2.3;function l(h,m){e.fillStyle=m,e.fill(h),e.stroke(h)}function u(h,m,y,M){const v=new Path2D;v.arc(h,m,y,0,2*Math.PI),l(v,M)}function f(h,m,y,M,v){const g=new Path2D;g.rect(h,m,y,M),l(g,v)}function d(h,m){const y=new Path2D;y.moveTo(h[0],h[1]);for(let M=2;M<h.length;M+=2)y.lineTo(h[M],h[M+1]);y.closePath(),l(y,m)}e.translate(256,256),f(-256,-256,512,512,t);for(let h=0;h<40;h++){e.rotate(Math.PI/20);const m=Math.tan(Math.PI/40);d([0,0,370,-370*m,370,370*m],[s,"#efc880","#f5e7ba","#f9d89e"][h%4])}for(const[h,m]of[[207,t],[201,s],[194,c],[182,o]])u(0,0,h,m);for(let h=0;h<32;h++)e.rotate(Math.PI/16),d([0,0,181,-17.8,181,17.8],[o,s,"#51acaa","#c9e7c4"][h%4]),d([42,-12,h%2?125:168,0,42,12],h%2?a:s),h%2===0&&u(188,0,5,a);u(0,0,87,c),u(0,0,80,a),u(0,0,72,n),u(0,0,64,"#ffba39"),u(0,0,55,"#fff196");for(let h=0;h<5;h++){const m=new Path2D,y=13+h*20;m.moveTo(-256,y+102),m.bezierCurveTo(-123,y+108,-105,y-10,0,y+10),m.bezierCurveTo(90,y+22,161,y+122,256,y+48),m.lineTo(256,256),m.lineTo(-256,256),m.closePath(),l(m,[s,t,o,c,"#509c94"][h])}for(let h=0;h<4;h++){e.rotate(Math.PI*.5),f(-256,215,512,41,c),f(-256,215,512,6,a);for(let m=-4;m<4;m++){const y=54*m+27;d([y-26,235,y,224,y+26,235,y,246],m%2===0?o:s)}f(-256,248,512,7,a)}for(let h=0;h<4;h++)e.rotate(Math.PI*.5),d([224,218,218,224,99,224,224,99],t),d([214,214,137,214,214,137],a),u(191,191,15,n),u(235,235,14,s);const p=new nt(i);return p.minFilter=Me,p.anisotropy=2,p}class xo{details=[];parts=[];add(e,r,t,o=0,a=[0,0,0],s){if(e.rotateX(a[0]),e.rotateY(a[1]),e.rotateZ(a[2]),e.translate(...r),!e.attributes.position.array.every(Number.isFinite))throw Error(JSON.stringify([e.type,r,a]));const n=e.attributes.position.count,c=new Float32Array(n*4),l=new rt(t);for(let u=0;u<n;u++)c.set([l.r,l.g,l.b,o],4*u);e.setAttribute("surface",new at(c,4)),this.parts.push(e),this.details.push(s),e.index||e.setIndex(Array.from({length:n},(u,f)=>f))}box(e,r,t,o=0,a){this.add(new Ct(...r),e,t,o,a)}bar(e,r,t,o,a=0,s=8){const n=new A(...r).sub(new A(...e)),c=new qe(t,t,n.length(),s,1,t<.095);c.applyQuaternion(new Lt().setFromUnitVectors(new A(0,1,0),n.normalize())),this.add(c,[(e[0]+r[0])/2,(e[1]+r[1])/2,(e[2]+r[2])/2],o,a)}finish(){const e=Tt(this.parts);return Jt(e,this.parts,this.details),this.details=[],this.parts.forEach(r=>r.dispose()),this.parts=[],e}}const j="#e6d8ba",X="#d7c8a3",te="#29706e",V="#143a3c",E="#39534f",I="#b67943",Fe="#9a4727",se="#121e21",Ze="#ea5623",{plaster:oe,tile:K,deck:et,metal:R,glass:bo,lamp:yo,print:Mo,wood:Ae,skylight:ko,gilt:O,grate:So,ring:Po}=Ie,Y=Math.PI;function zo(){const i=new xo,e=i.box.bind(i),r=i.bar.bind(i);e([0,-1.7,0],[18,.1,36],te,K);for(const t of[-1,1]){e([t*7.3,-.87,0],[3.4,1.74,36],j,et),e([0,-.87,t*16],[11.2,1.74,4],j,et),e([t*5.7,.03,0],[.28,.06,28.4],j,K),e([0,.03,t*14.1],[11.2,.06,.3],j,K),e([t*6.12,.003,0],[.16,.01,28.5],V,4),e([t*6.12,.011,0],[.18,.012,28.1],E,So),e([t*5.885,.006,0],[.062,.01,28.4],I,O),e([0,.006,t*14.37],[11.86,.01,.062],I,O);for(const o of[-8.99,8.99])e([o,1,t*9],[.18,2,18],te,K);e([0,1,t*18],[18,2,.22],te,K),e([0,5.5,t*18],[18,7,.22],j,oe);for(const o of[.14,1.78,2.01,6.6,8.45]){const a=o===1.78?j:o<2.1?V:X;e([0,o,t*17.84],[18,.105,.17],a);for(const s of[-8.84,8.84])(o<2.1||o>8)&&e([s,o,t*9],[.16,.105,18],a)}for(const o of[-6.7,-4.7,4.7,6.7]){e([o,1.28,t*17.72],[1.65,2.56,.32],X),e([o,1.23,t*17.53],[1.36,2.46,.1],se),e([o,1.19,t*17.46],[1.24,2.36,.085],E,Ae);for(let a=0;a<8;a++)e([o,1.51+a*.078,t*17.4],[.96,.044,.07],V);e([o+.45,1.04,t*17.37],[.16,.04,.14],I,R)}e([0,3.6,t*17.845],[8.6,1.6,.01],V,Mo),r([0,5.53,t*17.86],[0,5.53,t*17.62],.81,E,R,48),r([0,5.53,t*17.62],[0,5.53,t*17.6],.742,j,0,48);for(let o=0;o<12;o++){const a=o*Y/6;r([.56*Math.sin(a),5.53+.56*Math.cos(a),t*17.56],[.67*Math.sin(a),5.53+.67*Math.cos(a),t*17.56],.029,se)}r([0,5.53,t*17.54],[-.42,5.86,t*17.54],.031,se),r([0,5.53,t*17.54],[.27,5.77,t*17.54],.05,se);for(let o=-8;o<=8;o+=2)e([o,7.5,t*17.83],[1.51,1.27,.12],V,8)}e([0,9.17,0],[18,.34,36],X,oe);for(const t of[-1,1]){for(let o=4.8;o<=8;o+=1.2)e([t*o,8.9,0],[.12,.24,36],E);e([t*4,8.65,0],[.38,.55,36],V),e([t*4,8.35,0],[.49,.08,36],I,O),e([t*4,8.45,0],[.56,.044,36],I,O)}e([9,5.5,0],[.22,7,36],j,oe);for(let t=-15;t<=15;t+=6){e([0,8.81,t],[7.76,.1,5.86],j,ko);for(const o of[-1,1])e([0,8.705,t+o*2.85],[7.8,.085,.08],I,O),e([o*3.71,8.705,t],[.07,.085,5.7],I,O);e([-9,5.5,t],[.09,7,6],j,bo);for(const o of[-1,1]){let a=o*8.77;e([a,2.1,t],[.47,.21,5.28],X);for(const n of[-2.635,2.635])e([a,5.5,t+n],[.52,7,.75],j,oe);e([a,8.65,t],[.59,.71,5.2],j,oe);const s=new Ft;s.moveTo(-2.25,5.9),s.absarc(0,5.9,2.25,Y,0,!0),s.lineTo(2.25,8.4),s.lineTo(-2.25,8.4),s.closePath(),i.add(new At(s,{depth:.4,bevelEnabled:!1}),[a-.2,0,t],j,oe,[0,Y/2,0]),i.add(new he(2.25,.117,6,32,Y),[a-o*.24,5.9,t],X,0,[0,Y/2,0]);for(const n of[-2.25,2.25])e([a-o*.24,4,t+n],[.18,3.83,.18],X);i.add(new he(2.24,.044,5,32,Y),[a-o*.353,5.9,t],I,O,[0,Y/2,0]);for(const n of[-2.24,2.24])e([a-o*.353,4,t+n],[.07,3.82,.075],I,O);if(e([a-o*.14,2.005,t],[.34,.046,5.39],I,O),o===-1){for(let n=-3;n<=3;n++){let c=n*.5625,l=3.8+Math.sqrt(2.25**2-c*c);e([-8.81,2.1+l/2,t+c],[.105,l,n%2?.032:.065],E,R)}for(let n=2.85;n<8.1;n+=.76)e([-8.81,n,t],[.095,Math.abs(n-5.9)<.1?.1:.04,2*Math.sqrt(2.25**2-Math.max(0,n-5.9)**2)],E,R)}else{e([8.86,4,t],[.04,3.7,4.4],te,K);for(let n=-2;n<=2;n++)e([8.81,4,t+n*.84],[.06,3.7,.076],V);for(let n=-4;n<=4;n++){const c=2.04-Math.abs(n)*.078,l=n*.324;r([8.69,5.9,t],[8.69,5.9+c*Math.cos(l),t+c*Math.sin(l)],.034,I,O,5)}r([8.78,5.9,t],[8.62,5.9,t],.46,I,O,20),r([8.62,5.9,t],[8.6,5.9,t],.37,V,R,20),e([8.72,5.81,t],[.15,.13,4.52],I,O);for(let n=0;n<4;n++)e([8.8,2.55+n*.99,t],[.12,.036,4.37],I,O)}for(let n=0;n<3;n++)e([o*(8.04+n*.155),.48,t],[.141,.065,3.66],Fe,Ae),e([o*8.39,.72+.16*n,t],[.065,.135,3.66],Fe,Ae);for(let n of[-1.54,1.54]){for(let c of[8.04,8.34])e([o*c,.24,t+n],[.062,.48,.07],V);e([o*8.18,.425,t+n],[.56,.06,.07],V)}}for(const o of[-5.9,0,5.9])r([o,8.89,t],[o,6.8,t],.018,se),i.add(new qe(.09,.38,.29,14),[o,6.7,t],E,R),r([o,6.55,t],[o,6.51,t],.34,j,yo,14)}for(let t=-17.78;t<=18;t+=5.92){for(const o of[-1,1]){e([o*8.29,4.5,t],[.48,9,.53],X,oe),e([o*8.29,1,t],[.61,2,.64],te,K);for(let a of[.17,1.95,6.54,6.78,8.51])e([o*8.29,a,t],[.75,.15,.72],a===1.95?V:j);r([o*8,5.5,t],[o*5.71,7.47,t],.083,E,R),r([o*7.97,6.25,t],[o*6.43,7.5,t],.044,E,R)}for(let o of[7.51,8.55])e([0,o,t],[16.5,.155,.18],E,R);for(let o=0;o<20;o++){const a=-8+o*.8;r([a,7.51+o%2,t],[a+.8,8.51-o%2,t],.043,E,R),o%2===0&&e([a,8.04,t],[.067,1,.07],E)}}for(let t of[-7.6,7.6,7.8])r([t,7.21,-18],[t,7.21,18],.074,Fe,R);for(const[t,o]of[[-7.9,-5.94],[7.9,5.91],[7.9,-11.84],[-7.9,11.83],[7.9,0]]){i.add(new he(.44,.097,8,32),[t,1.47,o],Ze,Po,[0,Y/2,0]);const a=[];for(let s=0;s<32;s++){const n=2*Y*s/32,c=Math.sin(2*n)**2,l=.531+.078*c;a.push(new A(-Math.sign(t)*.019,l*Math.sin(n)-c*.037,l*Math.cos(n)))}i.add(new je(new He(a,!0),32,.012,4,!0),[t,1.47,o],j),e([t+Math.sign(t)*.062,1.85,o],[.15,.26,.11],E,R),e([t,1.8,o],[.25,.035,.11],E,R)}for(const[t,o]of[[-1,10.4],[1,6.5],[-1,-7],[1,-12]]){for(const a of[-.34,.34]){const s=[[5.29,-1,o+a],[5.29,.43,o+a],[5.4,.69,o+a],[5.71,.74,o+a],[5.91,.59,o+a],[5.94,0,o+a]];i.add(new je(new He(s.map(([n,c,l])=>new A(t*n,c,l))),21,.037,8,!1),[0,0,0],"#b7cecb",R),r([t*5.94,0,o+a],[t*5.94,.08,o+a],.1,E,R)}for(const a of[.03,-.29,-.61])e([t*5.29,a,o],[.13,.046,.7],E,R)}for(let t=-4.2;t<5;t+=2.8)e([t,.28,-14.64],[.38,.56,.53],j,K),e([t,.615,-14.5],[.83,.12,.98],X),e([t,.692,-14.5],[.78,.04,.92],te),r([t-.29,.48,-14.05],[t+.29,.48,-14.05],.03,E,R);for(const t of[-9.5,8.6]){let o=function(a){return[a,3.32+a*a*.017,t]};for(let a=-14;a<=14;a++){const s=a*.55;r(o(s-.275),o(s+.275),.011,se);const[n,c,l]=o(s),u=new Re;u.setAttribute("position",new Xe([n-.225,c-.008*s,l,n,c-.53,l+.075*Math.sin(a),n+.225,c+.008*s,l],3)),u.setAttribute("uv",new Xe([0,1,.5,0,1,1],2)),u.computeVertexNormals(),u.setIndex([0,1,2,2,1,0]),i.add(u,[0,0,0],[Ze,j,te,j][(a+16)%4])}}return i.finish()}function Do(){const i=document.createElement("canvas");i.width=1536,i.height=288;const e=i.getContext("2d");e.fillStyle="#fff",e.font="bold 128px Georgia,serif",e.textAlign="center",e.fillText("B A I N S   D U   M I D I",768,182);for(const r of[39,226])e.fillRect(135,r,1266,5);return{geometry:zo(),materials:{sign:new nt(i),age:"./materials/age.webp",relief:"./materials/relief.webp"},lighting:{room:[18,9,36],visibility:"./midi.visibility",glass:wo(),windows:[6,4.6,2.1,6.08],irradiance:{url:"./midi.rgb",direction:"./midi.dir",size:[19,10,37],extent:[18.43,9.445,36.445]},sun:[-1,.49,.55]},pool:{depth:1.46,width:11.2,length:28,level:-.19}}}const xe=[{name:"池畔",eye:[-3.72,1.58,15.94],target:[1.2,1.92,-5]},{name:"拱窗",eye:[6.83,1.64,9.8],target:[-6.8,3.4,.1]},{name:"浅水端",eye:[1.35,1.42,-15.8],target:[-1,1.96,3]},{name:"长廊",eye:[-6.88,1.62,-11.2],target:[-4.2,1.85,1]},{name:"鸟瞰",eye:[5.08,7.22,7.15],target:[-1.65,0,-2.5],walkFrom:0,orbit:{distance:[2.6,15],elevation:[9,87],bounds:{min:[-7.35,-.1,-16.6],max:[7.35,7.25,16.6]}}},{name:"水线",eye:[-1.06,1.12,14.53],target:[-.58,-.46,11.7]},{name:"窗下",eye:[-6.53,1.24,13.77],target:[-8.78,1.5,10.88]}];function Co(i){const e=Math.abs(i.x),r=Math.abs(i.z);return!(e>7.49||r>17.04||e<6.36&&r<14.46||i.z<-14&&i.z>-15.55&&e<5.05)}const z=i=>document.querySelector(i),ie=z("canvas"),H=i=>z("#"+i);async function Lo(){const i=await mo(ie,Do()),e=vo(i.camera,ie,xe,Co),r=go(),t=z("aside"),o=z("#joystick"),a=z("#hint");let s=!0,n=!0,c=!0;const l=z("#hdr");l.textContent=i.hdrFormat;const u=H("motion");u.checked=!matchMedia("(prefers-reduced-motion: reduce)").matches;function f(x){if(e.walking)return;s=!0;const{index:P,name:D}=e.show(e.index+x);z("#counter").textContent=String(P+1).padStart(2,"0"),z("#caption").textContent=D,a.textContent=e.orbit?"拖动环绕 · 滚轮或双指缩放":"拖动环顾",ie.setAttribute("aria-label",D+"，"+a.textContent),document.body.classList.toggle("orbit",!!e.orbit),z(".track span").style.width=(P+1)/xe.length*100+"%"}z("#count").textContent=String(xe.length).padStart(2,"0");const d=Number(new URLSearchParams(location.search).get("view"));f(Number.isInteger(d)&&d>=1&&d<=xe.length?d-1:0),z("#prev").onclick=()=>f(-1),z("#next").onclick=()=>f(1);let p=-1;function h(){const x=i.details.primary;!x||x.triangles===p||(p=x.triangles,z("#detail").textContent="LOD · "+x.triangles.toLocaleString()+" / "+x.total.toLocaleString()+" 三角形")}H("lod").oninput=()=>{i.setDetail(H("lod").checked),s=!0};function m(x){t.hidden=!x,x&&h(),z("#tune").setAttribute("aria-expanded",String(x))}const y=Xt(z("#controls"),i.art);i.art.subscribe(()=>{H("ev").value=String(i.u.ev.value);for(const x of["air","bloom","weather"])H(x).checked=i.u[x].value>0;s=!0});const M=z("#studio");new URLSearchParams(location.search).get("studio")==="1"&&(M.open=!0,m(!0)),z("#tune").onclick=()=>m(t.hidden),z("#close").onclick=()=>m(!1),ie.addEventListener("pointerdown",()=>m(!1));for(const x of["ev","air","gi","reflections","refraction","bloom","weather","occlusion","aa"]){const P=H(x);P.oninput=()=>{i.u[x].value=x==="ev"?Number(P.value):P.checked?x==="bloom"?.085:x==="air"?.45:1:0,y.sync(),s=!0}}H("quality").onchange=()=>{const x=H("quality").value;H("aa").disabled=x==="eco",z("#aa-label").textContent=x==="eco"?"抗锯齿（节能档关闭）":"时间抗锯齿 TAA",i.setQuality(x),l.textContent=i.hdrFormat,s=!0},z("#audio").onclick=async()=>{z("#audio").setAttribute("aria-pressed",String(await r.toggle()))},z("#screen").hidden=!document.fullscreenEnabled,z("#screen").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()};const v=matchMedia("(any-pointer: coarse)").matches;let g;function b(){g=void 0,e.stick(0,0),z("#joystick div").style.transform=""}function S(){e.setWalk(!e.walking),s=!0;const x=e.walking;b(),document.body.classList.toggle("walking",x),o.hidden=!x,z("#walk span").textContent=x?"返回取景":"自由漫游",document.body.classList.toggle("orbit",!!e.orbit),a.textContent=x?v?"左侧移动 · 右侧环顾":"W A S D 移动 · 拖动环顾":e.orbit?"拖动环绕 · 滚轮或双指缩放":"拖动环顾"}z("#walk").onclick=S,window.addEventListener("keydown",x=>{x.key==="Escape"&&(t.hidden?e.walking&&S():m(!1)),t.hidden&&x.key==="ArrowLeft"&&f(-1),t.hidden&&x.key==="ArrowRight"&&f(1)}),o.onpointerdown=x=>{g===void 0&&(g=x.pointerId,o.setPointerCapture(g),T(x))};function T(x){if(g!==x.pointerId)return;const P=o.getBoundingClientRect();let D=x.clientX-P.left-P.width/2,k=x.clientY-P.top-P.height/2;const F=Math.max(1,Math.hypot(D,k)/34);D/=F,k/=F,e.stick(D/34,k/34),z("#joystick div").style.transform="translate("+D+"px,"+k+"px)"}o.onpointermove=T,o.onlostpointercapture=x=>{x.pointerId===g&&b()},window.addEventListener("blur",b);let w=performance.now();document.addEventListener("visibilitychange",()=>{n=!document.hidden,r.background(),i.resetStats(),w=performance.now(),s=!0}),window.addEventListener("resize",()=>s=!0),ie.addEventListener("webglcontextrestored",()=>s=!0);function C(x){const P=(x-w)/1e3;if(w=x,n){const D=e.step(P);if(u.checked||s||D||i.needsRedraw){const k=i.render(u.checked?P:0,s||D,D&&!s);t.hidden||h(),u.checked?k&&(z("#stats").textContent=k.fps+" FPS · P95 "+k.p95.toFixed(1)+` ms
建筑 `+k.shaded.join("×")+" · "+k.calls+" 次绘制"):z("#stats").textContent="静态按需渲染";const F=i.needsRedraw?"sampling":"ready";ie.dataset.state!==F&&(ie.dataset.state=F),s=!1,c&&(c=!1,z("#loading").hidden=!0)}}requestAnimationFrame(C)}u.onchange=()=>{s=!0,i.resetStats(),u.checked&&(z("#stats").textContent="正在采样…")},requestAnimationFrame(C)}Lo().catch(i=>{console.error(i),z("#loading span").textContent="无法启动三维场景，请确认浏览器已启用 WebGL 2，刷新后重试。"});
