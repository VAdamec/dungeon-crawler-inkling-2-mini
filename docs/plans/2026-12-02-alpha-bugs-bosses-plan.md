# Alpha bugfixes and bosses — bounded task plan

**Schedule correction authorized 2026-12-03:** new adventures now use a separate `milestones-20-v2` profile with no bosses before Hydra10, Cook15 and Bartender25. Main20/40/60/80/100, optional Boar30/King50 and all other mechanics remain. Original milestone/legacy saves keep their own generated and future encounters, including Cook3/Bartender7; never edit those frozen definitions or relabel files. [Implementation and compatibility](../reviews/2026-12-03-boss-schedule/README.md). The earlier schedule below is the original-profile design record, superseded only for new games. GR-09 remains unverified.

2026-12-02. **Draft for later implementation requests, not authorization to change runtime.** Read [design and confirmed decisions](2026-12-02-alpha-bugs-bosses-design.md), [source audit](../reviews/2026-12-02-alpha-planning/README.md), current agents.md/tasks/handover before each phase. Always make the least possible changes, focusing only on what the customer asked. Preserve user changes/staging, offline support and existing gameplay outside that phase. No automatic commit/version/release.

## Delivery order

Start with **AB-01 portal reproduction/fix**, then **AB-02 wall preview**, then **AB-03 follower size**. These address reported alpha defects without first changing the campaign. Artwork preparation AB-04 can be requested independently. Complete AB-05A compatibility audit before roster/status integration; then AB-05B campaign rules, AB-06 combat/status, AB-07 Golem/art integration and AB-08 broad acceptance/docs. Do not silently run the entire backlog when asked for one phase.

If a symptom is not reproduced, deliver the tested state/captures, hypotheses and missing evidence instead of rewriting a working subsystem. Keep visual approval and implemented/tested status distinct.

## AB-00 — intake/source audit

**Complete for planning:** local/GitHub main at released 2.1.0; source paths/couplings checked; 27 preview tests, syntax/non-writing bake and exact runtime release hashes pass. Copied supplied JPEG unchanged. Confirmed five main milestones/line-up, following-companion size and Medusa freeze interpretation. Not an implementation, schema audit sign-off or actual bug reproduction.

## AB-01 — missing town return portal (implemented 2026-12-02)

**Result:** completed within AB-01 scope by separate explicit implementation request. [Report/captures/limitations](../reviews/2026-12-02-ab01-portal/README.md): 312 full game / 22 focused / 27 preview pass; unchanged state/RNG comparisons and HTTP browser flows pass. Native GR-09 remains unverified. Requirements below are retained for the acceptance record; AB-02A is next only on request.

- **Read:** `useTownScroll`, `teleportTown`, `confirmRetreat`, `enterTown`, `enterDungeonFromTown`, `safeTownExitTile`, `returnThroughTownPortal`, gate Space/J routing, town painter/speech/objective and save/hydration paths in js/game.js; townPortal prepared-art resolution in sprites/payload.
- **Reproduce matrix:** fresh town; scroll from a damaged dungeon encounter; debug teleport; confirmed retreat; repeated J; return after shop/Help; portal after native file save/reload/import. Check actual `townExit`/`townPortalOpen`, safe destination, gate/spawn camera positions, culling, opacity and layer occlusion. Separate state loss, interaction failure and offscreen/unclear art.
- **Fix scope:** one narrow root-cause repair plus consistent visible return availability/destination cue from arrival. Keep existing one-use portal/gate contract. No duplicate/always-free portals, extra scroll charge, MP heal, new return location or travel-regeneration rewrite.
- **Required proof:** original failing regression or deterministic reproduction, exact HP/MP/gold/companion/cooldown/stock/collected-content and destination preservation, visible open/closed state, one-use clearing, no duplicate consume, safe fallback. Inspect actual offline desktop and narrow-view captures if available. Preserve retreat semantics even though its scroll portal flag is false.
- **Handoff:** reproduction/result, changed functions, tests actually run, screenshots and residuals under a dated review; update AB-01 and handover. No campaign or graphics-payload change unless the identified defect specifically requires it.

## AB-02A / AB-02B — walls

