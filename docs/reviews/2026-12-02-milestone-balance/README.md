# Milestone balance and recovery playtest — 2026-12-02

## Result and confirmed fix

Milestone enemies could retaliate with melee damage from outside their actual reach after a surviving bow/spell hit or Barrier push. In the generated Golem80 arena, a starter fixture died to a remote336-damage hit; in the earned-resource browser fixture a310-HP hero fell to9HP at distance3 after Bow, or distance4 after Barrier. This was an attack-eligibility bug, not an unavoidable cost of keeping distance. [Pre-fix probes](before-probes.json).

`enemyAttack()` now rejects milestone attacks lacking line of sight or valid melee/ranged/magic reach **before** cooldown, speech, combat/recovery clocks or RNG are consumed. Adjacent strikes and valid ranged attacks still work and share the existing cooldown. The released legacy branch intentionally retains its original behavior for imported campaign compatibility. Boss stats, costs, rewards, profile IDs, v2 schema, artwork and version2.1.0 are unchanged; milestones remain active. No commit, staging, publishing or payload bake.

## Controlled balance checks

[Progression accounting](progression.json) covers seeds42/713/20261202 at all five main milestones. Two policies project earned XP/gear/resources: key-carrier rewards plus all prior boss rewards and paid town purchases; or all ordinary rewards and collected loot plus paid purchases. Real pickup, confirmed market and reward functions are used. **Kills/positions and prior travel are staged; no earlier combat/hazard/resource costs are charged.** These are optimistic preparation envelopes, not natural campaign runs. Temporary checkpoint paths can be regenerated with `check-progression.cjs`.

Representative seed42 values:

| Depth / boss | Sparse route level / HP / MP | Looted route level / HP / MP | Looted stored potions |
| --- | --- | --- | --- |
|20 Mimic|10 /170 /56|18 /250 /88|146|
|40 Medusa|13 /200 /68|21 /280 /100|432|
|60 Dark Wizard|15 /220 /76|23 /300 /108|852|
|80 Golem|16 /230 /80|24 /310 /112|1439|
|100 Dragon|17 /240 /84|25 /320 /116|2153|

[Thirty actual combat trials](duels.json) then import those valid public saves and run generated arenas with real player attacks, damage/costs/cooldowns, enemy AI, potions and active recovery ticks. No god mode, stat boosts or direct boss-damage calls occur inside fights. A deterministic controller stages the starting position, moves at100ms intervals and uses at most600 simulated seconds per trial; render/audio are stubbed. All15 well-supplied trials win; the sparse trials win only Mimic (3/15). Neither count is a human win rate. Initial two Wizard losses exposed a controller mistake: healing to60% can leave HP below the next240-damage spell; the final controller heals above the next hit when supplies permit. No game change was needed for that finding.

[Three additional zero-MP/contact-frozen Medusa trials](recovery-duels.json) use the looted depth40 fixtures. One wins after271.75 active seconds,54 regenerated MP and43 potions; two controllers time out near600 active seconds after using352/245 potions, having cast1/4 spells and regenerated16/47MP. **Do not mark low-MP in-arena recovery reliably balanced.** The trials establish that recovery can occur but that pressure/route policy matters; they do not prove an impossible encounter or guarantee escape without resources.

Remaining balance risks for natural alpha play:

- Sparse preparation can be lethal in one hit: seed42 Wizard240 exceeds220HP; Golem312 post-defense exceeds230HP. Even the looted dragon hit398 exceeds320HP. Kiting and preparation are essential; whether that is fair/fun needs human observations.
- Sparse Medusa Frostbolt damage93 needs8 casts/80MP versus a68MP pool. The looted route needs5 casts/50MP versus100MP. Start prepared or retain an escape; damage dealt to a living boss is reset by floor return.
- Static gear and exponential XP thresholds create slow late-level growth, while full-loot projections accumulate very large consumable/gold reserves. The projection deliberately ignores prior consumption, so these totals are upper bounds, not evidence that real players retain thousands of potions.
- Before changing versioned boss numbers/economy, capture natural depth40/60/80 saves and expenditure/deaths. Changing frozen profile definitions could invalidate existing milestone saves; do not silently rebase them.

## Recovery and compatibility

