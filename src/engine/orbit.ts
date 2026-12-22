import { MathUtils, Vector3, type PerspectiveCamera } from "three";
import type { Point } from "./batch";

export interface OrbitOptions {
  distance?: [number, number];
  azimuth?: [number, number]; // signed degrees from +Z toward +X, within [-180, 180]
  elevation?: [number, number]; // degrees above the horizon
  bounds?: { min: Point; max: Point };
  onChange?: () => void;
  damping?: number; // seconds, zero for immediate control
}

// Analytic orbit around a fixed world-space target. Limit radius along the
// camera ray, never clamp XYZ independently (that would move the focal point).
export class OrbitRig {
  private focus = new Vector3();
  private direction = new Vector3();
  private yaw: number;
  private pitch: number;
  private distance: number;
  private goalYaw: number;
  private goalPitch: number;
  private goalDistance: number;
  private minYaw = -Infinity;
  private maxYaw = Infinity;
  private minPitch: number;
  private maxPitch: number;
  private minDistance: number;
  private maxDistance: number;
  private initial: [number, number, number];
  constructor(
    eye: Point,
    target: Point,
    private options: OrbitOptions = {},
  ) {
    this.focus.set(...target);
    const d = this.direction.set(...eye).sub(this.focus);
    this.minPitch = MathUtils.degToRad(options.elevation?.[0] ?? 4);
    this.maxPitch = MathUtils.degToRad(options.elevation?.[1] ?? 88);
    [this.minDistance, this.maxDistance] = options.distance ?? [0.5, 80];
    if (!(
      this.minDistance > 0 &&
      this.maxDistance >= this.minDistance &&
      this.minPitch <= this.maxPitch &&
      this.minPitch > -Math.PI / 2 &&
      this.maxPitch < Math.PI / 2 &&
      d.length() > 0
    ))
      throw Error("Invalid orbit limits or camera");
    const bounds = options.bounds;
    if (bounds && target.some((v, i) => v < bounds.min[i] || v > bounds.max[i]))
      throw Error("Orbit focus outside bounds");
    if (options.azimuth) {
      const [low, high] = options.azimuth;
      if (!(low >= -180 && low <= high && high <= 180))
        throw Error("Invalid orbit azimuth");
      this.minYaw = MathUtils.degToRad(low);
      this.maxYaw = MathUtils.degToRad(high);
    }
    this.yaw = this.goalYaw = MathUtils.clamp(
      Math.atan2(d.x, d.z),
      this.minYaw,
      this.maxYaw,
    );
    this.pitch = this.goalPitch = MathUtils.clamp(
      Math.atan2(d.y, Math.hypot(d.x, d.z)),
      this.minPitch,
      this.maxPitch,
    );
    this.distance = this.goalDistance = MathUtils.clamp(
      d.length(),
      this.minDistance,
      this.maxDistance,
    );
    this.initial = [this.yaw, this.pitch, this.distance];
  }
  rotate(dx: number, dy: number) {
    this.options.onChange?.();
    this.goalYaw = MathUtils.clamp(this.goalYaw - dx, this.minYaw, this.maxYaw);
    this.goalPitch = MathUtils.clamp(
      this.goalPitch + dy,
      this.minPitch,
      this.maxPitch,
    );
  }
  zoom(ratio: number) {
    this.options.onChange?.();
    if (!Number.isFinite(ratio) || ratio <= 0) return;
    this.goalDistance = MathUtils.clamp(
      this.goalDistance * ratio,
      this.minDistance,
      this.maxDistance,
    );
  }
  reset() {
    this.options.onChange?.();
    [this.goalYaw, this.goalPitch, this.goalDistance] = this.initial;
    if (!this.options.azimuth)
      this.goalYaw +=
        Math.round((this.yaw - this.goalYaw) / (Math.PI * 2)) * Math.PI * 2;
  }
  step(camera: PerspectiveCamera, dt: number, force = false) {
    if (
      !force &&
      this.yaw === this.goalYaw &&
      this.pitch === this.goalPitch &&
      this.distance === this.goalDistance
    )
      return false;
    const tau = this.options.damping ?? 0.078;
    const k =
      force || tau <= 0
        ? 1
        : 1 - Math.exp(-Math.min(0.1, Math.max(0, dt)) / tau);
    const approach = (a: number, b: number) =>
      Math.abs(a - b) < 0.00008 ? b : a + (b - a) * k;
    this.yaw = approach(this.yaw, this.goalYaw);
    this.pitch = approach(this.pitch, this.goalPitch);
    this.distance = approach(this.distance, this.goalDistance);
    const d = this.direction.setFromSphericalCoords(
      1,
      Math.PI / 2 - this.pitch,
      this.yaw,
    );
    const bounds = this.options.bounds;
    let radius = this.distance;
    if (bounds)
      for (let i = 0; i < 3; i++) {
        const v = d.getComponent(i);
        if (Math.abs(v) > 1e-7)
          radius = Math.min(
            radius,
            ((v > 0 ? bounds.max : bounds.min)[i] -
              this.focus.getComponent(i)) /
              v,
          );
      }
    camera.position
      .copy(this.focus)
      .addScaledVector(d, Math.max(0.0001, radius));
    camera.lookAt(this.focus);
    return true;
  }
}
