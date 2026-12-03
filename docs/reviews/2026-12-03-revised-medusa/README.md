# Revised earned26 → Boar30 → Medusa40 — 3 December 2026

## Result

All five continuations from genuine revised-profile depth26 saves reached and defeated **Wild Boar30 and Medusa40** with earned progression and supplies. All five victory continuations then collected the real floor40 key where needed and descended normally to41. **No runtime defect was confirmed; no game code, numeric rules, profile/schema, artwork or version changed.** Three earned-save integration regression groups were added.

This is accelerated automated earned evidence, **not human fairness or a completion-rate estimate**. Parent runs were successful stocked Bow routes; under-equipped, melee-focused or scarce-supply players are not represented. Native **GR-09 remains UNVERIFIED**. No staging, commits, publishing or release action.

## Sources and method

[Runner](run-earned.cjs), [controller](controller.js), [source hashes/full summaries/checkpoints](summary.json), [original revised25 lineage](../2026-12-03-earned-early/README.md).

- Publicly import each original `<tag>-through25.json.gz` with its exact `milestones-20-v2` ID and state. No legacy/original milestone save is relabelled; no debug travel, scripted damage, position/stat/equipment/HP/MP/item/gold grant occurs.
- Portable saves do not persist RNG. Receiver seed is source seed+2600; every result records its source gzip hash and receiver seed. Loaded floor26 remains exact while later actions/floors consume the receiver's fresh stream. These are disclosed continuations, not same-RNG causality experiments.
- Three explore-all and two key-first collection policies continue. Both deliberately finish optional Boar30 before descending, as requested; that controller goal does not create a game gate. Main Medusa40 still requires defeat plus the real key.
- Normal keyboard movement/combat/pickup/stairs, real confirmed merchant operations, potions, spells, loot, XP, AI, hazards, recovery and companions remain active. Controller routes only through discovered terrain, targets visible enemies, patrols previously explored rooms and never consults a hidden carrier ID or unrevealed-spike position.
- Inputs every200 simulated milliseconds, **every220ms enemy/hazard/recovery tick executed**. The VM accelerates wall time and omits canvas/audio while preserving render's stat/health/pause effects. Intros/defeats use normal Escape. Browser observations below retain real clocks/rAF and no RNG override.
- Full `<tag>-actions.json.gz` traces, transition/kill events, original start/arrival/pre-descent/first-sight/victory/final saves and hashes are retained.70 portable continuation checkpoints were produced without editing JSON values. Existing early sources and both alpha packs remain unchanged.

## Five outcomes

| Parent tag | Collection policy | Boar30 | Medusa40 | Inputs26–40 | Active minutes26–40 |
| --- | --- | --- | --- | ---: | ---: |
|42|Explore-all|Defeated|Defeated|23,244|77.43|
|713|Explore-all|Defeated|Defeated|23,045|76.75|
|20261203|Explore-all|Defeated|Defeated|21,334|71.06|
|713-key-first|Key-first|Defeated|Defeated|11,301|37.58|
|42-key-first-cart-aware|Key-first|Defeated|Defeated|13,356|44.47|

No new baseline death, stall or controller correction occurred. The parent's initial shop/cart stop and corrected fresh retry remain recorded in their original report; this work does not erase that history.

Actual first-sight ranges:

| Encounter | Hero level | Max HP | MP | Stored potions | Observed policy |
| --- | ---: | ---: | ---: | ---: | --- |
|Wild Boar30|19|260|92|132–218|Physical Bow attacks;0–1 H inputs in sight-to-defeat segments|
|Medusa40|20–21|270–280|96–100|179–318|Paid spells against magic-only boss;3–18 H inputs in sight-to-defeat segments|

All had earned Bow/Armor/Ring and learned spells. Medusa segments ended at14–56MP. These are measured stocked routes, not evidence that a no-MP/no-Scroll hero can always recover. Boar remains physically vulnerable; Medusa resists arrows and requires magic. No immunity/cost/cooldown was bypassed.

Medusa first-sight-to-defeat segments ranged20.38–240.24 active seconds. Some include losing sight, exploring, ordinary combat and loot; **they are not isolated boss time-to-kill measurements**. For example seed42 drank four potions but ended with nine more stored than at first sight because collection continued. Use H-input counts versus net inventory changes correctly. Exact counts/gear/resources and traces are in summary.json.

Strong early preparation/stock abundance, comfortable input demand and mixed-enemy burst warnings remain human balance questions. Medusa's152-damage ranged spell can kill these270–280HP heroes with two undodged hits without intervening healing; different enemies retain independent attack cooldowns. Successful stocked controllers do not establish fairness for other tactics or justify editing frozen numeric catalogs.

## Paid recovery and contact branches

[Ordinary recovery](recovery.json), [runner](check-recovery.cjs): separate earned Boar/Medusa first-sight imports cast a paid Frostbolt, consume one Scroll, walk to/rest at the Inn and return normally. MP is not restored by the Scroll; Inn restores it. Town active time freezes; living bosses return at full HP and progression/costs remain real.

