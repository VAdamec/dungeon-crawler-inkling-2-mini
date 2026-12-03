# Revised earned progression:81 → dragon100 → ending

2026-12-03. Continuations of genuine `milestones-20-v2` [Golem80/arrival81 saves](../2026-12-03-revised-golem/README.md). No profile relabels, debug travel, scripted damage, position/stat/equipment/HP/MP/item/gold grants, runtime, numeric, schema, artwork or version changes. Native GR-09 remains **UNVERIFIED**. No commits or publishing.

**Outcome:** four separately labelled100ms automated retries defeat the dragon and then walk to/rescue the princess and complete the ending. Two start at81, two at an actual earned95 checkpoint. The final two use a corrected visible-warning-only hazard controller. All three original200ms baselines die before100; all11 failed attempts remain. This is earned mechanical progression evidence, **not normal-rate or human balance acceptance**.

## Sources, outcomes and controller limits

[Full cohort](cohort.json), [every source/controller/trace/checkpoint hash and encounter metrics](summary.json). The three actual81 starts are:

| Source | HP / MP | Stored potions / Scrolls |200ms baseline outcome|
|---|---|---|---|
|42|310/112|418/27|death89;193 potions remain|
|713-key-first-informed|260/112|208/14|death94;0 potions,1 Scroll remain|
|42-spacing|207/8|420/27|death97;0 potions,34 Scrolls remain|

The low-MP file was not refilled. Earlier informed/spacing histories remain identified; these are not independent fresh100-floor runs. Save loading restarts the receiver RNG stream, recorded as source seed+8100. Different histories, route policies, controller revisions and streams prevent controlled causality or human win-rate claims.

| Additional family | Inputs | Starts | Outcomes |
|---|---|---|---|
|adaptive|200ms|two actual81 files|deaths82/89|
|rapid adaptive|100ms|two actual81 files|deaths88/98|
|warning-aware|100ms|three actual81 files|deaths89/96/96|
|safety fallback|100ms|two actual95 files|one dragon victory, one death97|
|safety fallback|100ms|actual42 arrival81|dragon victory|
|visible-warning-only|100ms|actual42 arrival81 and actual95|two dragon victories|

15 attempts total,4 victories/11 deaths; this is a record of policy development, not a population success rate. There is no successful200ms route in this evidence. Stop retries here and keep failed histories visible when reviewing balance.

### Development-controller corrections

The existing terminal-floor null-key handling, princess memory and active recovery policy were reused from the original-profile finale controller, with the current market-cart-aware equipment decisions. No original-profile save was reused as revised progression.

New development-only corrections address:

- Continuing combat on a warning rockfall tile: respond to the actual warning and avoid active known hazards when escaping.
- No safe adjacent exit: spend an earned Town Scroll or use the existing eligible retreat instead of waiting for the rock impact. Real Inn/gate walks and living-boss resets remain in force.
- An inherited pathfinder visibility shortcut discovered during audit: it avoided `revealed` idle rock metadata even though idle rocks have no visible crack artwork. `controller-visible.js` avoids only known flame vents and warning-stage rocks; hidden spikes and idle rocks are not consulted for routing. The two final follow-ups use this correction through combat and the princess walk.

Earlier files/controllers/results remain unchanged and explicitly **are not strict visual-observation evidence** for idle rock routing. Their saved XP/gear/resources still come from production actions, but their navigation used extra hazard metadata. Historical parent routes have their own observer/controller limitations; a corrected81 continuation does not retroactively certify1–80 as human-observable play. No hidden carrier identity, unrevealed-spike lookup or new production reveal was introduced. The corrections, fresh receiver RNG and policy changes are not isolated causal experiments.

[Controller baseline](controller.js), [warning variant](controller-warning.js), [safety fallback](controller-safety.js), [final visible-warning controller](controller-visible.js). Each result pins the exact controller hash; never replace an old controller under its archived result.

