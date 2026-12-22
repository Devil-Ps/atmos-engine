// This module can compile a plain JSON plan in Node, with no canvas or DOM.
import {
  mountSpace,
  OrbitRig,
  environments,
  filmLooks,
  screenLightSettings,
  weatherPresets,
  createUrbanController,
  createTrafficController,
} from "./atmos.js";
import { buildCity, cityMaterials, cityTraffic } from "./city-assets.js";
import { createDistrict, cityViews, cityLight } from "./district.js";

function blockViews() {
  const orbit = { distance: [20, 53], elevation: [36, 87] };
  return [
    { name: "街区", eye: [17, 26, 24], target: [-4, 4, -5], orbit },
    { name: "鸟瞰", eye: [1, 45, 5], target: [0, 0, 0], orbit },
  ];
}

export function createCityScene(plan = {}) {
  if (
    !plan ||
    typeof plan !== "object" ||
    Array.isArray(plan) ||
    (plan.version !== undefined && plan.version !== 1)
  )
    throw Error("Expected a version 1 city plan");
  const {
    items,
    seed,
    sky = "afternoon",
    weather = "afterRain",
    quality = "auto",
    textures = "auto",
    film = "coast",
    reflections = true,
    screenLight = {},
    animated = true,
  } = plan;
  const palma = plan.preset === "palma";
  if (
    (plan.preset !== undefined && !palma) ||
    (palma && items !== undefined) ||
    (!palma && (!Array.isArray(items) || !items.length))
  )
    throw Error("Use preset palma OR a nonempty items array");
  if (
    !Object.hasOwn(cityLight, sky) ||
    !Object.hasOwn(filmLooks, film) ||
    !Object.hasOwn(weatherPresets, weather)
  )
    throw Error("Invalid sky, film or weather");
  if (
    !["auto", "eco", "high"].includes(quality) ||
    typeof animated !== "boolean" ||
    typeof reflections !== "boolean"
  )
    throw Error("Invalid city quality, animated or reflections");
  if (
    screenLight !== false &&
    (!screenLight ||
      typeof screenLight !== "object" ||
      Array.isArray(screenLight))
  )
    throw Error("Invalid screenLight");
  const fill =
    screenLight === false ? undefined : screenLightSettings(screenLight);
  if (
    plan.urban !== undefined &&
    (!plan.urban || Array.isArray(plan.urban) || typeof plan.urban !== "object")
  )
    throw Error("Invalid urban settings");
  const urban = createUrbanController(plan.urban).read();
  const traffic =
    plan.traffic === undefined ? (palma ? {} : false) : plan.traffic;
  if (
    traffic !== false &&
    (!traffic || typeof traffic !== "object" || Array.isArray(traffic))
  )
    throw Error("Expected a traffic object or false");
  const views =
    plan.views === undefined
      ? palma
        ? structuredClone(cityViews)
        : blockViews()
      : plan.views;
  if (!Array.isArray(views) || !views.length)
    throw Error("Expected at least one view");
  for (const [i, view] of views.entries()) {
    if (
      !view ||
      typeof view.name !== "string" ||
      !view.name.trim() ||
      [view.eye, view.target].some(
        (v) => !Array.isArray(v) || v.length !== 3 || !v.every(Number.isFinite),
      )
    )
      throw Error("Invalid views[" + i + "]");
    if (view.orbit !== undefined) {
      const orbit = view.orbit;
      if (!orbit || typeof orbit !== "object" || Array.isArray(orbit))
        throw Error("Invalid orbit");
      for (const key of ["distance", "azimuth", "elevation"]) {
        const pair = orbit[key];
        if (
          pair !== undefined &&
          (!Array.isArray(pair) ||
            pair.length !== 2 ||
            !pair.every(Number.isFinite))
        )
          throw Error("Invalid orbit " + key);
      }
      if (
        orbit.damping !== undefined &&
        (!Number.isFinite(orbit.damping) || orbit.damping < 0)
      )
        throw Error("Invalid orbit damping");
    }
    new OrbitRig(view.eye, view.target, view.orbit);
  }
  if (
    plan.gi !== undefined &&
    (typeof plan.gi !== "boolean" ||
      (plan.gi && (!palma || (seed ?? 208) !== 208)))
  )
    throw Error("Baked GI requires the original Palma scene");
  const maps = quality === "eco" && textures === "auto" ? "compact" : textures;
  const scene = palma
    ? createDistrict({
        seed,
        urban,
        traffic,
        textures: maps,
        gi: plan.gi ?? true,
      })
    : {
        ...cityMaterials(urban, maps),
        geometry: buildCity(items, { seed }),
        traffic: traffic ? cityTraffic(traffic) : undefined,
        lighting: {
          sun: [-1, 0.65, 0.36],
          room: [96, 27, 96],
          sunPower: 2.5,
          ambient: 0.77,
          exposure: 0.83,
          shadowRadius: 0.67,
          fogDensity: 0.002,
        },
        environment: { ...environments.afternoon },
        lens: { fov: 42, portraitFov: 57, far: 210 },
        look: { film },
      };
  if (scene.traffic) createTrafficController(scene.traffic);
  if (reflections) scene.pbr.reflection = { width: 116, length: 116, level: 0 };
  scene.look.film = film;
  scene.environment.hour = cityLight[sky].hour;
  scene.weather = { preset: weather, animated };
  scene.screenLight = fill;
  return { scene, views, quality };
}

export function mountCity(canvas, plan) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const { scene, views, quality } = createCityScene({
    ...plan,
    animated: plan.animated ?? !reduced,
  });
  if (reduced && scene.traffic) scene.traffic.playing = false;
  return mountSpace(canvas, scene, views, quality);
}
