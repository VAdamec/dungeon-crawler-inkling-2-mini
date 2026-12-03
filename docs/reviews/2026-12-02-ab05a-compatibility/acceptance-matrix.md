# Compatibility acceptance matrix

**Current execution (2026-12-02):** [AB-08 matrix](../2026-12-02-ab08-acceptance/acceptance-matrix.md) records implemented and freshly checked cases. This AB-05A matrix remains the original audit, so its PENDING labels below are historical. Public milestone admission/default activation remains unavailable by user instruction; native GR-09 remains unverified.


`PASS` here means an audit observation on unchanged runtime, not a v2/new-campaign implementation pass. Every `PENDING` row is a future implementation regression requirement. See the [contract](compatibility-contract.md) and [fixture manifest](fixture-manifest.json).

| ID | Case | Audit evidence/status | Required implementation assertion |
| --- | --- | --- | --- |
| L01 | Released boss/themed depths3/5/7/10/20/30/40/50/60/70/80/90/100 | PASS: alive, damaged, defeated-negative corpse, defeated-revisit fixtures at each depth (52 files) | Import v1→legacy runtime→v2→load; exact durable values, no restored/duplicated boss/reward. |
| L02 | Scroll/retreat/cheat town return | PASS: three released fixtures with ring, HP/MP, stored potion/scrolls, collected key/loot, rescue and depleted stock | Preserve return tile/reason, portal one-use state, cooldowns, inventory and ring HP without re-equipping. |
| L03 | High XP levels83/99/100 | PASS: three fixtures, threshold recurrence and finite unsafe-integer XP round trip | No blanket safe-integer XP restriction; max-level0/1 unchanged. |
| L04 | Every active companion/all unlocks | PASS: 11 released fixtures | Exact ID/x/y/selection/unlocks/readiness; restore aliases/metadata without activating/moving; legacy cannot acquire Golem by schema loophole. |
| L05 | Skeleton guard history/deadlines | PASS: 200 staged guard rows, negative corpses and current living rows; no guard templates | Preserve complete encounter order/IDs/HP/deadlines; don't prune history. Save/load is distinct from later revisit respawn. |
| L06 | Mixed cached/active world and unseen floors | PASS: one15-floor town fixture, mixed defeats including dragon, loot/keys/rescue/stock/portal and ordinary negative corpse | Data-profile validation for every inactive floor; future generation remains legacy. |
| L07 | Unchanged released definitions/generation | PASS: full catalogue and100-depth rules equal;100 controlled fresh-generation floor/encounter/next-RNG comparisons | Freeze legacy semantic/RNG branch for identical supplied stream. No RNG-state persistence across file reload is promised. |
| N01 | BOSSES-only edit removes depth5 or replaces depth20 | PASS: isolated VM repro rejects old arena / Wild Boar definition | Correct rules context admits genuine legacy fixtures; profile mismatch never relaxed into arbitrary identities. |
| N02 | Version/metadata/unknown fields | PASS: released reader refuses2; v1 rejects campaign/status extras/Golem; semver999 metadata remains v1 | New reader exact dispatch1/2, bad versions/IDs rejected, no profile inference from version text/current run. |
| V201 | v1 import normalization and v2 legacy re-export | PENDING | Full legacy DTO delta only version + required fields + normal exporter metadata; every game value exact, source unmutated; zero status and retained profile on second load. |
| V202 | Strict v2 profiles/status | PENDING | Require both new keys/exact fields; reject unknown profile, partial/reversed/too-far-future/nonfinite status, legacy/town nonzero status, arbitrary Golem/aliases/stats. |
| V203 | Candidate profile differs from currently displayed run | PENDING | Legacy→milestone and milestone→legacy loading work detached; preview/Cancel/error never changes current rules, UI, data, audio/art or eligibility. |
| V204 | Byte/node/depth/row/record limits | PENDING | <=32MiB input; exact boundary + one over; <=4M nodes/depth16/arrays65536/record128; source v1 at cap loads without v2-overhead rejection, oversized v2 export refuses without truncating run. |
| V205 | Cooperative load/cancel/rollback/stale work | PENDING | Small/large v1/v2 same semantic result; failed parse/hydration/presentation and repeated Confirm/cancel/restart/travel/hidden work cannot partially commit/reward or change receiver. |
| V206 | Aliases/current floor overlays | PENDING | Sets, store/board/inn/gate, active floor and boss pointer exact; stale cached active fields overlaid; no map generation/equip/recruit/reveal/log/RNG on load. |
| M01 | Exactly five main depths20/40/60/80/100 | PENDING; specified, not generated | Correct species/unique main roles; final depth100 no descent, no princess elsewhere. |
| M02 | Optional3/7/10/30/50 | PENDING | Key + living optional boss permits descent; missing key always blocks. Main living + key blocks. Legacy corresponding gates remain released behavior. |
| M03 | Depth5,70,90 and even-floor NPCs | PENDING | New5 ordinary/no arena; new70/90 ordinary/even merchant+prisoner; optional50 still no merchant/prisoner and keeps throne/guards. |
| M04 | Moved stats/arenas/biomes | PENDING | Exact versioned bases/formulas/new minDepth, retained biome cycle; Golem numerical definition explicit and arena clear/reachable. Legacy generations unchanged. |
| M05 | Kill/revisit/load/no double reward | PENDING | Optional/main bosses all retain defeat/reward/adoption; revisits respawn ordinary templates, skip defeated bosses; saved damaged encounters load unchanged, no reliving cinematic. |
| M06 | Golem identity/companion/art | PENDING | New-profile exact Golem definition at80, registry12th companion; legacy registry11; approved asset/pose adapter baked only under requested integration. |
| P01 | Status save just after contact / mid-freeze / protected / expired | PENDING AB-06 | Exact activeTime/deadlines preserved; load doesn't thaw/reset/reapply; only active time advances. |
| P02 | True travel/death/finale/restart versus UI | PENDING AB-06 | True transitions clear status; Help/low-health pause/cinematics/Cancel freeze rather than clear; own save/load eligibility preserved. |
| P03 | New policy versus legacy combat | PENDING AB-06 | Legacy Medusa/Wizard retain released vulnerabilities/no contact status; new source matrix, Barrier no-control, physical companions, explicit debug policy. |
| F01 | Depth100 dragon then princess ending | Existing legacy fixtures/old tests only; new profile PENDING | Both profiles require permanent dragon defeat and once-only explicit rescue; no101; keep story timings/rewards/callback guards. |
| R01 | Native visibility/platform/manual play | UNVERIFIED | Native GR-09 remains unverified; VM/fake visibility and preview browser checks are not native observation. |

Before milestone activation: choose/version Golem numeric stats and ship its exact semantic/save/art identity; complete applicable AB-06/07 behavior/art gates. Until then keep transitional new runs on legacy and reject public milestones imports as unavailable, without fallback/mutation. The finished feature's newGame default is milestones; valid old imports remain legacy forever.