[Three controlled contact branches](contact.json), [runner](check-contact.cjs): seeds42/713/20261203 walk toward observed Medusa, bump normally and become petrified. No HP/MP/item/position/deadline is assigned. They retain actual frozen portable saves, verify blocked movement/bow, pay for Frostbolt while frozen, consume a Scroll while still frozen, walk/rest at the Inn and return to living full-HP Medusa. They spend0/2/1 stored potions respectively. Travel clears the global contact status through normal rules. [Exact public frozen-file loads](frozen-load.json) additionally preserve each recorded activeTime/deadline pair and blocked controls without rebasing it. These are controlled contact choices from well-supplied earned snapshots, not natural arrival scarcity or a guarantee with no escape resources.

[Five floor40 exits](exit40.json), [runner](continue40.cjs): original victory files are preserved. One completed Medusa file (`713-key-first`) still lacked key40; victory did not grant it. Separate public-load continuations find/collect the actual key and descend to41, retaining once-only defeats and earlier keys. Ordinary post-victory XP/gold/loot can change legitimately. `<tag>-through40.json.gz` are earned continuation points for later tests. Their RNG also restarts on public import.

## Real-time browser observations

[Results](browser.json), [runner](check-browser.cjs), [relocated exact package](package.json), [captures](screenshots/). Four real-time Chrome encounters use actual FileReader/confirmation, normal keyboard/health dialogs and native220ms timers/rAF, then public save downloads. No clock/RNG/rAF/position/stat/resource overrides. Controller pursues only a last visible boss. All four won with no page errors, failed or external requests:

| Imported encounter | Viewport/input | Net potion stock | MP start → end | Wall seconds |
| --- | --- | --- | --- | ---: |
|42 Boar30|Desktop/keyboard|202 →202|92 →92|2.03|
|42 Medusa40|Desktop/keyboard|301 →296|100 →38|7.82|
|713-key-first Boar30|Narrow touch-emulated/keyboard|132 →130|92 →92|2.69|
|713-key-first Medusa40|Narrow touch-emulated/keyboard|179 →152|96 →32|33.21|

The narrow Medusa observation includes22 ordinary kills as well as the boss and a27-potion **net stock decline**, not a counted27 drinks. It differs in starting map/stats/history/RNG and native timing from the desktop case; do not infer a device effect or a matched comparison. Preserve that cost variation rather than reporting all successful fights as equally easy.

Transport is restricted five-file loopback, offline after bootstrap with storage disabled. These are imported-encounter observations, **not** browser replay of26–40, native file:// or OS chooser, physical touch controls, listening, final subjective visuals, hidden/minimized-tab behavior or human fairness.

## Regression and verification scope

Three new groups protect authentic revised40 files and behavior:

1. Exact durable public round trips for all five victory files,39 real keys/descent flags, six requested revised defeats/unique companions, no early bosses/arenas and Help preservation.
2. Earned Boar accepts a real arrow; earned Medusa resists it, accepts a paid Frostbolt and rejects a repeated cooldown cast. Both encounters then complete through normal keys and full AI ticks, followed by public victory saving/loading. This focused replay enables only development pursuit of a last visible boss and a fresh receiver RNG.
3. Paid spell/cooldown/Scroll/living reset preserve costs and exact saves; defeated Boar/Medusa returns retain progress/companions without duplicate rewards or inventing a missing floor40 key. Transition helpers in focused tests are integration setup, not earned-run provenance.

**388/388 full game tests and33/33 artwork tests pass**, including the three new earned groups; syntax and non-writing bake pass. [Focused results](focused.txt), [full suite](game-tests.txt), [33 artwork tests](art-tests.txt), [non-writing bake](bake.txt), [syntax](syntax.txt), [final scope/hashes](verification.json). Existing legacy/original-profile golden migration and earned tests remain in the full suite. No failing-before runtime defect is claimed; these groups add coverage for genuinely earned revised40 states. The old external smoke path is absent, so no pass from that unavailable script is claimed; filesystem VM/full game and restricted browser checks are separately recorded.

## Reproduction and next work

Use the documented local Node/DYLD setup. From this directory run `NATURAL_SEED=42 node run-earned.cjs`, repeat713/20261203; use `NATURAL_POLICY=key-first NATURAL_TAG=713-key-first` or `NATURAL_SEED=42 NATURAL_POLICY=key-first NATURAL_TAG=42-key-first-cart-aware` for those original source tags. Preserve existing artifacts when rerunning; current runner tags also select the exact parent file. Then run `check-recovery.cjs`, `check-contact.cjs`, `continue40.cjs`, `python3 summarize.py` and `check-browser.cjs`. These are development tools, not runtime dependencies; browser uses existing installed Playwright/Chrome.

Next: human feedback from the current alpha cards remains primary; revised later earned coverage can continue from41 through optional Skeleton King50 and Dark Wizard60. A future separately identified pack may add these real revised30/40 files. Do not relabel old-profile saves or overwrite either existing alpha pack. Human warning/input/melee/scarce-supply/economy fairness and native/platform/audio/final-art/full revised100-floor acceptance remain open. **Native GR-09 remains UNVERIFIED.** No staging, commits, publishing or release action.
