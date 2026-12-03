# AB-05A campaign/save contract — implementation handoff

2026-12-02. Audit output, **not implemented APIs or a migrated format**. User approved AB-04 artwork in the request that selected this audit. No runtime work is authorized by this document. The rules below settle the compatibility boundary; numeric Golem balance and activation prerequisites remain explicit implementation inputs.

## Profiles and ownership

Use exactly two immutable, versioned rule identities in the finished feature:

| `campaignId` | Origin | Encounters and gates | Combat |
| --- | --- | --- | --- |
| `legacy-2.1` | Every valid wire-v1 import; transitional new runs before activation | Released 2.1 definitions, formulas, arenas and gates; existing **and not-yet-generated** floors | Released damage/status behavior. No newly introduced Medusa physical immunity/freeze or Wizard magic immunity. |
| `milestones-20-v1` | New runs after the complete feature is ready; valid wire-v2 imports of that profile | Five main gates plus optional encounters, below | AB-06 source policy/contact freeze once implemented. |

`gameVersion`, filename, active depth, unlocked companions and the receiver's current run do **not** choose rules. `gameVersion` stays metadata. Do not silently upgrade an imported legacy run when it travels, generates an unseen floor, returns from town, uses `loadLevel`, saves again or reloads. No profile-switch console command is part of this work. R/newGame after final activation creates a new milestones run; it does not convert the old run in place.

Own `campaignId` on `state`, not `FLOOR_FIELDS` or player/monster objects. Helpers receive an explicit immutable rules context. Generation may resolve the active state's profile at its boundary; validation/hydration must resolve the **candidate data's** profile independently of the currently displayed run. Mixed-profile floor exceptions are not allowed.

Freeze the complete released catalogue and formulas, not only BOSSES: ordinary monster definitions/minimum depths/weights, themed definitions, item/loot identities and weights, biome cycle, stat/reward scaling and encounter/generation decisions. [Released catalogue](legacy-catalogue.json), [100-depth rule vectors](legacy-rules.json), release commit `f7b42a060572275aa37d5e0dc702dc5a43cc54bb`. Current source matches those values, and [100 seeded generations](generation-comparison.json) match released floor/encounter/RNG results. Once a profile ID ships, changing its numeric/semantic rules requires a new profile ID/explicit migration design, not an in-place table edit.

## Final milestone schedule

| Depth | Kind | Gate? | Identity / notes |
| --- | --- | --- | --- |
| 3 | optional | no | Cook; preserve kitchen role/formula |
| 7 | optional | no | Bartender; preserve pub role/formula |
| 10 | optional | no | Hydra |
| 20 | main | yes | Mimic |
| 30 | optional | no | Wild Boar |
| 40 | main | yes | Medusa |
| 50 | optional | no | Skeleton King; keep throne/guards/rewards |
| 60 | main | yes | Dark Wizard, kind/companion ID `wizard`, sprite `darkWizard` |
| 80 | main | yes | Golem, explicit new kind/sprite/companion ID `golem` |
| 100 | final main | no further descent | Dragon, then once-only princess interaction |

Only main encounters gate descent; optional bosses still receive `isBoss`, one arena, intros/defeats, once-only rewards, adoption/unlock and persistent `bossDefeated`. Keep **all** floors 1–99's ordinary hidden-carrier key requirement, even on optional floors. Depth 100 has no key or next floor. `bossGateAt` must not infer gate from `isBoss`, “encounter exists”, `depth===5`, `%20` alone or sprite name. Use explicit `hasEncounter`, `mainGate`, `throne/guards`, `final` roles in immutable rule metadata, derived rather than adding untrusted floor flags to the save.

New profile depth 5 is ordinary: no arena, boss template or boss-gate condition. Removed duplicate boss floors 70/90 become ordinary even floors with merchant/prisoner; optional depth 50 stays an encounter floor **without** a merchant/prisoner despite no main gate. `saveFloorData` and generation must make the same encounter-versus-gate distinction.

