# Milestone activation — new games and valid saves (2026-12-02)

Implemented the separate user request following AB-08: **new games now use `milestones-20-v1`, and valid wire-v2 saves for either supported campaign load publicly**. Valid wire-v1 files still normalize to `legacy-2.1`. Imported legacy runs retain their released encounters, future-floor rules, combat, companions and artwork; restarting creates a fresh milestone adventure rather than converting the loaded run.

**Native GR-09 remains UNVERIFIED.** No commits, staging, publishing, release/version change or artwork bake. GAME_VERSION stays2.1.0; save format stays2. Source-art approvals and payload are unchanged. [Current manual/platform gaps](manual-acceptance.md).

## Implementation boundary

The runtime change selects the complete immutable milestone profile as `DEFAULT_CAMPAIGN_ID` and admits that exact ID in `campaignRules`. All existing generation, targeting, source-aware damage, status, art, serialization, detached hydration and atomic/cooperative UI paths already consume the selected profile. No global BOSSES edit, relaxed validator, schema/field addition, profile-conversion function, selector, bypass flag or console profile switch was added.

- **New adventure / R / newGame:** main20 Mimic /40 Medusa /60 Dark Wizard /80 Golem /100 Dragon; optional3 Cook /7 Bartender /10 Hydra /30 Boar /50 Skeleton King. Keys remain required1–99, even where an optional boss may be left alive; main bosses also gate descent. Final dragon→princess→twist/sunset/no101 unchanged.
- **Wire-v1:** exact old schema, validated against immutable released rules; only detached runtime normalization adds legacy ID/zero petrification. No new-profile inference from filename/version text/receiver. High XP, guard history, aliases and original input byte/node bounds remain supported.
- **Wire-v2:** exact known profile ID selects rules. Both legacy and milestones validate independently of the currently displayed run; malformed/mixed-profile floors, arbitrary Golem definitions, unknown IDs/fields and invalid status remain refused. No fallback to legacy.
- **Legacy travel / fresh debug travel / portal / re-export:** retain legacy profile and original unseen encounters/combat; e.g.depth80 still Medusa, physical attacks still work and the new contact freeze is absent. Milestone depth80 is Golem. No conversion on loading, travel, saving or rendering.
- **Milestone status saves:** current activeTime and exact frozen/protected/expired deadlines survive parse/preview/hydrate/commit/export. Loading a frozen or defeated-Medusa encounter does not thaw/reset/reapply it or repeat rewards. Real travel/death/finale/restart retain existing cleanup. Receiver audio/art are attached atomically; failed presentation, Cancel and stale sessions preserve the original run/profile.

The player guide now lists the active main/optional schedule, exact generated stats, vulnerabilities and new artwork, while folding the retained legacy boss reference separately. README stays concise and explains older-save continuity. No change was needed to player Help or runtime art. Earlier AB-08/AB-07 staging statements that milestones were unavailable describe those phases; this explicit activation supersedes that restriction without passing their native/human gaps.

## Regression strategy

Most older behavioral tests explicitly exercise the legacy profile from the common floor1/town fixture before any interaction. Three legacy reset-loop fixtures now reselect that common legacy fixture; one skip/restart test correctly uses new Mimic20 after R. This preserves released regression coverage while testing the new restart behavior. New activation tests pass `fixtureProfile=null`, so actual initialization chooses the default; they never assign `state.campaignId` or replace `campaignRules`.

Existing B2/B6/B7 fixture rule injection was removed. Those milestone tests now use the production default/resolver, and former unavailable-profile expectations now check valid public admission or genuinely unknown/mixed-profile refusal. No production newGame/resolver wrapper exists in tests. Seven new focused groups cover default/restart, bidirectional v1/v2 exactness/resources, legacy future generation/travel/combat, active/protected/expired/post-kill status, strict negatives, cooperative preview/Cancel/confirm and cross-profile rollback/stale tokens. **All7 fail on the pre-activation runtime**, [before-regressions.txt](before-regressions.txt).

## Verification

| Check | Result |
| --- | --- |
| Full game suite | **360/360 pass** — [game-tests.txt](game-tests.txt). |
| Activation groups | **7/7 pass**, [focused](activation-focused.txt); production-default fixtures, no profile/resolver injection. |
| Existing profile/combat/art groups | **34/34 pass**, [existing-focused.txt](existing-focused.txt), after updating admission expectations and removing dormant-model overrides. Legacy restart fixtures separately rechecked: [restart-fixtures.txt](restart-fixtures.txt). |
| Legacy preservation | **100** exact before/current fresh floor/encounter/next-four-RNG matches, **71** archived v1→v2→v2 exact durable round trips, **13** exact released boss kill DTO/reward/log comparisons. This runner starts from an actual public legacy import in both runtimes, not a production rules override. [Data](legacy-model.json), [runner](check-legacy.cjs). |
| Both complete campaigns | Public milestone new game and publicly imported legacy each traverse100 staged floors, collect99 real carrier drops/keys and resolve once-only bosses/rescue.15 exact public detached-hydration checkpoints include living/dead Medusa deadlines. All final phases/no101/restart to milestones pass. [Data](campaign.json), [runner](check-campaign.cjs). Positions/lethal damage staged, render/audio disabled; not natural-play/balance acceptance. |
| Browser/public file UI | Desktop/touch-emulated actual downloads/FileReader/input imports: real milestone default, v1 preview Cancel/confirmed legacy load, correct unseen legacy80/physical rules/portal continuity, milestone preview Cancel/confirmed exact load, frozen save deadlines/HP/MP, fresh-context downloaded Golem import, unknown/mixed/forged refusal and R→milestones. Storage disabled; no JS errors/failed/external requests. No profile assignment/resolver replacement. [Data](browser.json), [runner](check-browser.cjs), [captures](screenshots/). |
| Prepared sources/payload | **33/33 source-art tests pass**, [preview](preview-tests.txt); deterministic non-writing [bake](bake.txt) passes. Generated art/approved sheets unchanged. |
| Clean distribution | Five-file tracked local review ZIP/copy/extraction/CRC/SHA checks pass, [package identity](package.json), [builder](package-review.py). Browser checks run from clean/relocated package paths. No release/publication. |
| Filesystem smoke | Clean and relocated folders initialize milestones/Golem, publicly import v1 legacy/old Medusa80, and restart milestones: [result](smoke.txt), [data](smoke.json), [runner](check-smoke.cjs). VM plain-script loading, not native file URL observation. |
| Integrity | Syntax, unchanged other runtime files/staging/art, local links and diff whitespace: [file checks](file-checks.json), [runtime-only diff](runtime.diff). |

Browser transport was a restricted clean/relocated five-file loopback whitelist, offline after bootstrap. Automated file inputs/FileReader/Blob are real; **native file://, OS chooser, physical mobile and native visibility are not observed**. No workaround was attempted. Current natural balance, listening, final human visual/platform acceptance and native GR-09 remain open; the user authorized activation without claiming those checks passed. Performance/art workload is unchanged from AB-08; no additional performance claim or version bump is implied.

## Current player-facing reference

[Actual generated milestone stats](milestone-rules.json), [exporter](export-rules.cjs). Main encounter stats include Medusa653 HP/152 ATK at40, Wizard970/240 at60 and Golem1886/341 at80. These are the previously approved versioned baseline, not a new rebalance. Source scale/large single-tile boss presentation and half-height followers remain AB-07 behavior.
