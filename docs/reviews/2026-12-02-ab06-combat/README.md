# AB-06 — candidate boss combat and petrification (2026-12-02)

Implemented the requested candidate-only combat/status foundation. **Milestones remain unavailable** for normal new games, public parse/validate/hydrate/capture and console travel. Default and imported runs remain `legacy-2.1`, preserving released combat. No commits, staging, publishing, version change or artwork bake. **Native GR-09 remains unverified.** AB-07 prepared boss/status art and cinematic integration remain pending before later readiness/activation.

## Damage semantics

`damageMonster(monster,damage,source='physical')` centrally checks `bossDamageAllowed`; all gameplay damage callsites now identify their source. The policy does not replace HP/death/reward/key/companion commits. It does not change RNG, target eligibility/order/ties, ordinary damage formulas, spell costs/cooldowns/turns or surviving-target retaliation.

| Source | Candidate Medusa | Candidate Dark Wizard | Other candidate enemies / all legacy enemies |
| --- | --- | --- | --- |
| Sword (`melee`), arrow, ordinary companion, unmarked `physical` | resisted | normal damage | normal damage |
| Fireball, Frostbolt | normal damage | resisted | normal damage |
| Barrier | normal push/impact | no push or impact damage | normal push/impact |
| Self-healing | available | available | available |

Unknown candidate damage sources fail closed. Explicit `scripted` is a developer/test intervention bypass; no player input or gameplay caller supplies it. God mode retains explicit hero sword/arrow/spell immunity bypass and existing one-shot HP calculation; it does not grant companions that bypass or change their damage. God mode ignores contact/status restrictions while enabled without extending deadlines. Unmarked raw damage remains physical, including in god mode; this avoids an implicit bypass. Legacy low-level calls retain damage behavior regardless of source. `damageMonster` now returns whether damage applied.

Companion bolt artwork remains physical damage, including Marmalade's existing bat bonus. Mixed Fireball groups apply each target's policy independently. Nearest Frostbolt/Barrier still target an immune Wizard rather than switching targets; the cast still costs mana/turn/cooldown and retains retaliation. Barrier checks policy before moving or calculating collision impact. Resistance logs are throttled to one per active second through disposable `state.motion.resistanceReadyAt`; rendering never logs resistance or consumes RNG. No reflected damage or new companion power.

## Contact/status contract

- Contact means a living Medusa boss in the active monster array, **Manhattan distance1**, integer logical coordinates, with both occupied cells walkable. Hero bump/melee attempt applies contact even though physical damage is resisted. An eligible undodged enemy contact strike applies it after the shared attack cooldown check. Adjacent candidate Medusa AI explicitly chooses contact; ranged/spell retaliation, diagonal proximity, artwork overlap, blocked cells and ordinary proximity never trigger it.
- At active time `t`, application sets `frozenUntil=t+2`, `protectedUntil=frozenUntil+2`. Repeated contact before protection expires cannot refresh either. Thaw/protection boundaries use strict `<`; contact is eligible exactly when protection ends. Unrepresentable/out-of-range arithmetic refuses application rather than clamping or overflowing.
- `isPetrified()` blocks movement, direct sword helper and bow through both input and helpers. Physical attempts while already frozen consume no turn/RNG. Spells, potions, Help/audio, eligible save/load and retreat/scroll/debug keep their existing guards. No global pause: AI/hazards continue, including normal health/death warnings. Candidate direct combat helpers also honor simulation/modal/hidden guards.
- Existing active clock freezes under Help, health/retreat pause, hidden handler, console, load UI, cinematics and town. No wall clock or new timer was added. Near-Medusa mana regeneration is unchanged: at low MP, survive until thaw, walk out of the three-tile exclusion and recover naturally, or use an already eligible scroll/retreat; no free MP refill.
- Actual floor travel, town entry, death, successful finale and restart clear both deadlines. Invalid travel/finale, Help, render, Cancel and hydration do not. Boss death itself does not reset status. A new status stops only the player's visual interpolation, retaining facing; monsters/torches remain animated.
- Current feedback is a grayscale knight plus an active-time `STONE n.ns` countdown and one application log. It uses existing art without modifying decoded pixels/caches. Prepared AB-04 statue/aura/dissipation art is **not integrated** by this phase; that remains AB-07. [Controlled browser screenshot](screenshots/candidate-stone-model.png) is an isolated model fixture with exaggerated HP, not a publicly available campaign or balance acceptance.

## Save/model boundary

No schema or root/floor field was added: existing v2 `petrification` retains exactly two finite nonnegative deadlines bounded by MAX_SAFE_INTEGER. Legacy/town require zero. Explicit candidate dungeon model validation permits reset, active, protected or expired pairs; nonzero entries must both be positive and ordered, with future freeze/protection bounded by two/four active seconds. Fractional times and expired pairs are preserved; a living Medusa is not required after a valid spell kill. Run `activeTime` and deadlines pass through pure hydration and the atomic commit unchanged. Cancel/stale sessions cannot reapply status; failed presentation rolls back to the original status/resources.

Public admission remains first and still refuses milestones. Tests only inject rules inside isolated VMs/pages to exercise the dormant candidate model, including explicit admission solely around the pure hydrator before restoring the real gate. No production flag, console command, selector or file-controlled bypass was introduced.

## Verification

| Check | Result |
| --- | --- |
| Full behavioral suite | **344/344 pass** — [game-tests.txt](game-tests.txt). |
| AB-06 regressions | **12/12 pass**, [focused](focused.txt); all12 fail on the pre-AB06 runtime, [before](before-regressions.txt). Matrix, actual routes, costs/targets, contact geometry/dodge/cooldown, fractional boundaries, physical input, healing, pause/low-MP recovery, active AI/hazards/health, travel/finale, detached/atomic load/rollback/stale tokens, read-only draw and god mode. |
| Legacy preservation | **100** exact before/after floor/encounter/next-four-RNG comparisons; **71** archived v1→v2→v2 exact durable round trips; **13** exact released boss kill DTO/reward/log comparisons. [Data](legacy-model.json), [runner](check-legacy.cjs). |
| Prepared sources/payload | **33/33 pass**, [preview](preview-tests.txt); deterministic non-writing [bake](bake.txt) passes. AB-04 sources and generated payload unchanged. |
| Browser | Desktop/touch-emulated actual downloads and FileReader/input uploads: v1 preview Cancel/confirmed15-floor load, v2 download/fresh-context import, model-valid candidate refusal preserving receiver. Separate isolated candidate page exercises blocked physical keyboard, allowed Frostbolt, Help clock and thaw/protection boundaries with the real renderer. [Data](browser.json), [runner](check-browser.cjs), [log](browser.txt). No JS errors/failed/external requests. |
| Offline smoke | Filesystem-loaded three-plain-script legacy scroll/HP/MP and atomic v1 import pass: [result](offline-vm-smoke.txt), [runner](check-offline-vm.cjs). Historical external smoke path is still absent. |
| Integrity | Syntax, unchanged other runtime files/art, staging and whitespace/link checks: [file-checks.json](file-checks.json). Only game.js and tests changed among runtime/test files during AB-06; earlier user edits preserved. [Runtime-only diff](runtime.diff). |

Browser transport was restricted loopback HTTP with offline mode after bootstrap, **not native file://, an OS file chooser or physical mobile**. Native GR-09/background-tab/minimize is **unverified**; explicit hidden-handler fixtures are not native observation. Human balance/visual acceptance of the finished milestone campaign and AB-07 prepared art/cinematics remain pending. No commit/publish/release action was taken.
