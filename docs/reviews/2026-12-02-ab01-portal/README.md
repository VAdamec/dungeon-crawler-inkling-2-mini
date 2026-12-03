# AB-01 — town return portal presentation

2026-12-02. Requested AB-01 complete within the evidence below. No commit/publishing/version/schema/art-payload change. Existing planning edits and untracked artwork reference remain preserved. **Native GR-09 remains UNVERIFIED.** AB-02 and later phases were not implemented.

## Reproduction and findings

The existing scroll/debug return data was not missing in the reproduced scenarios: J and the gate already returned to the saved encounter. The missing presentation had three concrete causes:

1. `enterTown` uses fixed spawn (38,26); gate (55,29) lies outside the 18×12 arrival viewport. The portal painter and its world bubble therefore show nothing at arrival, and the town chart had no gate/portal landmark. The objective said “Press J there,” although J is valid anywhere in town. It also called a debug-created portal a Town Scroll portal.
2. Retreat correctly preserves a saved gate return while intentionally clearing `townPortalOpen`; it advertised no destination-specific return cue and should not be turned into a free scroll portal.
3. Portal painting used tile-only `inRenderCamera` even though its authored artwork/culling/animation eligibility can extend beyond that tile. A thin visible overhang disappeared when the gate tile crossed the viewport edge.

[Before state/draw-route reproduction](reproduction-before.json) · [after](reproduction-after.json) · [runner](check-reproduction.cjs). Fresh town, real scroll/debug transitions and confirmed retreat were checked separately. No claim that every possible player save or reported wall problem was reproduced.

## Narrow fix

- Return objective names the saved depth immediately on arrival. Open portals say **Press J to return now, or Space at the ◇ gate**; retreat says **Space beside the ◇ gate**, preserving its closed-portal state. Return information takes precedence over starter guidance.
- Fully known town chart identifies the permanent gate with a diamond: violet when a scroll/debug portal is open, gold otherwise. Static legend/accessible chart description identify it. Dungeon minimap secrecy rules are unchanged.
- In-world gate bubble names the destination and appropriate control. Existing prepared portal art is unchanged; painting now uses existing art-aware culling, consistent with animated-art visibility.
- Player guide/quick controls correct J's availability anywhere in town. Unreleased changelog, developer status, AB-01 task/plan and handover updated.

Gate/spawn coordinates, world maps, one-use return point, safe fallback, scroll cost, HP/MP, progression, companion, cooldown, stock/loot, collision, RNG, save schema v1 and version 2.1.0 remain unchanged. No second portal object, free travel mode, extra state field, new art, boss/companion-size/wall implementation or UI framework.

[Game delta](game-delta.patch) · [test delta](tests-delta.patch) · [file/protection checks](file-checks.json).

## Regression proof and tests

- Five new AB-01 groups **all fail on pre-fix source** ([log](before-regressions.txt)): absent destination/usable-arrival shortcut, absent retreat destination, missing gate marker, clipped overlapping portal and lost destination feedback after load/UI. The old travel/save state itself was already functioning.
- Then **312/312 full game** ([log](game-tests.txt)), **22/22 focused** ([log](focused-tests.txt)), **27/27 prepared-source** ([log](preview-tests.txt)). Five new groups cover scroll/debug arrival, retreat distinction, town-only marker/secrecy, edge painting and Save/Load+Help+cancelled-market+once-only return.
- Existing HUD test now creates a real portal via descent+Town Scroll instead of setting only `townPortalOpen=true` without return metadata. Expectations were retained; invalid fixture was replaced, not weakened.
- **Nine seeded comparisons** (42/713/20261202 × scroll/debug/retreat): exact full durable DTO at arrival and after return, plus next eight RNG samples, match pre-fix source ([results](state-comparison.json), [runner](check-state.cjs)). Normal rendering enabled for this semantic comparison; visual inspection is independent.
- All three runtime scripts and review runners pass syntax; non-writing deterministic [bake](bake.txt) passes; payload/sprites protected hashes match baseline.

