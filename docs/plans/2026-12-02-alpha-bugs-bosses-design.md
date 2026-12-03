# Alpha bugfixes and boss campaign — design

**Schedule correction authorized 2026-12-03:** new adventures now use a separate `milestones-20-v2` profile with no bosses before Hydra10, Cook15 and Bartender25. Main20/40/60/80/100, optional Boar30/King50 and all other mechanics remain. Original milestone/legacy saves keep their own generated and future encounters, including Cook3/Bartender7; never edit those frozen definitions or relabel files. [Implementation and compatibility](../reviews/2026-12-03-boss-schedule/README.md). The earlier schedule below is the original-profile design record, superseded only for new games. GR-09 remains unverified.

2026-12-02. **Planning only; no runtime implementation or release authorized.** User-confirmed requirements and the selected line-up are recorded below. Proposed technical details remain implementation-review inputs; this document does not claim that reported bugs have been reproduced or fixed.

[Code audit](../reviews/2026-12-02-alpha-planning/README.md) · [phased tasks](2026-12-02-alpha-bugs-bosses-plan.md) · [boss reference](../previews/2026-12-02-bosses/user-boss-reference.jpeg).

## Scope and decisions

- Fix the reported missing town return portal and oddly shaped dungeon walls, with reproduction evidence and visual comparison.
- Size **following companions**, not summoned enemies, to approximately half the hero's visible height. Preserve gameplay stats and existing animation/foot anchors.
- User selected five mandatory main bosses at 20/40/60/80/100, retaining other bosses as optional minibosses. Selected main line-up: **Mimic / Medusa / Dark Wizard / Golem / Dragon**. Skeleton King's optional throne encounter stays at 50.
- Medusa takes magic damage only. Direct contact causes a **two-active-second** petrification that blocks movement, melee and arrows while spells remain usable, with brief protection against repeated freezes. This behavior was explicitly selected by the user.
- Dark Wizard takes sword/arrow damage and rejects player offensive magic. Self-healing is not an attack against the wizard and remains usable.
- Golem is visually large, comparable to the dragon. Its extra immunity/attack mechanics are unspecified; use ordinary boss combat initially rather than infer them from image captions.
- Preserve the depth-100 dragon/princess ending, 100-floor cap, keys, collected content, once-only rewards, town/market/companion flows and portable progress.

## Approach comparison and rationale

The selected main line-up leaves the unique Skeleton King arena at 50 and retains Mimic as the first main encounter, while adding a unique large Golem at 80. The alternative considered was Medusa/Wizard/Skeleton King/Golem/Dragon at the same milestones, moving the throne room to 60; the user selected the first line-up. Earlier themed/other bosses become optional rather than additional mandatory gates.

For save compatibility, use a small explicit campaign-rule identity plus a strict versioned save adapter. Directly replacing BOSSES for every run is simpler but would invalidate or reinterpret existing v1 encounters/arenas. Rewriting old floors on load risks collected loot, rewards, exploration and encounter HP. Preserve old campaigns with their original rules instead.

For companion size, derive rendering scale from visible/union source bounds relative to the knight. Assigning every sprite a raw scale of 0.5 or 1.0 is simpler but produces inconsistent visible sizes across differently sized source artwork.

## New-run encounter schedule

| Depth | Identity | Role | Descent condition |
| ---: | --- | --- | --- |
| 3 | Cook | Optional kitchen miniboss | Ordinary collected floor key; boss may remain alive |
| 7 | Bartender | Optional pub miniboss | Ordinary collected floor key; boss may remain alive |
| 10 | Hydra | Optional miniboss | Ordinary collected floor key; boss may remain alive |
| 20 | Mimic | Main boss | Key plus boss defeat |
| 30 | Wild Boar | Optional miniboss | Ordinary collected floor key; boss may remain alive |
| 40 | Medusa | Main boss | Key plus boss defeat |
| 50 | Skeleton King | Optional throne miniboss | Ordinary collected floor key; boss may remain alive |
| 60 | Dark Wizard | Main boss | Key plus boss defeat |
| 80 | Golem | Main boss | Key plus boss defeat |
| 100 | Dragon | Final main boss | Defeat then princess interaction; no depth 101 |

Optional depths above are the draft assignment for existing unused identities; preserve Cook 3/Bartender 7 and the explicitly selected King 50. Main depths/identities and King 50 are user-confirmed. New runs have no duplicate Hydra/Boar/Medusa/Wizard gates or leftover mandatory depth-5 clause. Existing legacy runs retain the released schedule, including bosses at 5/10/20/30/40/50/60/70/80/90/100 and themed 3/7. Do not reinterpret already generated or not-yet-visited legacy depths using the new schedule.

