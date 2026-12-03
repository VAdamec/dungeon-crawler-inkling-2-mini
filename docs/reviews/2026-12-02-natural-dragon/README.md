# Earned progression through dragon100 and ending — 2026-12-02

## Result

Both earned Golem lineages reached and defeated dragon100 under a **separate100ms rapid-input policy**, then completed the princess-triggered ending. The original200ms continuations did not complete: one died at87 and one controller stalled at89 with no potions. Two initial adaptive200ms replays also died. Those outcomes and a post-dragon navigation death are retained, not replaced by a human/all-runs-pass claim.

No broken runtime rule was confirmed. **No gameplay, number, profile/schema, artwork or version change.** Test-controller corrections handle terminal floors without keys, unproductive passive rest and remembering a princess on an already visited tile. Three earned-final-state/ending regression groups pass. Native GR-09 remains **UNVERIFIED**. No staging, commits, publishing or release action.

## Earned sources, controls and failed attempts

[Summary](summary.json), [runner](run-earned.cjs), [current controller](controller.js), [earlier adaptive rule](controller-adaptive-initial.js). Source file paths/SHA-256 and receiver seeds are retained in each run result. Starts are actual [Golem victories](../2026-12-02-natural-golem/README.md): `20261202-browser-after.json.gz` (explore-all) and `42-key-first-golem-defeated.json.gz`. Previous Medusa/Wizard/Golem failures remain in their reports.

| Attempt | Earned start | Input interval | Outcome |
| --- | --- | --- | --- |
|20261202 original|Golem80 victory|200ms|Died at87; two Orc182 hits in the final log;336 potions remained|
|42 key-first original|Golem80 victory|200ms|Controller stuck at89,212/310HP, full112MP,0 potions,23 Scrolls|
|20261202 initial adaptive|Its actual arrival81|200ms|Died at83; Orc173 hits around an attempted Barrier;355 potions remained|
|42 key-first initial adaptive|Its living stuck89 save|200ms|Died at89; no potions, Mage/Skeleton pressure despite town recovery|
|20261202 rapid|Its actual arrival81|100ms|Dragon100 defeated|
|42 key-first rapid|Its living stuck89 save|100ms|Dragon100 defeated|

Imports use public validation/hydration and fresh recorded receiver RNG (`seed+1000`), not the original future random stream. Replays branch from genuine earned saves; their different tactics, input rates and random stream prevent same-RNG causality or human completion-rate claims. No debug levels, direct damage/positions, stat/gear/HP/MP/item grants or campaign conversion.

Normal keys earn all intervening XP, loot, keys, travel and recovery. Every220ms enemy/hazard/recovery tick is executed; the controller interval is200ms originally and100ms in the rapid policy. Canvas/audio work is omitted in the VM while render's stat/health/pause behavior remains. Routing uses discovered terrain/current visible actors and logged damage, not secret carrier IDs or unrevealed-spike locations. Portable checkpoints include81/85/90/95/99/100 where captured, before99→100, dragon first sight and a normal post-defeat Escape save. Earlier prototypes captured fewer intermediate floors.

Controller-only findings:

- A waiting policy can stall while enemies behind walls block passive recovery. The corrected policy uses learned Heal or normal town recovery rather than reading hidden enemy positions.
- Throwing Barrier at one threat can still leave another lethal attacker nearby. The earlier broad danger rule is archived; the rapid policy reserves emergency displacement for individually lethal melee and uses faster Bow/potion control against ordinary groups.
- Rapid control adds Fireball for groups and Frostbolt for healers/dragon while retaining emergency MP. All spells consume their ordinary costs/cooldowns. This is a more demanding tactic/input rate, not a balance fix or a typical-player promise.

## Earned dragon encounters

| Rapid lineage | At first sight: level / HP / max HP / MP | Stored potions at sight → victory | Final MP |
| --- | --- | --- | --- |
|20261202|25 /320 /320 /23|500 →492|42, after legitimate town recovery|
|42 key-first|25 /294 /320 /116|12 →11|82, after legitimate town recovery|

Both retain Bow/Armor/Ring and learned spells. The dragon is2061HP/438ATK here; against40 effective defense its398-damage strike exceeds320 maximum HP. A lethal hit from above the20% threshold cannot be rescued by the health pause. Displacement/avoidance matters; potion reserves alone do not guarantee survival.

[Input counts](summary.json) include Bow, Barrier, Frostbolt, movement, potions and one Town Scroll trip in each first-sight-to-victory segment. MP refills come from the actual Inn, not the Scroll itself. The longer explore-all segment also explores/fights other foes after losing sight, so first-sight-to-defeat time is not a clean boss-clear benchmark. Defeating dragon awards6438XP/5150gold once and unlocks the princess; it does not immediately finish the run or create depth101.

## Princess and ending

