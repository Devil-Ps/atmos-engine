import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, mkdirSync } from "node:fs";
import { chromium } from "playwright";
import { preview } from "vite";

test(
  "PBR studio renders reflections, shares settings, and supports touch editing",
  { timeout: 300000 },
  async (t) => {
    const server = await preview({
      configFile: false,
      publicDir: false,
      build: { outDir: "web3d-kit" },
      preview: { host: "127.0.0.1", port: 4191, strictPort: true },
    });
    t.after(() => server.httpServer.close());
    const browser = await chromium.launch({
      executablePath:
        process.env.CHROMIUM_PATH ||
        (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
      args: ["--enable-unsafe-swiftshader"],
    });
    t.after(() => browser.close());
    const p = await browser.newPage({
      viewport: { width: 1040, height: 700 },
      reducedMotion: "reduce",
      hasTouch: true,
    });
    p.setDefaultTimeout(90000);
    const errors = [],
      requests = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error" || m.text().includes("GL_INVALID"))
        errors.push(m.text().slice(0, 800));
    });
    p.on("request", (r) => requests.push(r.url()));
    await p.addInitScript(() => {
      const gl = WebGL2RenderingContext.prototype,
        draw = gl.drawElements,
        link = gl.linkProgram;
      window.passes = [];
      window.linkCount = 0;
      gl.linkProgram = function (...args) {
        // The first mobile edit also initializes the low-resolution screen copy.
        // Count both material programs separately from post-processing.
        if (
          this.getAttachedShaders(args[0]).some((s) =>
            this.getShaderSource(s).includes("pbrBase["),
          )
        )
          window.linkCount++;
        return link.apply(this, args);
      };
      gl.drawElements = function (...args) {
        if (args[1] > 1000)
          window.passes.push(this.getParameter(this.VIEWPORT)[2]);
        return draw.apply(this, args);
      };
    });
    await p.goto("http://127.0.0.1:4191/materials.html");
    await p.waitForSelector("[data-ready]");
    mkdirSync("test-results", { recursive: true });
    const settle = () =>
      p.evaluate(
        () =>
          new Promise((resolve) => {
            let frames = 6;
            function step() {
              if (--frames) requestAnimationFrame(step);
              else resolve();
            }
            step();
          }),
      );
    const capture = async (name) => {
      await settle();
      const bytes = await p.screenshot({
        type: "jpeg",
        quality: 92,
        path: "test-results/" + name + ".jpg",
      });
      assert.ok(bytes.length > 20000);
      assert.deepEqual(errors, []);
    };
    await capture("materials");
    assert.deepEqual(
      requests
        .filter((x) => x.endsWith(".webp"))
        .map((x) => x.split("/").pop()),
      ["surface.webp"],
    );
    assert.equal(await p.locator("#strip button").count(), 7);
    const width = await p.locator("canvas").evaluate((c) => c.width);
    assert.ok(
      await p.evaluate(
        (w) =>
          window.passes.includes(w) &&
          window.passes.includes(Math.floor(0.415 * w)),
        width,
      ),
    );
    const programs = await p.evaluate(() => window.linkCount);
    assert.equal(programs, 2);
    const original = await p.inputValue("#roughness-n");
    await p.fill("#roughness-n", "0.45");
    await p.press("#roughness-n", "Enter");
    assert.equal(await p.inputValue("#roughness"), "0.45");
    await p.click("#undo");
    assert.equal(await p.inputValue("#roughness-n"), original);
    await p.click("#redo");
    assert.equal(await p.inputValue("#roughness-n"), "0.45");
    const [download] = await Promise.all([
      p.waitForEvent("download"),
      p.click("#one"),
    ]);
    const file = await download.path(),
      data = JSON.parse(readFileSync(file));
    assert.equal(data.material.roughness, 0.45);
    assert.equal(data.name, "carPaint");
    await p.click("#restore");
    assert.equal(await p.inputValue("#roughness-n"), original);
    const upload = (data) =>
      p.setInputFiles("#file", {
        name: "profile.json",
        mimeType: "application/json",
        buffer: Buffer.from(JSON.stringify(data)),
      });
    await upload(data);
    await p.getByText("已导入材质").waitFor();
    assert.equal(await p.inputValue("#roughness-n"), "0.45");
    await upload({ version: 1, surfaces: {} });
    await p.getByText(/材质文件无效/).waitFor();
    assert.equal(await p.inputValue("#roughness-n"), "0.45");
    await settle();
    assert.equal(await p.evaluate(() => window.linkCount), programs);
    assert.ok(
      await p.evaluate(
        (w) => window.passes.includes(Math.round(0.73 * w)),
        width,
      ),
    );
    await p.tap("[data-material=glass]");
    assert.equal(await p.inputValue("#surfaceName"), "glass");
    assert.equal(await p.getAttribute("#macro", "aria-pressed"), "true");
    assert.ok(await p.isHidden("#metalness"));
    assert.ok(await p.isVisible("#transmission"));
    await p.selectOption("#quality", "eco");
    await p.selectOption("#sky", "sunset");
    await p.setViewportSize({ width: 390, height: 844 });
    await p.tap("#aerial");
    await capture("materials-aerial");
    await p.tap("#edit");
    assert.ok(await p.isVisible("#editor"));
    await p.selectOption("#surfaceName", "puddle");
    assert.ok(await p.isVisible("#coverage"));
    await p.tap("#close");
    await p.tap("#wide");
    await capture("materials-mobile");
    await p.setViewportSize({ width: 320, height: 568 });
    await p.tap("#edit");
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await p.tap("#close");
    assert.deepEqual(errors, []);
  },
);