Seven regression groups cover remote melee/spells/Barrier, no side effects on an ineligible attempt, caster range/blocked sight/valid cooldown, exact legacy behavior/definitions, and the following recovery paths. [Focused7/7](focused.txt); [pre-fix run](before-regressions.txt) fails the four eligibility groups and passes the three preservation/recovery groups.

- Zero-MP petrification still permits a stored potion; Help/retreat Cancel preserve deadlines and time. Public save/load preserves the eligible frozen snapshot exactly.
- Eligible Town Scroll and confirmed retreat work while frozen. Neither refills MP; the actual Inn interaction restores HP/MP. Returning recreates the living Medusa without extra gold/kills. Retreat keeps its60-active-second cooldown; Scroll consumes exactly one item.
- Real220ms `enemyTick()` calls regenerate spent MP/HP after disengagement; nearby monsters prevent regeneration, Help freezes clocks. The isolated timing regression fixes RNG to stop pursuit/fizzle spells, so it tests clock rules; the separate duel trials exercise seeded pursuit and pressure.
- [Legacy comparison](legacy-model.json):100 exact before/current generated floors plus next-RNG samples,71 archived v1→v2→v2 durable round trips,13 exact legacy kill/log/reward DTOs. Public imports choose the profile; no resolver override.

## Browser, package and verification

[Chrome evidence](browser.json), [screenshots](screenshots/desktop-after-bow.png), [before](screenshots/desktop-before-bow.png). Both desktop and touch-emulated viewports use an earned seed42 checkpoint, staged positions and identical fixed hit/dodge rolls for the Golem before/after pair. Bow damages the boss equally, but current hero stays310HP rather than9; Barrier ends at distance4 without remote damage. Actual keyboard/modal controls, Blob download and FileReader import verify frozen potion/movement, Cancel/load, retreat→Inn→gate return and cooldown. A short real-AI tick observation survives but ends before the mana delay; it is **not** browser proof of mana regeneration. No page errors, failed or external requests; storage APIs throw.

Transport: restricted five-file loopback HTTP, offline after bootstrap. Automatic220ms intervals are disabled in this deterministic browser fixture and tick observations call the real loop explicitly. This is not native file://, OS chooser, physical phone input or background/minimize evidence. **Native GR-09 remains UNVERIFIED.**

| Check | Result/evidence |
| --- | --- |
| Full game suite | **367/367 pass**; [output](game-tests.txt) |
| New focused groups |7/7 pass; four fail before the fix |
| Source artwork / deterministic payload |33/33 pass; [output](preview-tests.txt), non-writing [bake](bake.txt) passes |
| Syntax |Runtime3, tests and review runners checked; [integrity record](file-checks.json) |
| Legacy generation/save/reward parity |100 /71 /13 exact comparisons pass |
| Clean five-file package |Copy/hash/dependency/ZIP CRC/extraction pass; [identity](package.json). Temporary review artifact only |
| Filesystem VM smoke |Clean and relocated package pass; [output](smoke.txt). Historical external smoke script absent |
| Scope/staging/links |[Final integrity record](file-checks.json) |

Reproduce in order: `node check-progression.cjs`, `node check-duels.cjs`, `BALANCE_RECOVERY=1 node check-duels.cjs`, `python3 package-review.py`, `node check-smoke.cjs`, `node check-browser.cjs` from this folder (paths within scripts locate the repo). Before/after runners require the preserved pre-task tree `/tmp/dungeon-balance-before`; it is not a distributable dependency. Normal game/test execution needs no Playwright or build tooling. No new performance benchmark is claimed; the fix adds constant-time eligibility checks using already-computed distance/sight. Prior AB-08 performance results remain historical.

## Next human playtest

Keep the [platform/manual checklist](../2026-12-02-milestone-activation/manual-acceptance.md) open. Prioritize a naturally earned Medusa40 save with low MP and ordinary supplies, then Wizard60 physical combat/HP warnings, Golem80 spacing/Barrier and dragon100 avoidance. Record arrival level/gear/HP/MP, supplies spent, deaths/retreats, recovery time and portable before/after saves. Try both prepared and sparse paths; include retreat on cooldown and no Scroll without assuming a guaranteed survival route. Human full100-floor balance/listening/final-art acceptance remains open. No release action is authorized by this report.
