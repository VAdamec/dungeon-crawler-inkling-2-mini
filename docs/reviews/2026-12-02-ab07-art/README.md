# AB-07 — approved candidate boss/status art and cinematics (2026-12-02)

Integrated the approved six AB-04 families / **84 transparent authored frames** into the tracked offline payload and candidate renderer. **Milestones remain unavailable** for new games, public import/export and console travel. Default/imported legacy runs retain their released artwork, combat and campaign. No commits, staging, publishing or version change. **Native GR-09 remains unverified.**

## Rendering and animation

| Semantic identity | Candidate render role | Authored states |
| --- | --- | --- |
| Medusa enemy/follower, wire `medusa` | `bossMedusa` | Four directions × idle/three walk/action/defeat |
| Dark Wizard enemy/follower, wire sprite `darkWizard`, kind/companion `wizard` | `bossDarkWizard` | Same24-frame contract |
| Golem enemy/follower, wire `golem` | `golem` | Same24-frame contract; defeat is low rubble |
| Frozen hero | `petrifiedHero` | One stone pose per direction; normal hero identity/progression unchanged |
| Active known petrification | `freezeAura` | Four visual frames, no damage trigger |
| Resisted offensive spell | `magicDissipation` | Four visual frames at the incoming spell endpoint, no reflection |

`bossArtRole` maps only the candidate presentation; released `medusa`/`darkWizard` assets remain byte-for-byte unchanged. No wire identities, source manifests, game schema, rules or admission flags were rewritten. `golemRubble` is an exact fixed-frame render alias to Golem frame5, not a blocking obstacle or separate saved actor. Wizard remains a distinct semantic ID from its sprite/render role.

The development baker checks the approved manifest and selected-sheet hashes, then losslessly encodes the immutable sheets. All26 released characters,31 items,24 environments,8 aliases and2 item aliases retain exact old payload data. Added4 character roles,2 effects and1 alias; coverage extends76→82 concrete roles. Runtime art is **16,539,405 bytes (15.77MiB)** versus11,299,262 bytes before. Frames decode/cache lazily using existing role/direction/frame keys; no runtime PNG/network dependency. [Payload comparison](payload.json), [runner](check-payload.cjs).

Walking explicitly cycles0–3. Action pose4 is shown through a disposable350ms `state.motion.actions` record when an existing attack resolves; collision/damage timing is unchanged and no slam mechanic is added. Intro captures facing **before** motion reset and uses idle then authored action. Defeat uses action then frame5 at the captured feet/direction; authored bodies are not procedurally squashed or dropped a second time. Existing deterministic particles/runes/snakes/fade bridge the single authored poses; Golem uses dust-colored particles. This is not a newly authored full-body dissolve/shatter/dust strip.

Golem uses AB-05B2's existing22×18 arena and roughly114×108-world-pixel union, comparable to the current dragon. Collision/targeting remain one logical tile. Shared union/anchor geometry drives bars, culling, speech and captured defeat positions. New boss followers use AB-03's half-hero height with fixed union sizing across frames; no companion damage/unlock changes. Arena protection/reachability, once-only rewards and permanent defeat remain existing behavior.

Petrification draws the approved stone hero at the same logical feet/facing, plus the active known aura and existing countdown. It does not change player data or clear/rebase deadlines; AB-06's2+2 active-second timing and eligible actions remain unchanged. The aura uses the existing capped motion loop, stops under ordinary pauses/hidden/cinematics, and disappears at thaw. Resisted Wizard spells use their existing projectile lifetime/culling; the latter half dissipates at the endpoint without an outgoing reflection or extra damage. Effects never reveal an unknown target or hidden trap.

## Cinematic and persistence boundaries

Existing identity-bound intro/defeat clocks, skip/Help/hidden/console guards, stale-callback rejection, sound milestones, once-only XP/gold/keys/unlocks, travel/restart cleanup and actual Golem companion identity remain in place. Pure candidate hydration and fresh debug regeneration resolve the new art without changing the saved boss sprite, stats or alias graph. Public candidate imports still refuse admission before hydration. Controlled fixtures inject rules only in their isolated VM/page; no production console command/selector/bypass exists.

All released boss scenes and the depth100 dragon/princess/twist/sunset remain the old artwork/logic; regression coverage rechecks them. No playable wizard/archer, reflected damage, Golem immunity, new hazards or campaign activation was inferred from image labels.

