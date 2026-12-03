# AB-04 — boss artwork preparation (2026-12-02)

**Subsequent visual approval (2026-12-02):** the user approved the selected AB-04 artwork before requesting AB-05A. [Exact approved asset hashes](../../previews/2026-12-02-bosses/ab04-v1/approval.json). Preparation-time pending/candidate wording and captured labels below are historical; artwork is now approved, runtime integration remains unimplemented/unrequested. Native GR-09 remains unverified.

Artwork preparation and preview are complete within the explicit request. **Visual acceptance remains pending. No runtime/test-file changes, commits, staging, publishing, version bump or payload bake. Native GR-09 remains unverified.** Existing AB-01/02B/03 and unrelated work are preserved.

[Interactive preview](../../previews/2026-12-02-bosses/ab04-v1/index.html) · [Source/export guide](../../previews/2026-12-02-bosses/ab04-v1/README.md) · [Future integration audit](../../previews/2026-12-02-bosses/ab04-v1/integration-audit.md)

## Deliverables

- Three transparent four-direction boss sheets, 24 frames each: Medusa, Dark Wizard and Golem. Four locomotion poses plus cast/slam wind-up and defeated pose per direction.
- Four-direction petrified-knight candidate; four-frame freeze aura and magic-dissipation effects. **Six families / 84 individual frames**, fixed anchors, source density, visible bounds, family-shared scale, hashes, source images and exact generation prompts.
- Actual current hero, half-height starters and current dragon in fixed-scale comparisons. Neutral dungeon arena and intro/defeat compositions per boss. No gameplay or campaign generation in the preview; the simultaneous two followers and tiny Golem are labelled review mock-ups.
- Golem's 108-world-pixel union matches the current dragon envelope; its 128² cells and proposed scale 2 keep the same effective pixel density as the other bosses. Named-pose indices 4/5 are audited separately from current runtime walk indices 0–3. Existing runtime/baker/save/cinematic mappings need a later explicit adapter, not blind file replacement.

Built-in image_gen generated the source artwork from the supplied reference and current knight style. Mechanical Node export crops/resamples/packs; no sources were falsely described as crops from the opaque labelled JPEG. The original reference/hash remain unchanged. Freeze Aura v1 touched a source-cell edge; a new generation with larger margins was selected. No gameplay rule was inferred from image labels.

## Verification

- **6/6 new asset tests pass**: exact roster/aliases/84 count; source/sheet/frame RGBA hashes and transparent bounds; complete direction/pose matrix and unique walking/action frames; family-shared proportional scale and fixed feet; Golem/hero envelopes and lowered rubble; changing FX sequences and preview isolation. [Asset tests](asset-tests.txt).
- **33/33 total preview/source tests pass** (27 existing + 6 new). [Combined tests](preview-tests.txt). Non-writing payload bake check passes; [result](bake.txt). Runtime, preview/export/test/runner syntax, local links, deterministic re-export, unchanged runtime/reference/staging and `git diff --check` all pass.
- Chrome desktop and touch-emulated viewports: **1,536 rendered states total** (3 bosses × 4 directions × 4 poses × 4 views × 4 frame steps × 2 viewports); manifest unchanged, throw-on-RNG render checks, real selector/step/play/pause, no horizontal overflow, no errors/failed/external requests. [Browser metrics](browser.json), [runner](check-browser.cjs).
- Directly inspected exported Medusa/Golem sheets, Medusa arena, Golem/dragon line-up and Wizard defeat composition. Final revised captures hide active immunity/freeze effects during defeat and center the line-up better; final capture review is recorded with those files below.
- All five runtime files and `tests/game.test.cjs` remain identical to phase-start hashes; full 319-game-test result is **AB-03 evidence, not rerun or newly claimed by this art-only phase**. [Before hashes](before-hashes.json), [scope checks](file-checks.json).

Browser verification uses a restricted loopback HTTP whitelist then offline mode. It is **not native file://, physical-mobile or GR-09 background/minimize acceptance**. No full gameplay/performance acceptance is claimed. The initial raw source images already had real alpha; exports retain nonzero alpha above cutoff with transparent margins. New statue is an authored candidate variant rather than a silhouette-exact recolor of current hero pixels.

## Captures

[Three-boss overview](screenshots/boss-overview.png) uses identical crops and scale from the arena views. Final overview, Golem line-up and Wizard defeat captures were inspected after the export/label adjustments.

| Boss | Arena | Hero/follower/dragon scale | Intro | Defeat |
| --- | --- | --- | --- | --- |
| Medusa | [PNG](screenshots/medusa-arena.png) | [PNG](screenshots/medusa-lineup.png) | [PNG](screenshots/medusa-intro.png) | [PNG](screenshots/medusa-defeat.png) |
| Dark Wizard | [PNG](screenshots/darkWizard-arena.png) | [PNG](screenshots/darkWizard-lineup.png) | [PNG](screenshots/darkWizard-intro.png) | [PNG](screenshots/darkWizard-defeat.png) |
| Golem | [PNG](screenshots/golem-arena.png) | [PNG](screenshots/golem-lineup.png) | [PNG](screenshots/golem-intro.png) | [PNG](screenshots/golem-defeat.png) |

[Desktop page](screenshots/page-desktop.png) · [Touch-emulated page](screenshots/page-touch.png). Captures are staged art compositions, not screenshots of new playable bosses. Intro/defeat are preview compositions, not new identity-bound runtime cinematics.

## Handoff

Review the appearance/directions/animation loops and statue variant in the interactive page. AB-04 preparation is complete, not automatically approved or integrated. Next bounded technical step is **AB-05A compatibility audit when requested**; keep roster/rules/save migration out of artwork preparation. Later AB-06/AB-07 integrations must explicitly wire semantic states, aliases, named poses, secrecy and existing cinematic lifecycle controls. The final dragon/princess ending is unchanged. **Native GR-09 remains unverified.**
