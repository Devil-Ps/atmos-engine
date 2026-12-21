import * as T from "three";
import { vertex, surface, water } from "./shaders";
import { grain, probes, sunDepth } from "./textures";
import type { Point } from "./batch";
export interface Space {
  geometry: T.BufferGeometry;
  map: T.Texture;
  field: { url: string; size: Point; extent: Point };
  sun: Point;
  pool: { width: number; length: number; level: number };
}
export type Quality = "auto" | "eco" | "high";
export async function createRenderer(canvas: HTMLCanvasElement, space: Space) {
  const small = matchMedia("(pointer: coarse)").matches || innerWidth < 700;
  const field = await probes(space.field.url, space.field.size);
  const renderer = new T.WebGLRenderer({
    canvas,
    powerPreference: "high-performance",
    alpha: false,
    antialias: false,
  });
  renderer.info.autoReset = false;
  const camera = new T.PerspectiveCamera(64, 1, 0.05, 90),
    mirrorCam = camera.clone();
  const scene = new T.Scene();
  scene.background = new T.Color(0xadcace);
  const light = new T.Vector3(...space.sun).normalize();
  const room = new T.Mesh(space.geometry, new T.ShaderMaterial());
  const size = small ? 1536 : 3072;
  const shadow = sunDepth(renderer, room, light, size);
  const mirror = new T.WebGLRenderTarget(1, 1);
  // Cache the dry architecture with depth so railings still occlude water.
  const frozen = new T.WebGLRenderTarget(1, 1, {
    depthTexture: new T.DepthTexture(1, 1),
    samples: small ? 0 : 2,
  });
  const screen = new T.Scene();
  const copy = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms: { image: { value: frozen.texture } },
      vertexShader:
        "varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader:
        "varying vec2 st;uniform sampler2D image;void main(){gl_FragColor=texture2D(image,st);}",
      depthTest: false,
      depthWrite: false,
    }),
  );
  copy.frustumCulled = false;
  copy.renderOrder = -1;
  screen.add(copy);
  const u = {
    backdropDepth: { value: frozen.depthTexture },
    grain: { value: grain() },
    signMap: { value: space.map },
    depthMap: { value: shadow.target.depthTexture },
    sunMatrix: { value: shadow.matrix },
    probes: { value: field },
    light: { value: light },
    extent: { value: new T.Vector3(...space.field.extent) },
    clipWater: { value: -100 },
    time: { value: 0 },
    gi: { value: 1 },
    air: { value: 0.45 },
    ev: { value: 1.02 },
    reflections: { value: 1 },
    softness: { value: 0.48 / size },
    resolution: { value: new T.Vector2() },
    mirror: { value: mirror.texture },
  };
  room.material.dispose();
  room.material = new T.ShaderMaterial({
    uniforms: u,
    vertexShader: vertex,
    fragmentShader: surface,
    side: T.DoubleSide,
  });
  scene.add(room);
  const pool = new T.Mesh(
    new T.PlaneGeometry(space.pool.width, space.pool.length),
    new T.ShaderMaterial({
      uniforms: u,
      vertexShader: vertex,
      fragmentShader: water,
    }),
  );
  pool.rotation.x = -Math.PI / 2;
  pool.position.y = space.pool.level;
  screen.add(pool);
  let quality: Quality = "auto",
    scale = 1,
    frames = 0,
    elapsed = 0,
    frame = 0,
    paused = false;
  function resize() {
    const w = Math.max(1, canvas.clientWidth),
      h = Math.max(1, canvas.clientHeight);
    camera.aspect = w / h;
    camera.fov = camera.aspect < 0.75 ? 78 : 64;
    camera.updateProjectionMatrix();
    const cap =
      quality === "high"
        ? 3300000
        : quality === "eco"
          ? 570000
          : small
            ? 1100000
            : 2150000;
    const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(cap / w / h)) * scale;
    renderer.setSize(Math.round(w * ratio), Math.round(h * ratio), false);
    renderer.getDrawingBufferSize(u.resolution.value);
    frozen.setSize(canvas.width, canvas.height);
    const m = quality === "high" ? 0.69 : quality === "eco" ? 0.28 : 0.48;
    mirror.setSize(
      Math.max(1, Math.floor(canvas.width * m)),
      Math.max(1, Math.floor(canvas.height * m)),
    );
    frame = 0;
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  function lost(e: Event) {
    e.preventDefault();
    paused = true;
  }
  function restore() {
    const fresh = sunDepth(renderer, room, light, size);
    shadow.target.dispose();
    shadow.target = fresh.target;
    u.depthMap.value = fresh.target.depthTexture;
    frame = 0;
    paused = false;
  }
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", restore);
  const dir = new T.Vector3();
  function render(dt: number, moving: boolean) {
    if (paused) return;
    u.time.value += Math.min(dt, 0.08);
    renderer.info.reset();
    if (u.reflections.value && (moving || frame === 0)) {
      mirrorCam.copy(camera);
      mirrorCam.position.y = pool.position.y * 2 - camera.position.y;
      camera.getWorldDirection(dir);
      dir.y *= -1;
      mirrorCam.lookAt(dir.add(mirrorCam.position));
      u.clipWater.value = pool.position.y;
      renderer.setRenderTarget(mirror);
      renderer.render(scene, mirrorCam);
      renderer.setRenderTarget(null);
      u.clipWater.value = -100;
    }
    if (moving || frame === 0) {
      renderer.setRenderTarget(frozen);
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);
    }
    renderer.render(screen, camera);
    frame++;
    elapsed += dt;
    frames++;
    if (elapsed > 1.35) {
      const fps = frames / elapsed;
      if (quality === "auto" && frame > 8) {
        const next =
          fps < 37
            ? Math.max(0.62, scale - 0.1)
            : fps > 56
              ? Math.min(1, scale + 0.05)
              : scale;
        if (next !== scale) {
          scale = next;
          resize();
        }
      }
      elapsed = frames = 0;
      return { fps: Math.round(fps), ...renderer.info.render };
    }
  }
  return {
    camera,
    u,
    render,
    get needsRedraw() {
      return frame === 0;
    },
    setQuality(q: Quality) {
      quality = q;
      scale = 1;
      resize();
    },
    dispose() {
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restore);
      for (const r of [
        shadow.target,
        mirror,
        frozen,
        copy.geometry,
        copy.material,
        room.material,
        pool.material,
        pool.geometry,
        space.geometry,
        space.map,
        u.grain.value,
        field,
        renderer,
      ])
        r.dispose();
    },
  };
}