Keep the released biome rotation and explicit themed/final overrides; approved preview backgrounds are staged compositions, not new campaign biome assignments. Preserve the depth-50 room's throne art overlay without changing its stored base biome. Normal boss arenas remain 18×14, throne 24×18, final dragon 22×18; propose Golem 22×18 with three-tile halls and existing protected-object/arrival/clearance buffers. Pin that metadata before enabling Golem generation. Do not change legacy arena dimensions or RNG decisions.

For moved species, pin base definitions from the first released occurrence (Mimic 5 / Hydra 10 / Boar 20 / Medusa 30 / Wizard 40 / King 50 / Dragon 100) and explicitly scale at their **new depth**, including `minDepth` and reward multipliers. This is the minimal proposed balance baseline, not a balance playtest. **Golem numeric HP/ATK/DEF/XP/gold base is not supplied by the artwork or settled by this audit**: AB-05B must choose/version an exact record before `milestones-20-v1` can be generated, validated or enabled. Do not borrow the dragon/Mimic name or accept arbitrary stats as a placeholder.

## Wire schema v2

Retain the five envelope keys, exact names and existing semantics: `format`, `formatVersion`, `gameVersion`, `createdAt`, `run`. Finished new writer uses `format: 'dungeon-crawler-save'`, `formatVersion: 2`; release branding is a separate authorized action.

Extend the existing exact `SAVE_RUN_FIELDS` by only:

```json
{
  "campaignId": "legacy-2.1",
  "petrification": { "frozenUntil": 0, "protectedUntil": 0 }
}
```

Both keys are required in v2. Status has exactly those two finite nonnegative active-time deadlines, bounded by `Number.MAX_SAFE_INTEGER`. `run.activeTime` is preserved, so loading the exact deadlines preserves remaining duration without rebasing against Date.now. Legacy profile and town require both zero. New-profile dungeon may contain zero/reset, active or expired deadlines; loading never clears/retriggers/rewards an encounter to “repair” them. Reject partial status records, reversed nonzero deadlines, and future frozen/protected durations beyond 2/4 active seconds. A nonzero pair must have both entries positive and `protectedUntil >= frozenUntil`. After thaw, retain the past `frozenUntil` while protection remains; do not zero just one member. Expired values may be retained, matching existing cooldown/deadline persistence; do not require a currently living Medusa after a valid spell kill. Deadlines are not safe-integer counters: fractional active seconds are valid.

Application behavior in AB-06: set a two-second freeze and protection ending two active seconds after thaw; repeat contact cannot extend either window. Bound/check deadline arithmetic before application; reject unsupported near-limit active-clock states rather than clamp/overflow an active status. Ordinary pauses/Help/hidden/cinematics stop active time. Status is **not** `state.pause`, a floor field, an animation object or a new spell. Clear only on actual travel/town/death/ending/restart, not hydration, render, Cancel or opening Help. Existing action eligibility still controls saving/retreat/spells/potions.

Do not change existing floor/encounter wire shapes simply to move bosses: profile + depth determine expected definition/biome/arena/guard/NPC/princess rules. Keep `SAVE_MONSTER_FIELDS`, ID 999 boss, ordinary IDs 0–39, guard IDs≥1000, exact template/current-row distinction, negative corpses, order and deadlines. Golem is permitted only through its exact new-profile definition at 80. Legacy companion whitelist stays 11; finished milestones whitelist adds exactly `golem` (maximum 12). Export companions as ID/x/y only; keep `wizard` distinct from `darkWizard`, `dragon` distinct from `dragonBoss`, and legacy saved Marmalade scale metadata unchanged. Do not add a permissive alias fallback.

## Decoder and detached normalization

Preserve the public pure API separation and cooperative S4 step behavior. Planned responsibilities, not functions implemented here:

