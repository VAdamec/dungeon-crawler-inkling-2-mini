# AB-02B — approved wall integration (2026-12-02)

Complete within the user's explicit AB-02B request. Integrated the approved [AB-02A treatment](../../previews/2026-12-02-walls/README.md); no commits, staging, publishing or version change. Existing AB-01 and other user changes are preserved. **Native GR-09 remains unverified.**

## Implementation

`js/sprites.js` now uses the approved `revised-wall.js` painter exactly: subdued connected cap bevels, an 18-row native-aspect south face starting at row 14, side stripes ending at the lip, and stepped concave corners. Everything stays within the blocked 32×32 tile. Prepared wall cache keys use `wall-joined-v2`, excluding old cached surfaces; floor/town cache keys are unchanged. The old palette remains for the frozen before-preview painter.

No map, collision, actor, gameplay, save schema, generated payload or version changes. `js/game.js`, `index.html`, `style.css` and `js/art-runtime.js` match this phase's starting hashes. Preview status text now records approval/current integration; reference painter, maps and approved captures remain unchanged. Runtime does not import preview code.

## Verification

- **315/315 game tests**, **16 focused**, **27/27 prepared-source tests** pass; runtime/test syntax and non-writing payload bake pass. [Full suite](game-tests.txt), [focused](focused-tests.txt), [preview](preview-tests.txt), [bake](bake.txt).
- Three new regression groups all fail against the pre-integration runtime and pass now: exact approved RGBA across 47 normalized patterns × five biomes, bounded opaque pixels/material crop/cap/corner geometry, and stale-cache/topology/biome separation. [Before failures](before-regressions.txt).
- Real Chrome raster parity: **1,280 raw mask/biome cases** exactly match the approved painter, fully opaque inside each tile and empty outside; **21** fixed-map light/fog scenes exactly match the approved preview. No render RNG or fixture mutation. [Browser results](browser.json), [runner](check-browser.cjs).
- **Ten** matched actual-game canvas pairs (five generated-depth views × desktop/touch emulation): identical durable saves and cameras; changed wall pixels, **zero changed non-wall pixels**. Revised caches populate, blocked movement is directly exercised, and cache identity survives restart. No browser errors, failed or external requests. Crypt before/after and throne after were directly inspected; all captures are retained below. The throne crop is mainly arena interior, so the controlled throne fixture/pattern checks provide its junction coverage.
- **Nine** seeded scroll/debug/retreat comparisons with rendering enabled preserve complete durable arrival/return data and the next eight RNG results. [Results](state-comparison.json), [runner](check-state.cjs).
- Filesystem-loaded three-script VM smoke verifies launch, dungeon, Town Scroll return and exact HP/MP/scroll preservation. [Result](offline-vm-smoke.txt). The documented legacy external smoke script is unavailable. Initial smoke incorrectly expected prepared tile caches from the lightweight canvas stub; that unsupported assertion was removed from this gameplay smoke, while the actual-browser cache checks above remain required. [Initial fixture failure](initial-smoke-fixture.txt).

Browser checks use a restricted loopback HTTP whitelist and go offline after bootstrap. They are **not native file://, physical-mobile or background/minimize acceptance**. Game scenes use seeded generation, fixed actor positions and stopped timers for reproducible comparisons. Before-runtime copies under `/tmp/dungeon-ab02b-before` are session-local; [starting hashes](before-hashes.json) identify that baseline, which already includes AB-01. No broad performance/FPS claim; cache reuse and bounded key behavior are covered by regressions.

## Captures

| View | Before | Integrated |
| --- | --- | --- |
| Crypt | [desktop](screenshots/before-desktop-crypt.png) | [desktop](screenshots/after-desktop-crypt.png) |
| Cavern | [desktop](screenshots/before-desktop-cavern.png) | [desktop](screenshots/after-desktop-cavern.png) |
| Kitchen | [desktop](screenshots/before-desktop-kitchen.png) | [desktop](screenshots/after-desktop-kitchen.png) |
| Tavern | [desktop](screenshots/before-desktop-tavern.png) | [desktop](screenshots/after-desktop-tavern.png) |
| Throne | [desktop](screenshots/before-desktop-throne.png) | [desktop](screenshots/after-desktop-throne.png) |

Matching `before-touch-*` / `after-touch-*` canvas captures are in the same directory. These are intrinsic game-canvas images from touch viewport emulation, not full-page mobile layout acceptance.

AB-02B is complete. Next bounded backlog item is AB-03 companion visual sizing **when requested**; no companion, boss, campaign or save-format work is implied.
