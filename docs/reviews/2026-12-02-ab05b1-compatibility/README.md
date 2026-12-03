# AB-05B1 — legacy campaign/save foundation (2026-12-02)

Implemented the separately authorized B1 foundation from the [AB-05A contract](../2026-12-02-ab05a-compatibility/compatibility-contract.md). **New runs remain legacy; milestone creation and imports remain unavailable.** No new roster, immunity/contact-freeze mechanic, Golem stats or artwork integration. Game branding remains2.1.0; save schema changes independently to writer2/readers1+2. No commits, staging or publishing. **Native GR-09 remains unverified.**

## Implementation

- Immutable `LEGACY_CAMPAIGN` owns the released catalogue (bosses/themes/ordinary monsters/items/biomes/spells/companions), gate list, biome cycle, arena sizes and boss/ordinary scaling. Nested records and arrays are frozen; existing global names remain read-compatible frozen references. Future campaigns must have separate definitions, not edits to these released values. Golden release fixtures/tests pin those values and generation behavior.
- `campaignRules(id)` admits exactly `legacy-2.1`; known `milestones-20-v1` gets an **unavailable campaign** error, other IDs reject. Defaults are explicitly legacy. Boss/biome/encounter/pool helpers accept rules; generation, arena selection, guard stats, themed props, companion lookup/board and data validators use that context. `campaignEncounter` distinguishes semantic encounter metadata from gate membership without moving any current bosses.
- New state fields: `campaignId` and `petrification:{frozenUntil:0,protectedUntil:0}`. Neither is floor-saved. New game, travel and debug generation retain legacy behavior; status is zero-only in this phase. No deadline application or new combat policy is present.
- Writer emits strict **wire v2** with only those two extra run fields. Parser/validator accept exact v1 or legacy-v2, preserving the input wire version in detached DTOs. Unknown versions/keys/identities and nonzero/partial/malformed legacy status reject. Semver/file name/current run do not select rules.
- Hydration validates the original wire format first; only its detached v1 run receives legacy/zero defaults. No revalidation of a larger normalized object as a v2 input. Candidate profile context governs every cached/current floor and companion, independently of receiver state. Existing aliases, full current encounters, negative corpses, guard history, XP, gear/resources and deadlines remain exact.
- Existing atomic commit/cooperative/cancel/rollback paths are retained. The load preview names **Legacy campaign** and source save format. A milestone file reports unavailable, stays uncommitted and allows Cancel/retry. Help/player docs explain that original2.1 cannot read new saves; keep original files. No autosave or extra confirmation flow.

Input/output limits remain32MiB,4M nodes, depth16, arrays65536, record128 and existing category bounds. Validated v1 can hydrate with bounded extra internal fields even at an input limit. If a resulting v2 export exceeds an output limit it refuses without pruning/modifying the adventure. Original2.1 readers correctly reject v2; forward v1 import is supported, reverse compatibility is not promised.

## Verification

