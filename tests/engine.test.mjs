import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, mkdirSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { chromium } from "playwright";
import { createServer, preview } from "vite";
import { PerspectiveCamera, WebGLRenderTarget } from "three";

test("reflection skips offscreen water and clips across the near plane", async () => {
  const server = await createServer({
    optimizeDeps: { noDiscovery: true, include: [] },
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
  });
  const target = new WebGLRenderTarget(320, 320);
  try {
    const { poolScissor } = await server.ssrLoadModule(
      "/src/engine/reflection.ts",
    );
    const visible = poolScissor({ width: 4, length: 8, level: 0 });
    const camera = new PerspectiveCamera(60, 1, 0.05, 90);
    for (const x of [-12, 12]) {
      camera.position.set(x, 1, 6);
      assert.equal(visible(camera, target), false);
    }
    camera.position.set(0, 1, -6);
    assert.equal(visible(camera, target), false);
    camera.position.set(0, 1, 0);
    assert.equal(visible(camera, target), true);
    assert.equal(target.scissor.z, 320);
    assert.ok(target.scissor.w > 0 && target.scissor.w < 320);
    camera.lookAt(0, 5, -1);
    assert.equal(visible(camera, target), false);
  } finally {
    target.dispose();
    await server.close();
  }
});

test("TAA restores the projection, bounds work, and resets on cuts", async () => {
  const server = await createServer({
    optimizeDeps: { noDiscovery: true, include: [] },
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
  });
  try {
    const { TemporalHistory, temporalSamples } = await server.ssrLoadModule(
      "/src/engine/antialias.ts",
    );
    const taa = new TemporalHistory();
    const camera = new PerspectiveCamera(64, 1, 0.05, 90);
    const original = camera.projectionMatrix.clone();
    for (const [mobile, high, n] of [
      [true, false, 3],
      [false, false, 5],
      [false, true, 9],
    ]) {
      assert.equal(temporalSamples(mobile, high), n);
      taa.reset(true);
      let sumX = 0,
        sumY = 0;
      for (let j = 0; j < n; j++) {
        taa.begin(camera, 320, 480, n, false);
        const u = taa.uniforms;
        assert.notEqual(taa.target.texture, u.historyMap.value);
        assert.equal(u.historyWeight.value, j / (j + 1));
        sumX += u.jitter.value.x;
        sumY += u.jitter.value.y;
        taa.finish(camera);
        assert.ok(camera.projectionMatrix.equals(original));
        assert.equal(taa.pending, j < n - 1);
      }
      assert.equal(sumX, 0);
      assert.equal(sumY, 0);
      camera.rotateY(0.035);
      taa.begin(camera, 320, 480, n, true);
      assert.equal(taa.uniforms.reproject.value, 1);
      assert.ok(taa.uniforms.historyWeight.value > 0);
      taa.finish(camera);
      taa.reset();
      taa.begin(camera, 320, 480, n, true);
      assert.equal(taa.uniforms.historyWeight.value, 0);
      taa.finish(camera);
    }
    taa.dispose();
  } finally {
    await server.close();
  }
});

test("baked volume contains spatially varying indirect illumination", () => {
  const bytes = readFileSync("public/midi.rgb");
  assert.equal(bytes.length, 19 * 10 * 37 * 4);
  for (let i = 0; i < 3; i++)
    assert.ok(new Set(bytes.filter((_, j) => j % 4 === i)).size > 75);
});

