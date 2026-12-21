import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, mkdirSync } from "node:fs";
import { chromium } from "playwright";
import { preview } from "vite";

test("baked volume contains spatially varying indirect illumination", () => {
  const bytes = readFileSync("public/midi.rgb");
  assert.equal(bytes.length, 19 * 10 * 37 * 4);
  for (let i = 0; i < 3; i++)
    assert.ok(new Set(bytes.filter((_, j) => j % 4 === i)).size > 75);
});

test(
  "browser renders the room, view controls, settings and touch walk mode",
  { timeout: 240000 },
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
      const proto = WebGL2RenderingContext.prototype;
      const draw = proto.drawElements;
      proto.drawElements = function (...args) {
        if (args[1] > 10000)
          window.passWidths.push(this.getParameter(this.VIEWPORT)[2]);
        return draw.apply(this, args);
      };
    });
    await page.goto("http://127.0.0.1:4175");
    await page.locator("#loading").waitFor({ state: "hidden" });
    const capture = async (name) => {
      const bytes = await page.screenshot({
        type: "jpeg",
        quality: 93,
        path: "test-results/" + name + ".jpg",
      });
      assert.ok(bytes.length > 30000, "expected a detailed frame");
      return bytes;
    };
    await capture("desktop");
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
      () => window.passWidths.includes(308) && window.passWidths.at(-1) === 390,
    );
    await page.tap("#tune");
    await page.selectOption("#quality", "eco");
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
      .locator("footer button")
      .evaluateAll((list) =>
        list.map((b) => b.getBoundingClientRect().toJSON()),
      );
    assert.ok(
      buttons.every(
        (b) => b.width >= 44 && b.height >= 44 && b.left >= 0 && b.right <= 320,
      ),
    );
    assert.ok(buttons[1].right < buttons[2].left);
    await capture("compact");

    assert.deepEqual(errors, []);
  },
);
