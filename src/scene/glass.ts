import { CanvasTexture, LinearMipmapLinearFilter } from "three";

// One repeatable panel for the transoms, skylights and the transmitted sunlight.
// The copper strips and glass are drawn once. The leadwork costs no geometry.
export function glassPanel() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 768;
  const c = canvas.getContext("2d")!;
  c.scale(1.5, 1.5);
  const lead = "#29342e",
    sea = "#238589",
    aqua = "#76ccbe",
    gold = "#efac42",
    opal = "#fff0c1",
    amber = "#d35b28",
    blue = "#255170";
  c.strokeStyle = lead;
  c.lineWidth = 2.3;
  function shape(path: Path2D, color: string) {
    c.fillStyle = color;
    c.fill(path);
    c.stroke(path);
  }
  function disc(x: number, y: number, r: number, color: string) {
    const p = new Path2D();
    p.arc(x, y, r, 0, 2 * Math.PI);
    shape(p, color);
  }
  function rect(x: number, y: number, w: number, h: number, col: string) {
    const p = new Path2D();
    p.rect(x, y, w, h);
    shape(p, col);
  }
  function polygon(v: number[], color: string) {
    const path = new Path2D();
    path.moveTo(v[0], v[1]);
    for (let i = 2; i < v.length; i += 2) path.lineTo(v[i], v[i + 1]);
    path.closePath();
    shape(path, color);
  }
  c.translate(256, 256);
  rect(-256, -256, 512, 512, sea);
  for (let i = 0; i < 40; i++) {
    c.rotate(Math.PI / 20);
    const half = Math.tan(Math.PI / 40);
    polygon(
      [0, 0, 370, -370 * half, 370, 370 * half],
      [opal, "#efc880", "#f5e7ba", "#f9d89e"][i % 4],
    );
  }
  for (const [r, fill] of [
    [207, sea],
    [201, opal],
    [194, blue],
    [182, aqua],
  ] as const)
    disc(0, 0, r, fill);
  for (let i = 0; i < 32; i++) {
    c.rotate(Math.PI / 16);
    polygon(
      [0, 0, 181, -17.8, 181, 17.8],
      [aqua, opal, "#51acaa", "#c9e7c4"][i % 4],
    );
    polygon([42, -12, i % 2 ? 125 : 168, 0, 42, 12], i % 2 ? gold : opal);
    if (i % 2 === 0) disc(188, 0, 5, gold);
  }
  disc(0, 0, 87, blue);
  disc(0, 0, 80, gold);
  disc(0, 0, 72, amber);
  disc(0, 0, 64, "#ffba39");
  disc(0, 0, 55, "#fff196");
  for (let j = 0; j < 5; j++) {
    const p = new Path2D();
    const y = 13 + j * 20;
    p.moveTo(-256, y + 102);
    p.bezierCurveTo(-123, y + 108, -105, y - 10, 0, y + 10);
    p.bezierCurveTo(90, y + 22, 161, y + 122, 256, y + 48);
    p.lineTo(256, 256);
    p.lineTo(-256, 256);
    p.closePath();
    shape(p, [opal, sea, aqua, blue, "#509c94"][j]);
  }
  for (let i = 0; i < 4; i++) {
    c.rotate(Math.PI * 0.5);
    rect(-256, 215, 512, 41, blue);
    rect(-256, 215, 512, 6, gold);
    for (let j = -4; j < 4; j++) {
      const x = 54 * j + 27;
      polygon(
        [x - 26, 235, x, 224, x + 26, 235, x, 246],
        j % 2 === 0 ? aqua : opal,
      );
    }
    rect(-256, 248, 512, 7, gold);
  }
  for (let i = 0; i < 4; i++) {
    c.rotate(Math.PI * 0.5);
    polygon([224, 218, 218, 224, 99, 224, 224, 99], sea);
    polygon([214, 214, 137, 214, 214, 137], gold);
    disc(191, 191, 15, amber);
    disc(235, 235, 14, opal);
  }
  const texture = new CanvasTexture(canvas);
  texture.minFilter = LinearMipmapLinearFilter;
  texture.anisotropy = 2;
  return texture;
}
