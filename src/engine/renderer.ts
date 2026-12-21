import { poolScissor } from "./reflection";
import { resolveArchitecture } from "./antialias";
import { FrameWindow } from "./performance";
import { sunlightDust } from "./dust";
import * as T from "three";
import { vertex, surface, water, atmosphere, copyScreen } from "./shaders";
import {
  grain,
  probes,
  sunDepth,
  rippleAtlas,
  packedTexture,
  visibility,
} from "./textures";
import type { Point } from "./batch";
export interface Space {
  geometry: T.BufferGeometry;
  map: T.Texture;
  maps: { age: string; relief: string; visibility: string };
  glass: T.Texture;
  field: { url: string; size: Point; extent: Point };
  sun: Point;
  pool: { width: number; length: number; level: number };
}
export type Quality = "auto" | "eco" | "high";
export async function createRenderer(canvas: HTMLCanvasElement, space: Space) {
  const small = matchMedia("(pointer: coarse)").matches || innerWidth < 700;
  const [field, relief, age, contact] = await Promise.all([
    probes(space.field.url, space.field.size),
    packedTexture(space.maps.relief),
    packedTexture(space.maps.age),
    visibility(space.maps.visibility),
  ]);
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
  const boundReflection = poolScissor(space.pool);
  const mirror = new T.WebGLRenderTarget(1, 1);
  // Cache the dry architecture with depth so railings still occlude water.
  const frozen = new T.WebGLRenderTarget(1, 1, {
    depthTexture: new T.DepthTexture(1, 1),
    samples: small ? 0 : 2,
  });
  const scatter = new T.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const resolved = new T.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const screen = new T.Scene();
  const viewScale = { value: new T.Vector2(1, 1) };
  const copy = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms: {
        viewScale,
        image: { value: frozen.texture },
        scatterMap: { value: scatter.texture },
      },
      vertexShader:
        "varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader: copyScreen,
      depthTest: false,
      depthWrite: false,
    }),
  );
  copy.frustumCulled = false;
  copy.renderOrder = -1;
  screen.add(copy);
  const u = {
    viewScale,
    mirrorScale: { value: new T.Vector2(1, 1) },
    ageMap: { value: age },
    reliefMap: { value: relief },
    openSky: { value: contact },
    weather: { value: 1 },
    occlusion: { value: 1 },
    fine: { value: 1 },
    aa: { value: 1 },
    panel: { value: space.glass },
    basin: {
      value: new T.Vector3(
        space.pool.width * 0.5,
        space.pool.length * 0.5,
        space.pool.level,
      ),
    },
    slopes: { value: rippleAtlas() },
    samples: { value: 24 },
    inverseVP: { value: new T.Matrix4() },
    roomColor: { value: frozen.texture },
    scatterMap: { value: scatter.texture },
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
  // A single edge resolve when the view settles, not every water frame.
  const edge = new T.Mesh(
    copy.geometry,
    new T.ShaderMaterial({
      uniforms: {
        image: { value: frozen.texture },
        resolution: u.resolution,
        scatterMap: u.scatterMap,
      },
      vertexShader: copy.material.vertexShader,
      fragmentShader: resolveArchitecture,
      depthTest: false,
      depthWrite: false,
    }),
  );
  edge.frustumCulled = false;
  const cached = new T.ShaderMaterial({
    uniforms: { image: { value: resolved.texture } },
    vertexShader: copy.material.vertexShader,
    fragmentShader:
      "varying vec2 st;uniform sampler2D image;void main(){gl_FragColor=texture2D(image,st);}",
    depthTest: false,
    depthWrite: false,
  });
  const direct = copy.material;
  const veil = new T.Mesh(
    copy.geometry,
    new T.ShaderMaterial({
      vertexShader: copy.material.vertexShader,
      fragmentShader: atmosphere,
      uniforms: u,
      depthTest: false,
      depthWrite: false,
    }),
  );
  veil.frustumCulled = false;
  room.material.dispose();
  room.material = new T.ShaderMaterial({
    uniforms: u,
    vertexShader: vertex,
    fragmentShader: surface,
    side: T.FrontSide,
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
  const dust = sunlightDust(u, small);
  screen.add(dust);
  const stats = new FrameWindow();
  let requestedScale = 1;
  let quality: Quality = "auto",
    scale = 1,
    frame = 0,
    paused = false;
  let settling = false;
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
    const factor =
      quality === "high"
        ? 0.4
        : quality === "eco"
          ? 0.16
          : small
            ? 0.225
            : 0.28;
    scatter.setSize(
      Math.max(1, Math.floor(canvas.width * factor)),
      Math.max(1, Math.floor(canvas.height * factor)),
    );
    u.samples.value =
      quality === "high" ? 44 : quality === "eco" ? 14 : small ? 22 : 32;
    const m =
      quality === "high"
        ? 0.72
        : quality === "eco"
          ? 0.26
          : small
            ? 0.415
            : 0.55;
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
  // Reduce shaded pixels during continuous input without reallocating targets.
  // View changes, quality changes and the first still frame keep full resolution.
  function render(dt: number, moving: boolean, interactive = false) {
    if (paused) return;
    // Apply a new scale before rendering. Resizing after a draw clears the canvas.
    if (requestedScale !== scale) {
      scale = requestedScale;
      resize();
    }
    u.time.value += Math.min(dt, 0.08);
    renderer.info.reset();
    const redraw = moving || frame === 0 || settling;
    if (redraw) {
      settling = small && interactive && quality !== "high";
      const ratio = settling ? (quality === "eco" ? 0.66 : 0.79) : 1;
      for (const target of [frozen, mirror]) {
        const w = Math.max(1, Math.round(target.width * ratio));
        const h = Math.max(1, Math.round(target.height * ratio));
        target.viewport.set(0, 0, w, h);
        target.scissor.copy(target.viewport);
        target.scissorTest = settling;
      }
      u.mirrorScale.value.set(
        mirror.viewport.z / mirror.width,
        mirror.viewport.w / mirror.height,
      );
      viewScale.value.set(
        frozen.viewport.z / frozen.width,
        frozen.viewport.w / frozen.height,
      );
    }
    u.fine.value = settling || quality === "eco" ? 0 : 1;
    if (redraw) pool.visible = boundReflection(camera, mirror);
    if (pool.visible && u.reflections.value && redraw) {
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
    if (redraw) {
      renderer.setRenderTarget(frozen);
      renderer.render(scene, camera);
      u.inverseVP.value.multiplyMatrices(
        camera.matrixWorld,
        camera.projectionMatrixInverse,
      );
      renderer.setRenderTarget(scatter);
      renderer.render(veil, camera);
      const filter = u.aa.value > 0 && !settling && quality !== "eco";
      if (filter) {
        resolved.setSize(canvas.width, canvas.height);
        renderer.setRenderTarget(resolved);
        renderer.render(edge, camera);
      }
      copy.material = filter ? cached : direct;
      renderer.setRenderTarget(null);
    }
    dust.visible = quality !== "eco" && u.air.value > 0;
    renderer.render(screen, camera);
    frame++;
    const measurement = stats.sample(dt);
    if (measurement) {
      const { fps, p95 } = measurement;
      if (quality === "auto" && frame > 8) {
        requestedScale =
          fps < 42
            ? Math.max(0.62, scale - 0.1)
            : fps > 56 && p95 < 22
              ? Math.min(1, scale + 0.05)
              : scale;
      }
      return {
        fps: Math.round(fps),
        p95,
        shaded: [frozen.viewport.z, frozen.viewport.w],
        ...renderer.info.render,
      };
    }
  }
  return {
    camera,
    u,
    render,
    get needsRedraw() {
      return frame === 0 || settling;
    },
    resetStats() {
      stats.reset();
    },
    setQuality(q: Quality) {
      stats.reset();
      requestedScale = 1;
      quality = q;
      if (q === "eco") resolved.setSize(1, 1);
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
        age,
        relief,
        contact,
        frozen,
        dust.geometry,
        dust.material,
        scatter,
        veil.material,
        u.slopes.value,
        space.glass,
        copy.geometry,
        resolved,
        edge.material,
        cached,
        direct,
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