## Actual browser/transport evidence

[Runner](check-browser.cjs) · [results](browser.json) · [log](browser.txt) · [captures](screenshots/README.md).

Chrome 158.0.8127.91; exact environment and scenario values are recorded in browser.json. Eleven scenarios: before scroll arrival/edge at desktop and narrow touch view; after fresh/scroll/debug/retreat at desktop 1440×1000 and touch-emulated 390×844, plus scroll at landscape 844×390. Positions/resources and seed42 staged, ordinary simulation intervals stopped. Interactions use keyboard/click; touch-capable viewports do not establish physical-device behavior.

Seven post-fix return cases transport actual Blob downloads through FileReader checked preview, preview Cancel and explicit Load; compare full durable DTO equality. Help and cancelled staged shop preserve portal/return metadata and currency. J from town spawn, debug gate Space, and retreat gate Space return exactly once, preserving HP/MP/scroll count/cooldown/companion. Fresh town promises no saved return. No page/console errors, external requests or failed requests in the final run.

**Transport limit:** the browser tool's file-URL restriction remains respected. The visual probe uses a loopback HTTP server restricted to the same five **public game runtime files**, with storage/IndexedDB methods made to throw and network offline after bootstrap. No arbitrary filesystem exposure, file:// navigation, native tab/minimize or chooser-cancel test. HTTP results are not called file-protocol acceptance. A test-only favicon route handles Chrome's optional icon request after going offline; the first probe had passed game assertions but failed zero-console-errors on those offline requests ([retained initial log](browser-initial-offline-favicon.txt)). No game-resource exception or runtime workaround was added.

## Edge visual comparison

Before/after edge captures share seed, actor positions, camera, environment frame and viewport. [Read-only PNG pixel comparison](edge-pixel-comparison.json) finds just **6 changed pixels** on the desktop capture's extreme right border, and **1** on the narrow capture. This is a thin-overhang culling regression, not a major portal redesign. Arrival visibility is addressed through the objective/chart; the portal remains at its actual gate and does not teleport next to the hero.

Inspected desktop/narrow arrival, edge and gate frames: new instructions are readable, gate portal remains distinct from retreat's gate return and no horizontal document overflow was measured. These sampled frames do not close final human graphics/physical-mobile acceptance or AB-02 wall reports.

## Offline startup and remaining limitations

The documented external legacy smoke at `/var/folders/lp/737kz569419gglsqmvs0x0200000gn/T/opencode/smoke.js` is no longer present in the environment ([unavailable log](smoke.txt)). It was not silently recreated or claimed passed. A separate temporary filesystem-loaded Node VM smoke using the existing DOM/canvas harness loaded art-runtime → sprites → game and exercised launch, scroll town return/J with exact HP/MP/counts: **AB01_OFFLINE_VM_SMOKE_OK** ([log](offline-vm-smoke.txt)). This is not a native file:// browser observation or the original external SMOKE_OK.

Native GR-09 remains **UNVERIFIED**. Native file chooser cancellation, physical mobile/listening and full natural campaign/final visual acceptance remain alpha follow-up. No new Firefox/Safari acceptance, per-device FPS or broad performance benchmark is claimed. Next bounded phase is AB-02A wall diagnosis/revised preview, only when requested.

## Reproduce

Use the host's working Node with `DYLD_LIBRARY_PATH=/opt/homebrew/Cellar/simdutf/9.3.2_1/lib`, full/focused test commands above, prepared-source suite and non-writing bake. Development runners use external Playwright/Chrome, not game dependencies. Before evidence uses `/tmp/dungeon-ab01-before` source snapshot; do not claim comparisons if that snapshot is unavailable. The comparison test file includes the new regressions but loads pre-fix runtime sources. Probe HTTP is explicitly scoped above. Review files never become runtime imports/fetches.
