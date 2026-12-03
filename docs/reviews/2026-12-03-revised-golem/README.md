# Revised earned progression: depth61 → Golem80

2026-12-03. Continuations of the five genuine revised arrivals61 from the [King50/Wizard60 report](../2026-12-03-revised-wizard/README.md). Every source is already `milestones-20-v2`; no file is relabelled or edited. This is automated earned-progression evidence, **not human balance acceptance**. Native GR-09 remains **UNVERIFIED**. No commits or publishing.

## Outcomes and retained failures

[Machine-readable cohort](cohort.json), [source/controller/checkpoint hashes and encounter metrics](summary.json). The original observer crash and its same-source recapture count as **one** baseline game attempt.

| Source route at61 | Policy | Outcome | Final HP / max | Potions remaining | Inputs |
|---|---|---|---|---|---|
|42|explore-all|Golem defeated at80|310/310|416|35,134|
|713|explore-all|death at80; Golem alive|0/310|323|35,001|
|20261203|explore-all|controller stalled at79|174/310|0|46,597|
|713-key-first-informed|key-first|Golem defeated at80|310/310|199|22,121|
|42-key-first-cart-aware|key-first|death at73|0/300|229|13,902|

These policies inherit their genuine earlier histories, including the separately identified informed King50 retry. They are not five independent fresh100-floor runs or a human win-rate estimate. Different histories, route policies and receiver streams prevent matched causal comparisons.

Two separately labelled branches retain their baseline parents:

- **42-spacing:** reload actual42 Golem first sight; use paid Barrier and movement spacing. Victory in475 inputs, HP310/310, MP112→4. Seven H inputs; net potions425→420 includes actual pickups. Eight Z inputs; no free mana. This includes movement and three ordinary kills, not isolated Golem TTK.
- **20261203-recovery:** reload the untouched stalled79 file, choose key-first and replace unproductive passive waiting with an earned Scroll/Inn trip. Reaches80, makes repeated real recovery trips, then dies to ordinary enemies with0 potions,70MP and6 Scrolls; Golem remains full1886HP. It is not a successful low-stock Golem route. Changed policy and restarted receiver RNG are disclosed; no resource grant or causal claim.

### Confirmed observations

[713 fatal replay](713-death-diagnosis.json): Golem's341 attack minus39 defense deals302. Full310HP survives at8 and opens the health pause. In the fatal sequence, a Bat reduces HP to259 and an adjacent, LOS-eligible Golem lands302 before another input.323 potions remain; the controller's attempted Bow action and health priorities do not guarantee surviving the next tick. Healers repeatedly restore283 Golem HP. The boss ends1815/1886, so stock alone did not secure victory.

[Depth73 fatal replay](42-key-first-cart-aware-death-diagnosis.json): two adjacent LOS-eligible Orcs each have189 attack versus37 defense (152 damage), with Wasp/Mage also nearby. The final Orc hit lands at148HP, above the20% pause threshold but below incoming damage;229 potions remain. Neither fatal replay demonstrates remote melee or damage outside the current rules. Mixed threats, proactive healing, near-lethal hits and normal input pace remain human balance concerns. Do not silently tune frozen campaign numbers to remove these failures.

[Recovery diagnosis](recovery-diagnosis.json): after naturally exhausting supplies through combat and repeated recovery at77–79, the baseline waits at174/310HP and107MP. A living Wasp is three tiles away, blocking passive HP/MP regeneration under the existing rule. The controller waits below80%HP but only proactively heals below its lower threat threshold; this is a controller deadlock, not unreachable map geometry or broken game healing. A separate controller-only recovery branch uses real Scroll/Inn actions and retains its later death. The baseline trace is unchanged.

### Observer corrections only

The initial20261203 run checked dungeon stairs while in town at depth79 and threw because town has no stairs. The game itself had accepted the Scroll and was awaiting an ordinary Inn action. Added an area guard in the **development runner**, and unique filenames for repeated arrival checkpoints so return visits cannot overwrite their first arrival.

[Original error/log](20261203-initial-harness.txt), [original partial hashes](initial-partial-hashes.json), [exact recapture mapping](observer-recapture.json). All seven original partial payloads remain unchanged and match the corresponding replay visit byte-for-byte, including the repeated78 arrival. The corrected same-source/seed/controller replay then records the genuine79 stall. It is not an extra baseline attempt. No production code, rules, save schema, payload, profiles, numbers, version or alpha archive changed.

## Actual earned states and onward travel

At first Golem sight the three baseline arrivals have level24,310maxHP,112maxMP,95 effective attack,39 defense and earned Bow/Armor/Ring. They carry218–425 potions. Actual HP is178,233 or236, all below a302-damage Golem hit. Treat these as **active encounter loads**, not safe approach saves; never repair their HP by editing JSON for a human pack.

| Route | First sight | Victory | Actual arrival81 |
|---|---|---|---|
|42|[178HP /425 potions](42-golem-first-sight.json.gz)|[310HP /416 potions](42-golem-defeated.json.gz)|[through80](42-through80.json.gz)|
|713-key-first-informed|[236HP /218 potions](713-key-first-informed-golem-first-sight.json.gz)|[310HP /199 potions; key80 missing](713-key-first-informed-golem-defeated.json.gz)|[through80](713-key-first-informed-through80.json.gz)|
|42-spacing|[unchanged earned first sight](42-spacing-golem-first-sight.json.gz)|[310HP /420 potions /4MP](42-spacing-golem-defeated.json.gz)|[through80](42-spacing-through80.json.gz)|

