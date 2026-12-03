# Alpha bugfix/boss planning intake — 2026-12-02

Planning only. Local HEAD and GitHub main both identify `f7b42a0` / release 2.1.0 at intake; working tree was clean. GitHub has no open issues and no newer main commits. The new backlog comes from the user's current message, not previously landed code. No runtime, art payload, tests, version, git staging/commit or publication changes authorized here.

[Draft design](../../plans/2026-12-02-alpha-bugs-bosses-design.md) · [bounded task plan](../../plans/2026-12-02-alpha-bugs-bosses-plan.md). Main line-up, follower interpretation and Medusa freeze were clarified with the user. Other technical/tuning choices are draft proposals, not an authorization to implement.

## User reports and requested changes

- Missing town return portal; needs bug reproduction and visible/reliable return to the dungeon.
- Dungeon walls still look oddly shaped; needs visual diagnosis and a topology-consistent revised preview.
- Following companions should be approximately half the hero's visible height. User clarified that this does not mean boss-summoned enemies.
- User selected five main bosses at depths 20/40/60/80/100, retaining other bosses as optional minibosses. User selected 20 Mimic / 40 Medusa / 60 Dark Wizard / 80 Golem / 100 Dragon, keeping Skeleton King optional at 50.
- Medusa: magic-only vulnerability; contact causes a two-active-second freeze that blocks movement/sword/arrows but keeps spells usable, with brief protection against repeated freezes. User selected this freeze behavior.
- Dark Wizard: player offensive magic ineffective; sword/arrows do damage.
- Golem: a new large boss, visually comparable to the dragon.

## Source audit

| Area | Observed 2.1.0 code / planning implication |
| --- | --- |
| Town return | `js/game.js`: `useTownScroll`, `teleportTown`, `enterDungeonFromTown`, `returnThroughTownPortal`, `clearTownReturn`. Return metadata/state already exists. Do not invent a second portal flow before reproducing the report. |
| Portal rendering | `drawFloorDetails` draws `townPortal` at `state.townGate` only when `townPortalOpen`; `drawTownSpeech` and `objectiveText` also report it. Gate is (55,29); fixed spawn is (38,26), so initial arrival view may exclude the gate. This is a hypothesis, not a confirmed root cause. Retreat intentionally keeps gate-return metadata without an open scroll portal. |
| Walls | Prepared path is `paintArtWallTile` → `artWallPlan` / `artWallMaskAt`; legacy `paintConnectedWall` is a fallback. Prior 47-normalized-pattern/biome parity validates implementation against the old preview, not acceptance of its visual design. Do not fix only fallback art or treat that parity as proof the new report is wrong. |
| Companions | Registry scales vary (Marmalade 1.5, Pip 0.7, defeated bosses 0.55), hero draws at scale 2, source visible bounds differ. Raw scale 0.5 would not establish half visible hero height. `spriteDimensions`, source alpha/union bounds and foot anchors constrain the size work. |
| Boss roster | Eleven BOSSES depth entries plus Cook/Bartender themed floors; repeated Hydra/Boar/Medusa/Wizard. Medusa and Dark Wizard already have identities/art/cinematics, but not the requested immunity/contact rules. Golem has no existing identity. |
| Combat | Melee, bow, Fireball, Frostbolt, Barrier impact and companions converge on `damageMonster(m,dmg)` without a damage-source type. Projectile art (e.g. companion bolt) cannot safely define a damage category. No gameplay petrification status currently exists. |
| Save compatibility | Strict v1 validators bind boss identity, arenas, biome and guard/throne roles to depth. Skeleton King throne/guard/art checks include hard-coded depth 50. Changing BOSSES alone would reject or reinterpret existing saves. Must audit compatibility before schedule implementation. |
| Visual scale / arenas | `monsterVisual` centralizes shared foot-anchored bounds; collision/targeting is single-tile. Generation currently reserves 18×14 ordinary boss rooms, 24×18 throne room, 22×18 dragon room. Large Golem art needs suitable free arena space and culling/bar/speech/cinematic bounds. |

## Provided art

[Unmodified copied reference](../../previews/2026-12-02-bosses/user-boss-reference.jpeg) / [identity and scope](../../previews/2026-12-02-bosses/reference.json). Original filename: `Gemini_Generated_Image_ei79yjei79yjei79.jpeg`. 1376×768 opaque JPEG with grid, labels, several actors and effects; no isolated transparent directional frame sequence supplied.

Use as a reference, not a runtime dependency or automatically approved sprite atlas. Image labels do not independently authorize Golem damage immunity, playable wizard/archer classes or a new hazard system. No image editing/generation/export or runtime bake occurred in this intake.

## Baseline verification

Fresh checks: exact five runtime hashes match the released 2.1.0 manifest; all three scripts pass syntax; non-writing deterministic art bake passes; 27/27 prepared-source tests pass. Full 307/307 behavior result is the recorded release evidence, not rerun here because the runtime/tests are unchanged. No browser scenario, portal/wall reproduction, subjective visual acceptance or native GR-09 observation is claimed in this planning pass.

**Native GR-09 remains UNVERIFIED**, deferred to alpha testing as previously agreed. Existing dated plans/reviews are retained; completed companion/travel/gold/save/market queues are not reopened as unfinished implementations.
