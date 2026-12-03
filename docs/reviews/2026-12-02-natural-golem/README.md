# Earned progression through Golem80 — 2026-12-02

## Result

Five continuations from genuine earned Wizard-victory files produced **two Golem80 victories and three deaths before the boss**. Three separate spacing/Barrier replays produced two deaths and one controller-limit stalemate. Real-time Chrome observed a direct Bow/potion victory and a spacing/Barrier controller timeout. All failures remain recorded; this is not an all-runs-pass or human balance acceptance claim.

No broken runtime rule was confirmed. **No gameplay, number, profile/schema, artwork or version change.** Three new earned-state/range/Barrier/recovery/permanent-defeat regression groups pass. Native GR-09 remains **UNVERIFIED**. No staging, commits, publishing or release action.

## Earned sources and method

[Controller](controller.js), [continuation runner](run-earned.cjs), [exact summaries](summary.json). Source paths and SHA-256 are in each `<tag>-result.json`; original compressed action traces and portable checkpoints are retained. The starting victories come from [Wizard60 earned testing](../2026-12-02-natural-wizard/README.md), which itself preserves the Medusa-run provenance and earlier failures.

| Original tag | Wizard-report starting file | Collection policy |
| --- | --- | --- |
|42|42-browser-after.json.gz|Explore-all|
|713|713-risk-aware-wizard-defeated.json.gz|Explore-all|
|20261202|20261202-risk-aware-wizard-defeated.json.gz|Explore-all|
|42-key-first|42-key-first-risk-aware-wizard-defeated.json.gz|Key-first|
|713-key-first|713-key-first-browser-after.json.gz|Key-first|

All start after a legitimate Wizard defeat. Normal controls earn the intervening XP, gold, supplies, keys, exploration and descent rewards. No debug level, scripted/direct damage, positioning, gear/HP/MP/item grant or profile conversion. Movement uses discovered terrain; combat observes currently visible targets, public catalog stats and already-attributed log damage. Hidden carrier IDs and unrevealed-spike locations are not routing data.

The original policy retains the previous risk-aware healing tactic: logged damage and visible threats inform potion use, without changing damage rules. Inputs run every200 simulated milliseconds, with every220ms enemy/hazard/recovery tick. Canvas/audio work is omitted while render's stat/health/pause effects remain. Public imports resume a fresh recorded receiver RNG stream (`seed+800`); portable files do not persist RNG. These are accelerated automated policies, not human reaction/feel or completion-rate measurements.

Checkpoints include61/70/79/80 arrivals where reached, the tile before79→80 descent, first visible Golem and a post-cinematic victory save through normal Escape. Original source files are referenced by hash instead of duplicated. No dead adventure is exported as a living save. Replays branch from actually earned checkpoints; they neither erase deaths nor establish same-RNG causality.

## Original continuation outcomes

| Tag | Outcome | Level / maximum HP at endpoint | Stored potions remaining |
| --- | --- | --- | --- |
|42 explore-all|Died at79|24 /310|443|
|713 explore-all|Died at78|24 /310|450|
|20261202 explore-all|Golem80 defeated|24 /310|409|
|42 key-first|Golem80 defeated|24 /310|182|
|713 key-first|Died at74|23 /300|207|

The ordinary-monster deaths happened with stocked supplies. At79, two Orc164 hits together exceeded310 maximum HP. At74, two154 hits exceeded300. At78, the final log contains Orc162 and Mage87 hits; no isolated one-monster cause is inferred from that short tail. Different monsters deliberately have independent cooldowns. Healing cannot prevent every combined burst exceeding current/max HP, and below20% pause cannot rescue an already lethal hit from above the threshold.

The two Golem arrivals:

| Tag | Level / HP / max HP / MP at sight | Potions at sight → after | Inputs after first sight |
| --- | --- | --- | --- |
|20261202|24 /310 /310 /112|417 →409|33 Bow,8 potion,3 Continue; includes nearby Wasp|
|42-key-first|24 /244 /310 /112|192 →182|27 Bow,10 potion,3 Continue, normal movement/intro Skip|

Golem has1886HP/341ATK/24DEF here. Against these heroes'39 effective defense, a strike deals302 and leaves only8HP from full310. The health pause then allows stored potions; prompt healing is central to the standing-Bow policy. Both wins retained112MP and did not need offensive spells. Huge reserves and fast control make these playable examples, not proof of fairness with ordinary small supplies or slower reactions.

## Separate spacing/Barrier replays

These branch from the failed original arrivals, with the original resources and fresh receiver RNG:

