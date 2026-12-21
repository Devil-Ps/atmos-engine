import * as T from "three";

export interface DetailOptions {
  /** Target silhouette error in physical pixels. Set to zero for full meshes. */
  errorPixels?: number;
  cull?: boolean;
}
export interface DetailLevel {
  /** Triangle indices in the original part's vertex space. */
  indices: ArrayLike<number>;
  errorMeters: number;
}
type Part = { bounds: T.Sphere; levels: DetailLevel[] };
const layouts = new WeakMap<T.BufferGeometry, Part[]>();

// Collapse regular parametric rings, keeping the original seam vertices, UVs,
// cap normals and winding. Measure midpoint displacement on the actual mesh.
function simplify(g: T.BufferGeometry): DetailLevel[] {
  let columns = 0,
    rows = 0,
    caps = 0;
  if (g instanceof T.CylinderGeometry) {
    const p = g.parameters;
    columns = p.radialSegments;
    rows = p.heightSegments;
    if (!p.openEnded)
      caps = Number(p.radiusTop > 0) + Number(p.radiusBottom > 0);
  } else if (g instanceof T.TorusGeometry) {
    columns = g.parameters.tubularSegments;
    rows = g.parameters.radialSegments;
  } else if (g instanceof T.TubeGeometry) {
    columns = g.parameters.radialSegments;
    rows = g.parameters.tubularSegments;
  } else if (g instanceof T.SphereGeometry) {
    columns = g.parameters.widthSegments;
    rows = g.parameters.heightSegments;
  } else return [];
  const pos = g.attributes.position;
  if ((columns + 1) * (rows + 1) + caps * (columns * 2 + 1) !== pos.count)
    return [];
  const options: DetailLevel[] = [];
  const a = new T.Vector3(),
    b = new T.Vector3(),
    mid = new T.Vector3();
  for (const step of [2, 4]) {
    // Only simplify along the circumference for tubes, preserving their path.
    const dx = columns >= 4 * step ? step : 1;
    const dy =
      (g instanceof T.TorusGeometry || g instanceof T.SphereGeometry) &&
      rows >= 4 * step
        ? step
        : 1;
    if (dx === 1 && dy === 1) continue;
    const map = new Uint32Array(pos.count);
    let xError = 0,
      yError = 0;
    const chord = (i: number, offset: number, stride: number, span: number) => {
      a.fromBufferAttribute(pos, i - offset * stride);
      b.fromBufferAttribute(pos, i + (span - offset) * stride);
      return mid
        .fromBufferAttribute(pos, i)
        .distanceTo(a.lerp(b, offset / span));
    };
    for (let y = 0; y <= rows; y++)
      for (let x = 0; x <= columns; x++) {
        const i = y * (columns + 1) + x;
        const ox = x === columns ? 0 : x % dx,
          oy = y === rows ? 0 : y % dy;
        map[i] = i - ox - oy * (columns + 1);
        if (ox)
          xError = Math.max(
            xError,
            chord(i, ox, 1, Math.min(dx, columns - x + ox)),
          );
        if (oy)
          yError = Math.max(
            yError,
            chord(i, oy, columns + 1, Math.min(dy, rows - y + oy)),
          );
      }
    for (let j = 0; j < caps; j++) {
      const start = (columns + 1) * (rows + 1) + j * (columns * 2 + 1);
      for (let x = 0; x < columns; x++) map[start + x] = start;
      for (let x = 0; x <= columns; x++)
        map[start + columns + x] =
          start + columns + x - (x === columns ? 0 : x % dx);
    }
    const original = g.index!.array,
      indices: number[] = [];
    for (let i = 0; i < original.length; i += 3) {
      const x = map[original[i]],
        y = map[original[i + 1]],
        z = map[original[i + 2]];
      if (x !== y && y !== z && z !== x) indices.push(x, y, z);
    }
    if (
      indices.length > 0 &&
      indices.length < (options.at(-1)?.indices.length ?? original.length)
    )
      options.push({ indices, errorMeters: xError + yError });
  }
  return options;
}