Optional means bypassable with the key, not cosmetic: retain their arenas, attacks, intro/defeat, once-only rewards and existing companion-unlock/adoption behavior when defeated. Keep one boss record per floor; do not introduce multiple simultaneous bosses as an incidental refactor.

## Bugfix and presentation boundaries

### Town return

Audit `useTownScroll`, `teleportTown`, retreat, `enterTown`, save/hydrate, `clearTownReturn`, gate interaction, portal painter, camera/culling, layering and HUD/log together. Code already has a return portal at gate (55,29); fixed spawn (38,26) may leave it outside the arrival viewport. This is a hypothesis, not a proven cause.

Reproduce scroll, debug and retreat journeys separately. An open scroll/debug portal needs visible, recognizable portal art when its gate is in view, plus useful return availability/destination feedback from town arrival even when the gate is offscreen. Retreat has a gate return point without an open scroll portal; describe that state accurately rather than creating a free portal or consuming a scroll. Fresh town with no return point must not promise a saved encounter. Keep Space at the gate and existing J semantics consistent; normal return preserves HP/MP, progression, exact safe arrival and one-use clearing. Do not relocate the gate/spawn or add a second return object unless the reproduced defect justifies a reviewed design amendment.

### Walls

Revise the prepared `paintArtWallTile` path, not only legacy `paintConnectedWall`. Diagnose top/face/coping/corner connections on representative real rooms, one-tile corridors, L/T/cross junctions, concave/convex corners, isolated pillars and viewport edges. Keep walls opaque and wholly within blocked tile bounds; never paint a face over adjacent walkable floor or modify map collision to hide a visual defect.

Prepare a fair before/after preview from identical map, biome, camera, scale, lighting/fog and actor coordinates, plus a diagnostic topology sheet. Existing 47-pattern parity against the previous preview is useful regression evidence, not visual acceptance of the old design. Keep all five material sets and throne-room treatment. Revised preview needs review before runtime artwork/render integration.

### Companions

Target visible body height = 50% of the hero's visible body height, with a proposed 45–55% acceptance band and proportional width. Compute at the same map zoom; transparent padding, speech bubbles, shadows and temporary effects do not count as body height. Use stable authored union bounds across directions/frames so scale never pulses during walking. Preserve foot position, pixel sampling, light radius, target tile/range, damage/cooldowns and collision.

Audit every registry identity, starters included; do not enlarge an already-correct actor unnecessarily. World followers, grounded shadows, speech/culling and movement must share the resolved scale. Town presentation should not visibly jump when the same starter becomes the follower. Picker portraits are screen-space UI and need not equal world scale. Boss-summoned guards remain normal enemies.

## Combat and status architecture

### Source-aware boss policy

Keep policy separate from the low-level HP/death/reward commit. Audit **every** damage route: bump/melee, bow, Fireball area hits, Frostbolt, Barrier impact, companion attacks and scripted/debug/test damage. Pass explicit source meaning rather than infer it from projectile color/art or actor name. Preserve ordinary-monster behavior and deterministic targeting/RNG.

| Target | Sword/melee | Arrow | Offensive spell damage/control | Ordinary companion attack |
| --- | --- | --- | --- | --- |
| Medusa | No damage | No damage | Allowed | No damage unless an actual magic ability is separately specified |
| Dark Wizard | Allowed | Allowed | No damage or magical push/control | Existing ordinary physical companion hit allowed |
| Golem | Existing boss rules | Existing boss rules | Existing boss rules | Existing boss rules |

The companion's bolt picture is cosmetic and does not turn its existing 1-damage attack into a magic ability. No new companion powers. Treat scripted developer kills explicitly so god-mode/debug testing still works without creating a normal player bypass. Keep existing target selection and MP/cooldown/turn behavior unless a later approved rule changes it; immunities do not silently select a farther monster. Mixed Fireball groups must still affect eligible targets. Provide restrained attributed resistance feedback/effect, not one repeated render log per frame. Wizard visuals may dissipate magic; do not add reflected damage without a request.

### Medusa petrification

A contact attempt is a logical adjacent melee collision/attack, from hero bump or Medusa's melee contact, not sprite overhang, a ranged spell, a through-wall diagonal or ordinary proximity. Specify/test the exact contact predicate during AB-06 review; proposed baseline is orthogonal adjacent contact on an unobstructed melee step. Prevent false contact from large artwork.

Use active-time deadlines on player/run status, not `state.pause`: enemies/hazards continue while the hero is petrified. Block movement, sword and bow through both input and direct helpers; allow spells, potion/recovery decisions, Help/audio, save/load, retreat/scroll and developer controls according to their existing eligibility rules. Keep all existing health/death/cinematic early exits. Do not make a UI freeze, permanent stone death, automatic HP refill or endless contact stun.