## Retained deaths and balance findings

[Baseline89 replay](42-death-diagnosis.json): two adjacent LOS-eligible Orc hits of187 land during one tick, taking full320HP to zero with193 potions still stored. The20% health pause cannot interrupt a nonlethal133HP intermediate state. This is a combined-threat/preparation/input concern under the current rules, not remote melee.

[Rapid98 replay](713-informed-rapid-death-diagnosis.json):277HP before the fatal tick,178 potions still stored; rockfall and an adjacent209-damage Orc hit combine. The controller had not reacted to the warning. [Warning96 replay](42-warning-rapid-death-diagnosis.json):189HP before a200-damage rock impact,359 potions remain, no nearby enemies; the first escape policy lacked a safe-exit fallback. Other deaths and depleted recovery trips remain in their complete result/trace files. Correcting a controller does not erase those attempts or establish fair human warning time.

At100 the dragon has2061HP/438 attack. Hero25 has320maxHP/40 defense: an undodged physical hit deals398, exceeding full HP. Potion stock alone cannot protect against that hit. Existing paid Barrier, spacing, Frostbolt, escape and recovery can win; **a normal-rate human avoidability/fairness pass is still missing**. Frozen campaign profiles and formulas were not tuned to force success.

## Genuine revised finale files

Prefer the final controller's files for further revised testing:

| Route | Dragon first sight | Dragon defeated | Before rescue |
|---|---|---|---|
|visible81 — actual81→100 continuation|[297HP/16MP](42-visible81-dragon-first-sight.json.gz)|[320HP/31MP/463 potions](42-visible81-dragon-defeated.json.gz)|[princess tile](42-visible81-before-rescue.json.gz)|
|visible95 — separate actual95 reload|[252HP/18MP](42-visible95-dragon-first-sight.json.gz)|[320HP/72MP/366 potions](42-visible95-dragon-defeated.json.gz)|[princess tile](42-visible95-before-rescue.json.gz)|

Low MP/HP at first sight is genuine. These are active encounter files, not safe approach starts. MP rises after sight because actual Scroll/Inn recovery was used: two Scroll inputs in visible81 and one in visible95, with ordinary further pickups/costs. Living dragons reset on return. Do not interpret the net MP change as a refund or sight-to-victory intervals as isolated boss TTK. H input counts similarly differ from net inventory changes because real potions are picked up.

Retain the earlier safety-controller wins separately: [safety81 victory](42-safety81-dragon-defeated.json.gz)/[before rescue](42-safety81-before-rescue.json.gz), [safety95 victory](42-safety95-dragon-defeated.json.gz)/[before rescue](42-safety95-before-rescue.json.gz). Regression fixtures using these protect mechanics, not strict visual navigation or human fairness.

All69 report-linked progression checkpoints and15 full compressed input traces are indexed with hashes in [summary](summary.json). All four pre-rescue DTOs preserve99 real key collections/descent rewards, ten revised boss defeats (10/15/20/25/30/40/50/60/80/100), no early bosses, explicit v2 profile, no key100 or floor101, a living hero and an unrescued princess. Existing alpha-pack trees are unchanged; these are local evidence files, not a new alpha release or a rewritten pack.

## Princess and ending checks

Each dragon victory is separately imported, then the controller walks known terrain to the princess with every220ms enemy/hazard/recovery tick. Source and fresh receiver seed2042 are recorded; no direct princess/position/rescue/reward edits. Walk lengths:476/58 inputs for safety95/81 and25/19 for visible95/81. The safety81 walk takes a genuine hidden-spike hit; failures were not avoided by editing it. The final two walks use `controller-visible.js`.

[Ending runner](check-ending.cjs), actual walk logs: [visible81](42-visible81-rescue-walk.json), [visible95](42-visible95-rescue-walk.json), [safety81](42-safety81-rescue-walk.json), [safety95](42-safety95-rescue-walk.json). Four corresponding `*-ending.json` reports sample the real callbacks and verify:

