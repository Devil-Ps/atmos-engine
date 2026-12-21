// Compare identical production builds in the same browser. No real GPU is assumed.
import { chromium } from "playwright";
import { preview } from "vite";
import { existsSync } from "node:fs";
const browser = await chromium.launch({
  executablePath:
    process.env.CHROMIUM_PATH ||
    (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
  args: ["--enable-unsafe-swiftshader"],
});
try {
  for (const dir of process.argv.length > 2
    ? process.argv.slice(2)
    : ["dist"]) {
    const server = await preview({
      build: { outDir: dir },
      preview: { host: "127.0.0.1", port: 4188, strictPort: true },
    });
    try {
      const page = await browser.newPage({
        viewport: { width: 240, height: 416 },
        hasTouch: true,
        isMobile: true,
        reducedMotion: "reduce",
      });
      page.on("pageerror", (e) => console.error(e));
      page.on("console", (m) => {
        if (m.type() === "error") console.error(m.text());
      });
      await page.addInitScript(() => {
        // Step the app's own RAF at a fixed 60 Hz simulation time. Fence each measured
        // frame with readPixels, otherwise the CPU can just time the command queue.
        let pending = [],
          now = 0,
          draws = 0,
          triangles = 0;
        window.requestAnimationFrame = (fn) => pending.push(fn);
        for (const key of ["drawElements", "drawArrays"]) {
          const proto = WebGL2RenderingContext.prototype,
            fn = proto[key];
          proto[key] = function (...args) {
            draws++;
            if (args[0] === this.TRIANGLES)
              triangles += args[key === "drawElements" ? 1 : 2] / 3;
            return fn.apply(this, args);
          };
        }
        window.ready = () => pending.length > 0;
        window.measure = (move, dragX) => {
          const c = document.querySelector("canvas"),
            gl = c.getContext("webgl2");
          if (move)
            c.dispatchEvent(
              new PointerEvent("pointermove", {
                pointerId: 1,
                clientX: dragX,
                clientY: 100,
              }),
            );
          const work = pending;
          pending = [];
          if (!now) now = performance.now();
          now += 1000 / 60;
          draws = 0;
          triangles = 0;
          const start = performance.now();
          for (const fn of work) fn(now);
          gl.readPixels(
            0,
            0,
            1,
            1,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            new Uint8Array(4),
          );
          return {
            ms: performance.now() - start,
            draws,
            triangles,
            width: c.width,
            height: c.height,
          };
        };
      });
      await page.goto(
        "http://127.0.0.1:4188/?view=" + (process.env.ATMOS_VIEW || 1),
      );
      await page.waitForFunction(() => window.ready(), null, { polling: 100 });
      const result = await page.evaluate(async () => {
        const run = window.measure;
        run(false, 0);
        await new Promise((r) => setTimeout(r, 100));
        document.querySelector("#motion").click();
        run(false, 0);
        const out = {};
        for (const moving of [false, true]) {
          const samples = [];
          if (moving) {
            const c = document.querySelector("canvas");
            c.setPointerCapture = () => {};
            c.dispatchEvent(
              new PointerEvent("pointerdown", {
                pointerId: 1,
                clientX: 120,
                clientY: 100,
              }),
            );
          }
          for (let j = 0; j < 13; j++) {
            const sample = run(moving, 120 + (j % 2 ? 3 : -3));
            if (j >= 2) samples.push(sample);
          }
          samples.sort((a, b) => a.ms - b.ms);
          out[moving ? "drag" : "idle"] = samples[5];
        }
        return out;
      });
      console.log(dir, JSON.stringify(result));
      await page.close();
    } finally {
      await server.close();
    }
  }
} finally {
  await browser.close();
}
