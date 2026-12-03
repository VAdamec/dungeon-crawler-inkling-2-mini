# Revised earned41 → Skeleton King50 → Dark Wizard60 — 3 December 2026

## Result

The five initial revised41 continuations produced **four King50/Wizard60 victories and one King50 death**. The failed route is retained. A separately labelled informed replay from its genuine earned arrival50 then defeated both bosses; it uses different tactics and a fresh receiver RNG stream, not a same-RNG proof. Five resulting victory files also collected the actual floor60 key where needed and descended normally to61.

**No runtime rule violation was confirmed; no game code, numeric rules, profile/schema, artwork or version changed.** The death exposed a reporting-only runner bug: it tried to capture a non-living save. The observer guard was corrected without relaxing runtime save validation. Four earned-save integration regression groups were added. Human difficulty/feel and native **GR-09 remain unaccepted/UNVERIFIED**. No staging, commits, publishing or release action.

## Sources, methods and preserved failures

[Runner](run-earned.cjs), [baseline controller](controller.js), [informed controller](controller-informed.js), [source/checkpoint/trace hashes and metrics](summary.json), [cohort accounting](cohort.json), [original revised40 lineage](../2026-12-03-revised-medusa/README.md).

- Initial routes public-load the five exact `<tag>-through40.json.gz` revised files at41, with no legacy/original-profile relabelling or debug travel/damage/position/stat/HP/MP/gear/item/gold grants. RNG is not saved; receiver seed is source seed+4100, explicitly recorded. Existing floor41 stays exact; later play consumes the receiver stream.
- Three explore-all and two key-first collection policies use normal keys, connected stairs, hidden ordinary-carrier keys, actual loot/XP/gear/spells/potions and confirmed finite-stock shopping. Both deliberately finish optional King50 before leaving, as requested; this is a route goal, not a new game gate.
- Controller routes on discovered terrain and visible foes, without querying hidden key-carrier IDs or unrevealed-spike locations. Informed replay additionally considers combined **visible** threats and damage already reported in the adventure log. It never uses an unseen shooter's coordinates to navigate.
-200ms controller inputs with **every220ms enemy/hazard/recovery tick executed**. The VM accelerates wall time and omits canvas/audio while retaining render's stat/health/pause behavior; normal Escape handles cinematics. Browser coverage below uses original real clocks/rAF.
- Full input traces, transition/kill events, source gzip hashes,72 report-linked checkpoints and all outcomes remain. The original713-key-first partial snapshots/log are preserved separately from the baseline recapture and informed retry. These are selected successful parent Bow routes, not a representative human cohort or human win rate.

## Initial outcomes versus informed replay

| Source/tag | Policy | Outcome | Inputs | Active minutes in this continuation |
| --- | --- | --- | ---: | ---: |
|42|Explore-all baseline|King50 and Wizard60 defeated|32,136|107.04|
|713|Explore-all baseline|King50 and Wizard60 defeated|31,884|106.17|
|20261203|Explore-all baseline|King50 and Wizard60 defeated|31,685|105.49|
|42-key-first-cart-aware|Key-first baseline|King50 and Wizard60 defeated|19,310|64.28|
|713-key-first (baseline recapture)|Key-first baseline|Died at50 before seeing King|10,221|34.05|
|713-key-first-informed|Separate key-first replay from earned50|King50 and Wizard60 defeated|15,144|50.34 from50|

The initial failed observer output is [retained](713-key-first-initial-harness.txt). `saveLoadAllowed()` answers loading/UI eligibility and may be true after death; `serializeSaveData()` correctly requires stable living play. The runner incorrectly treated the former as save eligibility. It now also checks living/non-gameOver state, so death still ends the run and its result/trace can be written. Runtime validation was not weakened.

The baseline recapture uses the same source, seed and decisions with only that observer save guard fixed. All five shared pre-death checkpoint payloads match the preserved initial partial files exactly ([hashes](initial-partial-hashes.json)); this is the same baseline outcome, not another independent attempt. The informed run imports the untouched initial arrival50, never a resurrected/edited death state.

