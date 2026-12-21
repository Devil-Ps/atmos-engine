import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { chromium } from "playwright";
import { preview } from "vite";

test(
  "LOD image parity, orbit controls, and portable art settings",
  { timeout: 300000 },
  async (t) => {
    const server = await preview({
      preview: { host: "127.0.0.1", port: 4199, strictPort: true },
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
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") {
        errors.push(m.text());
        console.error(m.text().slice(-450));
      }
    });
    page.setDefaultTimeout(70000);
    mkdirSync("test-results", { recursive: true });
    const wait = async () => {
      await page.evaluate(
        () =>
          new Promise((r) =>
            requestAnimationFrame(() => requestAnimationFrame(r)),
          ),
      );
      await page.waitForSelector('canvas[data-state="ready"]');
    };
    const url = "http://127.0.0.1:4199/";
    await page.goto(url + "?view=5");
    await wait();
    // Compare lossless screenshots with full geometry. Hide UI for the metric.
    await page.addStyleTag({
      content: "header,aside,footer,.shade{visibility:hidden!important}",
    });
    for (const name of ["鸟瞰", "窗下"]) {
      assert.equal(await page.textContent("#caption"), name);
      const a = await page.screenshot();
      await page.evaluate(() => document.querySelector("#lod").click());
      await wait();
      const b = await page.screenshot();
      const result = await page.evaluate(
        async (images) => {
          const pixels = await Promise.all(
            images.map(async (data) => {
              const image = await createImageBitmap(
                new Blob(
                  [Uint8Array.from(atob(data), (v) => v.charCodeAt(0))],
                  { type: "image/png" },
                ),
              );
              const c = new OffscreenCanvas(image.width, image.height);
              const ctx = c.getContext("2d");
              ctx.drawImage(image, 0, 0);
              return ctx.getImageData(0, 0, image.width, image.height).data;
            }),
          );
          let difference = 0,
            outliers = 0;
          for (let i = 0; i < pixels[0].length; i += 4) {
            let peak = 0;
            for (let c = 0; c < 3; c++) {
              const delta = Math.abs(pixels[0][i + c] - pixels[1][i + c]);
              difference += delta;
              peak = Math.max(peak, delta);
            }
            if (peak > 12) outliers++;
          }
          return {
            mae: (difference * 4) / (pixels[0].length * 3),
            outliers: (outliers * 4) / pixels[0].length,
          };
        },
        [a, b].map((buf) => buf.toString("base64")),
      );
      console.log(name, JSON.stringify(result));
      assert.ok(result.mae < 1.5 && result.outliers < 0.025);
      await page.evaluate(() => {
        document.querySelector("#lod").click();
        document.querySelector("#next").click();
        document.querySelector("#next").click();
      });
      await wait();
    }
    await page.goto(url + "?view=5&studio=1");
    await wait();
    const panel = page.locator("#controls");
    await panel.locator("#presets").selectOption("golden");
    await wait();
    await page.screenshot({
      path: "test-results/editor-mobile.jpg",
      quality: 93,
    });
    await panel.getByRole("tab", { name: "材质" }).click();
    await panel.locator("#surface").selectOption("wood");
    await panel.locator("#tint").evaluate((e) => {
      e.value = "#ac7755";
      e.dispatchEvent(new Event("input"));
    });
    await panel.locator("#offset").fill("0.15");
    const [file] = await Promise.all([
      page.waitForEvent("download"),
      panel.locator("#export").click(),
    ]);
    const path = await file.path();
    const settings = JSON.parse(readFileSync(path, "utf8"));
    assert.equal(settings.materials.wood.tint, "#ac7755");
    assert.equal(settings.materials.wood.roughness, 0.15);
    assert.equal(settings.warmth, 0.78);
    await panel.locator("#reset").click();
    await panel
      .locator("#file")
      .setInputFiles({
        name: "test.json",
        mimeType: "application/json",
        buffer: readFileSync(path),
      });
    await panel.getByText("已应用参数").waitFor();
    assert.equal(await panel.locator("#tint").inputValue(), "#ac7755");
    await panel
      .locator("#file")
      .setInputFiles({
        name: "invalid.json",
        mimeType: "application/json",
        buffer: Buffer.from('{"version":1}'),
      });
    await panel.getByText(/无法读取/).waitFor();
    assert.equal(await panel.locator("#tint").inputValue(), "#ac7755");
    await panel.locator("#presets").selectOption("blueHour");
    await panel.getByRole("tab", { name: "后期" }).click();
    await page.setViewportSize({ width: 1040, height: 720 });
    await wait();
    await page.screenshot({ path: "test-results/editor.jpg", quality: 93 });
    await page.tap("#close");
    await wait();
    const before = await page.screenshot();
    await page.mouse.move(520, 320);
    await page.mouse.wheel(0, -450);
    await wait();
    const after = await page.screenshot();
    assert.ok(!before.equals(after));
    await page.mouse.dblclick(520, 320);
    await wait();
    assert.deepEqual(errors, []);
  },
);
