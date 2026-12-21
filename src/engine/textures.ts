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
  bounds: T.Vector3,
) {
  const radius = Math.ceil(0.53 * bounds.length());
  const sun = new T.OrthographicCamera(
    -radius,
    radius,
    radius,
    -radius,
    0.1,
    3 * radius,
  );
  const target = new T.WebGLRenderTarget(side, side, {
    depthTexture: new T.DepthTexture(side, side),
  });
  target.depthTexture!.compareFunction = T.LessEqualCompare;
  target.depthTexture!.minFilter = target.depthTexture!.magFilter =
    T.LinearFilter;
  const material = new T.ShaderMaterial({
    side: T.DoubleSide,
    vertexShader: `attribute vec4 surface;varying float kind;
 void main(){kind=surface.w;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying float kind;void main(){if(abs(kind-5.)<.1 || abs(kind-7.)<.1 || abs(kind-16.)<.1)discard;gl_FragColor=vec4(1.);}`,
  });
  const caster = new T.Mesh(mesh.geometry, material);
  const matrix = new T.Matrix4();
  function update() {
    sun.position
      .copy(dir)
      .normalize()
      .multiplyScalar(1.5 * radius);
    sun.position.y += bounds.y * 0.5;
    sun.lookAt(0, bounds.y * 0.5, 0);
    sun.updateMatrixWorld();
    matrix.multiplyMatrices(sun.projectionMatrix, sun.matrixWorldInverse);
    const previous = renderer.getRenderTarget();
    renderer.setRenderTarget(target);
    renderer.render(caster, sun);
    renderer.setRenderTarget(previous);
  }
  update();
  return {
    target,
    matrix,
    update,
    dispose() {
      material.dispose();
      target.dispose();
    },
  };
}

// Periodic wave derivatives and refraction ridges in a single mipmapped texture.
export function rippleAtlas() {
  const n = 256,
    size = n * n;
  const bytes = new Uint8Array(size * 4);
  const height = new Float32Array(size);
  let seed = 793;
  const random = () => {
    seed = Math.imul(seed, 16807) >>> 0;
    return seed / 4294967296;
  };
  for (const period of [32, 16, 8, 4]) {
    const cells = n / period;
    const data = Float32Array.from({ length: cells * cells }, random);
    const at = (x: number, y: number) =>
      data[(x % cells) + (y % cells) * cells];
    const curve = (x: number) => x * x * (3 - 2 * x);
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        const i = Math.floor(x / period),
          j = Math.floor(y / period);
        const u = curve(x / period - i),
          v = curve(y / period - j);
        height[x + y * n] +=
          ((at(i, j) * (1 - u) + at(i + 1, j) * u) * (1 - v) +
            (at(i, j + 1) * (1 - u) + at(i + 1, j + 1) * u) * v) *
          Math.pow(period / 32, 0.91);
      }
  }
  const h = (x: number, y: number) => height[(x & 255) + (y & 255) * n];
  const pack = (d: number) => Math.max(0, Math.min(255, 128 + 1280 * d));
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const i = 4 * (x + y * n);
      bytes[i] = pack(h(x + 1, y) - h(x - 1, y));
      bytes[i + 1] = pack(h(x, y + 1) - h(x, y - 1));
      bytes[i + 2] =
        255 * Math.pow(Math.max(0, 1 - Math.abs(h(x, y) - 1) * 4), 4);
      bytes[i + 3] = 255;
    }
  const t = new T.DataTexture(bytes, n, n);
  t.magFilter = T.LinearFilter;
  t.minFilter = T.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.needsUpdate = true;
  return t;
}

// Packed maps are straight numerical data. Never apply sRGB conversion here.
export async function packedTexture(url: string) {
  const map = await new T.TextureLoader().loadAsync(url);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.minFilter = T.LinearMipMapLinearFilter;
  map.colorSpace = T.NoColorSpace;
  return map;
}
export async function visibility(url: string) {
  let bytes = new Uint8Array([255]);
  let size: [number, number, number] = [1, 1, 1];
  // Old Safari versions without gzip streams retain analytical contact shadows.
  if (typeof DecompressionStream !== "undefined") {
    const response = await fetch(url);
    if (!response.ok || !response.body) throw new Error("无法读取遮蔽场");
    const stream = response.body.pipeThrough(new DecompressionStream("gzip"));
    const data = await new Response(stream).arrayBuffer();
    if (data.byteLength !== 128 * 64 * 256) throw new Error("遮蔽场尺寸错误");
    bytes = new Uint8Array(data);
    size = [128, 64, 256];
  }
  const map = new T.Data3DTexture(bytes, ...size);
  map.format = T.RedFormat;
  map.minFilter = map.magFilter = T.LinearFilter;
  map.needsUpdate = true;
  return map;
}
