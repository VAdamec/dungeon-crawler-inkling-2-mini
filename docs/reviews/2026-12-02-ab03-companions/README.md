# AB-03 — companion visible sizing (2026-12-02)

Implemented the requested half-hero follower sizing. No commits, staging, publishing, version bump or save-format change. Existing AB-01/AB-02B and unrelated edits are preserved. **Native GR-09 remains unverified.**

## Display geometry

`companionVisual()` resolves all eleven current roles and computes a stable scale from the authored visible union across every direction/frame. The union is **24 world pixels high versus the hero's 48**, or 48 versus 96 at the existing 2× map zoom. Width scales proportionally. No artwork/payload changes and no second density/zoom multiplication.

Each role keeps one scale during animation. Individual authored poses can be shorter than the union: a closed Mimic chest, crouched boar or folded dragon is intentionally shorter than its open/upright pose. The 45–55% target applies to the all-pose visible envelope, not per-frame stretching. [Measured role/frame ranges](browser.json).

Drawing, shared ground shadows, art culling and speech all use this scale. Speech rests above the union top, and drawing/culling use interpolated feet. Visible companion overhang keeps wing/movement frames scheduled at viewport edges without bypassing fog. `townActorScale()` applies the same size to waiting Marmalade and Pip, while other animals/NPCs keep their existing scale. The gate objective names Marmalade without the obsolete “huge cat” description.

Legacy registry/actor `scale` metadata remains unchanged for strict v1 save compatibility; it no longer controls follower display. No combat damage/range/timers, light radius, logical coordinates/collision, unlock/selection/adoption rules, picker portraits, boss enemies, summoned guards or cinematic actors were resized. Golem is a future identity under AB-07.

| Role | Previous union height (world px) | New union height | Authored pose range |
| --- | ---: | ---: | ---: |
| marmalade | 21.00 | 24 | 20.57–24.00 |
| pip | 9.80 | 24 | 19.71–24.00 |
| mimic | 18.15 | 24 | 14.91–24.00 |
| hydra | 26.40 | 24 | 21.50–24.00 |
| boar | 19.80 | 24 | 17.67–24.00 |
| medusa | 26.40 | 24 | 23.50–24.00 |
| wizard | 26.40 | 24 | 22.50–24.00 |
| skeletonKing | 28.05 | 24 | 23.29–24.00 |
| dragon | 28.60 | 24 | 18.23–24.00 |
| cook | 18.15 | 24 | 22.91–24.00 |
| bartender | 16.50 | 24 | 23.20–24.00 |

## Review images

[Hero/follower scale sheet](screenshots/companion-scale-sheet.png) — all roles, front/walking/rear poses at the same world scale, with fixed ground baselines and measured heights. Directly inspected the sheet plus Pip/dragon map views.

| View | Before | After |
| --- | --- | --- |
| Marmalade | [map](screenshots/before-desktop-marmalade.png) | [map](screenshots/after-desktop-marmalade.png) |
| Pip | [map](screenshots/before-desktop-pip.png) | [map](screenshots/after-desktop-pip.png) |
| Dragon companion | [map](screenshots/before-desktop-dragon.png) | [map](screenshots/after-desktop-dragon.png) |
| Waiting starters | [town](screenshots/before-desktop-town.png) | [town](screenshots/after-desktop-town.png) |

Matching touch-viewport canvas captures are in `screenshots/`. They are intrinsic canvas images, not physical-mobile or full-page layout acceptance. The sheet uses world pixels; the actual map includes the unchanged 2× map zoom.

## Verification

- Four new regression groups: all-role union sizing/stable poses and waiting starters; feet/culling/speech/shadow/fog; all-role switching/travel/detached hydration/save equality; animation scheduling for visible overhang versus hidden/offscreen actors. All four fail on the old runtime (three because the new geometry helper is absent; the fourth directly exposes the old logical-viewport animation gate). Old visual tests now assert displayed height rather than arithmetic on obsolete scale constants, while preserving legacy metadata compatibility assertions. [Old-runtime failures](before-regressions.txt).
- **319/319 full game tests and 8 focused tests pass**. [Full final suite](game-tests.txt), [focused result](focused-tests.txt). Runtime/test/runner syntax, Markdown local links, file-scope/staging preservation and `git diff --check` pass; [file checks](file-checks.json).
- **27 prepared-source tests pass**, deterministic non-writing bake passes. [Preview](preview-tests.txt), [bake](bake.txt).
- Chrome restricted-loopback HTTP/offline-after-bootstrap checks measure all eleven roles at exact 0.5 union ratio and compare desktop/touch-emulated before/after durable data for the three map views and waiting town actors. No browser errors or external/failed requests. [Browser evidence](browser.json), [runner](check-browser.cjs).
- Nine seeded rendering-enabled scroll/debug/retreat comparisons preserve complete durable arrival/return data and next-eight RNG values. [State evidence](state-comparison.json), [runner](check-state.cjs).
- Filesystem-loaded three-script VM smoke passes launch/dungeon/scroll return with exact HP/MP/scroll preservation. [Smoke](offline-vm-smoke.txt). The documented historical external smoke script remains unavailable.

Before copies in `/tmp/dungeon-ab03-before` are session-local and include prior AB-01/AB-02B work; [starting hashes](before-hashes.json) identify them. Browser scenes use seeded generation, stopped timers and helper-driven companion selection/settled motion for fair views. An initial contact-sheet fixture attempted to replace the constant game context; the fixture was corrected to paint through the real context and copy rows, with no production workaround. Preliminary/intermediate suites were superseded by the final suite after adding edge-motion coverage and correcting the obsolete rendered-cat scale expectation; no gameplay assertions were removed.

Native `file://`, physical mobile, human playthrough and native background/minimize transitions were not newly observed. **Native GR-09 remains unverified.** No performance/FPS claim; source raster caches and picker sizing remain unchanged.

AB-03 is complete within this scope. Next bounded item is AB-04 boss-art preparation/review when separately requested; campaign/save compatibility audit AB-05A still precedes campaign integration.