## King death and remaining balance risk

[Exact trace replay diagnosis](death-diagnosis.json), [runner](check-death.cjs). Immediately before the fatal tick, the hero had **200/280HP and222 potions**. King was **five tiles away and outside actor visibility**. A212-damage bone killed the hero. This is above the20% pause threshold before the hit; the low-health pause cannot rescue a hero when incoming damage exceeds current HP. King remained at1032HP.

The replay uses the same receiver/source/input trace; observers inspect position/visibility after decisions, not as controller knowledge. Existing ranged reach/LOS permits these beyond-fog shots. This confirms a warning/threshold/preparation concern, not a new cooldown, save or out-of-range retaliation bug. Optional bypass was available after the real key, but this test intentionally sought the King.

Informed replay surviving does not establish that its tactic caused the improvement: the import restarts RNG and play also differs. Original failure remains. Human King warning clarity, mixed guards/ordinary threats, potion timing and acceptable reaction demands still need direct testing before frozen numeric changes.

## Earned arrival and resource observations

Across completed initial/replay first-sight files:

| Encounter | Hero level | Max HP | MP | Stored potions | Observed method |
| --- | ---: | ---: | ---: | ---: | --- |
|King50|21–22|280–290|100–104|230–413|Bow, real healing, guards/throne/crown defeat retained|
|Wizard60|22–23|290–300|104–108|266–489|Physical Bow attacks; no offensive MP expenditure in winning fight segments|

All have earned Bow/Armor/Ring and learned spells. Wizard source files can begin below his240-damage magic hit (for example195/300HP in seed42); these are real untouched snapshots, not normalized safe starts. Future human packs should label active-load disadvantage and offer actual approach/higher-HP alternatives, rather than editing saves. Short sight-to-defeat metrics and H inputs are in summary; ordinary fights/loot and level gains may affect segment resources. Do not equate net stock change with counted potion drinks.

## Physical alternative, costs and onward exits

[Paid Sword route](sword.json), [runner](check-sword.cjs). Public-load the informed earned Wizard file, consume one Scroll, walk to/rest at Inn, buy a real Sword for131gold through the confirmed town cart and walk back through the gate. The Bow is replaced, not retained as a hidden inventory item. Normal movement-bump melee/potions then defeat Wizard. MP stays108 from arrival through victory; no offensive spell is used. Arrival267 potions → final256 is recorded alongside the full input list and valid after-save. This is a separate branch, not added equipment in the baseline.

[Five floor60 exits](exit60.json), [runner](continue60.cjs). Three victory files still lacked key60. Boss death did not invent it. Separate earned public-load continuations find/collect the actual key, retain once-only King/Wizard defeats and descend normally to61; `<tag>-through60.json.gz` are genuine continuation points. Ordinary post-victory XP/gold/loot may change legitimately. RNG again restarts on import.

Guard persistence follows the [audited save contract](../2026-11-26-s0-save-load/README.md): current living/dead guard rows and order are saved in the current encounter, not inserted into revisit templates. This differs from older guide wording. Actual earned guard rows round-trip exactly; King defeat collapses living guards, and defeated returns do not recreate them. No template or frozen catalog change was made to reconcile descriptive documentation.

## Real-time browser observations

[Results/captures](browser.json), [runner](check-browser.cjs), [exact relocated package](package.json), [screenshots](screenshots/). Four real-time Chrome imported encounters win with original220ms interval/rAF, actual FileReader/confirmation, normal keyboard/health dialogs and public after-save downloads. Informed controller uses visible combined threats/logged damage and a last visible boss; no clock/RNG/rAF/position/stat/resource override. No page errors, failed or external requests.

