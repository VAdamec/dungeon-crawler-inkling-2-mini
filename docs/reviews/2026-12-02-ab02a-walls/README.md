# AB-02A — wall diagnosis and revised preview

2026-12-02. Requested preview/diagnosis complete. **Runtime integration is not performed or authorized by this phase.** No commits, publishing or version change. Existing AB-01 runtime/test/doc edits and earlier planning/reference work are preserved. **Native GR-09 remains UNVERIFIED.**

[Interactive preview](../../previews/2026-12-02-walls/index.html) · [gallery/pairs](../../previews/2026-12-02-walls/README.md) · [verification results](verification.json) · [protected-file checks](file-checks.json).

## Diagnosis

The active prepared path is `paintArtWallTile` with `artWallMaskAt` / `artWallPlan`, not the legacy fallback `paintConnectedWall`. Current code already keeps wall paint inside blocked cells and has stable mask/source-aware caches. This review does not reproduce walking through a wall or a recurrence of the older texture-cache collision.

The current visual treatment explains the thin fragmented/odd outline in the sampled fixtures:

| Current geometry | Visible consequence | Preview proposal |
| --- | --- | --- |
| North/side coping is a bright 2px full-edge strip | Walkable contours read as thin rails around a flat patterned mass | Muted four-pixel cap bevel band, with an inset highlight |
| South coping starts at y18 and face only at y20 | A different edge height meets the full-height side stripes; shallow lower face reads inconsistently | Front face begins y14 with a lip at y12–15; native-aspect face crop grows from 12 to 18 rows |
| East/west bright stripes continue to row31 even beside a south face | Face sides resemble vertical rails rather than turning a cap around a raised mass | Side cap strips stop at the y14 lip; lower face sides use shade |
| Concave joints use bright 4×4 squares | Isolated square studs at diagonal floor corners | Small stepped inner bevels using the same normalized topology |

Wall location/silhouette remains defined by the exact blocked map; a visual fix cannot round off collision or place faces on walkable floor. Palette changes help contrast, but the proposal also changes face depth, cap extents and corner primitives. It is not a recolor-only comparison.

This is a current-source diagnosis on documented generated/authored fixtures. No exact player-reported seed/save/screenshot was supplied with AB-02A, so it is not claimed to reproduce every possible visual complaint. Final subjective acceptance remains with review of the proposed images.

## Preview architecture and fair comparison

Only new docs/previews/review files plus task/plan/handover status are changed in this phase. The page loads the existing required art payload and sprites helpers, **never game.js**. It owns disposable review state/canvases; preview function selection does not modify any game source, build, save, game instance or payload. Live game never imports these preview scripts.

- Frozen [baseline painter](../../previews/2026-12-02-walls/baseline-wall.js) matches the current function byte-for-byte after restoring its name; verified in browser. The page warns on future drift rather than silently updating the baseline.
- [Proposed painter](../../previews/2026-12-02-walls/revised-wall.js) reuses the same baked material parts and normalized mask. Existing floor painter/shadows, authored sprites, actor frames/feet, staged props, torch positions, camera, scale and light/fog overlays are shared.
- [Fixture builder](../../previews/2026-12-02-walls/build-fixtures.cjs) uses current AB-01 generation at seed 20261202. Five generated scenes cover depths 1/2/3/7/50; two labelled authored diagnostic scenes add full small-room layouts, L/T/cross-like junctions, concave/convex corners, isolated blockers, one-tile corridors and a fractional entering strip.
- [Fixture/source manifest](../../previews/2026-12-02-walls/fixture-manifest.json) records source hashes and fixture hash. The same fixture object is rendered before and after; mutation is rejected.
- Canvas views are 1152×768, 18×12 tiles at 2× map zoom. Comparison PNG places those native canvases side by side beneath labels; no resampling, different crop or altered lighting between halves. Full-width view and separate PNGs avoid judging detail only from a compressed comparison.
- Generated captures use identical fixed review torch-light overlays; authored topology captures use identical neutral lighting. Fixed fog and collision overlays are optional shared diagnostic controls. These are controlled art-review renders, not full native-game HUD/simulation captures.

## Verification

[Runner](check-preview.cjs) · [log](verification.txt) · [results](verification.json).

- **21 same-scene comparisons**: seven scenes × torch / neutral / torch+fixed fog. Every pair visibly changes wall pixels and **zero non-wall pixels**. Fixed actors/props and existing floor pixels remain the same. Fixtures remain unchanged and rendering throws if it calls Math.random.
- **470 opaque/bounded tile cases**: both painters × all 47 normalized patterns × five biomes. Every 32×32 tile is fully opaque and paints zero pixels outside its blocked footprint. Pattern sheets show the surrounding 3×3 context, not only isolated tiles.
- Frozen before function exactly matches current prepared source. Renderer uses the actual current floor/material/sprite helpers; no fabricated "before" style or fallback-only demonstration.
- All expected local preview scripts/payload/helpers load, with no game.js, external requests or browser page/console errors. Browser uses restricted loopback HTTP, network offline after bootstrap. This does not claim file:///native chooser/visibility testing or bypass the browser URL policy. The delivered page has no fetch/modules and supports ordinary user-opened local classic scripts.
- Narrow 390px preview controls/panels fit without horizontal document overflow. Panels stack; diagnostic sheets remain available at full native PNG size. This is viewport verification, not physical-device acceptance.
- Fresh **27/27 existing prepared-source tests** ([log](preview-tests.txt)); non-writing art [bake](bake.txt) and script syntax pass. Runtime/game tests and all five runtime files match the start of AB-02A. **312/312 full game is the recorded AB-01 result, not rerun here**, because this phase adds no runtime/test changes.

Initial fixture coverage check caught a throne camera showing only floor; its shared before/after camera was moved to the real arena boundary ([initial log](initial-fixture-check.txt)). The narrow-layout check then caught the scene select's intrinsic width; fixed review-page controls only ([initial log](initial-narrow-check.txt)). Both were rerun successfully. Neither was a game/runtime defect or a relaxation of assertions.

## Visual inspection and next step

Directly inspected junction, generated crypt and throne pairs. The geometry/cap changes are visible with matching actors and floor detail. Five biome sheets and the other generated/fractional captures are linked in the gallery; this is not blanket human acceptance of all patterns, lighting conditions or artwork.

**AB-02A complete; proposed treatment awaits visual review. AB-02B remains pending** and needs a separate integration request. Potential integration work includes candidate painter placement/cache versioning, parity with the selected preview, game fog/torch/camera/culling and the full runtime/offline regression matrix. Do not copy the candidate into sprites.js just because these preview checks passed. Do not proceed into companion/boss/save changes.

Native GR-09 stays **UNVERIFIED**, along with existing physical-device/listening/final-art alpha gaps. No commits or publication.

## Reproduction

Use working Node (this host needs `DYLD_LIBRARY_PATH=/opt/homebrew/Cellar/simdutf/9.3.2_1/lib /opt/homebrew/bin/node`) for build-fixtures.cjs and the review runner. Runner uses external installed Playwright/Chrome and a loopback whitelist of only the preview scripts plus two existing art/sprite scripts. The review tools are development-only, not needed by the game. Existing classic-script relative links support local user viewing; restricted tool file:// access is not tested or worked around.