**AB-02A result (2026-12-02):** diagnosis/revised preview complete under a separate explicit request. [Interactive comparison](../previews/2026-12-02-walls/index.html) · [report](../reviews/2026-12-02-ab02a-walls/README.md). 21 matched light/fog comparisons, zero changed non-wall pixels, 470 opaque/bounded pattern cases and 27 preview tests pass. Runtime unchanged in this phase; user subsequently approved the treatment and separately requested AB-02B.

**AB-02B result (2026-12-02):** integrated the approved painter and versioned wall cache. [Report/captures](../reviews/2026-12-02-ab02b-walls/README.md): 315 full game / 16 focused / 27 preview pass; three regressions fail on old runtime, 1,280 browser tile and 21 scene matches, ten actual-game pairs with zero non-wall changes, nine seeded state/RNG matches. No gameplay/schema/payload changes, commits or publishing. Native GR-09 remains unverified.

**A: preview/diagnosis first.** Prepared `paintArtWallTile` is authoritative, with `artWallMaskAt`/`artWallPlan`, source material parts and tile/material cache identities. Use previous final-fixtures/wall-topology and GR-05/06 evidence as baseline, not a declaration that visual design is accepted.

- Capture same seeded map/biome/camera/lighting/fog/zoom/actors before and after the proposed treatment. Include full rooms, junctions, concave/convex corners, one-tile corridors, isolated blockers, fractional-camera/viewport edges, all five biomes and throne carpet adjacency.
- Build the 47-normalized-pattern/biome sheet; inspect continuity of top/face/coping and corner joins. Do not compare different maps, lighting, crop sizes or zooms.
- Keep all wall pixels opaque inside blocked tiles and outside walkable floor; topology changes must not modify map/collision, movement, LOS, RNG, fog or items. Compare semantic map snapshots.
- Deliver the revised preview for visual review. **B:** after an explicit request to integrate the reviewed treatment, change the prepared path/cache keys as needed, retain fallback coverage, run pixel/geometry/secrecy/ordinary behavior checks and capture the integrated result. Do not fix only legacy `paintConnectedWall` or restore oversized south faces.

## AB-03 — follower size (implemented 2026-12-02)

**Result:** all eleven follower roles and waiting starters use 50% hero visible-union height with stable per-role scale. Legacy scale metadata/save format and gameplay are unchanged; pose changes remain authored. Four new regression groups; 319 full game / 8 focused / 27 preview tests pass; measured sheet, desktop/touch-emulated map comparisons, nine state/RNG matches and final full-suite evidence are in the [AB-03 report](../reviews/2026-12-02-ab03-companions/README.md). Native GR-09 remains unverified. Requirements below are retained for the acceptance record.

- Inventory every COMPANIONS identity's opaque/union body height against the current knight, including all directions/frames. Compute target from **visible dimensions**, not actor scale constants. Initial tolerance: 45–55% of hero height, proportional width.
- Resolve a stable per-role scale from authored union bounds; keep feet/pixel density stable across motion. Reuse shared geometry for drawing, shadows, culling, speech and relevant town starter representation. No double MAP_ZOOM or ART_DENSITY scaling; no source-pixel regeneration needed merely to enlarge actors.
- Cover both starters, all boss companions, town switching, boss adoption, travel/load, moving camera, speech and fog. Preserve damage/range/clock/light/collision, selected/unlocked identities and logical maps. Summoned enemies are excluded.
- Supply measured side-by-side hero/follower sheet plus actual-map captures and meaningful regressions. Screen-space picker portrait sizing is separate. Add Golem coverage when AB-07 introduces that identity.

## AB-04 — boss artwork preparation and preview (prepared and visually approved 2026-12-02)

**Result:** [candidate page/source exports](../previews/2026-12-02-bosses/ab04-v1/README.md), [integration audit](../previews/2026-12-02-bosses/ab04-v1/integration-audit.md) and [verification/captures](../reviews/2026-12-02-ab04-art/README.md). Three four-direction bosses, 24 frames each; stone hero and independent freeze/dissipation effects, 84 total transparent frames. 6 new asset / 33 total preview tests and 1,536 desktop/touch-emulated render states pass. Current hero, AB-03 followers and dragon provide fixed-scale reference. Cast/defeat have one authored action/defeat pose per direction plus idle reuse, not claimed full shatter/dissolve animations. No runtime/test-file changes, commits or publishing. User subsequently approved the selected artwork; [approval hashes](../previews/2026-12-02-bosses/ab04-v1/approval.json). Runtime integration remains separate; native GR-09 remains unverified.

