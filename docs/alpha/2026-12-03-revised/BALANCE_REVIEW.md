# Revised early alpha selection and balance review

## Evidence available

The [earned progression report](../../reviews/2026-12-03-earned-early/README.md) records five completed fresh revised-profile routes through Hydra10/Cook15/Mimic20/Bartender25 and five real key25 exits to26. It also retains an initial shop/controller stop, corrected in development tooling only. No runtime bug or tuning was confirmed. Three explore-all and two completed key-first routes use normal gear/loot/XP/shops/keys/AI/hazards with200ms controller inputs and every220ms simulation tick. Those are automated policies, not human completion rates.

All completed first-sight encounters had earned Bow/Armor/Ring and learned spells. Hydra starts with31–48 potions, Cook54–85, Mimic77–128 and Bartender100–173. Short observed boss segments used0–1 H inputs. Four real-time imported browser fights also won quickly with unchanged native timers. This raises equipment, economy and attack-pacing questions; it does not establish a typical human's preparation or justify a numerical change.

## Files selected

Thirteen files are decompressed byte-for-byte, with hashes in `manifest.json`:

- START is the actual seed42 town start before recruitment or exploration; it has no weapon or supplies. Use it for onboarding, not a time-boxed promise of reaching10.
- Four seed42 arrival files provide genuine approach/exploration. Four matching first-sight files focus the encounters. They are separate snapshots, not interchangeable results; a focused load may impose immediate danger.
- H10K and B25K come from the earned713 key-first route, with31/100 potions versus the primary48/165. These are fewer supplies, not scarce inventories. Their maps, stats, history and RNG are different; do not make controlled-causality claims from a comparison.
- B25W is a real713 key-first victory with the key still missing. It tests that boss death does not grant a hidden ordinary carrier's key. D26 comes from a separately labelled public-load continuation of the fresh42 cart-aware victory; all25 keys/descent flags are retained. The continuation restarts receiver RNG, as portable saves do not persist it. Loading D26 does not complete the key25 scenario.

The original later-boss pack remains archived with its own executable/profile. No old40–100 save was relabelled or normalized into this pack. No synthetic reduced stock, safer positions, extra gear or healing was added. New100-floor earned progression and ending coverage remain outside this refresh.

## Questions for humans

| Question | Existing observation | Scenario |
| --- | --- | --- |
| Onboarding and first-boss spacing | No boss before10 in revised generation; prepared controllers reach10 already well equipped | R1/R2: understand controls, reach actual observed depths, report pace/interest rather than requiring10 in ten minutes |
| Bow versus melee and item choices | All recorded completed encounters use earned ranged preparation | R2–R5: use ordinary preferred controls; label any melee-only repeat and record fatigue/attack choices |
| Warning clarity and mixed pressure | Independent enemies and Bartender's92-damage ranged beer can pressure a human before healing | R3/R5: was damage readable/avoidable at comfortable input speed? Distinguish active-load disadvantage |
| Stock/economy variance | Strong exploration routes accumulate dozens/hundreds of potions | R1/R5/R6: meaningful purchase/recovery choices versus hoarding; record costs and starting stock |
| Main gate versus optional bypass | Mimic requires defeat plus key; optional bosses still require the key to descend | R4/R7: objective/reward/key clarity, particularly after victory with no key |
| Recovery and transactional shopping | Four paid spell/Scroll/walked-Inn returns passed; initial bot mistook staged spells for live spells | R6/R8: do preview/Confirm/Cancel/Undo and portal/Inn costs make sense? Record real observed behavior |

## Collection and decisions

Start with a small mixed group, including an unfamiliar player. Let people choose a few cards at their own pace; do not require a grind through25 floors. Keep one short form per attempt, exact pack/build/file, hints and prior familiarity, start/end resources, outcome/time and one reproducible issue. Keep deaths, timeouts, bypasses, unobserved branches and learned retries. Do not mix approach/active/alternate files or voluntary restrictions into a single success rate.

Separate incorrect behavior from communication, difficulty, device/input problems and snapshot disadvantage. Reproduce suspected correctness defects on the same build/save and add a focused regression before a minimal fix. No tuning is approved by preparing this pack. Changing frozen campaign stats/scaling may invalidate saves; any tuning plan must address explicit profile/admission/migration compatibility, preserving existing legacy/original/revised runs.

Preparation checks prove packaging and public-file readiness within their stated scope. Human fairness, scarce-supply/under-equipped/melee play, native file/chooser, current second engine, physical devices, listening/final-art and full revised campaign acceptance stay open. **Native GR-09 remains UNVERIFIED.** No commits or publishing.
