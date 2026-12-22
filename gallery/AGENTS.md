# Atmos Engine · AI entry

Start with [AI.md](AI.md) and [atmos.json](atmos.json). They describe the runnable templates, their minimal files, public API and checks. For an existing published project, use its matching kit version. No model-specific plugin is needed.

## Build a page

- If you have the exported kit, serve the folder containing `atmos.js` over HTTP. Pick a template in `atmos.json`. Run `node tools/scaffold.mjs city ../new-site` for a standalone page, or copy `sharedFiles` and the selected template’s `files`, preserving paths. The starter is `start.html`. For a new city, scaffold `blocks` and edit `blocks.json`. See `cityAssets` in the manifest for all ten item kinds. The prelit Palma page is `city.html`.
- In the source repository use Node 24, `npm ci`, then `npm run build:kit`. Edit `examples/gallery/` and rebuild. The sibling module `atmos.js` is generated. Avoid editing `dist/`, `web3d-kit/` or the Pages branch in the source checkout.
- Reuse the supplied ES module, PBR IDs and environment controls. For a Palma variant, change the options, camera views or districtPlan() in `district.js`. Set `gi: false` after layout changes until all 12 gi/district* files match. Rebuild from the full kit with Node 24, C++17 and tools/example-district.mjs. Use one controller per canvas and dispose it on unmount.
- Use metres, +Y up, sRGB hex tints. Preserve `three-LICENSE.txt` and attribution. Never assume measured phone FPS from a software renderer.

## City controllers

- Prefer the v1.0 recipe in AI.md and cityScene in atmos.json. Use city-scene.js in either template. For new layouts write version 1 JSON with items, optional views, weather, textures, screenLight and traffic. Use mountCity(canvas, plan) in the browser or createCityScene(plan) for compilation. Only use preset palma with the city template. Keep materials/canopy.png and both surface maps. Test rain, clear, portrait touch and reduced motion.
- For custom lower-level integrations read the v0.9 recipe in AI.md. Spread cityMaterials(urban), use buildCity(items) for parked/static geometry and cityTraffic(options) for motion. Pass the result as scene.traffic. Preserve materials/urban.png. Avoid adding animated cars to baked geometry.
- The default lanes assume one unrotated intersection at the origin. For other layouts give each lane two XZ points and midpoint pass times. Respect reduced motion. Run `node tools/check-city.mjs path/to/blocks.json` in the kit. Verify play, pause, occlusion, and camera movement on narrow screens.

## Validate changes

- Source checkout with Playwright Chromium available: `npm run build:kit && node --test tests/catalog.test.mjs tests/city-lod.test.mjs tests/city.test.mjs` for the catalog, starter, blocks and city. For engine changes use `npm run build && npm test`. If updating template assets, update the root manifest in the same change.
- Kit only: open the chosen page over HTTP, verify no failed requests or WebGL errors, then test orbit, zoom, reset and portrait layout. See [AI.md](AI.md) for details.