| Actual first-sight file | Viewport/input | Start HP | Potion stock start → end | MP start → end | Wall seconds |
| --- | --- | ---: | --- | --- | ---: |
|42 King50|Desktop/keyboard|290/290|400 →397|104 →104|4.88|
|713-key-first-informed Wizard60|Desktop/keyboard|279/300|267 →267|108 →108|3.52|
|42-key-first-cart-aware King50|Narrow touch-emulated/keyboard|280/280|233 →229|100 →100|4.37|
|42-key-first-cart-aware Wizard60|Narrow touch-emulated/keyboard|245/290|266 →261|104 →104|5.03|

Different source histories/stats/maps/RNG and native timing prevent device-causality or matched-comparison claims. These selected files do not establish native safety for every lower-HP active snapshot. All initial VM failures/costs remain visible.

Transport is restricted relocated five-file loopback, offline after bootstrap/storage disabled. This is imported-encounter coverage, **not** browser replay of41–60, native file:// or OS chooser, physical touch controls, listening, final subjective visuals, hidden/minimized tabs or human balance acceptance.

## Regression and verification scope

Four new earned integration groups protect:

1. All five victory files (four initial + separate informed replay): exact public round trips,59 actual collected keys/descent flags, eight revised boss defeats, unique King/Wizard companions, throne arena/props and Help preservation.
2. Actual earned King guard rows/current-template distinction and real-key/ticking throne victory/crown scene/guard collapse, followed by public save reload.
3. Actual normal-key approach to Wizard, paid Fireball/Frostbolt resistance and Barrier-cost/control/cooldown refusal, accepted Bow damage and physical-only real-key/full-AI victory. Earned potions, not stat edits, prepare health for the controlled resistance probe; approach steps here are focused integration setup, not part of baseline provenance.
4. Portal costs, permanent King/Wizard defeats, no recreated living guards, unchanged keys/rewards/companions and exact public reloading, including a naturally missing key60.

The first focused run exposed an observer/test assumption that first sight already meant spell range. The fixture now approaches through ordinary inputs rather than teleporting an actor. **392/392 full game tests and33/33 artwork tests pass**, including the four new earned groups; syntax and non-writing bake pass. [Initial focused output](focused-initial.txt), [corrected Wizard check](wizard-focused.txt), [full suite](game-tests.txt), [33 artwork tests](art-tests.txt), [non-writing bake](bake.txt), [syntax](syntax.txt), [final scope/hashes](verification.json). No failing-before runtime bug is claimed: these groups protect new genuine revised60 states.

The original external smoke script is absent; no pass from it is claimed. Filesystem VM/full-suite and restricted browser checks are separately recorded. Runtime, both alpha trees and original parent saves remain unchanged.

## Reproduction and next work

Use the documented local Node/DYLD setup. Initial sources: seed42/713/20261203 with default policy, and key-first tags42-key-first-cart-aware /713-key-first. `run-earned.cjs` accepts `NATURAL_SOURCE_TAG` to preserve the same parent while using a distinct output tag. The baseline recapture is seed713/key-first/tag713-key-first-baseline/source-tag713-key-first. The informed branch additionally uses `NATURAL_START=docs/reviews/2026-12-03-revised-wizard/713-key-first-arrival-50.json.gz` and `NATURAL_CONTROLLER=controller-informed.js`, with a distinct output tag. Preserve original artifacts when rerunning. Run `check-death.cjs`, `check-sword.cjs`, `continue60.cjs`, `python3 summarize.py` and `check-browser.cjs` for follow-ups. These are development tools, not runtime dependencies; browser uses existing installed Playwright/Chrome.

Next: human normal-input/warning/low-stock/melee/economy feedback remains primary. Revised earned coverage can continue from actual61 files through Golem80, retaining the King death and source lineage. A future separately identified pack can include these real revised50/60 files without relabelling original-profile saves or overwriting either current alpha archive. Native/platform/audio/final-art/full revised100-floor human acceptance remain open. **Native GR-09 remains UNVERIFIED.** No staging, commits, publishing or release action.
