import {
  Matrix4,
  Vector4,
  type PerspectiveCamera,
  type WebGLRenderTarget,
} from "three";

// Bound the reflected pass to the area the horizontal water can actually sample.
// Near-plane intersections matter when looking down from the side of the pool.
export function poolScissor({
  width,
  length,
  level,
}: {
  width: number;
  length: number;
  level: number;
}) {
  const matrix = new Matrix4();
  const corners = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ].map(([x, z]) => new Vector4((x * width) / 2, level, (z * length) / 2, 1));
  const points = corners.map((p) => p.clone());
  const cross = new Vector4();
  return (camera: PerspectiveCamera, target: WebGLRenderTarget) => {
    camera.updateMatrixWorld();
    matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    let x0 = 1,
      x1 = 0,
      y0 = 1,
      y1 = 0;
    function extend(p: Vector4) {
      const x = 0.5 + (0.5 * p.x) / p.w,
        y = 0.5 - (0.5 * p.y) / p.w;
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
    }
    for (let i = 0; i < 4; i++) points[i].copy(corners[i]).applyMatrix4(matrix);
    for (let i = 0; i < 4; i++) {
      const a = points[i],
        b = points[(i + 1) % 4];
      if (a.w >= camera.near) extend(a);
      if ((a.w < camera.near) !== (b.w < camera.near)) {
        extend(cross.lerpVectors(a, b, (camera.near - a.w) / (b.w - a.w)));
      }
    }
    // Reject offscreen bounds before adding the wave margin.
    if (x0 >= 1 || y0 >= 1 || x1 <= 0 || y1 <= 0) return false;
    if (x1 <= x0 || y1 <= y0) return false;
    const { z: w, w: h } = target.viewport;
    // Maximum wave displacement is 0.040 UV horizontally and 0.060 vertically.
    const left = Math.max(0, Math.floor((x0 - 0.045) * w) - 2);
    const bottom = Math.max(0, Math.floor((y0 - 0.065) * h) - 2);
    const right = Math.min(w, Math.ceil((x1 + 0.045) * w) + 2);
    const top = Math.min(h, Math.ceil((y1 + 0.065) * h) + 2);
    target.scissor.set(left, bottom, right - left, top - bottom);
    target.scissorTest = true;
    return true;
  };
}
