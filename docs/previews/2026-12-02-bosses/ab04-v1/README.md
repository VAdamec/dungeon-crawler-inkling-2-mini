# AB-04 — boss artwork candidates

**AB-07 update (2026-12-02):** [Runtime integration/evidence](../../../reviews/2026-12-02-ab07-art/README.md) now wires these approved exports into candidate art/status/cinematics. Milestones remain unavailable; legacy art is preserved. The immutable approval/manifest and preparation-time preview-only wording below describe this original source collection, not current integration status. Native GR-09 remains unverified.


**Subsequent visual approval (2026-12-02):** the user approved the selected AB-04 artwork before requesting AB-05A. [Exact approved asset hashes](approval.json). Preparation-time pending/candidate wording and captured labels below are historical; artwork is now approved, runtime integration remains unimplemented/unrequested. Native GR-09 remains unverified.

[Open interactive preview](index.html) · [Verification/captures](../../../reviews/2026-12-02-ab04-art/README.md) · [Integration audit](integration-audit.md) · [Manifest](manifest.json)

Prepared 2026-12-02 by explicit AB-04 request. **Preview only, awaiting visual acceptance. No runtime changes or integration, commits or publishing. Native GR-09 remains unverified.**

## Artwork and animation

| Asset | Frames | Content |
| --- | ---: | --- |
| [Medusa](medusa/sheet.png) | 24 | Four directions × idle, three slither poses, cast, defeated slump; snake crown, coiled tail and stone-face staff from the reference. |
| [Dark Wizard](darkWizard/sheet.png) | 24 | Four directions × idle, three walking poses, cast, kneeling defeat; hood, red crystal staff and purple cape. |
| [Golem](golem/sheet.png) | 24 | Four directions × idle, three heavy steps, fist wind-up, rubble; mossy boulders and amber cracks. |
| [Petrified hero](petrifiedHero/sheet.png) | 4 | Four frozen-idle directions; candidate stone variant at current hero height, not a new character class. |
| [Freeze aura](freezeAura/sheet.png) | 4 | Ring appears, curls rise, strongest ring, dissipates. Selected smaller-margin revision v2. |
| [Magic dissipation](magicDissipation/sheet.png) | 4 | Incoming spell contacts violet crescent, breaks into fragments, fades. No reflected projectile. |

**84 transparent PNG frames**; per-family sheets, individual frames, source generations, exact prompts, source/export hashes, source cells/bounds, fixed anchors and one shared nearest-neighbor scale per family are retained. The renderer uses authored frames without a second procedural gait. Cast/defeat demonstrations reuse idle plus one authored cast/defeat pose; they are not multi-frame bespoke shatter/dissolve/slam animations. Golem's collapsed pose supplies rubble; no separate dust artwork is claimed.

Columns in boss sheets: idle, step A, passing, step B, cast/slam wind-up, defeat. Rows: front, back, left, right. The exporter only crops, proportionally resamples, thresholds very faint alpha below 64 and aligns feet; it does not draw/recolor artwork or change runtime payloads. Alpha above the cutoff is preserved, not flattened onto a background. `prepare.cjs` is development-only; preview playback has no build step or dependencies.

## Scale review

The preview uses actual current knight, Marmalade, Pip and dragon art from `js/art-runtime.js` via the existing sprite renderer, at the same 2× map zoom. The hero is 48 world pixels high and starter companions use AB-03's 24-world-pixel union. New Medusa/Wizard envelopes are approximately 96 high. Golem is 108 world pixels high, like the current dragon, with proportional width and the same effective pixel density as the other bosses. The line-up also demonstrates future half-hero follower sizing; no Golem companion unlock is implemented or assumed.

Select boss/direction/pose; Play/Pause or step. Arena, scale line-up, intro and defeat compositions use the same scale. Feet/bounds guides and independent status-art toggle support inspection. The Medusa arena includes both the actual hero and a separate petrified variant. Two starters together are a review fixture, not a gameplay change. PNG checkerboard exists only in gallery CSS; exported backgrounds are transparent.

Open `index.html` directly for local browsing; all scripts and images are relative and no fetch/storage/gameplay is used. **Actual native file:// behavior was not newly observed**; automated verification used a restricted local HTTP server and went offline after initial loading. Native GR-09 stays unverified.

## Provenance and reproducibility

Built-in **image_gen** produced the bosses using the supplied [boss reference](../user-boss-reference.jpeg) and current knight style reference, and the statue using the knight identity reference. Selected aura/dissipation sources use text-only prompts. Per-asset manifests record exact references and hashes. Prompt set: [Medusa](medusa/prompt.md), [Dark Wizard](darkWizard/prompt.md), [Golem](golem/prompt.md), [statue](petrifiedHero/prompt.md), [selected aura v2](freezeAura/revision-v2-prompt.md), [dissipation](magicDissipation/prompt.md). Original reference bytes and metadata remain unchanged. The reference's embedded labels/icons were not treated as gameplay instructions; no playable wizard/archer, Golem damage immunity, reflected magic or new hazard system was added.

Selected sources are `generated-source.png` for all families except Freeze Aura, which uses `revision-v2-source.png` / `revision-v2-prompt.md`. Its first generation remains as a rejected source: a motif touched a source-cell edge, so it was regenerated with clear margins. It is excluded from all exported frames.

Run from repository root (development only):

```sh
node docs/previews/2026-12-02-bosses/ab04-v1/prepare.cjs
node --test docs/previews/2026-12-02-bosses/ab04-v1/verify-ab04.cjs
```

The exporter writes only this candidate folder; it does not bake `js/art-runtime.js`. Future integration must follow the [role/pose/anchor/cinematic audit](integration-audit.md), including the current `wizard` identity versus `darkWizard` sprite distinction and the new named-pose indices. **AB-05A save/campaign audit remains a prerequisite** for campaign/new-status integration. No visual acceptance is inferred from export/test success.