| Check | Result/evidence |
| --- | --- |
| Full behavioral suite | **325/325 pass** — [game-tests.txt](game-tests.txt). Previous319 plus6 new groups. |
| New B1 regression groups | **6/6 pass** — [b1-focused.txt](b1-focused.txt). All6 fail on pre-B1 runtime — [before-regressions.txt](before-regressions.txt). |
| Existing focused S1/S2/campaign/return tests | **35/35 pass** on first implementation pass — [initial-focused.txt](initial-focused.txt); final full suite supersedes this scoped checkpoint. |
| Prepared sources | **33/33 pass** (including approved AB-04 assets), [preview-tests.txt](preview-tests.txt). Non-writing payload check [passes](bake.txt). |
| Legacy fixtures | All **71** archived released-v1 files migrate to exact expected v2 (only version + two required fields added), then reload/re-export identically — [model.json](model.json), [model runner](check-model.cjs). New unit group also verifies input/live-state immutability, aliases/Sets and throw-on-hydration-RNG/action helpers under a different receiver context. |
| Generation/progression | **100** same-seed before/after fresh floor/encounter/next-four-RNG comparisons match; profile stays legacy. Model comparison stubs render/audio and does not promise RNG persistence across loading files. |
| Boundaries | Actual32MiB whitespace-padded v1 parses/hydrates; one extra byte rejects. Exact valid compact-byte and structural-node edge fixtures use a test-only source-limit transform to cheaply prove normalization doesn't consume a larger wire budget and oversized v2 output refuses without mutation. Production constants stay32MiB/4M; existing S1 production4M overflow and S4 row/large-file checks pass in the full suite. Reduced-limit fixtures are not misreported as actual4M-node migrated adventures. |
| Transaction/UI recovery | Both wire versions: cooperative/sync identity, v1/v2 Cancel/stale token/failed paint rollback, resources/aliases; missing/unknown/extra/new-profile fields; no fallback. |
| Browser file flows | Desktop/touch-emulated Chrome: actual Blob downloads, FileReader/input uploads, v1 preview Cancel, confirmed15-floor import, exact v2 download, oversized-text cooperative unavailable-campaign rejection with misleading filename, fresh-context v2 launch load. No JS/failed/external requests. [Metrics](browser.json), [runner](check-browser.cjs), captures below. |
| Offline VM | Filesystem-loaded three scripts: scroll travel, HP/MP preservation and atomic v1 import — [result](offline-vm-smoke.txt), [runner](check-offline-vm.cjs). Documented historical external smoke path is still absent. |
| Integrity | Runtime/test/review syntax, local doc links, approved artwork hashes, unchanged generated payload, staging preservation and diff whitespace checks pass — [file checks](file-checks.json). |

Initial new-test failures were fixture issues: using a nonexistent opener name and expecting the wrong error text for the existing raw-length guard. Corrected to `openLoadGame()` and the actual `text length/type` boundary refusal; no production guard was weakened. Before-runtime tests use the current harness plus a read-only docs symlink to avoid mistaking missing golden files for a regression.

Full suite uses the final runtime logic. The later Help/player note is static copy and the final browser flow was rerun after it. No broad performance claim; existing large/cooperative save tests pass, but a new paired performance baseline is outside B1.

## Browser evidence and limits

[Desktop v1 preview](screenshots/desktop-v1-preview.png) · [desktop loaded](screenshots/desktop-legacy-loaded.png) · [desktop refusal](screenshots/desktop-unavailable.png) · [touch preview](screenshots/touch-v1-preview.png) · [touch loaded](screenshots/touch-legacy-loaded.png) · [touch refusal](screenshots/touch-unavailable.png).

Directly inspected desktop preview and touch unavailable-campaign dialog. Transport was a **restricted loopback HTTP whitelist, offline after bootstrap**, not native file://. Files were selected through automated file-input uploads, not an observed native OS chooser. Touch emulation is not a physical mobile device. No native background/minimize observation, human campaign or new alpha release. **GR-09 remains unverified.**

Reproduce `node --test tests/game.test.cjs` and the runners above from root. On this host prefix Node with `DYLD_LIBRARY_PATH=/opt/homebrew/Cellar/simdutf/9.3.2_1/lib /opt/homebrew/bin/node`. `check-model.cjs` references session-local `/tmp/dungeon-ab05b1-before`; [starting hashes](before-hashes.json) identify that baseline, already containing earlier alpha fixes. Archived AB-05A golden files were read, never regenerated by B1.

## Handoff

B1 complete. Next separately requested item: **AB-05B2 exact milestone definitions and optional/main gate separation**. Settle/version the Golem numeric record and test candidate rules; keep public milestone load admission/default activation closed until applicable AB-06/07 behavior/art prerequisites are ready. Frozen legacy rules must remain intact for imported existing and future floors. Do not infer activation, asset integration, commits or release approval from B1 completion.
