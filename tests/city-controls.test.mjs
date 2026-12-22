import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
import { test } from "node:test";
import { mkdirSync, existsSync, readFileSync } from "node:fs";
test(
  "AI recipe renders independent screen-light channels and transitions between dry and wet roads",
  { timeout: 240000 },
  async (t) => {
    mkdirSync("test-results", { recursive: true });
    const plan = JSON.parse(
      readFileSync("AI.md", "utf8").split("```json\n")[1].split("\n```")[0],
    );
    plan.traffic = false;
    const server = await preview({
      configFile: false,
      publicDir: false,
      build: { outDir: "web3d-kit" },
      preview: { host: "127.0.0.1", port: 4217, strictPort: true },
    });
    t.after(() => server.httpServer.close());
    const b = await chromium.launch({
      executablePath:
        process.env.CHROMIUM_PATH ||
        (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
      args: ["--enable-unsafe-swiftshader"],
    });
    t.after(() => b.close());
    const page = await b.newPage({
      viewport: { width: 350, height: 290 },
      hasTouch: true,
      reducedMotion: "no-preference",
    });
    const errors = [];
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 420));
    });
    page.on("pageerror", (e) => errors.push(e.message));
    await page.route("**/test.html", (route) =>
      route.fulfill({
        status: 200,
        contentType: "text/html",
        body: '<link rel="icon" href="data:,"><style>body{margin:0}canvas{width:100vw;height:100vh}</style><canvas></canvas>',
      }),
    );
    await page.goto("http://127.0.0.1:4217/test.html");
    await page.evaluate(async (plan) => {
      const { mountCity } = await import("./city-scene.js");
      window.app = await mountCity(document.querySelector("canvas"), plan);
      app.environment.set({ autoExposure: false });
      app.show(0);
      window.snap = async () => {
        for (let i = 0; i < 9; i++) await new Promise(requestAnimationFrame);
      };
      window.transitions = [];
      app.weather.subscribe(() => transitions.push(app.weather.read().rain));
      await snap();
    }, plan);
    const capture = async (name) => {
      await page.evaluate(() => snap());
      const bytes = await page.screenshot({
        path: "test-results/lighting-" + name + ".png",
      });
      assert.deepEqual(errors, []);
      return bytes;
    };
    const initial = await capture("default");
    await page.evaluate(() => app.setScreenLight({ occlusion: 0, bounce: 0 }));
    const off = await capture("off");
    assert.ok(off.equals(await capture("off-repeat")));
    assert.ok(!off.equals(initial));
    await page.evaluate(() => app.setScreenLight({ occlusion: 1, bounce: 0 }));
    assert.ok(!off.equals(await capture("ao")));
    await page.evaluate(() => app.setScreenLight({ occlusion: 0, bounce: 1 }));
    assert.ok(!off.equals(await capture("bounce")));
    console.log("occlusion, bounce, defaults produce distinct frames");
    await page.evaluate(() => {
      app.setQuality("eco");
      app.weather.set("rain", 0.68);
    });
    await page.waitForFunction(() => !app.weather.transitioning, null, {
      timeout: 90000,
    });
    const stats = await page.evaluate(() => ({
      samples: transitions,
      rain: app.weather.read().rain,
      sky: app.environment.read().cloud,
    }));
    assert.equal(stats.rain, 1);
    assert.equal(stats.sky, 0.93);
    assert.ok(stats.samples.some((t) => t > 0 && t < 1));
    console.log(stats);
    await page.evaluate(() => {
      app.weather.set("clear", 0);
      app.show(1);
      app.setQuality("auto");
    });
    await capture("street");
    assert.equal(await page.evaluate(() => app.details.reflection), undefined);
    await page.evaluate(() => app.weather.set("afterRain", 0));
    await capture("puddles");
    assert.ok(await page.evaluate(() => !!app.details.reflection));
    await page.evaluate(() => app.dispose());
    console.log("dry/wet mirror selection and teardown OK");
  },
);
