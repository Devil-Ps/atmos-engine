import * as T from "three";
export async function probes(url: string, size: [number, number, number]) {
  const data = new Uint8Array(await (await fetch(url)).arrayBuffer());
  if (data.length !== size[0] * size[1] * size[2] * 4)
    throw Error("光照数据尺寸不符");
  const tex = new T.Data3DTexture(data, ...size);
  tex.magFilter = tex.minFilter = T.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}
export function grain() {
  let seed = 84211;
  const a = new Uint8Array(256 * 256 * 4);
  for (let i = 0; i < a.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    a[i] = seed >>> 24;
  }
  const t = new T.DataTexture(a, 256, 256);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.magFilter = T.LinearFilter;
  t.minFilter = T.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}
// Ortho depth is baked once for static geometry. UVs cover the whole walkable area.
export function sunDepth(
  renderer: T.WebGLRenderer,
  mesh: T.Mesh,
  dir: T.Vector3,
  side: number,
) {
  const sun = new T.OrthographicCamera(-22, 22, 22, -22, 1, 68);
  sun.position.copy(dir).normalize().multiplyScalar(32);
  sun.position.y += 4;
  sun.lookAt(0, 4, 0);
  sun.updateMatrixWorld();
  const target = new T.WebGLRenderTarget(side, side, {
    depthTexture: new T.DepthTexture(side, side),
  });
  const material = new T.ShaderMaterial({
    side: T.DoubleSide,
    vertexShader: `attribute vec4 surface;varying float kind;
 void main(){kind=surface.w;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying float kind;void main(){if(abs(kind-5.)<.1 || abs(kind-7.)<.1)discard;gl_FragColor=vec4(1.);}`,
  });
  const caster = new T.Mesh(mesh.geometry, material);
  renderer.setRenderTarget(target);
  renderer.render(caster, sun);
  renderer.setRenderTarget(null);
  material.dispose();
  return {
    target,
    matrix: new T.Matrix4().multiplyMatrices(
      sun.projectionMatrix,
      sun.matrixWorldInverse,
    ),
  };
}
