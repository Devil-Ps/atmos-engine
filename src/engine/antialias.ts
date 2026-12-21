// Filter only high-contrast edges in the static architecture. The floor below
// the water is a light buffer, so exclude it from the colour neighbourhood.
export const resolveArchitecture = `
varying vec2 st;
uniform sampler2D image,scatterMap;
uniform vec2 resolution;
float luma(vec3 c){return dot(c,vec3(.24,.64,.12));}
vec3 resolveEdge(vec2 p) {
  vec4 center=texture2D(image,p);
  if(center.a<.995)return center.rgb;
  vec2 px=1./resolution;
  vec4 a=texture2D(image,p+px*vec2(-1., 1.));
  vec4 b=texture2D(image,p+px);
  vec4 c=texture2D(image,p-px);
  vec4 d=texture2D(image,p+px*vec2(1.,-1.));
  if(min(min(a.a,b.a),min(c.a,d.a))<.995)return center.rgb;
  float nw=luma(a.rgb),ne=luma(b.rgb),sw=luma(c.rgb),se=luma(d.rgb);
  float y=luma(center.rgb);
  float lo=min(y,min(min(nw,ne),min(sw,se)));
  float hi=max(y,max(max(nw,ne),max(sw,se)));
  if(hi-lo<max(.048,.12*hi))return center.rgb;
  // Follow the tangent, not the normal, to avoid softening parallel mullions.
  vec2 tangent=vec2(nw+ne-sw-se,nw+sw-ne-se);
  float bias=.026*(nw+ne+sw+se)+.008;
  vec2 span=clamp(tangent/(min(abs(tangent.x),abs(tangent.y))+bias),-5.,5.)*px;
  vec3 middle=.5*(texture2D(image,p-span*.1667).rgb+texture2D(image,p+span*.1667).rgb);
  vec4 left=texture2D(image,p-span*.5);
  vec4 right=texture2D(image,p+span*.5);
  vec3 wide=.5*middle+.25*(left.rgb+right.rgb);
  float value=luma(wide);
  vec3 best=(value<lo||value>hi||min(left.a,right.a)<.995)?middle:wide;
  return mix(center.rgb,best,.89);
}
void main(){
  vec3 base=resolveEdge(st);
  vec3 veil=texture2D(scatterMap,st).rgb;
  gl_FragColor=vec4(base+veil*(1.-.67*base),1.);
}`;
