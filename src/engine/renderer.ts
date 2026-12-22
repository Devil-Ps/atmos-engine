import {
  createWeatherController,
  rainLayer,
  type WeatherConfig,
} from "./weather";
import { screenLightSettings, type ScreenLight } from "./screen-light";
import {
  createMaterialLibrary,
  glazingGeometry,
  pbrIds,
  type PBRConfig,
} from "./pbr";
import { trafficLayer, type TrafficConfig } from "./traffic";
import { loadUrban, type UrbanConfig } from "./urban";
import { loadLocalLighting } from "./local-lighting";
import { paneGLSL } from "./pbr-shader";
import { createExposureMeter } from "./exposure";
import { createEnvironment, type EnvironmentProfile } from "./environment";
import { skyMesh } from "./sky";
import { hdrGLSL, displayVertex, displayGLSL } from "./hdr";
import { createArtController } from "./art";
import { colorGrade, type Look } from "./hdr";
import { detailStream, type DetailOptions } from "./lod";
import { poolScissor } from "./reflection";
import {
  resolveArchitecture,
  TemporalHistory,
  temporalSamples,
} from "./antialias";
import { FrameWindow } from "./performance";
import { sunlightDust } from "./dust";
import * as T from "three";
import { water, poolLight } from "./water";
import {
  vertex,
  surfaceShader,
  common,
  atmosphere,
  copyScreen,
} from "./shaders";
import { rippleAtlas, packedTexture } from "./textures";
import { createLighting, type LightingConfig } from "./lighting";
import { createMaterials, type MaterialConfig } from "./materials";
import type { Point } from "./batch";
export interface Space {
  weather?: WeatherConfig;
  screenLight?: Partial<ScreenLight>;
  urban?: UrbanConfig;
  traffic?: TrafficConfig;
  geometry: T.BufferGeometry;
  /** Vertical angles in degrees and far distance in metres. */
  lens?: { fov: number; portraitFov?: number; far?: number };
  environment?: Partial<EnvironmentProfile>;
  /** Omit the background pass for sealed interiors with shaded windows. */
  skyBackground?: boolean;
  detail?: DetailOptions | false;
  look?: Look;
  materials: MaterialConfig;
  pbr?: PBRConfig;
  lighting: LightingConfig;
  pool?: {
    width: number;
    length: number;
    level: number;
    depth: number;
    ior?: number;
    absorption?: Point;
    lanePitch?: number;
  };
}
export type Quality = "auto" | "eco" | "high";
export async function createRenderer(canvas: HTMLCanvasElement, space: Space) {
  const {
    fov = 64,
    portraitFov = space.lens ? fov : 78,
    far = 90,
  } = space.lens ?? {};
  if (
    ![fov, portraitFov].every((n) => n > 0 && n < 180 && Number.isFinite(n)) ||
    !(far > 0 && Number.isFinite(far))
  )
    throw Error("Invalid lens");
  const weather = space.weather
    ? createWeatherController(space.weather)
    : undefined;
  const fill = screenLightSettings(space.screenLight);
  const plane = space.pbr?.reflection;
  if (
    plane &&
    (space.pool ||
      !Number.isFinite(plane.width) ||
      !Number.isFinite(plane.length) ||
      !(plane.width > 0 && plane.length > 0 && Number.isFinite(plane.level)))
  )
    throw Error("需要单个有效水平反射面，不能与水池同时启用");
  if (space.traffic && !space.pbr) throw Error("Traffic requires PBR");
  const pbr = space.pbr ? createMaterialLibrary(space.pbr.profile) : undefined;
  // Select the program once at load. Mixed scenes still support the old slots.
  const used = new Set<number>();
  if (pbr) {
    const attr = space.geometry.attributes.surface;
    for (let i = 0; i < attr.count; i++) used.add(attr.getW(i));
  }
  const onlyPBR =
    !!pbr && [...used].every((id) => id === 6 || (id >= 13 && id <= 19));
  function hasWetRoad() {
    if (weather)
      return (
        weather.read().wetness > 0.1 &&
        quality !== "eco" &&
        !settling &&
        !(small && weather.transitioning) &&
        (used.has(pbrIds.wetAsphalt) || used.has(pbrIds.puddle))
      );
    const layers = pbr?.uniforms.pbrLayer.value;
    return (
      layers &&
      ((used.has(pbrIds.wetAsphalt) && layers[0].x > 0) ||
        (used.has(pbrIds.puddle) && layers[1].x > 0))
    );
  }
  const small = matchMedia("(pointer: coarse)").matches || innerWidth < 700;
  const basin = space.pool ?? { width: 0, length: 0, level: -100, depth: 1 };
  const renderer = new T.WebGLRenderer({
    canvas,
    powerPreference: "high-performance",
    alpha: false,
    antialias: false,
  });
  renderer.info.autoReset = false;
  const camera = new T.PerspectiveCamera(fov, 1, far / 1800, far),
    mirrorCam = camera.clone();
  const scene = new T.Scene();
  scene.background = new T.Color(0xadcace);
  const room = new T.Mesh(space.geometry, new T.ShaderMaterial());
  const environment = createEnvironment(space.environment);
  const initialSky = space.environment ? environment.sample() : null;
  const initialLight =
    initialSky && initialSky.solar[0] > 0
      ? { ...space.lighting, sun: initialSky.sun }
      : space.lighting;
  const [lighting, materials, surfaceMap, local, urban] = await Promise.all([
    createLighting(renderer, room, initialLight, small ? 1536 : 3072),
    createMaterials(space.materials, onlyPBR && !!space.pbr?.map),
    space.pbr?.map ? packedTexture(space.pbr.map) : null,
    loadLocalLighting(space.pbr),
    loadUrban(space.urban),
  ]);
  const primary =
    space.detail === false
      ? undefined
      : detailStream(space.geometry, space.detail);
  const secondary =
    (space.pool || plane) && space.detail !== false
      ? detailStream(space.geometry, space.detail)
      : undefined;
  if (primary) room.geometry = primary.geometry;
  const temporal = new TemporalHistory();
  const floatColor =
    renderer.extensions.has("EXT_color_buffer_float") ||
    renderer.extensions.has("EXT_color_buffer_half_float");
  const meter = createExposureMeter();

  let current = space.environment ? environment.read() : null;
  let environmentChanged = !!current;
  const grade = colorGrade(space.look);
  const packedLight = { value: 1 };
  const boundReflection = poolScissor(plane ?? basin);
  let mirrorVisible = false;
  const mirror = new T.WebGLRenderTarget(1, 1);
  // Cache the dry architecture with depth so railings still occlude water.
  const frozen = new T.WebGLRenderTarget(1, 1, {
    depthTexture: new T.DepthTexture(1, 1),
  });
  const scatter = new T.WebGLRenderTarget(1, 1, { depthBuffer: false });

  const screen = new T.Scene();
  const viewScale = { value: new T.Vector2(1, 1) };
  const copy = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms: {
        viewScale,
        packedLight,
        ...grade.uniforms,
        ...meter.uniforms,
        ev: lighting.uniforms.ev,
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
  const sunOnPool = new T.WebGLRenderTarget(
    small ? 256 : 512,
    small ? 640 : 1280,
    {
      depthBuffer: false,
      generateMipmaps: true,
      minFilter: T.LinearMipmapLinearFilter,
    },
  );
  const ior = basin.ior ?? 1.333;
  if (!(ior > 1 && basin.depth > 0))
    throw Error("Invalid water depth or refractive index");
  const sun = lighting.uniforms.light.value;
  const down = Math.sqrt(ior * ior - 1 + sun.y * sun.y);
  const u = {
    sunSlope: { value: new T.Vector2(sun.x / down, sun.z / down) },
    sunOnPool: { value: sunOnPool.texture },
    viewScale,
    mirrorScale: { value: new T.Vector2(1, 1) },
    ...grade.uniforms,
    ...meter.uniforms,
    ...lighting.uniforms,
    ...materials.uniforms,
    ...pbr?.uniforms,
    ...local.uniforms,
    ...urban.uniforms,
    surfaceMap: { value: surfaceMap ?? materials.uniforms.reliefMap.value },
    planarActive: { value: 0 },
    planarLevel: { value: plane?.level ?? -100 },
    pavementMirror: { value: null as T.Texture | null },
    studioStrength: { value: space.pbr?.studio ?? 0 },
    packedLight,
    fine: { value: 1 },
    screenLight: {
      value: new T.Vector3(fill.occlusion, fill.bounce, fill.radius),
    },
    roadWater: { value: new T.Vector2(-1, 0) },
    aa: { value: 1 },
    refraction: { value: 1 },
    waterDepth: { value: basin.depth },
    ior: { value: ior },
    lanePitch: { value: basin.lanePitch ?? 2.8 },
    absorption: {
      value: new T.Vector3(...(basin.absorption ?? [0.44, 0.132, 0.075])),
    },
    basin: {
      value: new T.Vector3(basin.width * 0.5, basin.length * 0.5, basin.level),
    },
    slopes: { value: rippleAtlas() },
    samples: { value: 24 },
    inverseVP: { value: new T.Matrix4() },
    roomColor: { value: frozen.texture },
    scatterMap: { value: scatter.texture },
    backdropDepth: { value: frozen.depthTexture },
    clipWater: { value: -100 },
    time: { value: 0 },
    reflections: { value: 1 },
    resolution: { value: new T.Vector2() },
    mirror: { value: mirror.texture },
  };
  // Two display-space histories. Alpha stores log depth for disocclusion.
  const edge = new T.Mesh(
    copy.geometry,
    new T.ShaderMaterial({
      uniforms: {
        image: { value: frozen.texture },
        ...temporal.uniforms,
        packedLight,
        ...grade.uniforms,
        ev: u.ev,
        backdropDepth: u.backdropDepth,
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
    uniforms: {
      ...grade.uniforms,
      ...meter.uniforms,
      ev: u.ev,
      image: { value: temporal.target.texture },
    },
    vertexShader: copy.material.vertexShader,
    fragmentShader:
      hdrGLSL +
      displayGLSL +
      `varying vec2 st;uniform sampler2D image;
       void main(){
         vec3 v=texture2D(image,st).rgb;v*=v;
         gl_FragColor=vec4(displayLight(v/max(vec3(.015625),1.-v)),1.);
       }`,
    depthTest: false,
    depthWrite: false,
  });
  const direct = copy.material;
  const veil = new T.Mesh(
    copy.geometry,
    new T.ShaderMaterial({
      vertexShader: copy.material.vertexShader,
      fragmentShader: atmosphere,
      defines: space.screenLight ? { SCREEN_TAPS: small ? 4 : 8 } : {},
      uniforms: u,
      depthTest: false,
      depthWrite: false,
    }),
  );
  veil.frustumCulled = false;
  direct.vertexShader = displayVertex(direct.vertexShader);
  cached.vertexShader = direct.vertexShader;
  room.material.dispose();
  room.material = new T.ShaderMaterial({
    uniforms: u,
    vertexShader: vertex,
    defines: pbr ? { OPAQUE_PBR: 1, ...local.defines, ...urban.defines } : {},
    fragmentShader: surfaceShader(!!pbr, onlyPBR),
    side: T.FrontSide,
  });
  const traffic = space.traffic
    ? trafficLayer(space.traffic, screen, u, {
        ...local.defines,
        ...urban.defines,
      })
    : undefined;
  const rain = weather ? rainLayer(screen, u, small) : undefined;
  const sky = skyMesh(u);
  sky.visible = !!current;
  scene.add(room);
  const pane = pbr ? glazingGeometry(space.geometry) : undefined;
  const glass = pane
    ? new T.Mesh(
        pane,
        new T.ShaderMaterial({
          uniforms: u,
          vertexShader: vertex,
          defines: { ...local.defines, ...urban.defines },
          fragmentShader: common + paneGLSL,
          transparent: true,
          depthWrite: false,
          side: T.FrontSide,
        }),
      )
    : undefined;
  if (glass) scene.add(glass);
  if (space.skyBackground !== false) scene.add(sky);
  const pool = new T.Mesh(
    new T.PlaneGeometry(basin.width, basin.length),
    new T.ShaderMaterial({
      uniforms: u,
      vertexShader: displayVertex(vertex),
      fragmentShader: water,
    }),
  );
  pool.rotation.x = -Math.PI / 2;
  pool.position.y = basin.level;
  if (space.pool) screen.add(pool);
  const dust = sunlightDust(u, small);
  screen.add(dust);
  const illumination = new T.Mesh(
    copy.geometry,
    new T.ShaderMaterial({
      uniforms: u,
      vertexShader: edge.material.vertexShader,
      fragmentShader: poolLight,
      depthTest: false,
      depthWrite: false,
    }),
  );
  illumination.frustumCulled = false;
  function bakePool() {
    if (!space.pool) return;
    renderer.setRenderTarget(sunOnPool);
    renderer.render(illumination, camera);
    renderer.setRenderTarget(null);
  }
  if (!current) bakePool();
  const stats = new FrameWindow();
  let requestedScale = 1;
  let quality: Quality = "auto",
    scale = 1,
    frame = 0,
    paused = false;
  let editing = false;
  const stopUrban = urban.controls?.subscribe(() => {
    frame = 0;
    temporal.reset();
  });
  const unwatchPBR = pbr?.subscribe(() => {
    editing = true;
    frame = 0;
    temporal.reset();
  });
  const unsubscribe = environment.subscribe(() => {
    const p = environment.read();
    if (
      current &&
      Object.keys(p).every(
        (k) => p[k as keyof typeof p] === current![k as keyof typeof p],
      )
    )
      return;
    current = p;
    environmentChanged = true;
  });
  function applyWeather() {
    if (!weather) return;
    const { cloud, turbidity, wetness, coverage } = weather.read();
    environment.set({ cloud, turbidity });
    u.roadWater.value.set(wetness, coverage);
    temporal.reset();
    frame = 0;
  }
  const unwatchWeather = weather?.subscribe(applyWeather);
  applyWeather();
  function updateEnvironment() {
    if (!environmentChanged) return;
    environmentChanged = false;
    const changed = lighting.applySky(environment.sample());
    if (changed || !sky.visible || frame === 0) {
      const down = Math.sqrt(ior * ior - 1 + sun.y * sun.y);
      u.sunSlope.value.set(sun.x / down, sun.z / down);
      bakePool();
    }
    sky.visible = true;
    temporal.reset();
    frame = 0;
  }
  let settling = false;
  let useDetail = !!primary;
  function resize() {
    temporal.reset();
    const useFloat =
      floatColor && quality !== "eco" && (!small || quality === "high");
    const anisotropy = Math.min(
      renderer.capabilities.getMaxAnisotropy() || 1,
      quality === "eco" ? 1 : quality === "high" ? 8 : small ? 2 : 4,
      space.materials.anisotropy ?? 8,
    );
    materials.filter(anisotropy);
    if (surfaceMap && surfaceMap.anisotropy !== anisotropy) {
      surfaceMap.anisotropy = anisotropy;
      surfaceMap.needsUpdate = true;
    }
    const lightWater = quality === "eco" || (small && quality !== "high");
    if (lightWater !== !!pool.material.defines.LIGHT_WATER) {
      pool.material.defines.LIGHT_WATER = lightWater;
      pool.material.needsUpdate = true;
    }
    packedLight.value = useFloat ? 0 : 1;
    for (const target of [mirror, frozen]) {
      const type = useFloat ? T.HalfFloatType : T.UnsignedByteType;
      if (target.texture.type !== type) {
        target.dispose();
        target.texture.type = type;
      }
    }
    const w = Math.max(1, canvas.clientWidth),
      h = Math.max(1, canvas.clientHeight);
    camera.aspect = w / h;
    camera.fov = camera.aspect < 0.75 ? portraitFov : fov;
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
    grade.uniforms.filmViewport.value.set(1 / canvas.width, 1 / canvas.height);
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
    room.geometry = space.geometry;
    meter.reset();
    lighting.restore();
    if (primary) room.geometry = primary.geometry;
    bakePool();
    temporal.reset();
    frame = 0;
    paused = false;
  }
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", restore);
  const dir = new T.Vector3();
  // Reduce shaded pixels during continuous input without reallocating targets.
  // View changes, quality changes and the first still frame keep full resolution.
  function render(
    dt: number,
    moving: boolean,
    interactive = false,
    elapsed = dt || 1 / 60,
  ) {
    if (paused) return;
    // Apply a new scale before rendering. Resizing after a draw clears the canvas.
    if (requestedScale !== scale) {
      scale = requestedScale;
      resize();
    }
    environment.advance(
      Math.min(elapsed, 0.25),
      quality === "eco" ? 3 : small ? 5 : 10,
    );
    meter.step(elapsed);
    updateEnvironment();
    u.time.value += Math.min(dt, 0.08);
    renderer.info.reset();
    const redraw = moving || frame === 0 || settling;
    if (moving && !interactive) temporal.reset();
    const refine = !redraw && temporal.pending;
    if (redraw) {
      settling = small && (interactive || editing) && quality !== "high";
      editing = false;
      const ratio = settling ? (quality === "eco" ? 0.66 : 0.73) : 1;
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
    u.fine.value =
      settling || quality === "eco" || (small && weather?.transitioning)
        ? 0
        : 1;
    if (redraw) {
      mirrorVisible =
        !!(space.pool || (plane && hasWetRoad())) &&
        camera.position.y > (plane ?? basin).level &&
        boundReflection(camera, mirror);
      pool.visible = !!space.pool && mirrorVisible;
      u.planarActive.value = 0;
      u.pavementMirror.value = null;
    }
    const budget =
      (space.detail ? space.detail.errorPixels : undefined) ??
      (quality === "high" ? 0.45 : quality === "eco" ? 1 : 0.72);
    // Match the projected error to the active viewport during touch previews.
    if (redraw) primary?.update(camera, frozen.viewport.w, budget, useDetail);
    if (mirrorVisible && u.reflections.value && redraw) {
      mirrorCam.copy(camera);
      mirrorCam.position.y = (plane ?? basin).level * 2 - camera.position.y;
      camera.getWorldDirection(dir);
      dir.y *= -1;
      mirrorCam.lookAt(dir.add(mirrorCam.position));
      u.clipWater.value = plane ? plane.level + 0.002 : pool.position.y;
      if (secondary) {
        secondary.update(mirrorCam, mirror.viewport.w, budget, useDetail);
        room.geometry = secondary.geometry;
      }
      renderer.setRenderTarget(mirror);
      renderer.render(scene, mirrorCam);
      room.geometry = primary?.geometry ?? space.geometry;
      renderer.setRenderTarget(null);
      u.clipWater.value = -100;
      if (plane) {
        u.planarActive.value = 1;
        u.pavementMirror.value = mirror.texture;
      }
    }
    if (redraw || refine) {
      // Lighting is still changing. Accumulate once the final preset settles.
      const filter =
        u.aa.value > 0 &&
        !settling &&
        quality !== "eco" &&
        !weather?.transitioning;
      if (filter)
        temporal.begin(
          camera,
          canvas.width,
          canvas.height,
          temporalSamples(small, quality === "high"),
          interactive,
        );
      else temporal.reset(u.aa.value === 0);
      renderer.setRenderTarget(frozen);
      renderer.render(scene, camera);
      if (redraw) {
        u.inverseVP.value.multiplyMatrices(
          camera.matrixWorld,
          camera.projectionMatrixInverse,
        );
        meter.measure(
          renderer,
          camera,
          frozen.texture,
          viewScale.value,
          packedLight.value,
          current,
        );
        renderer.setRenderTarget(scatter);
        renderer.render(veil, camera);
      }
      if (filter) {
        renderer.setRenderTarget(temporal.target);
        renderer.render(edge, camera);
        cached.uniforms.image.value = temporal.target.texture;
        temporal.finish(camera);
      }
      copy.material = filter ? cached : direct;
      renderer.setRenderTarget(null);
    }
    dust.visible =
      u.sunRGB.value.x > 0.05 && quality !== "eco" && u.air.value > 0;
    traffic?.sync();
    if (rain && weather)
      rain.sync(
        weather.read().rain,
        weather.raining ? performance.now() * 0.001 : 0,
        quality === "eco",
      );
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
    environment,
    pbr,
    urban: urban.controls,
    weather,
    setScreenLight(patch: Partial<ScreenLight>) {
      if (!space.screenLight)
        throw Error("Enable screenLight when constructing the scene");
      Object.assign(fill, screenLightSettings({ ...fill, ...patch }));
      u.screenLight.value.set(fill.occlusion, fill.bounce, fill.radius);
      temporal.reset();
      frame = 0;
    },
    traffic: traffic?.control,
    get trafficHz() {
      return quality === "eco" ? 15 : small ? 24 : 30;
    },
    art: createArtController(u, () => {
      frame = 0;
      temporal.reset();
    }),
    setLook(look: Look) {
      grade.apply(look);
      frame = 0;
      temporal.reset();
    },
    setDetail(enabled: boolean) {
      useDetail = enabled;
      frame = 0;
      temporal.reset();
    },
    get details() {
      return {
        primary: primary?.stats,
        reflection:
          mirrorVisible && u.reflections.value ? secondary?.stats : undefined,
      };
    },
    get hdrFormat() {
      return packedLight.value ? "HDR · 8 位压缩" : "HDR · 16 位浮点";
    },
    get needsRedraw() {
      return (
        frame === 0 ||
        settling ||
        temporal.pending ||
        meter.pending ||
        environmentChanged ||
        environment.playing
      );
    },
    resetStats() {
      stats.reset();
    },
    setQuality(q: Quality) {
      stats.reset();
      requestedScale = 1;
      quality = q;
      temporal.reset(q === "eco");
      scale = 1;
      resize();
    },
    dispose() {
      unsubscribe();
      unwatchPBR?.();
      glass?.material.dispose();
      pane?.dispose();
      unwatchWeather?.();
      rain?.dispose();
      traffic?.dispose();
      stopUrban?.();
      urban.dispose();
      local.dispose();
      surfaceMap?.dispose();
      observer.disconnect();
      primary?.dispose();
      secondary?.dispose();
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restore);
      for (const r of [
        meter,
        sky.geometry,
        sky.material,
        illumination.material,
        sunOnPool,
        materials,
        lighting,
        temporal,
        mirror,
        frozen,
        dust.geometry,
        dust.material,
        scatter,
        veil.material,
        u.slopes.value,
        copy.geometry,
        edge.material,
        cached,
        direct,
        room.material,
        pool.material,
        pool.geometry,
        space.geometry,
        renderer,
      ])
        r.dispose();
    },
  };
}
