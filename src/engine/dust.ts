import * as T from "three";

// Depth-tested in screen space against the cached architecture. One point per mote.
export function sunlightDust(
  uniforms: Record<string, T.IUniform>,
  mobile: boolean,
) {
  const points = new Float32Array((mobile ? 640 : 1560) * 3);
  let seed = 28;
  const rnd = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < points.length; i += 3) {
    points.set([rnd() * 16 - 8, rnd() * 6.6 + 0.56, rnd() * 34 - 17], i);
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.BufferAttribute(points, 3));
  const material = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    blending: T.AdditiveBlending,
    depthTest: false,
    depthWrite: false,
    vertexShader: `
    uniform float time,air;
    uniform vec2 resolution;
    uniform mat4 sunMatrix;
    uniform sampler2D depthMap;
    varying float brightness;
    void main(){
      float phase=position.x*6.5+position.z*19.7;
      vec3 p=position+vec3(.18*sin(time*.25+phase),.36*cos(time*.18+phase),.19*sin(phase+time*.19));
      vec3 light=(sunMatrix*vec4(p,1.)).xyz*.5+.5;
      float lit=step(light.z,texture2D(depthMap,light.xy).r);
      vec4 view=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*view;
      gl_PointSize=clamp(resolution.y*.008/max(1.,-view.z),1.15,5.);
      brightness=lit*air*(.56+.36*sin(time*.47+phase))*smoothstep(.4,1.2,-view.z)*(1.-smoothstep(7.,17.,-view.z));
    }`,
    fragmentShader: `
    uniform vec2 resolution,viewScale;
    uniform sampler2D backdropDepth;
    varying float brightness;
    void main(){
      if(texture2D(backdropDepth,viewScale*gl_FragCoord.xy/resolution).r<gl_FragCoord.z)discard;
      float fade=1.-smoothstep(.05,.48,length(gl_PointCoord-.5));
      gl_FragColor=vec4(1.,.89,.62,brightness*fade);
    }`,
  });
  return new T.Points(geometry, material);
}
