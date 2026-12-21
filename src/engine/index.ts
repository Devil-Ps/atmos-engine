// Public entry for the standalone browser bundle and for TypeScript consumers.
export { Batch, type Point } from "./batch";
export { TorusGeometry, SphereGeometry, CylinderGeometry } from "three";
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
  const nav = navigation(engine.camera, canvas, views, () => false);
  let dirty = true,
    raf = 0;
  const refresh = () => {
    dirty = true;
  };
  document.addEventListener("visibilitychange", refresh);
  function frame() {
    if (!document.hidden) {
      const changed = nav.step(0);
      if (dirty || changed || engine.needsRedraw) {
        engine.render(0, dirty || changed, !dirty && changed);
        dirty = false;
      }
    }
    raf = requestAnimationFrame(frame);
  }
  frame();
  return {
    show(index: number) {
      dirty = true;
      return nav.show(index);
    },
    setExposure(value: number) {
      engine.u.ev.value = value;
      dirty = true;
    },
    setQuality(mode: Quality) {
      engine.setQuality(mode);
      dirty = true;
    },
    dispose() {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", refresh);
      nav.dispose();
      engine.dispose();
    },
  };
}
