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
uniform sampler2D grain,depthMap;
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
 return step(coord.z-.00038,texture2D(depthMap,coord.xy).r);
}
vec3 shadowUV(vec3 p){return (sunMatrix*vec4(p,1.)).xyz*.5+.5;}
float shadow(vec3 p){
 vec3 q=shadowUV(p),d=vec3(softness,softness,0.);
 return .25*(depthAt(q+d.xyz)+depthAt(q-d.xyz)+depthAt(q+vec3(d.x,-d.y,0.))+depthAt(q+vec3(-d.x,d.y,0.)));
}
vec3 haze(vec3 color,vec3 p){
 vec3 ray=p-cameraPosition;
 float len=length(ray);
 float fog=1.-exp(-.0065*len);
 color=mix(color,vec3(.35,.45,.46),fog);
 if(air>.01){
   vec3 start=shadowUV(cameraPosition),stepUV=(shadowUV(p)-start)/12.;
   float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))));
   float sum=0.;
   for(int i=0;i<12;i++)sum+=depthAt(start+(float(i)+jitter)*stepUV);
   float phase=.46+1.45*pow(max(dot(normalize(ray),light),0.),5.);
   color+=vec3(1.,.75,.44)*phase*sum/12.*(1.-exp(-.046*len))*air;
 }
 return color;
}
vec3 film(vec3 v){
 v*=ev; v=max(vec3(.0),v-.014);
 v=clamp((v*(2.51*v+.03))/(v*(2.43*v+.59)+.14),0.,1.);
 return sqrt(v)*vec3(1.,.971,.932);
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
uniform sampler2D signMap;
void main(){
 if(P.y<clipWater)discard;
 vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
 vec3 v=normalize(cameraPosition-P);
 vec3 ax=abs(n);
 vec2 uv=ax.y>.7?P.xz:ax.x>.7?P.zy:P.xy;
 vec3 albedo=mat.rgb;
 int k=int(mat.w+.5);
 float f=fbm(uv*1.53),grit=noise(uv*163.);
 float rough=.78;
 float grime=fbm(uv*vec2(5.,.54));
 float wear=smoothstep(.56,.72,.62*f+.24*grime+.14*grit);
 if(k==1||k==7){
   float stain=smoothstep(.49,.75,grime)*(.3+.7*smoothstep(.2,.6,f));
   albedo=mix(albedo,vec3(.15,.11,.072),.56*wear);
   albedo*=.85+.36*(grit-.5)-.55*stain+.55*(f-.5);
   if(k==7){
    float ink=texture2D(signMap,st).a;
    albedo=mix(vec3(.64,.54,.39)*(.65+f*.6),albedo,ink*(1.-.48*wear));
   }
 }else if(k==2||k==3){
   vec2 t=uv*(k==2?6.25:2.72);
   float id=texture2D(grain,(floor(t)+.5)/256.).g;
   float seam=grout(t,.036);
   if(k==3){
    float parity=mod(floor(t.x)+floor(t.y),2.);
    albedo=mix(vec3(.104,.185,.173),vec3(.54,.469,.334),parity);
    if(abs(P.x)<5.65&&abs(P.z)<14.2)albedo=vec3(.09,.31,.33);
   }
   albedo*=.64+id*.54;
   albedo=mix(albedo,vec3(.082,.069,.045),seam*.75+wear*.22);
   albedo*=.85+.23*grit+.56*(f-.5);
   rough=mix(.21,.63,f);
   n=normalize(n+vec3(grit-.5,f-.5,id-.5)*.083);
 }else if(k==4){
   rough=.23+.18*wear;
   albedo=mix(albedo,vec3(.195,.059,.023),wear*.61);
 }else if(k==8){
   albedo*=.62+.47*noise(uv*vec2(1.,113.))+.39*f;
 }else albedo*=.83+.22*f+.1*grit;
 float sun=shadow(P+.016*n);
 float nl=sat(dot(n,light));
 vec3 bounce=texture(probes,(P+vec3(0,-4.5,0))/extent+.5).rgb;
 float ao=mix(.46,1.,smoothstep(0.,.62,P.y+abs(n.y)));
 ao*=.45+.55*smoothstep(.0,.73,min(9.-abs(P.x)+ax.x,18.-abs(P.z)+ax.z));
 ao*=.47+.53*smoothstep(0.,1.2,9.-P.y+ax.y);
 float skylight=pow(sat(.85*n.x+.18*n.y+.18),2.)*exp(-.13*(P.x+9.));
 vec3 ambient=vec3(.026,.038,.046)+bounce*gi*.71+vec3(.52,.68,.78)*skylight;
 vec3 radiance=ambient*albedo*ao;
 radiance+=sun*nl*vec3(5.3,3.55,1.8)*(albedo+ggx(n,v,light,rough));
 if(k==2||k==3||k==4){
  vec3 r=reflect(-v,n);
  float fres=pow(1.-sat(dot(n,v)),4.);
  float window=0.;
  if(r.x<-.01){
   vec3 hit=P+r*(-9.-P.x)/r.x;
   vec2 w=vec2(mod(hit.z+18.,6.)-3.,max(0.,hit.y-5.9));
   window=(1.-smoothstep(1.8,2.55,length(w)))*smoothstep(1.3,2.8,hit.y)*(1.-smoothstep(17.,18.,abs(hit.z)));
  }
  radiance+=vec3(.93,.94,.82)*(.025+.25*fres+float(k==4)*.27)*(.18+window*2.1)*(.65+grit*.45);
 }
 if(k==5){
   float foliage=smoothstep(.35,.65,fbm(uv*.58)+.22*(5.-P.y)+.09*grit);
   radiance=mix(vec3(4.,3.86,3.09),vec3(.46,.62,.42),foliage)*(.55+f)*(.68+.54*grit);
   radiance+=vec3(2.2,1.65,1.)*pow(sat(dot(-v,light)),18.);
 }
 if(k==6)radiance=vec3(2.7,1.9,1.12);
 gl_FragColor=vec4(film(haze(radiance,P)),1.);
}`;
export const water =
  common +
  `
uniform sampler2D mirror,backdropDepth;
uniform vec2 resolution;
uniform float reflections;
float swell(vec2 q){
 return noise(q*vec2(1.9,4.)+vec2(.07,-.32)*time)*.59+
 noise(q*vec2(4.,12.)+vec2(.36,.72)*time)*.27+
 noise(q*vec2(12.,22.)+vec2(-.33,.82)*time)*.14;
}
void main(){
 if(texture2D(backdropDepth,gl_FragCoord.xy/resolution).r<gl_FragCoord.z)discard;
 vec3 v=normalize(cameraPosition-P);
 vec2 u=P.xz;
 vec2 e=vec2(.024,0.);
 vec2 slope=vec2(swell(u+e.xy)-swell(u-e.xy),swell(u+e.yx)-swell(u-e.yx));
 vec3 n=normalize(vec3(slope.x*.51,1.,slope.y*.34));
 vec2 floorUV=u-(v.xz-n.xz*.87)*1.51/sqrt(.77+v.y*v.y);
 float lane=1.-smoothstep(.08,.111,abs(mod(floorUV.x,2.8)-1.4));
 float seam=grout(floorUV*6.,.04);
 float rings=abs(sin(18.*swell(floorUV*.72)+1.4*floorUV.x));
 float caustic=pow(1.-rings,4.)+.28*swell(floorUV);
 float beam=shadow(P);
 float rim=min(5.6-abs(u.x),14.-abs(u.y));
 vec3 floorLight=vec3(.022,.205,.188)*(.44+beam*(1.5+caustic))*(1.-.54*lane-.16*seam);
 floorLight+=vec3(.07,.46,.37)*beam*(caustic*.75+.12);
 floorLight*=.28+.72*smoothstep(0.,1.1,rim);
 floorLight+=beam*vec3(3.,2.5,1.5)*ggx(n,v,light,.17)*.4;
 vec3 base=film(haze(floorLight,P));
 vec2 uv=gl_FragCoord.xy/resolution;
 uv.y=1.-uv.y;
 uv+=slope*vec2(.125,.18)*(.44+v.y);
 vec3 reflected=mix(vec3(.32,.47,.47),texture2D(mirror,clamp(uv,.001,.999)).rgb,reflections);
 float fres=.22+.76*pow(1.-sat(dot(v,n)),3.4);
 gl_FragColor=vec4(mix(base,reflected,fres),1.);
}`;
