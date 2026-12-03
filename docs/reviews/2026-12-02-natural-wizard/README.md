# Earned progression through Dark Wizard60 — 2026-12-02

## Result

Five baseline continuations from genuine Medusa-run saves produced **two Dark Wizard victories and three deaths at the optional Skeleton King50**. Three separate tactical replays from the failed runs' earned depth50 arrivals subsequently reached and defeated Wizard. A paid Sword trip also defeated Wizard, and both real-time browser Bow encounters won. **The original failures remain recorded; this is not an all-runs-pass or human balance acceptance claim.**

No broken runtime rule was confirmed. Gameplay, stats, profiles, saves, artwork and version2.1.0 remain unchanged. Three new earned-state/combat regression groups pass. Native GR-09 remains **UNVERIFIED**. No staging, commits, publishing or release action.

## Method and source provenance

[Controller](controller.js), [continuation runner](run-earned.cjs), [exact results](summary.json). Each `<tag>-result.json` includes the source path and SHA-256, policy, receiver seed, checkpoints and outcomes; corresponding compressed action traces permit inspection. Original resources are inherited from [the Medusa earned runs](../2026-12-02-natural-medusa/README.md).

| Baseline tag | Earned starting file in the Medusa report | Policy |
| --- | --- | --- |
|42|42-browser-after.json.gz|Explore-all|
|713|713-medusa-first-sight.json.gz|Explore-all; replays the saved living Medusa encounter normally before continuing|
|20261202|20261202-browser-after.json.gz|Explore-all|
|42-key-first|42-key-first-final.json.gz|Key-first|
|713-key-first|713-key-first-final.json.gz|Key-first|

Continuations use public validation/hydration, normal movement/attacks/pickups, actual gold and confirmed trades, connected stairs, real AI, hazards, keys, cooldowns and regeneration. Routing uses discovered terrain/current visible enemies, not hidden key-carrier IDs or unrevealed-spike locations. No debug level, scripted damage, position/stat/equipment/item grant or campaign conversion. Every200ms controller input and220ms game tick runs on an accelerated causal clock; canvas/audio work is omitted while render's health/stat/pause effects remain. Input policies are automated and faster/more systematic than many players.

Portable saves do not persist RNG. Each imported continuation/replay starts a fresh seeded receiver stream (`seed+600`), explicitly recorded; it does not pretend to reproduce the original future random stream. The three depth50 replays are separate branches, not erased deaths or an isolated same-RNG proof of healing-policy causality. No run skips floors between its earned starting point and60.

Checkpoints include arrivals45/49/50/51/59/60, visible King/Wizard when capture is legal, the tile before59→60 descent and completed Wizard saves. A save is intentionally not captured at death. An initial adapter error used *load* availability to try that capture; the game correctly rejected a dead snapshot. The adapter was corrected and the two affected baseline runs restarted from the same original sources. [Original adapter-error logs](713-harness-error.txt) and [development notes](controller-development.json) are retained; this was not a runtime save failure.

## Outcomes and balance risks

| Baseline | Outcome | Level / max HP at endpoint | Stored potions remaining |
| --- | --- | --- | --- |
|42 explore-all|Wizard60 defeated|23 /300|474|
|713 explore-all|Died at King50|22 /290|426|
|20261202 explore-all|Died at King50|22 /290|396|
|42 key-first|Died at King50|21 /280|217|
|713 key-first|Wizard60 defeated|22 /290|252|

The deaths occurred with substantial supplies, not empty inventories. King bones deal212 damage at up to6 tiles; the actor can be outside the hero/companion's current fog radius. The baseline controller healed against the largest **currently visible** foe or55% maximum HP, which could stop healing below the next bone's damage. Independent ordinary enemies and guards add burst pressure. Those ranges/cooldowns/damage rules are existing behavior; no unapproved numeric or visibility change was made.

Risk-aware replays use only already-attributed damage in the adventure log plus visible threats to decide healing. No unseen actor position is read. They all reach and defeat Wizard:

| Replay from earned King50 arrival | Wizard first-sight level / HP / max HP / MP | Stored potions at sight → after |
| --- | --- | --- |
|713 explore-all|23 /258 /300 /108|480 →477|
|20261202 explore-all|23 /227 /300 /108|490 →484|
|42 key-first|22 /206 /290 /104|254 →246|

The two baseline Wizard arrivals were23 /257 /300 /108 with477 potions, and22 /188 /290 /104 with256 potions. Wizard's240-damage magic makes those starting HP values significant; below20% health pause does not protect a hero killed by one hit from above the threshold. Prompt healing worked in these prepared encounters. This does not guarantee survival with small supplies, multiple attackers or slower reactions.

