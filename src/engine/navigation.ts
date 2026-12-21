import { OrbitRig, type OrbitOptions } from "./orbit";
import { PerspectiveCamera, Vector3, Euler, MathUtils } from "three";
import type { Point } from "./batch";
export type View = {
  name: string;
  eye: Point;
  target: Point;
  walkFrom?: number;
  orbit?: OrbitOptions;
};
export function navigation(
  camera: PerspectiveCamera,
  canvas: HTMLCanvasElement,
  views: View[],
  canMove: (p: Vector3) => boolean,
  invalidate?: () => void,
) {
  const keys = new Set<string>();
  let walk = false,
    index = 0,
    orbit: OrbitRig | undefined;
  const pointers = new Map<number, { x: number; y: number }>();
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let yaw = 0,
    pitch = 0,
    stickX = 0,
    stickY = 0,
    dirty = true;
  const event = new AbortController(),
    options = { signal: event.signal };
  const orient = () => {
    camera.rotation.set(pitch, yaw, 0, "YXZ");
    dirty = true;
    invalidate?.();
  };
  function show(i: number) {
    index = (i + views.length) % views.length;
    const { eye, target } =
      views[walk ? (views[index].walkFrom ?? index) : index];
    pointers.clear();
    const opts = views[index].orbit;
    orbit =
      !walk && opts
        ? new OrbitRig(eye, target, {
            ...opts,
            onChange: invalidate ?? opts.onChange,
            damping: reduced.matches ? 0 : opts.damping,
          })
        : undefined;
    camera.position.set(...eye);
    camera.lookAt(...target);
    const angles = new Euler().setFromQuaternion(camera.quaternion, "YXZ");
    yaw = angles.y;
    pitch = angles.x;
    orient();
    orbit?.step(camera, 0, true);
    return { index, name: views[index].name };
  }
  show(0);
  canvas.addEventListener(
    "pointerdown",
    (e) => {
      if (pointers.size >= (orbit ? 2 : 1)) return;
      canvas.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    },
    options,
  );
  canvas.addEventListener(
    "pointermove",
    (e) => {
      const p = pointers.get(e.pointerId);
      if (!p) return;
      const s =
        1.65 / Math.max(320, Math.min(canvas.clientHeight, canvas.clientWidth));
      const dx = (e.clientX - p.x) * s,
        dy = (e.clientY - p.y) * s;
      if (orbit && pointers.size === 2) {
        for (const q of pointers.values())
          if (q !== p) {
            const start = Math.hypot(p.x - q.x, p.y - q.y),
              end = Math.hypot(e.clientX - q.x, e.clientY - q.y);
            if (start > 5 && end > 5) orbit.zoom(start / end);
          }
      } else if (orbit) orbit.rotate(dx, dy);
      else {
        yaw += dx;
        pitch = MathUtils.clamp(pitch + dy, -1.43, 1.43);
        orient();
      }
      p.x = e.clientX;
      p.y = e.clientY;
    },
    options,
  );
  const release = (e: PointerEvent) => {
    pointers.delete(e.pointerId);
  };
  canvas.addEventListener("lostpointercapture", release, options);
  canvas.addEventListener("pointerup", release, options);
  canvas.addEventListener("pointercancel", release, options);
  canvas.addEventListener(
    "wheel",
    (e) => {
      if (!orbit || e.ctrlKey) return;
      e.preventDefault();
      const unit =
        e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? canvas.clientHeight : 1;
      orbit.zoom(
        Math.exp(MathUtils.clamp(e.deltaY * unit * 0.0012, -0.65, 0.65)),
      );
    },
    { ...options, passive: false },
  );
  canvas.addEventListener("dblclick", () => orbit?.reset(), options);
  window.addEventListener(
    "keydown",
    (e) => {
      if (walk && !e.altKey && !e.metaKey && !e.ctrlKey) keys.add(e.code);
    },
    options,
  );
  window.addEventListener("keyup", (e) => keys.delete(e.code), options);
  function stop() {
    keys.clear();
    stickX = stickY = 0;
    pointers.clear();
  }
  window.addEventListener("blur", stop, options);
  function step(dt: number) {
    if (orbit?.step(camera, dt)) dirty = true;
    if (walk) {
      const key = (s: string) => Number(keys.has(s));
      const x = key("KeyD") - key("KeyA") + stickX;
      const z = key("KeyS") - key("KeyW") + stickY;
      const speed = (Math.min(dt, 0.075) * 3) / Math.max(1, Math.hypot(x, z));
      if (x || z) {
        const p = camera.position.clone();
        p.x += (Math.cos(yaw) * x + Math.sin(yaw) * z) * speed;
        if (canMove(p)) camera.position.x = p.x;
        p.x = camera.position.x;
        p.z += (Math.cos(yaw) * z - Math.sin(yaw) * x) * speed;
        if (canMove(p)) camera.position.z = p.z;
        dirty = true;
      }
    }
    const moved = dirty;
    dirty = false;
    return moved;
  }
  return {
    show,
    step,
    get index() {
      return index;
    },
    get orbit() {
      return orbit;
    },
    get walking() {
      return walk;
    },
    setWalk(on: boolean) {
      stop();
      walk = on;
      if (!on || views[index].walkFrom !== undefined) show(index);
    },
    stick(x: number, y: number) {
      stickX = x;
      stickY = y;
    },
    dispose() {
      event.abort();
    },
  };
}
