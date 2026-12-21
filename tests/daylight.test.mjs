import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, mkdirSync } from "node:fs";
import { chromium } from "playwright";
import { preview } from "vite";

test(
  "environment library: GPU metering, day cycle, indoor transition, mobile JSON",
  { timeout: 240000 },
  async (t) => {
    const server = await preview({
      preview: { host: "127.0.0.1", port: 4233, strictPort: true },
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
      viewport: { width: 970, height: 600 },
      hasTouch: true,
      reducedMotion: "reduce",
    });
    page.setDefaultTimeout(55000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(-500));
    });
    page.on("response", (r) => {
      if (!r.ok()) errors.push(r.url());
    });
    // Test-only capture. No readPixels call is needed by the renderer.
    await page.addInitScript(() => {
      window.stops = [];
      const gl = WebGL2RenderingContext.prototype,
        draw = gl.drawElements;
      gl.drawElements = function (...args) {
        const result = draw.apply(this, args);
        const [, , w, h] = this.getParameter(this.VIEWPORT);
        if (w === 1 && h === 1 && this.getParameter(this.FRAMEBUFFER_BINDING)) {
          const pixel = new Uint8Array(4);
          this.readPixels(0, 0, 1, 1, this.RGBA, this.UNSIGNED_BYTE, pixel);
          const ev = (i) => (8 * (pixel[i] + pixel[i + 1] / 255)) / 255 - 4;
          window.stops.push([ev(0), ev(2)]);
        }
        return result;
      };
    });
    mkdirSync("test-results", { recursive: true });
    await page.goto("http://127.0.0.1:4233/gallery/sky.html");
    await page.waitForSelector("#view:enabled");
    const settle = async () =>
      page.evaluate(
        () =>
          new Promise((r) => {
            let n = 8;
            function tick() {
              if (--n > 0) requestAnimationFrame(tick);
              else r();
            }
            requestAnimationFrame(tick);
          }),
      );
    const snap = async (name) => {
      await settle();
      await page.screenshot({
        path: "test-results/" + name + ".jpg",
        quality: 94,
      });
    };
    const editor = page.locator("#editor");
    await snap("environment");
    await editor.locator("#climate").selectOption("coast");
    await settle();
    const stop = () => page.evaluate(() => window.stops.at(-1));
    const exterior = await stop();
    await page.click("#view");
    await settle();
    const inside = await stop();
    console.log("EV transition", exterior, inside);
    assert.ok(inside[1] > exterior[1] + 0.12);
    assert.ok(Math.abs(inside[0] - exterior[1]) < 0.08);
    await page.setViewportSize({ width: 390, height: 844 });
    await editor.locator("#climate").selectOption("night");
    await snap("environment-mobile");
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      editor.locator("#save").click(),
    ]);
    const bytes = readFileSync(await download.path());
    assert.equal(JSON.parse(bytes).hour, 22);
    await editor.locator("#original").click();
    await editor
      .locator("#profile")
      .setInputFiles({
        name: "profile.json",
        mimeType: "application/json",
        buffer: bytes,
      });
    await editor.getByText("已导入环境").waitFor();
    assert.equal(await editor.locator("#climate").inputValue(), "night");
    await editor.locator("#play").click();
    await page.waitForFunction(
      () =>
        document.getElementById("editor").shadowRoot.querySelector("#hour")
          .valueAsNumber > 22,
    );
    await editor.locator("#play").click();
    await editor.locator("#auto").uncheck();
    await settle();
    const metered = await page.evaluate(() => window.stops.length);
    await editor.locator("#climate").selectOption("dawn");
    await settle();
    assert.equal(await page.evaluate(() => window.stops.length), metered);
    await page.click("#toggle");
    await page.click("#view");
    await snap("terrace-aerial");
    assert.match(await page.textContent("#status"), /鸟瞰/);
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    assert.deepEqual(errors, []);
  },
);