Input: [unmodified JPEG reference](../previews/2026-12-02-bosses/user-boss-reference.jpeg) / [manifest](../previews/2026-12-02-bosses/reference.json). Art is reference-only, opaque and labelled; do not call it a ready transparent atlas.

Prepare isolated transparent Medusa, Dark Wizard and Golem with consistent feet, authored source bounds/density and required idle/walk/cast frames. Reuse coherent existing directional conventions. Prepare petrified-hero/freeze aura and magic-dissipation motifs; Golem collapse/rubble may guide defeat art. Clarify missing frames instead of pretending the JPEG provides them. No playable wizard/archer, reflected damage or Golem immunity is authorized by sheet text.

Preview each boss beside the actual hero and half-height follower at fixed world scale, in a suitable arena and intro/defeat composition. Golem should visually match the dragon's large envelope without changing logical collision. Audit all consumed manifest roles, anchors, frame names, aliases and cinematic poses. Update credits/source metadata for actual preparation performed. This phase stays preview-only unless runtime art integration is separately requested; never hand-edit art-runtime.js.

## AB-05A — strict campaign/save compatibility audit (complete 2026-12-02)

**Result:** [audit](../reviews/2026-12-02-ab05a-compatibility/README.md), [implementation contract](../reviews/2026-12-02-ab05a-compatibility/compatibility-contract.md), [callsite/test inventory](../reviews/2026-12-02-ab05a-compatibility/callsite-audit.md) and [pending acceptance matrix](../reviews/2026-12-02-ab05a-compatibility/acceptance-matrix.md). 71 released-v1 golden round trips,100 release/current generation/RNG matches,8 probes,35 focused/33 preview tests pass. All runtime/test files unchanged; **no v2 migration or new campaign implemented**. Native GR-09 remains unverified. Exact contract below supersedes earlier tentative schema/activation details; original audit requirements are retained.

**Blocking prerequisite for AB-05B/06/07:** map BOSSES/THEMED_FLOORS, gate predicates, generation/arena sizes, scaling, biome/throne/guard checks, companion unlock IDs, DTO projection/validators/hydration, all fixed-depth tests and docs. Audit `saveMonsterDefinition`/`saveFloorData` against the proposed per-run campaign rules. Do not change global definitions first and repair broken saves afterward.

Lock a small proposed v2 format with campaign-rule identity and petrification fields. Frozen released definitions govern imported v1 `legacy-2.1` runs, including not-yet-generated depths; new runs choose `milestones-20-v1`. Normalize detached v1 input before atomic load; export explicit v2, retain 32 MiB/other bounds, no permissive unknown fields, arbitrary IDs or pruning. Explain that old 2.1 clients may refuse new v2 files. Runtime save changes occur only under a later selected implementation phase.

Golden fixture matrix: legacy floors 5/20/30/40/50/60/80/90/100; alive/damaged/dead/defeated bosses; optional throne guards/arena; portals/retreat/collected keys/stock/rescues; high XP; every unlocked companion. Each must preserve complete durable data/aliases/deadlines and no double rewards. New-profile equivalents require correct definitions and no legacy gate at 5. Document which cases require schema adaptation versus runtime rule lookup.

## AB-05B — main schedule and optional encounters

**AB-05B2 result (2026-12-02):** [inactive definitions/gates implemented](../reviews/2026-12-02-ab05b2-milestones/README.md). Exact roster, Golem base180/25/10/230XP/175gold and22×18 candidate arena; profile model validator separated from unchanged public admission.332 full game /7 focused /33 preview pass;100 candidate run/floor models and legacy100-generation/71-save/13-kill comparisons pass. Milestone new runs/imports/exports still unavailable. No immunity/status/art integration, commits/publishing/version bump; native GR-09 unverified. Next AB-06 when requested.

**AB-05B1 result (2026-12-02):** [legacy/save foundation implemented](../reviews/2026-12-02-ab05b1-compatibility/README.md). Frozen released rules/context, strict wire1 reader + wire2 legacy writer/reader, detached run normalization/atomic UI;325 full game /6 new focused /33 preview pass.71 legacy-v2-v2 round trips and100 generation/RNG matches; boundary/rollback/desktop-touch actual file checks pass. New runs/public admission remain legacy-only; no milestone roster/status/art activation. No commits/publishing/version bump; native GR-09 unverified. Next implementation item is B2 when requested.