- Space awards exactly1040 gold once, marks rescue and starts the global finale. Portable saving ends at the living pre-rescue boundary.
- Actual identity-bound ending callbacks pass reveal → heal → escape → sunset → done. The princess restores the dragon, they fly away, the hero walks into sunset crying; four narrative events fire once.
- Enemy ticks cannot advance active time, kills or gameplay during the ending. No floor101, extra key or duplicate reward appears.
- Help freezes the ending without catch-up; restart rejects the old callback. Regression tests also cover Skip, mute preference across R, public reimport and rejection of a stale callback during a new ending.

The deterministic50ms callback scheduler is not a native background/minimize observation. Native GR-09 stays **UNVERIFIED**.

## Browser and verification

[Earlier safety-controller combat](browser.json), [visible-controller combat](browser-visible.json), [earlier full endings](browser-ending.json), [visible full endings](browser-ending-visible.json). Reports retain outcomes, costs, caps, screenshots and errors, including any unfinished/dead encounter rather than assuming success.

Actual Chrome uses public FileReader imports and ordinary keyboard/health dialogs, native220ms intervals/rAF, original positions/stats/resources and downloaded victory saves. Restricted relocated exact five-file package ([hashes](package.json), [visible follow-up package](package-visible.json)), offline after bootstrap with browser storage disabled. Desktop and390×844 touch-emulated viewports use keyboard automation. This is not a100-floor browser replay, native file:// or OS chooser, physical controls, listening, final human art approval or human fairness. Screen captures and callback models do not close those gaps.

Four new regression groups protect genuine revised99-key/ten-boss/no-early-boss/exact DTOs; ranged Bow versus remote-melee eligibility and paid Barrier/cooldown/living reset; once-only rescue/full ending/gameplay freeze; and Help/Skip/mute/restart/reimport/stale-frame isolation. Production runtime remains unchanged.

**399/399 full game tests,4/4 focused groups,33/33 artwork tests, syntax and non-writing bake pass.** Runtime hashes, both alpha trees, pre-existing staging and HEAD are unchanged. Eight actual finale saves pass public exact loads/round trips. Native-timer browser combat records three victories and one living90-second controller cap (visible81 remains incomplete); all four full/reimport/Skip endings pass. No page errors or external/failed requests. Different histories/RNG/timing are not matched device causality. Final authoritative scope: [verification.json](verification.json), [full tests](game-tests.txt), [four focused groups](focused.txt), [33 artwork tests](art-tests.txt), [syntax](syntax.txt), [non-writing bake](bake.txt), [new test diff](tests.diff). The old external smoke script is not claimed run when absent.

Reproduce in a scratch copy to preserve this audit (working Node/Chrome/Playwright required):

```sh
NATURAL_SEED=42 NATURAL_TAG=42-visible81 NATURAL_SOURCE_TAG=42 NATURAL_POLICY=key-first NATURAL_TACTIC=rapid NATURAL_INPUT_MS=100 NATURAL_CONTROLLER=controller-visible.js node docs/reviews/2026-12-03-revised-dragon/run-earned.cjs
NATURAL_TAG=42-visible81 NATURAL_CONTROLLER=controller-visible.js node docs/reviews/2026-12-03-revised-dragon/check-ending.cjs
node --test --test-name-pattern='Earned revised100|Earned revised Dragon|Earned revised princess|Earned revised finale' tests/game.test.cjs
```

## Remaining work

Human alpha results at comfortable input pace, warning/combined-enemy/one-hit lethality, scarce supplies, healer attrition, melee and economy remain the priority. A separately requested pack extension can add actual revised late-game files and their approach/active-load/lineage warnings without changing either existing archive. Native file/chooser/second engine/physical controls/listening/final-art/full human campaign and **native GR-09** remain unverified. No release, commit or publishing is authorized by this task.
