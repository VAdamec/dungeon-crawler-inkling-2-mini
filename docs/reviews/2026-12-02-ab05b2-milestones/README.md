# AB-05B2 — inactive milestone definitions and gates (2026-12-02)

Implemented the requested candidate definitions/model validation. **Milestones remain unavailable** for new runs, parsing, hydration and public save writing. Default/active/imported runs remain `legacy-2.1`. No commits/staging/publishing/version bump, new damage/contact status, runtime art bake or milestone activation. **Native GR-09 remains unverified.**

## Defined schedule

| Depth | Encounter | Main gate? |
| --- | --- | --- |
| 3 | Cook | no |
| 7 | Bartender | no |
| 10 | Hydra | no |
| 20 | Mimic | yes |
| 30 | Wild Boar | no |
| 40 | Medusa | yes |
| 50 | Skeleton King | no; throne, guards and reward multiplier retained |
| 60 | Dark Wizard | yes; kind/companion `wizard`, sprite `darkWizard` |
| 80 | Golem | yes |
| 100 | Dragon | final main encounter; then princess, no depth101 |

`MILESTONE_CAMPAIGN` is deeply frozen, separate from the unchanged frozen released catalogue. It reuses the first released base for moved species and scales at the new depth. `gateDepths` has exactly20/40/60/80/100; encounter membership independently determines arenas, boss templates and NPC suppression. Depth5 becomes ordinary;70/90 become ordinary even merchant/prisoner floors. Keys remain required on every1–99 floor, including optional boss floors. Biome rotation is retained, not inferred from staged preview backgrounds.

## Golem baseline

| Stat | Base | Scaled depth80 |
| --- | ---: | ---: |
| HP | 180 | 1,886 |
| Attack | 25 | 341 |
| Defense | 10 | 24 |
| XP | 230 | 4,773 |
| Gold | 175 | 3,631 |

This applies the existing boss depth formula, with no ordinary-monster rebalance. Golem is a durable melee boss below the depth100 dragon's HP/attack; this is a numeric baseline, **not human balance acceptance**. No ranged/magic/summon/dragon/throne flags, damage immunity or environmental hazard are inferred from the reference.

Golem has exact kind/sprite/companion ID `golem`, candidate boss-companion damage1 and a22×18 arena override with existing three-tile halls/protected buffers. Only the candidate registry gains the twelfth companion; legacy registry and board remain11. Unlock logging now resolves the selected profile's companion definition, rather than looking up the new identity in the legacy table. Kind/phase metadata is distinct from Mimic; this is **not** prepared artwork or complete intro/defeat-renderer integration. Approved Golem art, full cinematic/pose adapters and final follower bounds remain AB-07 work.

## Gate/model changes

- `campaignEncounter` supports immutable per-depth arena overrides. Gate checks still use explicit rule membership, not `isBoss` or a modulo/depth5 shortcut. With candidate rules, a living optional boss + collected key permits descent; missing key always blocks; a living main boss still blocks.
- `saveCampaignRunSteps(run,rules,version)` is a **model-only** validator for explicit rules. Public `saveRunDataSteps` first performs exact field/admission checks then delegates. It is not a loader, candidate activator or file-controlled bypass. Milestone run validation currently accepts only zero/inactive petrification, pending AB-06.
- Candidate floor/current/template/companion validation enforces exact schedule, Golem stats/aliases/minDepth, arena/NPC roles and profile identity. Public v1 remains legacy-only; public v2 milestone still reports unavailable even when the candidate model is fully valid.
- Profile-aware defeat hints correctly retain the missing-key requirement after optional/main kills, including optional King50. The legacy branch reproduces its exact old messages/rewards. Optional kills still persist defeats and adopt/unlock once; revisit rules and final rescue trigger are unchanged.

## Verification

