# Earned revised progression through depth25 — 3 December 2026

## Result

Five fresh production-default `milestones-20-v2` routes reached and defeated **Hydra10, Cook15, Mimic20 and Bartender25** with earned XP, gear, spells, gold and supplies. All five victory continuations then collected the real remaining floor25 key as needed and descended normally to26. **No runtime defect was confirmed and no game code, numbers, profile/schema, artwork or version changed.** Three earned-save integration regression groups were added.

An initial sixth attempt stopped in a shop at depth4 because the development controller repeatedly selected a Greater Heal book already staged in its cart. That original outcome/trace is retained. The game's preview correctly refused an already-learned purchase; the controller was corrected to consult draft spells/equipment and rerun fresh, rather than altering the game or editing its save. These are automated input observations, not a human win rate or difficulty/feel acceptance. Native **GR-09 remains UNVERIFIED**. No staging, commits, publishing or release action.

## Method and provenance

[Runner](run-earned.cjs), [corrected controller](controller.js), [original controller](controller-initial.js), [run/encounter/checkpoint summary and hashes](summary.json), [initial runtime identity](before-hashes.json).

- Fresh production launch/town/starter recruitment/default profile, followed by ordinary keyboard movement/combat/pickup/stairs and confirmed real market operations. No profile override, debug console/travel, scripted damage, position/stat/equipment/HP/MP/item/gold grants, or relabelled old files.
- Controller navigates discovered terrain, observes visible enemies and known loot/shops/stairs, and revisits explored rooms for moving foes. It never uses the hidden key-carrier ID or unrevealed-spike locations. It deliberately completes the requested optional fights before leaving their floors; this is a route choice, not a new game gate or a test of skipping those fights.
- Three explore-all policies collect encountered loot/explore reachable frontiers before descending. Two completed key-first policies leave after key/stairs and the requested fight, without further optional collection. Key-first still needs substantial exploration for random hidden carriers.
- Inputs every200 simulated milliseconds, with **every220ms enemy/hazard/recovery tick executed**. The VM accelerates the wall clock and omits canvas/audio, while retaining render's stat/health/pause effects. Cinematics are skipped through normal Escape. These are controller timings, not human reaction measurements.
- `<tag>-actions.json.gz` retains every input. `<tag>-result.json` includes transitions, kills, checkpoints, resources and outcome.117 fresh-run checkpoints include town start, arrivals, pre-descent files, first stable sight and post-defeat files. All are actual public saves with strict validation and the revised campaign ID; gzip is only archival compression.
- First-sight capture waits for stable save eligibility. Inputs needed to dismiss the intro are ordinary controls; no transient-cinematic bypass or save repair occurs. Companion/hazard/loot changes during the run are genuine.

## Outcomes and balance observations

| Fresh run | Policy/controller | Outcome | Inputs |
| --- | --- | --- | ---: |
|42|Explore-all/original|All four defeated|33,199|
|713|Explore-all/original|All four defeated|31,788|
|20261203|Explore-all/original|All four defeated|33,108|
|713|Key-first/original|All four defeated|17,281|
|42 initial|Key-first/original|Controller shop stop at4; retained|5,382|
|42 fresh retry|Key-first/cart-aware|All four defeated|18,393|

These policies cover approximately57–111 active minutes for the completed routes. They are efficient automated Bow policies with prompt potion use and substantial equipment knowledge, not estimates of a typical player's time or inventory.

Actual first-sight ranges across the five completed routes:

| Boss/depth | Hero level | Max HP | MP | Stored potions | Observed outcome |
| --- | ---: | ---: | ---: | ---: | --- |
|Hydra10|13–14|200–210|68–72|31–48|5 defeats|
|Cook15|15–16|220–230|76–80|54–85|5 defeats|
|Mimic20|17–18|240–250|84–88|77–128|5 defeats|
|Bartender25|18–19|250–260|88–92|100–173|5 defeats|

All these arrivals had earned Bow/Armor/Ring and learned spells. Short sight-to-defeat segments used zero or one H input per encounter; no spell fuel was required for these physical-vulnerability fights. Level-up gains can change MP even without casts. Ordinary encounters, hazards, collection and purchases before sight remain real costs; net inventory changes must not be confused with the number of potions drunk. See summary/input traces for exact metrics.

The observations keep two balance questions open: early equipment/supply abundance and how easily a practiced ranged policy defeats the first encounters. No nerf is inferred from this small controller sample. Under-equipped, melee-focused, slower or unfamiliar players were not represented. Bartender's92-damage ranged beer, other foes' independent attacks, warning clarity and input comfort still need human assessment. There is no full100-floor revised-profile acceptance claim.

## Shop stop diagnosis

