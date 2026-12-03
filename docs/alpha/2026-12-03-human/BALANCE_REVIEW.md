# Balance review for human alpha — 3 December 2026

## Current conclusion

The earned chain reaches the finale and378 recorded behavioral tests pass. That establishes working mechanics under the reported automated policies, not normal-rate/casual-player fairness. The final successful policies used100ms inputs rather than the original200ms policies, with different tactics and fresh receiver RNG after imports. Do not attribute the outcome solely to speed or use it as a human win rate. See [finale evidence and retained failures](../../reviews/2026-12-02-natural-dragon/README.md).

No broken runtime rule was confirmed in the earned follow-ups. This task prepares evidence collection only: no numerical, control, profile, schema or runtime changes. **Native GR-09 remains UNVERIFIED**, and the existing [human/platform checklist](../../reviews/2026-12-02-milestone-activation/manual-acceptance.md) stays open.

## Questions the pack should resolve

| Risk | Existing observation | Human question / scenario |
| --- | --- | --- |
| B1: combined bursts and warnings | Two Orc164 hits exceed310HP; two154 exceed300. Medusa+Orc also killed a supplied browser hero. Separate monsters have independent cooldowns. [Golem evidence](../../reviews/2026-12-02-natural-golem/README.md) | Was the threat visible/understandable early enough to act? Was the decisive hit avoidable at a comfortable pace? S1/S3/S5/S6 |
| B2: long-range pressure | King212-damage bones reach6 tiles, beyond some current fog visibility. Largest-visible-hit controller healing failed. [Wizard evidence](../../reviews/2026-12-02-natural-wizard/README.md) | Are the log, projectiles, intro and health feedback sufficient before a large hit? Compare approach with active snapshot; label load disadvantage. S3 |
| B3: health-pause discontinuity | Golem302 against310HP leaves8 and triggers pause; dragon398 exceeds320HP and gives no rescue pause. These are existing rules, not a confirmed implementation bug. | Does survival depend on confusing threshold behavior or repetitive paused potion use? Are lethal threats telegraphed? S5/S6 |
| B4: resource/economy variance | Efficient explore-all policies carry hundreds of potions, while one key-first continuation exhausted them by89. Healer/Barrier loops consumed MP/supplies or stalled. | Are there meaningful choices without excessive grinding, hoarding or forced resets? Record actual spending/time. S2/S5/S7 |
| B5: targeting/healer priority | Bow/spells auto-target within eligibility rules; healers can undo boss damage faster than some spacing policies remove it. | Can players discover and execute a useful tactic without fighting the targeting controls? S5/S6 |
| B6: recovery value and availability | Scroll spends one item but does not restore MP; Inn does. Town time freezes retreat cooldown; a living boss resets on floor return. | Are these costs and cancellation/return behavior clear? Does escape preserve useful agency with few supplies? S2/S7 |
| B7: input/accessibility and finale | Rapid policies won; original-rate failures remain. A controller also died after dragon while seeking the princess. | Are controls comfortable, is the post-boss objective clear, and can players reach the ending without an unexplained final death? S6 |

## Save selection and interpretation

Nine files are exact gzip-decompressed earned JSON bytes; `manifest.json` binds each to its original source hash and runtime. M40 and other prepared fights deliberately retain large inventories. **Do not call a three-potion spending budget a naturally small inventory.** The optional S2 budget is a separate controlled challenge; D100B really has12 potions. No shortages, status effects or safer actor positions were fabricated.

Approach files preserve exploration pressure; active-fight files isolate a later moment and can impose an immediate load disadvantage. Record which was used. K50B uses an actually earned full-HP King snapshot; active snapshots are not normalized to full HP. E100 stands on the princess through real prior walking, before its once-only reward. Source dragon lineages include the documented rapid-input completion policy; their loot/progression is earned, but their history is not a casual-player baseline.

Read-before-load instructions and optional post-attempt hints separate mechanic discoverability from informed tactical execution. Retry the original file as a new attempt; keep deaths, timeouts, voluntary-budget exceedances and Not observed rows. Do not combine a learned retry with a blind first attempt or silently report only wins.

## Collection and triage

Start with a small mixed group of testers, including someone unfamiliar with the mechanics. Offer selected cards rather than requiring everyone to finish100 floors or the whole pack. Capture device/input setup, prior knowledge/hints, actual start/end resources, outcome, approximate time, fairness/control ratings and one concrete reproduction. The supplied short form is a collection aid, not a statistical acceptance threshold.

For each finding:

1. Separate incorrect behavior from difficulty, communication, device/input problems, deliberate-budget limits and a disadvantaged active snapshot.
2. Reproduce suspected correctness failures on the exact build/save; add a focused regression before a minimal fix. Preserve the original observation.
3. For tuning, identify the intended player experience and review alternatives using matched starting saves and repeated attempts. Control or disclose tactic, learning and RNG differences. Do not derive a nerf from one bot death or one fast victory.
4. Check versioned save compatibility before changing frozen catalogs/scaling/costs. Existing legacy/milestone saves use explicit profiles and strict identity/stat validation; changing those definitions in place can invalidate valid files. A separate tuning plan must specify profile/admission/migration policy and regressions, without silently converting legacy or existing milestone runs.
5. Update only actually observed acceptance rows. A blank form, archive validation or synthetic visibility fixture is not human approval or native GR-09 evidence.

**Pending decisions:** intended difficulty, acceptable reaction/input demands, warning clarity, recovery/stock economy and any versioned tuning. No option is approved by this review. Deferred themed extras remain lower priority than these acceptance findings.

## Preparation versus acceptance

The preparation verifier may prove archive identity, public save loadability and selected browser workflows. It does not complete native offline-file launch, OS chooser Cancel, current second-engine/Firefox retest, physical mobile controls, listening, final subjective visual acceptance or natural human full-campaign balance. Those remain explicit rows in the shared checklist. A tester can record a genuine tab/minimize observation, but this preparation task leaves **GR-09 UNVERIFIED** and makes no status upgrade.

No runtime edits, staging, commits, publishing or release authorization are part of this pack.