test("visibility covers the hall and packed materials fit the download budget", () => {
  const field = gunzipSync(readFileSync("public/midi.visibility"));
  assert.equal(field.length, 128 * 64 * 256);
  const sample = (x, y, z) => field[x + 128 * (y + 64 * z)];
  assert.ok(sample(64, 32, 128) > sample(0, 1, 0));
  const data = ["age", "relief"].map((name) =>
    readFileSync("public/materials/" + name + ".webp"),
  );
  for (const bytes of data)
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
  assert.ok(data[0].length + data[1].length < 400 * 1024);
});
test(
  "browser renders the room, view controls, settings and touch walk mode",
  { timeout: 360000 },
  async (t) => {
    const server = await preview({
      preview: { host: "127.0.0.1", port: 4175, strictPort: true },
    });
    t.after(() => server.httpServer.close());
    const browser = await chromium.launch({
      executablePath:
        process.env.CHROMIUM_PATH ||
        (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
      args: ["--enable-unsafe-swiftshader"],
    });
    t.after(() => browser.close());
    const errors = [];
    mkdirSync("test-results", { recursive: true });
    const page = await browser.newPage({
      viewport: { width: 1280, height: 800 },
      reducedMotion: "reduce",
      hasTouch: true,
    });
    page.setDefaultTimeout(90000);
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    // Observe actual WebGL draws: reduced resolution while panning must be
    // followed by a full-resolution cache refresh, even with animation off.
    await page.addInitScript(() => {
      window.passWidths = [];
      window.clips = [];
      window.edgePasses = 0;
      window.floatPeak = 0;
      const proto = WebGL2RenderingContext.prototype;
      const draw = proto.drawElements;
      proto.drawElements = function (...args) {
        if (args[1] > 10000)
          window.passWidths.push(this.getParameter(this.VIEWPORT)[2]);
        if (args[1] > 10000 && this.isEnabled(this.SCISSOR_TEST)) {
          const [, , w, h] = this.getParameter(this.VIEWPORT);
          const [x, y, sw, sh] = this.getParameter(this.SCISSOR_BOX);
          window.clips.push({ w, h, x, y, sw, sh });
        }
        if (args[1] === 6 && this.getParameter(this.FRAMEBUFFER_BINDING)) {
          const [, , w, h] = this.getParameter(this.VIEWPORT);
          if (w === this.canvas.width && h === this.canvas.height)
            window.edgePasses++;
        }
        const result = draw.apply(this, args);
        if (
          args[1] > 10000 &&
          window.floatPeak === 0 &&
          this.getParameter(this.VIEWPORT)[2] === this.canvas.width &&
          this.getParameter(this.FRAMEBUFFER_BINDING) &&
          this.getFramebufferAttachmentParameter(
            this.FRAMEBUFFER,
            this.COLOR_ATTACHMENT0,
            this.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE,
          ) === this.FLOAT
        ) {
          const data = new Float32Array(
            this.canvas.width * this.canvas.height * 4,
          );
          this.readPixels(
            0,
            0,
            this.canvas.width,
            this.canvas.height,
            this.RGBA,
            this.FLOAT,
            data,
          );
          for (let i = 0; i < data.length; i += 4)
            window.floatPeak = Math.max(window.floatPeak, data[i]);
        }
        return result;
      };
    });
    await page.goto("http://127.0.0.1:4175");
    await page.locator("#loading").waitFor({ state: "hidden" });
    const settled = async () => {
      await page.evaluate(
        () =>
          new Promise((r) =>
            requestAnimationFrame(() => requestAnimationFrame(r)),
          ),
      );
      await page.waitForSelector('canvas[data-state="ready"]');
    };
    const capture = async (name) => {
      await settled();
      const bytes = await page.screenshot({
        type: "jpeg",
        quality: 93,
        path: "test-results/" + name + ".jpg",
      });
      assert.ok(bytes.length > 30000, "expected a detailed frame");
      return bytes;
    };
    await capture("desktop");
    assert.ok(
      await page.evaluate(() =>
        window.clips.some(({ h, sh }) => sh > 0 && sh < h),
      ),
    );
    assert.equal(await page.textContent("#count"), "07");
    await page.tap("#prev");
    await page.waitForFunction(
      () => document.querySelector("#counter").textContent === "07",
    );
    await capture("detail");
    await page.tap("#prev");
    const water = await capture("water");
    await page.evaluate(() => document.querySelector("#refraction").click());
    await settled();
    const straight = await page.screenshot({ type: "jpeg", quality: 93 });
    assert.ok(!water.equals(straight));
    await page.evaluate(() => {
      document.querySelector("#refraction").click();
      document.querySelector("#prev").click();
    });
    assert.equal(await page.textContent("#caption"), "鸟瞰");
    await capture("aerial");
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForFunction(
      () => document.querySelector("canvas").width === 390,
    );
    await capture("aerial-mobile");
    await page.tap("#walk");
    await page.keyboard.press("Escape");
    assert.equal(await page.textContent("#counter"), "05");
    await page.evaluate(() => {
      document.querySelector("#next").click();
      document.querySelector("#next").click();
      document.querySelector("#next").click();
    });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForFunction(
      () => document.querySelector("canvas").width === 390,
    );
    const first = await capture("mobile");
    await page.tap("#next");
    assert.equal(await page.textContent("#counter"), "02");
    const second = await capture("windows");
    assert.ok(!first.equals(second));
    await page.evaluate(() => (window.passWidths.length = 0));
    await page.mouse.move(270, 450);
    await page.mouse.down();
    await page.mouse.move(232, 451);
    await page.mouse.up();
    await page.waitForFunction(
      () => window.passWidths.includes(285) && window.passWidths.at(-1) === 390,
    );
    assert.ok(
      await page.evaluate(() =>
        window.clips.every(
          ({ x, y, w, h, sw, sh }) =>
            x >= 0 && y >= 0 && sw + x <= w && sh + y <= h,
        ),
      ),
    );
    await settled();
    assert.match(await page.textContent("#hdr"), /8 位/);
    await page.tap("#tune");
    await page.uncheck("#aa");
    await page.evaluate(
      () =>
        new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(r)),
        ),
    );
    const initial = await page.evaluate(() => window.edgePasses);
    await page.uncheck("#weather");
    await page.uncheck("#occlusion");
    assert.equal(await page.evaluate(() => window.edgePasses), initial);
    await page.check("#weather");
    await page.check("#occlusion");
    await page.check("#aa");
    await page.waitForFunction((count) => window.edgePasses > count, initial);
    await page.selectOption("#quality", "eco");
    assert.ok(await page.isDisabled("#aa"));
    await page.locator("#gi").uncheck();
    await page.locator("#reflections").uncheck();
    await page.tap("#close");
    await page.tap("#walk");
    assert.ok(await page.isVisible("#joystick"));
    await page.mouse.move(76, 737);
    await page.mouse.down();
    await page.mouse.move(76, 711);
    await page.waitForFunction(() =>
      document
        .querySelector("#joystick div")
        .style.transform.includes("translate"),
    );
    await page.mouse.up();
    await page.keyboard.press("Escape");
    assert.ok(!(await page.isVisible("#joystick")));
    await page.tap("#prev");
    assert.equal(await page.textContent("#counter"), "01");
    await page.setViewportSize({ width: 844, height: 390 });
    await page.waitForFunction(
      () => document.querySelector("canvas").width === 844,
    );
    await page.tap("#tune");
    await page.locator("#motion").check();
    await page.waitForFunction(() =>
      document.querySelector("#stats").textContent.includes("FPS"),
    );
    assert.match(await page.textContent("#stats"), /P95 [0-9.]+ ms/);
    await page.locator("#motion").uncheck();
    await page.tap("#close");
    await page.setViewportSize({ width: 320, height: 568 });
    await page.waitForFunction(
      () => document.querySelector("canvas").width === 320,
    );
    const buttons = await page
      .locator("body > footer button")
      .evaluateAll((list) =>
        list.map((b) => b.getBoundingClientRect().toJSON()),
      );
    assert.equal(buttons.length, 3);
    assert.ok(
      buttons.every(
        (b) => b.width >= 44 && b.height >= 44 && b.left >= 0 && b.right <= 320,
      ),
    );
    assert.ok(buttons[1].right < buttons[2].left);
    await capture("compact");
    await page.tap("#tune");
    await page.selectOption("#quality", "high");
    await settled();
    assert.match(await page.textContent("#hdr"), /16 位/);
    assert.ok(
      await page.evaluate(() => window.floatPeak > 1),
      "HDR stores radiance above diffuse white",
    );
    await page.selectOption("#quality", "auto");
    await settled();
    assert.match(await page.textContent("#hdr"), /8 位/);

    assert.deepEqual(errors, []);
  },
);