[Original failure](42-key-first-result.json), [replay diagnosis](controller-diagnosis.json), [runner](check-controller.cjs). At4 the cart already staged Greater Heal, while the live hero correctly remained unchanged until Confirm. A second matching stock book was correctly labelled **Already learned**. The original controller read live spells/equipment, so it repeatedly asked to buy that disabled row instead of confirming the cart. The corrected controller reads the draft during trade; replay then chooses Confirm and the ordinary UI applies the purchase.

The fresh retry retains the same seed/start but a corrected decision policy; its continuation is not an edit of the stopped run. Original traces/results remain. A diagnostic-only assertion initially expected literal false rather than an absent/unlearned spell; the corrected boolean assertion and initial diagnostic output are retained. Neither observation justified weakening runtime validation.

## Recovery, key and persistence branches

[Four paid recovery branches](recovery.json), [runner](check-recovery.cjs). Each imports an actual earned first-sight file, casts a paid10MP Frostbolt, consumes one earned Scroll, walks to the Inn, rests through normal interaction, then returns using J. Scrolls do not refill MP; the Inn does. Town time leaves dungeon activeTime frozen. All four return to the same depth with a living full-HP boss, and produce portable returned files. No potions were required during these four short branches; this does not prove scarce-supply safety under greater pressure.

[Five floor25 exit continuations](exit25.json), [runner](continue25.cjs). Three victory files still lacked floor25's key; boss death did not invent it. Public-load continuations find/collect the actual key, retain Bartender's permanent defeat, and walk through connected stairs to26. Original victory files remain unchanged. Ordinary post-victory XP/gold/loot can still change legitimately; only boss rewards are once-only. `<tag>-through25.json.gz` supplies earned starting points for later continuation.

Imports start a fresh receiver RNG stream because portable saves do not persist RNG. These branches are disclosed continuations, not isolated same-RNG causality experiments or replacements for the uninterrupted fresh runs.

## Browser and regression checks

[Browser observations/captures](browser.json), [runner](check-browser.cjs), [exact relocated package](package.json), [screenshots](screenshots/). Real-time Chrome imports the actual first-sight JSON through FileReader/confirmation, uses ordinary keyboard/health dialogs and original220ms interval/rAF, then downloads a completed public save. All four imported encounters won: Hydra/Mimic desktop and Cook/Bartender narrow touch-emulated viewports with keyboard input. No clock/RNG/rAF/position/stat/resource overrides; the controller pursues only a last visible boss. No page errors, failed or external requests.

This is encounter coverage from earned files, not browser replay of25 floors, OS chooser, physical phone controls, native file://, listening, human visual sign-off or GR-09. Transport is restricted five-file loopback, offline after bootstrap with storage disabled. Screenshots are diagnostic captures, not human art approval.

Three new integration regression groups protect:

1. Exact durable round trips for all five victorious25-floor files,24 collected keys/descent flags, no early bosses/arenas, prior requested defeats and unique companion unlocks, with Help preserving state.
2. All four earned encounters replayed through ordinary keys and complete AI ticks, followed by public victory saving/loading, without resource grants. This focused replay enables only development-controller pursuit of a last visible boss and uses a fresh receiver RNG stream.
3. Paid Frostbolt/cooldown, consumed Scroll and living-boss reset, exact public reload, and permanent defeated-floor returns without repeated boss rewards/companions. Direct transition helpers here are unit integration setup, not part of the earned-run provenance.

**385/385 full game tests and33/33 artwork tests pass**, including the three new earned integration groups. Syntax and non-writing bake pass. [Focused results](focused.txt), [full suite](game-tests.txt), [artwork tests](art-tests.txt), [non-writing bake](bake.txt), [syntax](syntax.txt), [final scope/hashes](verification.json). Existing legacy/original-profile golden and earned regressions remain in the full suite. No failing-before runtime bug is claimed: these tests add coverage for newly earned revised-profile states.

## Reproduction and next step

Use the project's documented Node/DYLD setup. For an original run: `NATURAL_SEED=42 NATURAL_CONTROLLER=controller-initial.js node run-earned.cjs`; select713/20261203 and `NATURAL_POLICY=key-first` as recorded in summary. Preserve existing result files when rerunning (use a distinct `NATURAL_TAG`). Corrected run: seed42/key-first/controller.js with tag42-key-first-cart-aware. Then run `check-controller.cjs`, `check-recovery.cjs`, `continue25.cjs`, `python3 summarize.py` and `check-browser.cjs` from this directory. These are development tools, never runtime dependencies. Browser uses the existing installed Playwright/Chrome; no packages or global environment were changed.

Next: prepare a separately identified alpha pack using these revised earned checkpoints and gather human comfortable-input/fairness/readability/recovery feedback. The previous human ZIP remains an archived original-profile build; do not overwrite or relabel its saves. Revised later progression, other browser/native-file/OS-chooser/physical-device/audio/final-art/full-campaign observations remain open. **Native GR-09 stays UNVERIFIED.** No staging, commits, publishing or release action.