| Replay source | Outcome | Observation |
| --- | --- | --- |
|42 arrival79|Died at80 before engaging Golem|MP exhausted; final two Orc167 hits exceeded310HP;398 potions remained|
|713 arrival70|Controller limit at71|150,000 inputs without clearing a healer group; hero alive,428 potions,3MP|
|713-key-first arrival70|Died at73|Potions/Scrolls depleted by repeated recovery; retreat still cooling down; final Mage82 hits|

The tactic alternates Bow shots and retreat steps, using Barrier against close visible melee foes. This reduces damage output and consumes MP; healer groups can restore more HP than that policy removes, and repeated escapes/returns can worsen attrition. The150,000-input limit represents about8.33 simulated input hours, not a game/UI freeze or human session. No unapproved healer/stat/targeting change was made to force a win. These replays show that naive spacing is **not universally safer**; they do not prove an impossible encounter or that a different tactic cannot succeed.

## Earned Barrier and recovery regressions

[Focused results](focused.txt). Three new integration groups use authentic80-floor files:

1. Exact public round trips preserve79 collected keys/descent rewards, prior main-boss defeats, the large22×18 arena and all durable values; Help cannot alter them.
2. From the actual key-first first-sight position, two normal moves around a wall corner and normal intro Escape obtain a valid3-tile line of sight. Bow damages the observed Golem without remote melee damage or spending the enemy cooldown. Barrier costs14MP, pushes it to6 tiles without free impact damage or remote retaliation; an immediate repeat cannot push or charge again. Public load preserves the paid push/deadline. A real Scroll round trip resets the living Golem to full HP without refunding Barrier MP or advancing its cooldown through town time.
3. The authentic key-first Golem victory happened before key collection. The boss defeat and Golem companion unlock survive Scroll travel/reload without duplicating XP/gold/items or granting the missing key. Boss victory does not replace the ordinary floor-key requirement.

The range check is an isolated no-time-advance input regression, not a claim that the full encounter has paused AI. The earned runs and browser cases exercise live ticking combat separately. The test adapter must respect actual LOS around the corner and the newly triggered intro; no terrain or actor position is edited to bypass either. No failing-before runtime defect is claimed.

## Real-time browser observations

[Results](browser.json), [runner](check-browser.cjs), [direct-combat capture](screenshots/20261202-golem-defeated.png). Actual launch/FileReader/confirmation imports, the original220ms interval/rAF, keyboard/H/C controls and downloaded saves use a hash-matched relocated [five-file review package](../2026-12-02-milestone-balance/package.json). Restricted loopback transport then offline, storage disabled. No RNG, simulation-clock, position, stat or numerical overrides.

- Desktop key-first spacing/Barrier attempt:90.20s controller timeout, still310HP;8 Barrier inputs consumed the112MP pool,41 potion inputs and79 Bow inputs did not defeat the boss. Nearby healers restored Golem HP (a283HP heal is logged); final Golem1808HP,151 potions,0MP. This is a retained timeout, not a passing fight or frozen game.
- Touch-emulated explore-all direct Bow attempt: won in9.48 wall seconds,33 Bow inputs including Wasp and6 potion inputs; MP112 unchanged, final310HP/411 potions. Actual completed public save downloaded successfully.

No page errors, failed or external requests were recorded. These are imported **encounters**, not native browser replay of all80 floors, native file://, OS chooser, physical mobile, listening or human balance acceptance. **Native GR-09 remains UNVERIFIED.**

## Verification and next step

| Check | Result |
| --- | --- |
| New earned-Golem regressions |3/3 pass; [output](focused.txt) |
| Full game suite |**375/375 pass**; [output](game-tests.txt) |
| Scope/syntax/links/staging |[Integrity record](file-checks.json); runtime/art/version unchanged |
| Prepared-art tests/bake |Unchanged sources; previous33/33 and bake result retained as historical evidence, not claimed rerun |
| Browser |One victory and one retained timeout; native/platform/human limits above |

Reproduce `node run-earned.cjs` with seeds42/713/20261202; repeat42/713 using `NATURAL_POLICY=key-first`. Spacing branches use `NATURAL_TACTIC=spacing`, a distinct `NATURAL_TAG`, and `NATURAL_START=../2026-12-02-natural-golem/<original-tag>-arrival-<depth>.json.gz`. Then `node check-browser.cjs` and `python3 summarize.py`. These are development tools, not game dependencies/build/release scripts; they use the documented local Node library-path workaround and existing Playwright runtime.

Keep [human/platform acceptance](../2026-12-02-milestone-activation/manual-acceptance.md) open. Prioritize multi-enemy burst fairness, Golem's near-lethal contact versus the low-health pause, healer-priority/MP attrition and small-supply recovery. The next earned milestone scope is dragon100, using the genuine victorious80 files while retaining prior failures; address save/profile compatibility before numerical tuning. Earlier King/Wizard/Medusa risks, full human campaign/audio/art/platform observations and **native GR-09** remain open. No commits or publishing.