1. `parseSaveDataSteps` bounds raw text **before** JSON.parse. `validateSaveDataSteps` validates exact wire v1 or v2 and returns a detached **wire-version-preserving DTO**. Unknown versions/keys/identities/dangerous values reject. No fallback from a failed v2 validation to v1.
2. v1 validation runs wholly against frozen legacy rules, including saved **inactive** floors and monster definitions. It does not tolerate new profile/status keys. Validated v1 implies legacy, regardless of metadata.
3. Inside `hydrateSaveDataSteps`, normalize the validated detached **run** by adding `campaignId:'legacy-2.1'` and zero status for v1. This is an in-memory runtime normalization, not a rewrite/reparse of the input as a wire-v2 file. v2 uses its already validated explicit profile/status. No live-state lookup/merge or generation/travel/equip/recruit/reveal/log/RNG.
4. Rebuild existing Sets, town store/landmark/board aliases, active floor aliases and boss pointer; reconstruct companion metadata purely from the candidate's permitted registry. Preserve all durable data exactly. Do not call `newGame()` then patch it, or `enterFloor()`/`recreateMonsters()` to load.
5. Keep the existing identity-bound load session, cancellation checks, allocation-before-swap, receiver audio/art attachment, presentation-only `render(true)`, rollback and stale callback rejection. Sync and cooperative paths must use the same schema/profile validation. Preview/Cancel never commits.
6. New captures/writer emit v2 for **both** profiles; no v1 “compatibility export” that would erase profile/status. Public hydration validates its wire input again; it must not trust a caller-supplied “already validated” flag. UI may show “Legacy campaign” / “100-depth milestones” as text, never infer from filename/version text.

### Important size-boundary result

Keep raw input and actual v2 output ≤ **32 MiB UTF-8**, ≤4,000,000 structure nodes, depth≤16, arrays≤65,536, records≤128 keys and all existing tighter per-field limits. Preserve high-level XP's finite rounded-number exception; do not apply safe-integer checks to XP/threshold or truncate guard history.

A valid v1 file at a tight byte/node limit can exceed the wire-v2 limit merely by adding the two required fields (four extra value nodes). Therefore **do not normalize into v2 and re-run wire-v2 byte/node preflight before loading v1**. Validate the original v1 under its original limits, then add only bounded internal fields during detached hydration, just as hydration already adds transient runtime fields. This is not a larger input allowance. A later attempted v2 export that exceeds the unchanged format cap must fail honestly without changing the run or dropping data; the old file remains usable. Add explicit byte/node edge fixtures for this case; they are not executed migration tests in this audit.

## Integration sequencing and activation

AB-05B should be bounded into:

- **B1 compatibility foundation:** immutable legacy rules/context plumbing through generation/readers/helpers; v1 reader, exact v2 schema, detached normalization and atomic loading for legacy; status zero for legacy; wire-aware UI and positive/negative/boundary tests. Keep intermediate newGame on legacy while milestone definitions/behavior/art are incomplete. This is temporary staging, not the finished default.
- **B2 milestone definitions and gates:** exact versioned complete roster (including Golem stats), optional/main separation, profile-specific arenas/NPCs/registries; tests using explicit new-profile contexts. Do not expose a “new” playable run that reaches an undefined/unloadable Golem floor. Gate public **load admission as well as newGame**: until prerequisites are ready, an incoming milestones-v2 file must refuse as an unavailable campaign without mutating the old run, even if its candidate definitions are already model-tested. No fallback to legacy, user-selectable bypass or silent partial import.
- **AB-06 / AB-07 readiness and final activation:** new-profile damage/contact/status semantics, approved art roles/pose adapter/bake, Golem semantics/cinematics/unlock and full matrix. Only when prerequisites are complete admit milestones wire saves and switch the default new run to `milestones-20-v1`. Legacy always remains selectable by valid import, not an in-game profile conversion.

This resolves the original sequencing risk: AB-05B precedes AB-07 in the plan, while new-profile depth 80 needs a fully specified Golem. No temporary monster alias, disabled validation, silent floor regeneration or broken milestone save is acceptable to bridge the phases. Activating new behavior on all legacy Medusas/Wizards would also violate compatibility, even if the files parse.

Old 2.1 clients correctly refuse v2; forward reading of v1 by the finished new client is the supported direction. Do not claim a migrated v2 can be loaded in released 2.1. No commit/release/version change is implied by implementing a schema later.