// LOD metadata lives outside the serializable mesh. Full-resolution geometry
// is unchanged for offline tools, ray tests and static shadow maps.
export function recordParts(
  merged: T.BufferGeometry,
  parts: T.BufferGeometry[],
  custom: (DetailLevel[] | undefined)[],
) {
  let vertex = 0,
    index = 0;
  const layout: Part[] = [];
  for (const [i, g] of parts.entries()) {
    g.computeBoundingSphere();
    const base = merged.index!.array.subarray(index, index + g.index!.count);
    const levels: DetailLevel[] = [{ indices: base, errorMeters: 0 }];
    for (const option of custom[i] ?? simplify(g)) {
      const { indices, errorMeters } = option;
      if (
        indices.length % 3 ||
        !indices.length ||
        indices.length >= levels.at(-1)!.indices.length ||
        !Number.isFinite(errorMeters) ||
        errorMeters < levels.at(-1)!.errorMeters
      )
        throw Error("Invalid LOD level");
      const global = Uint32Array.from(indices, (j) => {
        if (!Number.isInteger(j) || j < 0 || j >= g.attributes.position.count)
          throw Error("Invalid LOD index");
        return j + vertex;
      });
      levels.push({ indices: global, errorMeters });
    }
    layout.push({ bounds: g.boundingSphere!, levels });
    vertex += g.attributes.position.count;
    index += base.length;
  }
  layouts.set(merged, layout);
}

// One draw per pass. Two index streams share the original vertex attributes;
// the mirrored frustum can see objects behind the primary camera.
export function detailStream(
  source: T.BufferGeometry,
  settings: DetailOptions = {},
) {
  const parts = layouts.get(source);
  if (!parts || !source.index) return;
  const geometry = new T.BufferGeometry();
  for (const [name, attribute] of Object.entries(source.attributes))
    geometry.setAttribute(name, attribute);
  const index = source.index.clone().setUsage(T.DynamicDrawUsage);
  geometry.setIndex(index);
  const choices = new Int16Array(parts.length).fill(-2);
  const frustum = new T.Frustum(),
    vp = new T.Matrix4(),
    center = new T.Vector3();
  const total = index.count / 3;
  const stats = { total, triangles: total, coarse: 0, culled: 0 };
  return {
    geometry,
    stats,
    update(
      camera: T.PerspectiveCamera,
      height: number,
      budget = settings.errorPixels ?? 0.72,
      enabled = true,
    ) {
      camera.updateMatrixWorld();
      vp.copy(camera.projectionMatrix);
      vp.elements[0] *= 0.99;
      vp.elements[5] *= 0.99;
      frustum.setFromProjectionMatrix(vp.multiply(camera.matrixWorldInverse));
      const focal = 0.5 * height * camera.projectionMatrix.elements[5];
      let changed = false;
      stats.culled = stats.coarse = 0;
      for (let i = 0; i < parts.length; i++) {
        const { bounds, levels } = parts[i];
        let choice = 0;
        if (
          enabled &&
          settings.cull !== false &&
          !frustum.intersectsSphere(bounds)
        ) {
          choice = -1;
          stats.culled++;
        } else if (enabled && levels.length > 1 && budget > 0) {
          center.copy(bounds.center).applyMatrix4(camera.matrixWorldInverse);
          const z = Math.max(camera.near, -center.z - bounds.radius);
          const permitted = (budget * z) / focal;
          for (let l = 1; l < levels.length; l++) {
            // A coarser level must cross the lower threshold before switching.
            if (
              levels[l].errorMeters >
              permitted * (choices[i] >= l ? 1 : 0.82)
            )
              break;
            choice = l;
          }
          if (choice > 0) stats.coarse++;
        }
        if (choice !== choices[i]) {
          changed = true;
          choices[i] = choice;
        }
      }
      if (changed) {
        let count = 0;
        for (let i = 0; i < parts.length; i++)
          if (choices[i] >= 0) {
            const a = parts[i].levels[choices[i]].indices;
            index.array.set(a, count);
            count += a.length;
          }
        geometry.setDrawRange(0, count);
        index.clearUpdateRanges();
        if (count) index.addUpdateRange(0, count);
        index.needsUpdate = true;
        stats.triangles = count / 3;
      }
      return changed;
    },
    dispose() {
      geometry.dispose();
    },
  };
}