## Verification

| Check | Result |
| --- | --- |
| Full behavioral suite | **353/353 pass** — [game-tests.txt](game-tests.txt). |
| AB-07 focused groups | **9/9 pass**, [focused](focused.txt).8 fail on the pre-AB07 runtime; the existing shared lifecycle guard group already passes there, [before](before-regressions.txt). Dev-source dependencies are shared for that comparison; all five baseline runtime files are pre-AB07 copies. |
| Existing targeted graphics/combat | **35/35 pass**, [existing-focused.txt](existing-focused.txt), including GR-03/07/08, AB-05B2 and AB-06. |
| Approved pixels and geometry | All84 decoded RGBA/anchor/bounds match approved exports; direction/action/defeat indices, fixed rubble alias, half-height follower, fresh debug regeneration, pure hydration, overhang bar/fog culling, no-render-RNG/state mutation and dissipation semantics are covered. |
| Sources and bake | **33/33 preview/source tests pass**, [preview](preview-tests.txt); deterministic non-writing [bake](bake.txt) passes. Approval manifest/sheet hashes unchanged. |
| Legacy durability | **100** exact before/after floor/encounter/next-four-RNG comparisons; **71** archived v1→v2→v2 exact durable round trips; **13** exact released boss kill DTO/reward/log comparisons. [Data](legacy-model.json), [runner](check-legacy.cjs). |
| Browser | Desktop/touch-emulated actual legacy file UI/admission plus controlled candidate40/60/80 arena/status/action/intro/defeat/follower captures pass, with no JS errors or failed/external requests. Read-only draw, facing, skip, once-only rewards and half-height followers verified. [Data](browser.json), [runner](check-browser.cjs), [log](browser.txt). |
| Filesystem smoke | Three-plain-script legacy scroll/HP/MP and atomic v1 import pass: [result](offline-vm-smoke.txt), [runner](check-offline-vm.cjs). Historical external smoke path remains absent. |
| Integrity | Syntax, unchanged other runtime files/staging, source approval and whitespace/link checks: [file-checks.json](file-checks.json). |

## Captured appearance and bounded render timing

| Scene | Medusa | Dark Wizard | Golem |
| --- | --- | --- | --- |
| Arena | [desktop](screenshots/desktop-40-arena.png) | [desktop](screenshots/desktop-60-arena.png) | [desktop](screenshots/desktop-80-arena.png) |
| Intro | [desktop](screenshots/desktop-40-intro.png) | [desktop](screenshots/desktop-60-intro.png) | [desktop](screenshots/desktop-80-intro.png) |
| Defeat | [desktop](screenshots/desktop-40-defeat.png) | [desktop](screenshots/desktop-60-defeat.png) | [desktop](screenshots/desktop-80-defeat.png) |
| Follower | [desktop](screenshots/desktop-40-follower.png) | [desktop](screenshots/desktop-60-follower.png) | [desktop](screenshots/desktop-80-follower.png) |

[Stone hero/aura](screenshots/desktop-40-stone.png) · [Wizard spell dissipation](screenshots/desktop-60-dissipation.png) · [Touch Golem intro](screenshots/touch-80-intro.png) · [Touch Wizard defeat](screenshots/touch-60-defeat.png). Directly inspected arena/body scale, rubble at the captured feet, status aura/hero/countdown, dissipation and intro/follower captures.

Forty warmed canvas draws per boss/view in the same Chrome run measured median0.2–0.3ms and max0.4–0.5ms. This is a bounded art-fixture timing sample, **not an old/new full-game performance comparison, memory/initial-load acceptance or native background test**. Full same-state/same-browser clean-package/performance and manual acceptance remain AB-08.

Browser work uses restricted loopback HTTP, offline after bootstrap, automated Blob/FileReader/file inputs and desktop/touch emulation. It is **not native file://, an OS file chooser, physical mobile or native GR-09 background/minimize observation**. Candidate captures are controlled art fixtures, with exaggerated hero HP for repeatability; they do not activate the campaign or demonstrate human balance acceptance. Authored animation scheduling is manually stepped only in these capture pages, after the real cooperative file UI tests.

Next bounded item is **AB-08 full acceptance/documentation** when requested: complete cross-feature/clean-package/performance and manual-acceptance matrix; public milestone admission/default activation remains a separate explicit decision after readiness. Keep native GR-09 **unverified** until directly observed. No release/git action was taken.
