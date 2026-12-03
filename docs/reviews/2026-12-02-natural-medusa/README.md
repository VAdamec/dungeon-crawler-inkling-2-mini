# Earned progression and Medusa40 testing — 2026-12-02

## Result

Five fresh, unassisted-resource milestone runs reached depth40 and defeated Medusa. They earned their XP, gear, spells, gold, supplies and exploration through ordinary actions. **No runtime defect was confirmed; no gameplay, numbers, schema, artwork or version changed.** Two integration regression groups now protect real cumulative40-floor saves and their spell/portal recovery behavior.

This is automated progression, **not human difficulty/feel acceptance**. The controller is fast, remembers discovered terrain and uses supplies promptly; it cannot establish a human completion rate. Native GR-09 remains **UNVERIFIED**. No staging, commits, publishing or release action.

## Method and boundaries

[Controller](controller.js), [runner](run-natural.cjs), [summaries](summary.json), [controller-development findings](controller-development.json).

- Production `newGame()`/default campaign from launch and town, including normal starter recruitment. No profile override, debug console, level jump, direct boss/ordinary damage, direct positioning, gear grant or HP/MP/item/gold assignment.
- Controller walks only discovered terrain. It targets current `visibleTargets`, routes toward known loot/shops/stairs and patrols older explored rooms for moving enemies. It never reads the hidden key-carrier ID or unrevealed-spike locations. Main-gate status is visible objective information; unseen boss coordinates are not routing targets.
- Every logical move/attack/pickup uses the normal key handler. Shopping selects a real row, uses the Buy key and confirms the real cart UI. Retreat/portal/Inn/stairs follow their normal access rules. Regular monsters, traps, XP, cooldowns and regeneration remain active.
- Inputs occur every200 simulated milliseconds, with the real `enemyTick()` every220ms; no time steps are omitted. The development adapter accelerates the wall clock and omits canvas/audio work, while preserving `render()`'s stat/health/pause behavior. Motion interpolation has no gameplay role in the VM. These are controller timings, not human reaction measurements.
- Three explore-all runs prioritize encountered loot and reachable frontiers before descent. Two key-first runs descend once key/stairs are discovered and the main gate is open, skipping further collection. Both defend against visible enemies and use health supplies intelligently. Key-first still needs substantial exploration to find an unmarked random carrier; it is not a no-loot challenge.
- Full action traces are `<tag>-actions.json.gz`, with transition/kill summaries in `<tag>-result.json`. Portable original saves include arrivals1/10/20/30/39/40, immediately before descending39 and first sight of Medusa. Some run files end at the defeat cinematic before it is saveable; key-first and browser after-files skip through normal Escape before saving. No transient-cinematic bypass was used.

Prototype controller stops at depth25 (a moving key carrier in an explored room) and40 (attempted stairs while Medusa was offscreen) were diagnosed as controller limitations. Reachability was intact; the controller was corrected and the final runs restarted fresh. Those prototypes are not game failures or final acceptance evidence.

## Five run outcomes

[Exact metrics and encounter input counts](summary.json). All first-sight saves have Bow, Armor, Ring, Frostbolt and other learned spells. Every run used actual hazards/combat and stored/consumed actual items.

| Seed / policy | Level / max HP / max MP at Medusa | HP / MP at first sight | Stored potions at first sight | H inputs after sight | Result |
| --- | --- | --- | --- | --- | --- |
|42 explore-all|21 /280 /100|186 /100|313|8|Defeated|
|713 explore-all|21 /280 /100|255 /100|323|11|Defeated|
|20261202 explore-all|21 /280 /100|179 /100|313|13|Defeated|
|42 key-first|20 /270 /96|208 /96|184|5|Defeated|
|713 key-first|20 /270 /96|206 /96|186|7|Defeated|

Explore-all routes used55,460–59,856 input steps and about3.08–3.32 simulated active hours; key-first used about30,000 inputs/1.67–1.69 active hours. The last stretch includes ordinary enemies, exploration, loot and health pauses. First-sight-to-defeat time includes losing sight of Medusa and patrolling elsewhere (especially seed713), so it is **not a clean boss time-to-kill statistic**. H inputs are separated from net inventory changes because additional potions can be collected during that stretch.

Findings:

- These prepared Bow routes reached Medusa with full MP naturally. Physical attacks conserve MP against ordinary enemies; movement/exploration provides recovery opportunities. The earlier sparse, staged reward projection was not a measured natural arrival state.
- Both policies retained large supplies despite real prior damage and potion consumption. Resource abundance is now an observed outcome for these efficient controller policies, not just an upper-bound loot projection. It still does not establish a typical player's inventory or justify an unversioned economy change.
- Medusa's magic-only rule was playable with the learned spells and earned pool. Retreat was not needed to win these five main encounters. Nothing here proves that a poorly equipped, no-potion or low-MP player can always survive.

## Low-MP, freeze and recovery branches

[Six results](recovery.json), [runner](check-recovery.cjs). Branches import the genuinely earned first-sight files through public save loading. They deliberately spend MP with learned Heal at its normal cooldown **under live enemy AI** until4MP remain; this is a controlled poor-decision branch, not the normal arrival outcome above. Contact petrification is triggered by walking next to visible Medusa and bumping her with a normal movement key. No status/deadline is assigned.

