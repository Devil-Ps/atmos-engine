# Atmos Engine · AI entry

Start with [AI.md](AI.md) and [atmos.json](atmos.json). They describe the runnable templates, their minimal files, public API and checks. For an existing published project, use its matching kit version. No model-specific plugin is needed.

## Build a page

- If you have the exported kit, serve the folder containing `atmos.js` over HTTP. Pick a template in `atmos.json`. Run `node tools/scaffold.mjs city ../new-site` for a standalone page, or copy `sharedFiles` and the selected template’s `files`, preserving paths. The starter is `start.html`. The city is `city.html`.
- In the source repository use Node 24, `npm ci`, then `npm run build:kit`. Edit `examples/gallery/` and rebuild. The sibling module `atmos.js` is generated. Avoid editing `dist/`, `web3d-kit/` or the Pages branch in the source checkout.
- Reuse the supplied ES module, PBR IDs and environment controls. For a city variant, change the options, camera views or geometry in `district.js`. Set `gi: false` after layout changes until the probes match. Use one controller per canvas and dispose it on unmount.
- Use metres, +Y up, sRGB hex tints. Preserve `three-LICENSE.txt` and attribution. Never assume measured phone FPS from a software renderer.

## Validate changes

- Source checkout with Playwright Chromium available: `npm run build:kit && node --test tests/catalog.test.mjs tests/city.test.mjs` for the catalog, starter and city. For engine changes use `npm run build && npm test`. If updating template assets, update the root manifest in the same change.
- Kit only: open the chosen page over HTTP, verify no failed requests or WebGL errors, then test orbit, zoom, reset and portrait layout. See [AI.md](AI.md) for details.
