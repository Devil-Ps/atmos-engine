// Only linked for spaces opting into PBR. The 7 slots occupy 28 vec4s;
// all sliders change existing uniforms, never the shader program.
import { urbanGLSL } from "./urban-shader";
const shared = `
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
`;
export const pbrGLSL =
  shared +
  urbanGLSL +
  `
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
 float moonNl=sat(dot(n,moonDirection));
 vec3 moonH=normalize(v+moonDirection+vec3(.0001));
 float moonNh=sat(dot(n,moonH)),moonVh=sat(dot(v,moonH));
 vec3 moonF=schlick(f0,moonVh);
 vec3 moonBRDF=diffuse*(1.-moonF)+moonF*specularDV(moonNh,moonNl,nv,rough);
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
 if(moonNl>0.&&moonRGB.r>0.)
   lit+=moonPower*lunarTint()*moonNl*moonBRDF;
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
`;
export const paneGLSL =
  shared +
  `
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
`;