| Seed | Scroll branch: potions used | No-Scroll/cooldown branch: potions used | Outcome |
| --- | --- | --- | --- |
|42|20|56|Both returned via Inn with full HP/MP|
|713|17|65|Both returned via Inn with full HP/MP|
|20261202|27|93|Both returned via Inn with full HP/MP|

Scroll branches spend exactly one collected Scroll while frozen, walk to the Inn and gate, and return to40. They do not receive MP from the Scroll itself. No-Scroll branches first confirm a real retreat and return without resting, then deliberately consume **every** collected Scroll through real portal trips. Town time leaves the retreat cooldown frozen. They deplete MP, make contact, verify blocked retreat/empty Scroll, and survive the remaining41.96–43.06 active seconds using stored potions before confirming retreat, walking to the Inn and returning. The final cooldown is again approximately60 active seconds, with a real tick after return.

All six survive, preserve the milestone profile and return to a living full-HP Medusa. Ordinary monsters respawn on returns and some die through real combat/companions; resulting ordinary XP/gold changes are recorded, not suppressed or mislabeled as duplicate boss rewards. Medusa is never killed in these branches. Their17–93 potion cost is **not evidence that recovery is fair or guaranteed with ordinary small supplies**. Portable returned files remain valid and are stored beside the results.

## Browser and regression checks

[Browser evidence](browser.json), [runner](check-browser.cjs), [captures](screenshots/42-earned-encounter.png). Real-time Chrome uses earned first-sight files through launch FileReader/confirmation, actual keyboard/health dialogs and the original220ms interval/rAF, with no simulation-clock, RNG, position or stat overrides. It checks encounters in desktop and touch-emulated viewports and downloads completed public saves. This is native-timer browser coverage of the encounter, not browser replay of all40 floors.

Initial browser observations are [retained separately](browser-initial.json): desktop seed42 won and downloaded an after-save; touch-emulated seed20261202 died with316 potions left. Its controller had189–207HP while exploring after losing sight, then re-entered a mixed encounter: an Orc hit75 and Medusa hit152 in quick succession. Different enemies intentionally have independent cooldowns; the below20% health pause does not protect a hero killed by a larger combined burst from above that threshold. The controller's largest-single-hit healing rule was insufficient. **Do not call the initial browser run a complete pass or erase this death.** Error/request/version finalization was interrupted by that assertion; its observed outcomes are retained, while the separate focused replay finalizes those diagnostics.

The focused browser replay uses a development-only controller option to pursue the last **visible** boss location before resuming further loot exploration; it never consults unseen boss coordinates. It won in12.16 wall-clock seconds, ending at246HP/38MP with309 potions; the public after-save downloaded successfully. No page errors, failed or external requests were recorded in that focused replay. Its outcome is recorded beside the original observations. This tests a different tactic and does not establish human fairness or repair a game bug. Multiple-enemy burst damage and small-supply safety remain balance risks requiring human assessment before changing frozen rules.

Transport stays restricted to the existing hash-matched five-file relocated review package over loopback HTTP, offline after bootstrap with storage disabled. Its [package identity](../2026-12-02-milestone-balance/package.json) remains exact because runtime files are unchanged. This does not observe native file://, OS chooser, physical mobile, listening or native tab/minimize behavior. **GR-09 remains UNVERIFIED.**

| Verification | Result |
| --- | --- |
| New earned-save integration regressions |2/2 pass; [output](focused.txt) |
| Full game suite |**369/369 pass**; [output](game-tests.txt) |
| Runtime/art changes |None; [scope/syntax/link/staging checks](file-checks.json) |
| Source artwork / bake |Runtime sources unchanged; previous33/33 and non-writing bake retained as historical evidence, not rerun here |
| Real-time browser |Initial desktop win + touch-emulated death; focused touch replay wins. [All observations](browser.json) retained; no overall human balance pass |

Regressions load all three authentic40-floor saves, round-trip exact durable state and check39 collected keys/descent rewards, defeated earlier bosses and actually triggered spike states. They also cast a paid Frostbolt, reject a same-cooldown repeat, spend a real Scroll and verify living-boss reset with progression/resources preserved and no refund after public reload. These extend existing-behavior coverage; no failing-before runtime bug is claimed.

Reproduce: `node run-natural.cjs`; repeat with `NATURAL_SEED=713` and `20261202`; then `NATURAL_POLICY=key-first` with seeds42/713; `node check-recovery.cjs`; `node check-browser.cjs`. Use `NATURAL_BROWSER_FOCUSED=1 node check-browser.cjs` for the focused touch replay; `python3 summarize.py` combines retained initial and focused observations. Scripts are development-only and locate the repo relative to this folder. This machine's Node requires its documented `DYLD_LIBRARY_PATH`; Chrome runner uses the already-installed Playwright runtime. CLI discovery was unavailable, so no package installation or global environment change was made.

## Remaining work

Keep the [human/platform checklist](../2026-12-02-milestone-activation/manual-acceptance.md) open. Human Medusa40 difficulty/feel and small-supply recovery remain unaccepted; these controller runs advance the evidence without replacing that observation. Prioritize mixed-enemy burst fairness and small-supply Medusa play, retaining the browser death. The next earned-progression scope can then continue from these portable runs toward Wizard60 physical combat/HP thresholds, followed by Golem80 and dragon100. Capture actual arrival gear/resources and expenditure before proposing numerical changes, with save/profile compatibility addressed explicitly. Full human campaign, audio/visual acceptance, native file/chooser/other-engine/physical-device checks and **native GR-09** remain open. No commits or publishing.
