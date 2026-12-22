// One camera ray per close pane, terminated at the first interior box face.
// Wall/floor detail is procedural, with no interior geometry or depth pass.
export const urbanGLSL = `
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
`;
