export {
  createWeatherController,
  weatherPresets,
  type WeatherConfig,
  type WeatherName,
} from "./weather";
export { screenLightSettings, type ScreenLight } from "./screen-light";
import type { ScreenLight } from "./screen-light";
export {
  createTrafficController,
  type TrafficConfig,
  type TrafficPlan,
  type TrafficLane,
} from "./traffic";
export {
  urbanDefaults,
  createUrbanController,
  type UrbanConfig,
  type UrbanSettings,
} from "./urban";
export { mountMaterialEditor, surfaceLabels } from "./material-editor";
export {
  pbrIds,
  pbrDefaults,
  pbrAlbedos,
  pbrLimits,
  surfaceNames,
  createMaterialLibrary,
  validateMaterial,
  validatePBR,
  type MaterialLibrary,
  type SurfaceName,
  type SurfaceParameters,
  type PBRConfig,
  type PBRProfile,
} from "./pbr";
export { createExposureMeter, adaptationGLSL } from "./exposure";
export { skyGLSL } from "./sky";
export { loadTransport } from "./transport";
export { mountEnvironmentEditor } from "./environment-editor";
export {
  createEnvironment,
  sampleSky,
  validateEnvironment,
  defaultEnvironment,
  environments,
  type EnvironmentController,
  type EnvironmentProfile,
  type SkySample,
} from "./environment";
export { daylightField, type Irradiance, type ProbePair } from "./transport";
export {
  presets,
  validateProfile,
  type ArtController,
  type ArtProfile,
  type FinishStyle,
} from "./art";
export { mountArtEditor } from "./editor";
import type { Look } from "./hdr";
export { filmLooks, type Look } from "./hdr";
// Public entry for the standalone browser bundle and for TypeScript consumers.
export { OrbitRig, type OrbitOptions } from "./orbit";
export { type DetailLevel, type DetailOptions } from "./lod";
export { Batch, type Point } from "./batch";
export {
  TorusGeometry,
  SphereGeometry,
  CylinderGeometry,
  PlaneGeometry,
  BufferGeometry,
  Float32BufferAttribute,
} from "three";
export { finishes, createMaterials, type MaterialConfig } from "./materials";
export { createLighting, type LightingConfig } from "./lighting";
export { createRenderer, type Space, type Quality } from "./renderer";
export { navigation, type View } from "./navigation";
import { createRenderer, type Space, type Quality } from "./renderer";
import { navigation, type View } from "./navigation";

// For static portfolio pages. Lights and materials belong to this instance.
export async function mountSpace(
  canvas: HTMLCanvasElement,
  space: Space,
  views: View[],
  quality: Quality = "auto",
) {
  if (!views.length) throw Error("Provide at least one camera view");
  const engine = await createRenderer(canvas, space);
  if (quality !== "auto") engine.setQuality(quality);
  // Stop scheduling frames after accumulation. A new input or resize wakes
  // the instance; multiple canvases outside the viewport remain dormant.
  let dirty = true,
    raf = 0,
    visible = true,
    disposed = false,
    last = performance.now();
  function wake() {
    if (!disposed && !raf && visible && !document.hidden)
      raf = requestAnimationFrame(frame);
  }
  function refresh() {
    dirty = true;
    wake();
  }
  const nav = navigation(engine.camera, canvas, views, () => false, wake);
  const unsubscribe = engine.art.subscribe(refresh);
  const traffic = engine.traffic;
  const weather = engine.weather;
  let lastWeather = performance.now();
  const stopWeather = weather?.subscribe(() => {
    lastWeather = performance.now();
    refresh();
  });
  let lastTraffic = performance.now(),
    pendingTraffic = false;
  function resetClock() {
    lastWeather = lastTraffic = performance.now();
    pendingTraffic = true;
    wake();
  }
  const stopTraffic = traffic?.subscribe(resetClock);
  const stopUrban = engine.urban?.subscribe(refresh);
  const stopPBR = engine.pbr?.subscribe(refresh);
  const unwatch = engine.environment.subscribe(wake);
  const observer = new ResizeObserver(refresh);
  observer.observe(canvas);
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) {
      resetClock();
      refresh();
    }
  });
  intersection.observe(canvas);
  function resume() {
    resetClock();
    refresh();
  }
  document.addEventListener("visibilitychange", resume);
  canvas.addEventListener("webglcontextrestored", refresh);
  function frame(now: number) {
    raf = 0;
    if (disposed || !visible || document.hidden) return;
    const dt = Math.max(0.001, (now - last) / 1000);
    const changed = nav.step(dt);
    last = now;
    // Rain and traffic share a composite tick. Sky and probe updates are
    // costlier, so sample transitions at one third of that rate.
    const step = (now - lastTraffic) * 0.001;
    if (
      weather?.transitioning &&
      now - lastWeather >= 1000 / (engine.trafficHz / 3)
    ) {
      weather.advance(Math.min((now - lastWeather) * 0.001, 0.3));
    }
    if (
      (traffic?.playing || weather?.raining) &&
      step >= 1 / engine.trafficHz - 0.0005
    ) {
      traffic?.advance(Math.min(step, 0.25));
      lastTraffic = now;
      pendingTraffic = true;
    }
    if (dirty || changed || engine.needsRedraw || pendingTraffic) {
      pendingTraffic = false;
      engine.render(0, dirty || changed, !dirty && changed, dt);
      dirty = false;
    }
    if (
      changed ||
      engine.needsRedraw ||
      traffic?.playing ||
      weather?.transitioning ||
      weather?.raining
    )
      wake();
  }
  wake();
  return {
    environment: engine.environment,
    pbr: engine.pbr,
    urban: engine.urban,
    traffic,
    weather,
    setScreenLight(patch: Partial<ScreenLight>) {
      engine.setScreenLight(patch);
      refresh();
    },
    art: engine.art,
    show(index: number) {
      refresh();
      return nav.show(index);
    },
    get orbit() {
      return nav.orbit;
    },
    get details() {
      return engine.details;
    },
    setLook(look: Look) {
      engine.setLook(look);
      refresh();
    },
    setDetail(enabled: boolean) {
      engine.setDetail(enabled);
      refresh();
    },
    setExposure(value: number) {
      engine.u.ev.value = value;
      refresh();
    },
    setQuality(mode: Quality) {
      engine.setQuality(mode);
      refresh();
    },
    dispose() {
      stopWeather?.();
      stopTraffic?.();
      stopUrban?.();
      stopPBR?.();
      unsubscribe();
      unwatch();
      disposed = true;
      observer.disconnect();
      intersection.disconnect();
      canvas.removeEventListener("webglcontextrestored", refresh);
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", resume);
      nav.dispose();
      engine.dispose();
    },
  };
}