[Ending runner](check-ending.cjs), [key-first results](42-key-first-rapid-ending.json), [explore-all results](20261202-rapid-ending.json). Each starts from its real defeated-dragon public file and walks normal known terrain to the princess. An initial key-first walk forgot an already explored princess location, wandered elsewhere and died; [that failed observation](ending-walk-initial.txt) remains. Its debug `actions:0` was a placeholder, not a measured input count. The corrected controller remembers a fixed princess location only when her tile is already visited; it does not reveal an unvisited princess or teleport.

The corrected key-first walk uses49 inputs and the explore-all walk33, including normal interaction. Stable public saves on the princess tile **before** Space are retained (`<tag>-before-rescue.json.gz`). Space awards exactly1040gold, marks rescue once and starts the story. Actual `endingFrame` callbacks are driven at50ms intervals in the deterministic runner, with all game ticks still called:

- Reveal → princess love/heal → couple flight → crying hero/sunset → THE END.
- Cinematic dragon HP refills to its original maximum; all four story milestones occur once.
- Help freezes time, rewards and active simulation without catch-up. This is Help coverage, not native hidden/background evidence.
- Gameplay/XP/kills remain frozen, no depth101 appears, and the generic victory/death overlay stays hidden.
- R creates a fresh milestone town adventure; callbacks from the old finale cannot mutate it. Unit regressions also cover Skip/mute/reimport and stale callbacks against a second finale.

## Browser observations

[Combat](browser-combat.json): one real-time desktop import of the earned key-first dragon first-sight save wins using the100ms adaptive controller and original220ms game timer/rAF. It records35 Bow inputs,2 Barrier,2 Frostbolt,1 potion and movement;294HP/116MP/12 potions becomes320HP/68MP/11 potions. Dragon plus one ordinary Skeleton die legitimately. The completed boss save downloads before princess rescue. No numerical/RNG/position/clock overrides. This is a rapid-input imported encounter, not a normal-rate/full100-floor browser run.

[Ending](browser-ending.json): desktop and touch-emulated viewports import the actual earned pre-rescue files through launch/FileReader/confirmation, press Space and observe the original real-clock/rAF story through14s. Captures include [healing](screenshots/42-key-first-rapid-4.png), [flight](screenshots/42-key-first-rapid-6.png), [sunset](screenshots/42-key-first-rapid-9.png) and [THE END](screenshots/42-key-first-rapid-14.png). Both verify Help freeze, exactly one1040gold award, unchanged active time/kills, no generic overlay/no101, mute preference across R, reimport, Skip and restart.

No page errors, failed or external requests were recorded. Transport uses the existing hash-matched [five-file review package](../2026-12-02-milestone-balance/package.json), restricted loopback then offline with storage disabled. This is not native file://, OS chooser, physical mobile, listening, real background/minimize or human full-campaign balance acceptance. **GR-09 remains UNVERIFIED.**

## Verification and remaining acceptance

| Check | Result |
| --- | --- |
| New earned-final-state/ending regressions |3/3 pass; [output](focused.txt) |
| Full game suite |**378/378 pass**; [output](game-tests.txt) |
| Scope/syntax/links/staging |[Integrity record](file-checks.json); runtime/art/version unchanged |
| Prepared-art tests/bake |Unchanged sources; prior33/33 and bake result remain historical evidence, not claimed rerun |
| Real-time browser |One rapid combat victory and two full/skip/restart endings; limits above |

Regressions round-trip authentic100-floor files/99 keyed descents, preserve the pre-rescue boundary and prior milestones, execute actual Space/ending callbacks through all phases with a once-only reward/frozen world, and verify Help/Skip/mute/R/public reload/stale callback isolation. No failing-before runtime defect is claimed.

Reproduce originals with `node run-earned.cjs` and seeds20261202 (explore-all) /42 plus `NATURAL_POLICY=key-first`. Rapid branches use `NATURAL_TACTIC=rapid NATURAL_INPUT_MS=100`, distinct tags, and `NATURAL_START=../2026-12-02-natural-dragon/<earned-arrival81-or-stuck89>.json.gz`. The earlier adaptive rule is selected by `NATURAL_TACTIC=adaptive`. Then `node check-ending.cjs` for each rapid tag, `node check-browser-combat.cjs`, `node check-browser-ending.cjs`, `python3 summarize.py`. These are development tools using the documented local Node library-path workaround/existing Playwright runtime, not game dependencies or release scripts.

The earned chain has now reached the100-floor finale, but **normal-rate/casual-player fairness remains open**: ordinary burst damage, healer/MP attrition, terminal melee lethality, small-supply recovery and control-rate dependence all need human alpha observations. Retain every earlier failure. Any tuning must address versioned save/profile compatibility rather than silently changing frozen numbers. [Human/platform acceptance](../2026-12-02-milestone-activation/manual-acceptance.md), audio/final visual review, native file/chooser/other-engine/physical-device coverage and **native GR-09** remain open. No commits or publishing.