All five successful Bow encounter segments used13–14 E inputs, no offensive spell inputs, and unchanged MP (108 or104). Potions and health-pause controls were used normally. First-sight-to-defeat metrics and all input counts are in [summary.json](summary.json); they are controller observations, not human boss-clear times or completion rates. Large earned potion/gold reserves remain an economy/feel question, not justification to silently edit frozen campaign definitions.

## Sword, magic immunity and permanent recovery

[Paid Sword branch](sword.json), [runner](check-sword.cjs). Starting from the authentic42 Wizard first-sight file, the hero spends one stored Scroll, walks to the Inn and Store, buys/equips Sword through the real cart for131gold, and walks back through the gate. Bow is replaced, not duplicated into an inventory. The living Wizard resets to970HP on floor return.

The physical-only controller then walks/bump-attacks with Sword and drinks earned potions. It wins without any offensive spell or MP expenditure:108MP on arrival and after defeat;477→466 potions. One ordinary respawn also dies through legitimate combat, so recorded XP/gold changes are not suppressed or mislabeled as a second boss payout. [Returned victorious save](42-sword-after.json.gz) is valid.

Three new regression groups use actual earned Wizard60 files:

1. Exact public round trips of cumulative60-floor state,59 collected keys/descent rewards, defeated Medusa/King and throne-room history; Help preserves durable values.
2. Fireball/Frostbolt/Barrier spend8/10/14MP but neither damage nor move the actual nearby Wizard; dissipation exists. Self-Heal still spends12MP and restores HP. No stat boosts, god mode or monster replacement.
3. Bow combat with real220ms ticks and200ms inputs commits exactly2914XP/2048gold/one kill, spends no MP or granted supplies, then preserves permanent defeat/rewards through Scroll travel and public reload. Dodge outcomes need not consume a potion; the assertion forbids supply grants instead of requiring a hit.

These extend coverage of existing rules. No failing-before runtime defect is claimed.

## Real-time browser observations

[Results](browser.json), [runner](check-browser.cjs), [desktop capture](screenshots/42-wizard-defeated.png). Desktop42 and touch-emulated713-key-first import earned first-sight saves through actual launch/FileReader/confirmation controls. The original220ms interval/rAF and wall clock remain enabled; normal keyboard/H/C controls fight Wizard with Bow. Both win, consume real potions, retain108/104MP and download completed public saves. No position, RNG, stat, numerical or timing override; no page errors, failed or external requests recorded.

Browser control uses the risk-aware, physical-only policy. This is coverage of imported earned **encounters**, not native browser replay of all60 floors or human/mobile feel. Transport is the existing hash-matched five-file relocated [review package](../2026-12-02-milestone-balance/package.json), restricted loopback HTTP then offline with storage disabled. Runtime is unchanged. Native file://, OS chooser, physical devices, listening and native background/minimize are not observed. **GR-09 remains UNVERIFIED.**

## Verification and next step

| Check | Result |
| --- | --- |
| New earned-Wizard regressions |3/3 pass; [output](focused.txt) |
| Full game suite |**372/372 pass**; [output](game-tests.txt) |
| Scope/syntax/links/staging |[Integrity record](file-checks.json); runtime/art/version unchanged |
| Prepared-art tests/bake |Unchanged sources; prior33/33 and bake result retained as historical evidence, not claimed rerun |
| Real-time browser |Two earned Bow victories, actual timers/file UI/downloads; platform/human limits above |

Reproduce `node run-earned.cjs` with `NATURAL_SEED=42`,713,20261202; repeat42/713 with `NATURAL_POLICY=key-first`. Risk-aware branches use `NATURAL_TACTIC=risk-aware`, a distinct `NATURAL_TAG`, and `NATURAL_START=../2026-12-02-natural-wizard/<original-tag>-arrival-50.json.gz`. Then `node check-sword.cjs`, `node check-browser.cjs`, `python3 summarize.py`. These are development tools, not runtime dependencies or release scripts. Node's local library-path workaround and the already-installed Playwright runtime are used; no installation/global environment change.

Prioritize human King50 long-range warning/healing and mixed-enemy burst fairness alongside Wizard60 physical combat/HP thresholds and small-supply recovery. Retain all deaths. The next earned milestone scope is Golem80 once this evidence is reviewed; use these authentic victorious saves, preserve legacy profiles, and address save compatibility before any numerical tuning. [Human/platform acceptance](../2026-12-02-milestone-activation/manual-acceptance.md), the earlier Medusa mixed-encounter death, final dragon100 and **native GR-09** remain open. No commits or publishing.
