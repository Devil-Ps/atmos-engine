import { PerspectiveCamera, Vector3, Euler, MathUtils } from "three";
import type { Point } from "./batch";
export type View = {
  name: string;
  eye: Point;
  target: Point;
  walkFrom?: number;
};
export function navigation(
  camera: PerspectiveCamera,
  canvas: HTMLCanvasElement,
  views: View[],
  canMove: (p: Vector3) => boolean,
) {
  const keys = new Set<string>();
  let walk = false,
    index = 0,
    drag: number | undefined,
    lastX = 0,
    lastY = 0;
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
  };
  function show(i: number) {
    index = (i + views.length) % views.length;
    const { eye, target } =
      views[walk ? (views[index].walkFrom ?? index) : index];
    camera.position.set(...eye);
    camera.lookAt(...target);
    const angles = new Euler().setFromQuaternion(camera.quaternion, "YXZ");
    yaw = angles.y;
    pitch = angles.x;
    orient();
    return { index, name: views[index].name };
  }
  show(0);
  canvas.addEventListener(
    "pointerdown",
    (e) => {
      if (drag !== undefined) return;
      canvas.setPointerCapture(e.pointerId);
      drag = e.pointerId;
      lastX = e.clientX;
      lastY = e.clientY;
    },
    options,
  );
  canvas.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerId !== drag) return;
      const s =
        1.65 / Math.max(320, Math.min(canvas.clientHeight, canvas.clientWidth));
      yaw += (e.clientX - lastX) * s;
      pitch = MathUtils.clamp(pitch + (e.clientY - lastY) * s, -1.43, 1.43);
      orient();
      lastX = e.clientX;
      lastY = e.clientY;
    },
    options,
  );
  canvas.addEventListener(
    "lostpointercapture",
    (e) => {
      if (drag === e.pointerId) drag = undefined;
    },
    options,
  );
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
    drag = undefined;
  }
  window.addEventListener("blur", stop, options);
  function step(dt: number) {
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