[Onward evidence and traces](exit80.json): all three separate public victory imports collect the real remaining key where needed, then walk to stairs and reach81.80 prior keys/descent flags and Golem defeat persist. The713 informed victory starts without key80; ordinary combat/exploration secures it (20 further kills,772 inputs). Boss death does not create the key. Receiver RNG restarts; these are separate continuations, not an uninterrupted replay. The spacing arrival81 retains only8MP, not a silently refilled loadout.

All70 report-linked checkpoints and full compressed ordinary-input traces remain alongside this report; [summary](summary.json) provides file names and SHA256 hashes. Initial partial files, browser downloads and onward81 files are additional evidence. Both human alpha-pack trees are preserved unchanged. A future pack extension must be separately identified and keep actual lineage/profile/active-load warnings.

## Method and reproduction

[Runner](run-earned.cjs), [baseline controller](controller.js), [spacing controller](controller-spacing.js), [depleted recovery controller](controller-recovery.js). Sources and receiver seeds are in each result and the summary; baseline receiver seed is source seed+6100. Portable saves intentionally do not restore RNG, so loads restart its stream. No debug travel, scripted damage, position/stat/equipment/HP/MP/item/gold/profile grants. The controller uses visited terrain, visible enemies and attributed damage already in the log, never hidden key-carrier identity or unrevealed traps. Observers may inspect final state after decisions for diagnosis.

Normal keyboard/confirmed shopping actions at200ms, with **every220ms enemy/hazard/recovery tick** executed under an accelerated clock. Real loot/XP/gear/cooldowns/potions/keys/connected stairs/Scroll costs apply. VM drawing/audio are omitted but render's stat freezing, health checks and pause focus are retained. The baseline fights Golem before descent. Rest/recovery/retreat use normal input and actual time; no arbitrary world steps are skipped.

Example (use a working Node binary):

```sh
NATURAL_SEED=42 NATURAL_POLICY=explore-all node docs/reviews/2026-12-03-revised-golem/run-earned.cjs
NATURAL_SEED=713 NATURAL_POLICY=key-first NATURAL_TAG=713-key-first-informed node docs/reviews/2026-12-03-revised-golem/run-earned.cjs
node docs/reviews/2026-12-03-revised-golem/continue80.cjs
node --test --test-name-pattern='Earned revised80|Earned revised Golem' tests/game.test.cjs
```

Rerunning writes report artifacts; use a scratch copy to preserve this audit. Reports retain actual keys including H versus net inventory differences. Sight-to-win time can include other enemies, exploration, health pauses and recovery; it is not isolated boss DPS/TTK.

## Browser and verification

[Direct browser observations](browser.json), [paid spacing browser observation](browser-spacing.json), [clean five-file package hashes](package.json). Real-time Chrome uses earned public FileReader imports and save downloads, native220ms intervals/rAF, normal keyboard/health dialogs and original stats/positions. Desktop and390×844 touch-emulated viewports use keyboard automation; neither is physical-mobile acceptance. Restricted loopback transport of a relocated exact five-file package, offline after bootstrap and storage disabled; no runtime network assets, page errors or external requests. This does not observe native file://, OS chooser, physical input, audible sound or background/minimize transitions. Native GR-09 stays **UNVERIFIED**.

Direct desktop42 and narrow713 informed encounters both win and download valid revised saves. Costs and timing differ from the accelerated VM; they are not matched device causality or human win-rate results. The separate real-time spacing encounter also wins:112→5MP,425→420 potions,356 inputs and about73 seconds. Its timing, RNG stream and ordinary-enemy path differ from the VM branch; this does not establish a universally safe strategy.

Three new regression groups protect genuine revised79-key/nine-defeat/no-early-boss/arena/unique-companion exact DTOs; distance-two Bow and paid three-tile Barrier/cooldown/living reset plus an actual full-tick key victory; and permanent defeat/portal cost/reward/missing-key preservation. Runtime remains unchanged.

**395/395 full game tests,3/3 focused groups,33/33 artwork tests, syntax and non-writing bake pass.** Runtime hashes, both alpha trees, pre-existing staging and HEAD are unchanged. Final authoritative scope checks are in [verification.json](verification.json), [full behavior log](game-tests.txt), [focused log](focused.txt), [artwork log](art-tests.txt), [syntax](syntax.txt), [non-writing bake](bake.txt) and [test diff](tests.diff). The old external smoke script is not claimed run if absent.

## Remaining work

Human normal-input, warning/threshold/combined-enemy, low-stock, healer attrition, melee and economy feedback remain open. These stocked victories do not accept balance. Continue revised earned progression from the genuine81 states through dragon100 and the ending as a separate task, retaining all deaths/stalls and low-MP histories. Original-profile100-floor evidence is historical and cannot certify the revised route. Keep native file/chooser/second engine/physical controls/listening/final-art/full human campaign acceptance and native GR-09 open. No release action is authorized here.
