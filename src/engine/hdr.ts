// Linear lighting until the last display transform. On bandwidth-limited GPUs,
// encode 0..8 in RGBA8 with extra precision in shadows. Alpha is independent.
export const hdrGLSL = `
uniform float ev, packedLight, bloom;
vec3 storeLight(vec3 c){
 c=clamp(c,0.,64.);
 return packedLight>.5?sqrt(c*.125):c;
}
vec3 readLight(vec3 c){return packedLight>.5?c*c*8.:c;}
vec3 displayLight(vec3 light){
 vec3 v=max(light*ev-.006,0.);
 // Soft highlight shoulder with a small desaturation above diffuse white.
 float peak=max(v.r,max(v.g,v.b));
 v=mix(v,vec3(dot(v,vec3(.24,.68,.08))),.17*smoothstep(1.6,6.,peak));
 vec3 film=clamp((v*(2.51*v+.03))/(v*(2.43*v+.59)+.14),0.,1.);
 return mix(vec3(.013,.029,.04),vec3(1.,.972,.942),sqrt(film));
}
vec3 sceneColor(vec3 source,vec3 veil){
 return displayLight(readLight(source)+veil);
}
`;
