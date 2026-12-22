import { adaptationGLSL } from "./exposure";
import { Vector2, Vector3 } from "three";
import type { Point } from "./batch";

export const filmLooks = {
  neutral: {
    shadows: [1, 1, 1],
    highlights: [1, 1, 1],
    shoulder: 0,
    vignette: 0,
  },
  coast: {
    shadows: [0.79, 1.01, 1.13],
    highlights: [1.105, 1.016, 0.878],
    shoulder: 0.44,
    vignette: 0.28,
  },
  amber: {
    shadows: [0.88, 0.94, 1.06],
    highlights: [1.21, 0.976, 0.78],
    shoulder: 0.54,
    vignette: 0.36,
  },
} as const;
export type Look = {
  film?: keyof typeof filmLooks;
  filmIntensity?: number;
  balance?: Point;
  contrast?: number;
  saturation?: number;
};
export function colorGrade(look: Look = {}) {
  const uniforms = {
    filmShadow: { value: new Vector3(1, 1, 1) },
    filmSun: { value: new Vector3(1, 1, 1) },
    filmControls: { value: new Vector3(1, 0, 0) },
    filmViewport: { value: new Vector2(1, 1) },
    balance: { value: new Vector3(1, 1, 1) },
    grade: { value: new Vector2(1, 1) },
  };
  function apply(options: Look) {
    const { balance, contrast, saturation } = options;
    if (options.film !== undefined && !Object.hasOwn(filmLooks, options.film))
      throw Error("Unknown film look");
    if (options.filmIntensity !== undefined) {
      if (
        !Number.isFinite(options.filmIntensity) ||
        !(options.filmIntensity >= 0 && options.filmIntensity <= 1)
      )
        throw Error("Invalid film strength");
      uniforms.filmControls.value.x = options.filmIntensity;
    }
    if (options.film !== undefined) {
      const f = filmLooks[options.film];
      uniforms.filmShadow.value.fromArray(f.shadows);
      uniforms.filmSun.value.fromArray(f.highlights);
      uniforms.filmControls.value.y = f.shoulder;
      uniforms.filmControls.value.z = f.vignette;
    }
    if (balance) uniforms.balance.value.set(...balance);
    if (contrast !== undefined) uniforms.grade.value.x = contrast;
    if (saturation !== undefined) uniforms.grade.value.y = saturation;
  }
  apply(look);
  return { uniforms, apply };
}

// Linear lighting until the last display transform. On bandwidth-limited GPUs,
// encode 0..8 in RGBA8 with extra precision in shadows. Alpha is independent.
// Phase and gain are constant across a draw. Read the 1x1 meter per vertex.
export function displayVertex(source: string) {
  return (
    adaptationGLSL +
    "\nvarying float displayGain;\n" +
    source.replace(
      "void main(){",
      "void main(){displayGain=autoMeter>.5?exp2(adaptedEV()):1.;",
    )
  );
}
export const hdrGLSL = `
uniform float ev, packedLight, bloom;
uniform vec3 balance;
uniform vec2 grade;
vec3 storeLight(vec3 c){
 c=clamp(c,0.,64.);
 return packedLight>.5?sqrt(c*.125):c;
}
vec3 readLight(vec3 c){return packedLight>.5?c*c*8.:c;}
`;
export const displayGLSL = `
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
`;