**Audit sequencing refinement:** first select AB-05B1 compatibility foundation (frozen legacy rules + exact v1/v2 parsing/detached legacy normalization/atomic loading), then AB-05B2 complete milestone definitions/gates/registries. Keep transitional new runs on legacy until exact Golem stats, AB-06 policy and AB-07 art/semantic prerequisites are complete; only then admit milestone wire saves and activate the finished default milestones profile. This prevents undefined or unloadable depth80 encounters. See the [AB-05A contract](../reviews/2026-12-02-ab05a-compatibility/compatibility-contract.md); no partial fallback/validation relaxation. New-profile Golem numerical base must be explicitly pinned in B2, not inferred from artwork.

Implement only after the above contract is reviewed and an implementation phase is explicitly requested. Main gates: **20 Mimic / 40 Medusa / 60 Dark Wizard / 80 Golem / 100 Dragon**. Draft optional assignments: Cook 3, Bartender 7, Hydra 10, Wild Boar 30, Skeleton King 50. Skeleton King stays at 50; no automatic removal of his guard/throne art. Gate and spawn roles must be explicit, not inferred from every `isBoss` flag or old depth-5 shortcut.

All floors 1–99 still require their ordinary hidden key; main defeats add a gate, optional bosses do not. Defeated bosses/rewards remain permanent, ordinary monsters follow existing revisit rules. Keep one boss record/arena per encounter floor, dedicated throne room and final dragon/princess rules. Adjust new-profile metadata/scaling deliberately rather than silently rebalance all monsters. Legacy profiles retain released formulas/layout/identities on generated and future floors.

Tests: exact unique main depths; optional boss alive + key permits descent; main alive + key blocks; missing key always blocks; repeated visit/death/load/restart; once-only rewards; optional defeat still unlocks/adopts companion; realm/legacy separation; reachability and large-arena buffers; no 101; ending after dragon + princess only. Update count assertions intentionally instead of weakening depth/identity validation.

## AB-06 — damage policy and Medusa status

- Explicit damage/effect source meaning across melee/bow/AoE/Frostbolt/Barrier/companions/scripted debug paths. Centralize boss policy without bypassing existing HP/death/reward commit. Ordinary encounters, targeting order/ties/RNG and standard costs/cooldowns remain unchanged.
- Medusa blocks physical damage; magic works. Dark Wizard blocks offensive magic including Barrier push/impact but accepts sword/arrow. Healing remains available. Companion bolt appearance is not proof of magical damage. Specify ordinary companion/scripted-god behavior explicitly and prevent a damage-source default from becoming a normal player immunity bypass.
- Contact petrification is bounded by active time: 2 seconds blocked movement/sword/arrows; spells and eligible safety/UI actions usable. Proposed 2 seconds reapplication protection after thaw. Non-stacking, no refresh loop. Contact must be logical/obstacle-aware, not sprite bounds or a ranged spell. Enemies continue; do not use global pause.
- Persist remaining status safely through v2 save/load; reset on true travel/death/ending/restart. Pause/hidden/Help/cinematic time must not accelerate timers. Preserve health warnings, market/save atomicity, direct helper guards, god mode and stale-callback cancellation.
- Test every source/target pair, mixed AoE, magic blocked without moving Wizard, contact from each side, noncontact/through-wall rejection, repeated contact, exact thaw/protection boundaries, paused time, freeze + low MP escape/recovery, load during status, and final/boss lifecycle. No unrequested global mana, spell or companion rebalance.

**AB-06 result (2026-12-02):** [candidate combat/status implemented and verified](../reviews/2026-12-02-ab06-combat/README.md), with explicit sources, contact geometry,2+2 active-second timing, model validation/atomic load preservation and code-native status feedback.12 focused/33 preview pass; full suite **344/344 pass**. Milestones stay unavailable and GR-09 native unverified. No commits/publishing/bake/version change. Prepared boss/status art and cinematic integration remain AB-07.

## AB-07 — Golem and integrated boss art

