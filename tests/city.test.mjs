import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, existsSync, mkdtempSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { execFileSync } from "node:child_process";
import { preview } from "vite";
import { chromium } from "playwright";
test(
  "generated city, blocks and starter run in isolated directories, including touch and orbit",
  { timeout: 300000 },
  async (t) => {
    mkdirSync("test-results", { recursive: true });
    const output = mkdtempSync(resolve("test-results/site-"));
    t.after(() => rmSync(output, { recursive: true, force: true }));
    for (const name of ["starter", "city", "blocks"])
      execFileSync(process.execPath, [
        "web3d-kit/tools/scaffold.mjs",
        name,
        resolve(output, name),
      ]);
    const server = await preview({
      configFile: false,
      publicDir: false,
      build: { outDir: output },
      preview: { host: "127.0.0.1", port: 4286, strictPort: true },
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
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      reducedMotion: "reduce",
    });
    // Count the city and instanced passes separately to catch redraws of
    // the static district on every vehicle tick.
    await page.addInitScript(() => {
      const gl = WebGL2RenderingContext.prototype;
      window.drawCounts = { static: 0, actors: 0, rain: 0 };
      const draw = gl.drawArrays;
      gl.drawArrays = function (...args) {
        if (args[0] === this.LINES && args[2] > 100) window.drawCounts.rain++;
        return draw.apply(this, args);
      };
      for (const [name, key] of [
        ["drawElements", "static"],
        ["drawElementsInstanced", "actors"],
      ]) {
        const call = gl[name];
        gl[name] = function (...args) {
          if (key === "actors" || args[1] > 20000) window.drawCounts[key]++;
          return call.apply(this, args);
        };
      }
    });
    const errors = [],
      surfaces = [];
    const base = "http://127.0.0.1:4286/";
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => {
      if (!r.ok() && r.status() !== 304) errors.push([r.status(), r.url()]);
    });
    page.on("request", (r) => {
      if (r.url().includes("/materials/surface")) surfaces.push(r.url());
      if (!r.url().startsWith(base)) errors.push(r.url());
    });
    page.on("console", (m) => {
      if (m.type() === "error" || m.text().includes("GL_INVALID"))
        errors.push(m.text().slice(0, 480));
    });
    page.setDefaultTimeout(100000);
    const settle = () =>
      page.evaluate(
        () =>
          new Promise((resolve) => {
            let frames = 6;
            function advance() {
              if (frames--) requestAnimationFrame(advance);
              else resolve();
            }
            advance();
          }),
      );
    async function capture(name) {
      await settle();
      const bytes = await page.screenshot({
        type: "jpeg",
        quality: 91,
        path: "test-results/" + name + ".jpg",
      });
      assert.deepEqual(errors, []);
      assert.ok(bytes.length > 16000);
      return bytes;
    }
    await page.goto(base + "starter/");
    await page.waitForSelector("body[data-ready]");
    await page.tap("button");
    assert.equal(await page.textContent("button"), "返回近景");
    await capture("starter");
    // Static mode must remain usable on a desktop with GPU acceleration
    // disabled, or when a JS module cannot be fetched.
    const fallback = await browser.newPage({
      viewport: { width: 960, height: 640 },
    });
    const paths = [];
    fallback.on("request", (r) => paths.push(new URL(r.url()).pathname));
    await fallback.goto(base + "blocks/?mode=preview");
    await fallback.locator("button").click();
    assert.equal(await fallback.locator("button").textContent(), "返回街区");
    assert.ok(!paths.some((url) => /\.(js|json|webp)$/.test(url)));
    await fallback.route("**/city-scene.js", (route) => route.abort());
    await fallback.goto(base + "blocks/");
    await fallback.waitForSelector("body[data-mode=preview]");
    assert.match(await fallback.locator("output").innerText(), /引擎模块/);
    await fallback.unroute("**/city-scene.js");
    await fallback.addInitScript(() =>
      Object.defineProperty(window, "WebGL2RenderingContext", {
        value: undefined,
      }),
    );
    await fallback.reload();
    await fallback.waitForSelector("body[data-mode=preview]");
    assert.match(await fallback.locator("output").innerText(), /WebGL 2/);
    await fallback.close();
    await page.goto(base + "blocks/?mode=lite");
    await page.waitForSelector("body[data-ready][data-mode=lite]");
    await capture("blocks-lite");
    await page.goto(base + "blocks/");
    await page.waitForSelector("body[data-ready]");
    await page.tap("button");
    assert.equal(await page.textContent("button"), "返回街区");
    await capture("blocks");
    await page.goto(base + "city/?view=1&quality=auto&sky=afternoon");
    await page.waitForSelector("body[data-ready]");
    assert.equal(await page.locator("nav button").count(), 4);
    const initial = await capture("city-touch");
    assert.equal(await page.getAttribute("body", "data-traffic"), "off");
    await settle();
    const counts = () => page.evaluate(() => ({ ...window.drawCounts }));
    const before = await counts();
    await page.tap("#traffic");
    await page.waitForFunction(
      (n) => window.drawCounts.actors >= n + 12,
      before.actors,
    );
    const moving = await capture("city-flow");
    const after = await counts();
    assert.equal(after.static, before.static);
    assert.ok(!moving.equals(initial));
    await page.tap("#traffic");
    await settle();
    const stopped = await counts();
    await settle();
    assert.deepEqual(await counts(), stopped);
    assert.equal(await page.getAttribute("body", "data-traffic"), "off");
    const paused = await capture("city-paused");
    assert.ok(!moving.equals(paused));
    assert.equal(await page.inputValue("#film"), "coast");
    await page.selectOption("#film", "amber");
    assert.ok(!paused.equals(await capture("city-amber")));
    await page.selectOption("#film", "coast");
    await page.tap("#plus");
    const zoomed = await capture("city-zoom");
    assert.ok(!initial.equals(zoomed));
    await page.tap("#reset");
    await settle();
    await page.selectOption("#quality", "eco");
    assert.ok(
      surfaces.length >= 3 &&
        surfaces.every((url) => url.endsWith("/surface.webp")),
    );
    assert.equal(await page.inputValue("#weather"), "afterRain");
    await page.selectOption("#weather", "rain");
    const rain = await capture("city-wet");
    const stillRain = await counts();
    assert.ok(stillRain.rain > 0);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.waitForFunction(
      (n) => window.drawCounts.rain >= n + 3,
      stillRain.rain,
    );
    const raining = await counts();
    await page.waitForFunction(
      (n) => window.drawCounts.rain >= n + 3,
      raining.rain,
    );
    assert.equal((await counts()).static, raining.static);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.selectOption("#weather", "clear");
    assert.ok(!rain.equals(await capture("city-clear")));
    await page.selectOption("#sun", "evening");
    await page.tap("nav button:nth-child(2)");
    assert.equal(await page.getAttribute("body", "data-view"), "2");
    await page.setViewportSize({ width: 812, height: 375 });
    const overhead = await capture("city-overhead");
    await page.mouse.move(452, 190);
    await page.mouse.down();
    await page.mouse.move(292, 161);
    await page.mouse.up();
    const rotated = await capture("city-rotated");
    assert.ok(!overhead.equals(rotated));
    for (const [width, height] of [
      [320, 568],
      [390, 844],
      [844, 390],
      [1120, 700],
    ]) {
      await page.setViewportSize({ width, height });
      assert.ok(
        await page.evaluate(() =>
          [...document.querySelectorAll("select,button")].every((b) => {
            const r = b.getBoundingClientRect();
            return (
              r.height >= 44 &&
              r.left >= 0 &&
              r.right <= innerWidth &&
              r.top >= 0 &&
              r.bottom <= innerHeight
            );
          }),
        ),
      );
    }
    assert.deepEqual(errors, []);
  },
);