| Check | Result |
| --- | --- |
| Full game suite | **332/332 pass** (previous325 +7 groups), [game-tests.txt](game-tests.txt). |
| New regression groups | **7/7 pass**, [focused](b2-focused.txt); all7 fail on pre-B2 source (candidate catalogue/model API absent), [before](before-regressions.txt). |
| Prepared sources/bake | **33/33 preview tests pass**, [preview-tests.txt](preview-tests.txt); [non-writing bake](bake.txt) passes. Generated art payload/approved sheets unchanged. |
| Candidate generation/model | **100** seeded candidate floors and accumulated run models validate, with exact roles, keys/NPCs/princess, connected walkable maps and clear arenas. [Model data](candidate-model.json), [runner](check-candidate.cjs). Strict negatives include bad Golem stats/sprite/minDepth and an inactive legacy depth20 floor smuggled into a milestone run. Real shared King guard-collapse commit was exercised separately with drawing stubbed: no living guards or extra guard rewards. |
| Legacy preservation | **100** before/after floor/encounter/next-four-RNG matches; **71** archived v1→v2→v2 full durable matches; **13** exact post-kill DTO/reward/log comparisons at every released encounter depth. [Legacy data](legacy-model.json), [runner](check-legacy.cjs). |
| Candidate behavior regressions | Two seeded sets of boundary/encounter floors; real key-carrier drops and collection; optional/main/missing-key descent; once-only kills/rewards/adoptions/revisits; explicit profile model mismatch/tampering; final dragon+princess/no101. Cinematic drawing is excluded from these model fixtures. |
| Browser admission/legacy flows | Desktop/touch-emulated actual downloads and FileReader/input uploads: legacy v1 Cancel/confirmed15-floor load, v2 download/fresh-context load; a **model-valid Golem/milestone wire2 file** is refused as unavailable through the cooperative path, with misleading filename ignored and old run preserved. [Metrics](browser.json), [runner](check-browser.cjs). |
| Filesystem VM smoke | Legacy scroll travel/exact HP/MP and atomic v1 import pass: [result](offline-vm-smoke.txt), [runner](check-offline-vm.cjs). Historical external smoke script remains unavailable. |
| Integrity | Syntax, local links, immutable art/legacy data, runtime file scope, unchanged staging and diff whitespace checks pass: [file checks](file-checks.json). |

**Candidate-test boundary:** isolated VM fixtures replace only the no-argument/default rule dependency with `MILESTONE_CAMPAIGN`, leaving explicit-ID/public admission on the real resolver. Rendering/cinematics are stubbed except the separately exercised King collapse commit. This injection exists only in tests/review runners; no runtime switch, console command, UI selector or permissive load flag was added. These are candidate-model checks, not a claim that the milestone campaign is playable or visually integrated.

The initial focused failure passed a live floor's `visited` Set directly to the wire-floor validator; corrected the fixture to use the real DTO projection. Validation remained strict. [candidate-wire-v2.json](candidate-wire-v2.json) is a staged, model-valid **test fixture**, not an admitted/playable save; public import/export rejection is intentional.

Browser transport is restricted loopback HTTP/offline after bootstrap, **not native file:// or OS-chooser observation**. Touch emulation is not a physical mobile device. No human campaign/balance or new paired performance acceptance. Existing large/cooperative/boundary save tests pass in the full suite. **Native GR-09 remains unverified.**

## Browser captures

[Desktop candidate refusal](screenshots/desktop-unavailable.png) · [touch candidate refusal](screenshots/touch-unavailable.png) · [legacy preview](screenshots/desktop-v1-preview.png) · [legacy loaded](screenshots/desktop-legacy-loaded.png).

Captures show the real legacy UI/import gate, not rendered milestone bosses. Desktop/touch refusal dialogs were inspected. `check-legacy.cjs` uses session-local `/tmp/dungeon-ab05b2-before`; [starting hashes](before-hashes.json) identify the B1 baseline. Archived legacy saves and approved source pixels were read, never regenerated by B2.

## Next

B2 is complete within this inactive scope. Next separately requested task: **AB-06 source-aware candidate boss damage/contact petrification**, still preserving legacy combat and unavailable milestone admission. AB-07 must integrate approved art/pose adapters, Golem visuals and full cinematics; only the later complete readiness step may activate milestone new games/imports. No activation/commit/publishing authorization is implied here.