Depends on reviewed AB-04 assets, AB-05A/B rules/save support and applicable AB-06 policy. Add Golem to exact runtime art/animation/boss/DTO registries and suitable arena at 80. Preserve dragon-comparable visual envelope with readable bars/bubbles/intro/defeat and walkable buffers; keep single logical tile collision/targeting. No new hazards/immunities merely because the reference depicts rubble/fire.

Follow existing boss kill/reward/permanent defeat and unlock/adoption behavior; a Golem companion uses ordinary boss-companion damage and the half-hero follower presentation. If the owner wants it excluded from companion adoption, resolve that exception before implementation rather than falling back to another boss identity. Bake through existing development tooling only once the source assets/manifests are ready. Verify non-writing reproducibility afterward.

Cover spawn/revisit/load/debug load, feet/frame/union bounds, offscreen and fog culling, speech/bars, intro/defeat skip/restart/hidden guards, one-time reward and companion identity. Recheck all existing cinematics and the unchanged depth-100 ending.

**AB-07 result (2026-12-02):** [approved art/cinematic integration complete](../reviews/2026-12-02-ab07-art/README.md):84 frames, exact candidate render roles/named poses, stone hero/aura and incoming spell dissipation, Golem follower/cinematics.9 focused/33 preview plus35 existing targeted groups pass; full suite **353/353 pass**. Released payload entries unchanged; milestones unavailable and GR-09 unverified. No commits/publishing/version change. Full/manual acceptance remains AB-08.

## AB-08 — full acceptance and documentation

For each selected runtime phase: `node --check` all three scripts, meaningful focused regressions, full `node --test tests/game.test.cjs`, prepared-source `verify-*.cjs`, `bake-runtime.cjs --check`, external smoke, and actual offline desktop/narrow/touch browser scenarios where allowed. A new prepared role/schema/campaign needs explicit positive and negative fixture coverage; no self-confirming test that merely repeats the new constant.

Full matrix: returned town/portal state + shopping + save/load; wall topology/actor secrecy; all follower roles/ratios; new and legacy campaign/gates/encounters; immunities/status/MP recovery; Golem arena/cinematics; cancellation/atomic rollback; same-state/RNG comparisons for visual-only fixes; same-browser bounded performance. Keep the clean five-file package/offline payload verified.

Record real outcomes with before/after evidence and tool limits. Do not bypass browser file-URL policy. **Native GR-09 remains UNVERIFIED** until genuine observed transitions; physical mobile/listening/natural campaign/final-art approvals remain separate. Update concise player README/Help only for actual player-visible behavior; schema/design/provenance/debug details stay in developer docs/credits. Update tasks/handover/changelog after implementation, not as though this draft fixed bugs. No release/version/git action without new authorization.

**AB-08 result (2026-12-02):** [available automated execution complete](../reviews/2026-12-02-ab08-acceptance/README.md), with [current matrix](../reviews/2026-12-02-ab08-acceptance/acceptance-matrix.md) and [open human/platform checklist](../reviews/2026-12-02-ab08-acceptance/manual-acceptance.md).353 game/33 source-art tests; legacy/candidate models, two staged100-floor chains,12 bidirectional portable scenarios/32MiB, clean/relocated package, wall/secrecy/followers and paired performance/cache checks pass. Guide/status documentation corrected, runtime/tests unchanged. Milestones remain unavailable, native GR-09 unverified. Manual/platform acceptance and any admission/default activation still need separately selected work; no commits/publishing/version bump.

## Authorized final activation — implemented2026-12-02

A separate user request after AB-08 authorized [milestone new games and valid saves](../reviews/2026-12-02-milestone-activation/README.md). Default now milestones-20-v1; strict public v2 supports both known profiles and v1 stays legacy. Existing legacy runs retain generation/combat/art through travel/save/debug; restart creates a new milestone run. Seven added regression groups, public browser/cross-profile frozen saves/rollback and both100-floor chains pass; full suite **360/360 pass**,33 source-art/bake pass. No schema/version/art/commits/publishing changes. Native GR-09 and other human/platform gaps remain unverified/open; earlier unavailable-profile staging instructions are historical.

## Handoff rule

A future request such as `Proceed with AB-01` selects only that bounded phase. Start with current-source review and evidence, preserve existing work, implement/verify the selected scope, report results and stop. If asked only for preview or audit, do not change runtime. This draft does not mark reports reproduced, assets ready, schema migrated or the new roster implemented.
