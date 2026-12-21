import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdirSync } from "node:fs";
import { chromium } from "playwright";
import { preview } from "vite";

test(
  "standalone kit runs a dry gallery with no hall assets",
  { timeout: 120000 },
  async (t) => {
    const server = await preview({
      configFile: false,
      publicDir: false,
      build: { outDir: "web3d-kit" },
      preview: { host: "127.0.0.1", port: 4177, strictPort: true },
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
      viewport: { width: 860, height: 540 },
    });
    const errors = [],
      requests = [];
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("request", (r) => requests.push(r.url()));
    await page.goto("http://127.0.0.1:4177/");
    await page.locator("button:enabled").waitFor({ timeout: 60000 });
    const pause = () =>
      page.evaluate(
        () =>
          new Promise((r) => {
            let n = 6;
            const step = () => (--n ? requestAnimationFrame(step) : r());
            requestAnimationFrame(step);
          }),
      );
    await pause();
    mkdirSync("test-results", { recursive: true });
    const previewImage = await page.screenshot({
      path: "test-results/gallery.jpg",
      quality: 94,
    });
    await page.locator("button").click();
    await pause();
    assert.equal(await page.textContent("#count"), "02 / 02");
    assert.ok(!requests.some((url) => url.includes("midi.")));
    assert.deepEqual(errors, []);
    assert.ok(previewImage.length > 18000);
  },
);