Initial draft timing: two seconds frozen, then two active seconds of reapplication protection; repeated contact cannot extend the current freeze or refresh immunity into a permanent lock. Both deadlines freeze under ordinary game pauses/hidden state/town/cinematics and reset safely on restart/death/ending/travel/town. Do not zero an encounter's deadlines merely because a file was loaded: saving during an eligible petrified encounter must preserve the remaining effect/protection through detached validation/hydration.

Feedback: visible stone/freeze state and a short countdown/attributed event. No new mandatory item/class. Demonstrate that Medusa can be defeated using accessible existing magic and that low MP allows a legitimate escape/recovery route; never introduce a silent mana refill or alter global regeneration to disguise a soft lock.

## Save compatibility and persistence boundary

AB-05A must audit/lock this contract before AB-05/06 runtime work:

- Keep strict legacy schema-v1 reading against the frozen released 2.1.0 campaign definitions, including depth-specific monsters, arenas, throne/guards and scale-derived values. Do not validate legacy rows against the new BOSSES table.
- Proposed next save envelope is **schema v2**, with a bounded campaign-rule ID (`legacy-2.1` versus `milestones-20-v1`) and bounded petrification deadlines. New runs choose milestones; imported v1 runs normalize to legacy without rewriting progress or using new rules on future visits.
- Export explicitly versioned data; an older 2.1.0 client may correctly refuse v2. Explain that direction of compatibility when implementing. Do not accept new fields silently under format v1 or weaken unknown-field/monster validation.
- Preserve all maps, exploration, collected loot/keys/rescues, merchant stock, damaged/dead encounter rows, boss defeats/rewards, companions, town/portal metadata, HP/MP/XP, god-mode behavior and deadline offsets. No blanket regeneration or derivation that stacks ring HP.
- New Golem IDs/art aliases and any companion unlock need exact registries plus matching DTO validation, not permissive arbitrary monster names.
- Preserve existing limits, including 32 MiB/65,536-row refusal semantics; failure/cancellation/late work remains detached and atomic. No truncation or saving DOM/art/motion/cache objects.

Exact schema names/adapter API should be finalized in the bounded audit, with golden v1 fixtures and testable normalized v2 round trips. This is a proposed technical plan, not an already implemented migration or a version-bump request.

## Artwork and cinematic boundary

[Copied user reference](../previews/2026-12-02-bosses/user-boss-reference.jpeg) is an opaque labelled JPEG. Prepare isolated transparent assets with consistent feet, source density, authored bounds and needed idle/walk/cast frames, plus petrified-hero/freeze aura and magic-dissipation effects. Existing Medusa/Wizard art needs a coherent replacement/extension, not duplicate monster identities.

Golem should occupy approximately the dragon's visual envelope and receive an appropriately open arena, clear access/arrival/loot buffers, shared sprite/bar/speech/culling bounds, intro and defeat coverage. Keep the existing single logical collision/target tile unless separately approved otherwise. The reference's Golem pile can guide defeat art; new environmental hazards, playable Wizard/Archer, immunity captions or full multiframe readiness are not inferred from the sheet.

New boss art/cast/defeat/companion must use the existing prepared offline payload and drawing system. No runtime fetches, imports, dependencies, PNG-loader rewrite, procedural gait duplication or hand-edited generated payload. Retain the dragon/princess ending exactly; changing Golem or the roster must not alter final trigger/rewards or cinematic clocks.

## Acceptance strategy

- Reproduce reported portal/wall symptoms with source-state and visual evidence; a passing old regression does not close a new visual report.
- Compare before/after layout, collision, RNG, progression and render-only behavior where changes are visual; 47 normalized wall patterns per biome plus real fixtures.
- Measure follower/hero visible-height ratio across all identities/directions/frames, including loaded companions, shadows/bubbles and moving camera.
- Exercise five main gates + optional bypass, keys/rewards/revisits, large arena safety, all bosses/cinematics and exact final rescue/ending; cover new and legacy campaign profiles independently.
- Test damage-policy matrix, direct helper/input/status timing, MP shortage, anti-chain contact, health Help/retreat, god mode, save/load/Cancel/stale callbacks and all ordinary monsters.
- Full behavior/preview suites, syntax, non-writing bake, external smoke; actual offline desktop/touch browser flows where tooling permits. Distinguish emulation from physical devices and timed fixtures from native visibility.
- Keep native GR-09 **UNVERIFIED** until directly observed. Do not close physical-device/listening/final-art alpha checks through this planning document.

No runtime work, graphics generation/integration, commit, version bump or publication is authorized by preparing this draft.
