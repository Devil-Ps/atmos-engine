import { recordParts, type DetailLevel } from "./lod";
import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
export type Point = [number, number, number];
export class Batch {
  private details: (DetailLevel[] | undefined)[] = [];
  private parts: T.BufferGeometry[] = [];
  add(
    g: T.BufferGeometry,
    p: Point,
    color: string,
    kind = 0,
    rot: Point = [0, 0, 0],
    levels?: DetailLevel[],
  ) {
    g.rotateX(rot[0]);
    g.rotateY(rot[1]);
    g.rotateZ(rot[2]);
    g.translate(...p);
    if (!g.attributes.position.array.every(Number.isFinite))
      throw Error(JSON.stringify([g.type, p, rot]));
    const n = g.attributes.position.count,
      data = new Float32Array(n * 4),
      c = new T.Color(color);
    for (let i = 0; i < n; i++) data.set([c.r, c.g, c.b, kind], 4 * i);
    g.setAttribute("surface", new T.BufferAttribute(data, 4));
    this.parts.push(g);
    this.details.push(levels);
    if (!g.index) g.setIndex(Array.from({ length: n }, (_, i) => i));
  }
  /** Append an already transformed, multi-material chunk. Batch owns it after this call. */
  addPacked(g: T.BufferGeometry, levels?: DetailLevel[]) {
    const a = g.attributes;
    if (
      !g.index ||
      !a.position?.count ||
      g.index.count % 3 ||
      Object.keys(a).length !== 4 ||
      Object.entries({ position: 3, normal: 3, uv: 2, surface: 4 }).some(
        ([key, size]) =>
          a[key]?.itemSize !== size ||
          a[key]?.count !== a.position.count ||
          !(a[key].array instanceof Float32Array) ||
          !a[key].array.every(Number.isFinite),
      ) ||
      !g.index.array.every((i) => i >= 0 && i < a.position.count)
    )
      throw Error(
        "Expected an indexed Atmos mesh with position, normal, uv and surface",
      );
    this.parts.push(g);
    this.details.push(levels);
  }
  box(p: Point, size: Point, c: string, k = 0, rot?: Point) {
    this.add(new T.BoxGeometry(...size), p, c, k, rot);
  }
  bar(a: Point, b: Point, r: number, c: string, k = 0, n = 8) {
    const d = new T.Vector3(...b).sub(new T.Vector3(...a));
    const g = new T.CylinderGeometry(r, r, d.length(), n, 1, r < 0.095);
    g.applyQuaternion(
      new T.Quaternion().setFromUnitVectors(
        new T.Vector3(0, 1, 0),
        d.normalize(),
      ),
    );
    this.add(
      g,
      [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2],
      c,
      k,
    );
  }
  finish() {
    const geometry = mergeGeometries(this.parts);
    recordParts(geometry, this.parts, this.details);
    this.details = [];
    this.parts.forEach((g) => g.dispose());
    this.parts = [];
    return geometry;
  }
}