test(
  "mixed legacy and PBR geometry drops dry reflections without losing glass",
  { timeout: 90000 },
  async (t) => {
    const server = await preview({
      configFile: false,
      publicDir: false,
      build: { outDir: "web3d-kit" },
      preview: { host: "127.0.0.1", port: 4192, strictPort: true },
    });
    t.after(() => server.httpServer.close());
    const browser = await chromium.launch({
      executablePath:
        process.env.CHROMIUM_PATH ||
        (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
      args: ["--enable-unsafe-swiftshader"],
    });
    t.after(() => browser.close());
    const page = await browser.newPage({
      viewport: { width: 320, height: 240 },
    });
    const errors = [];
    page.on("console", (m) => {
      if (m.type() === "error" || m.text().includes("GL_INVALID"))
        errors.push(m.text().slice(0, 640));
    });
    await page.route("**/fixture.html", (r) =>
      r.fulfill({
        contentType: "text/html",
        body: '<canvas style="width:240px;height:160px"></canvas><link rel="icon" href="data:,">',
      }),
    );
    await page.goto("http://127.0.0.1:4192/fixture.html");
    const result = await page.evaluate(async () => {
      const { Batch, pbrIds, finishes, createRenderer } =
        await import("/atmos.js");
      const b = new Batch();
      b.box([0, -0.1, 0], [8, 0.2, 8], "#ffffff", pbrIds.puddle);
      b.box([0, 1, -1], [3, 2, 0.3], "#ee6644", finishes.plaster);
      b.box([0, 1, 0.5], [1.5, 1.5, 0.05], "#ffffff", pbrIds.glass);
      const canvas = document.querySelector("canvas");
      const r = await createRenderer(canvas, {
        geometry: b.finish(),
        lighting: { room: [8, 5, 8], sun: [-1, 1, 1] },
        materials: {
          age: "materials/age.webp",
          relief: "materials/relief.webp",
        },
        pbr: {
          map: "materials/surface.webp",
          reflection: { level: 0, width: 8, length: 8 },
        },
      });
      r.setQuality("eco");
      r.camera.position.set(0, 1.4, 3);
      r.camera.lookAt(0, 0.8, 0);
      function shot() {
        r.render(0, true);
        return {
          reflection: !!r.details.reflection,
          frame: canvas.toDataURL(),
        };
      }
      const wet = shot();
      r.pbr.set("puddle", { wetness: 0 });
      const dry = shot();
      r.pbr.set("glass", { transmission: 0 });
      const opaque = shot();
      r.dispose();
      return [
        wet.reflection,
        dry.reflection,
        wet.frame !== dry.frame,
        dry.frame !== opaque.frame,
      ];
    });
    assert.deepEqual(errors, []);
    assert.deepEqual(result, [true, false, true, true]);
  },
);
